import { BASE, CLE } from './depot.js?v=2';
const $ = (i) => document.getElementById(i), el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; }, dit = (t) => { $('info').textContent = t; };
const ONGLETS = [['nouveau', 'Nouveaux'], ['a_verifier', 'À vérifier'], ['publie', 'Publiés ou corrigés'], ['refuse', 'Refusés']], GENRE = { souvenir: 'Souvenir', photo: 'Photo ou document', correction: 'Correction', recherche: 'Recherche', retrait: 'Demande de retrait', date: 'Date du village' };
let jeton = '', onglet = 'nouveau', moi = null;
// La connexion reste sur cet appareil, sauf si la case « Rester connecté » a été décochée : elle s'arrête alors avec l'onglet.
const N = (k) => `sages-${k}`, rester = () => { try { return localStorage.getItem(N('rester')) !== 'non'; } catch { return false; } };
const lire = (k) => { try { return localStorage.getItem(N(k)) || sessionStorage.getItem(N(k)); } catch { return null; } };
const garder = (k, v) => { try { localStorage.removeItem(N(k)); sessionStorage.removeItem(N(k)); if (v) (rester() ? localStorage : sessionStorage).setItem(N(k), v); } catch {} };
const h = new URLSearchParams(location.hash.slice(1)); if (h.get('access_token')) { garder('jeton', h.get('access_token')); garder('suite', h.get('refresh_token')); history.replaceState(null, '', location.pathname); } else if (h.get('error_description')) dit('Le lien n\'est plus valable. Demandez-en un nouveau.');
let enCours = null;
const renouveler = () => enCours ??= (async () => {
  if (!lire('suite')) return false; const q = await fetch(`${BASE}/auth/v1/token?grant_type=refresh_token`, { method: 'POST', headers: { apikey: CLE, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: lire('suite') }) });
  if (!q.ok) return false; const j = await q.json(); jeton = j.access_token; garder('jeton', jeton); garder('suite', j.refresh_token); return true;
})().finally(() => { enCours = null; });
async function api(chemin, o = {}, deja) {
  const r = await fetch(BASE + chemin, { ...o, headers: { apikey: CLE, Authorization: `Bearer ${jeton}`, ...(o.headers || {}) } });
  if ((r.status === 401 || (r.status === 400 && chemin.startsWith('/storage'))) && !deja) {
    if (lire('jeton') && lire('jeton') !== jeton) { jeton = lire('jeton'); return api(chemin, o); } // un autre onglet a déjà renouvelé la connexion
    if (await renouveler()) return api(chemin, o, true);
  }
  if (!r.ok) throw Object.assign(new Error(`Erreur ${r.status}`), { code: r.status }); return r;
}
const J = { 'Content-Type': 'application/json' };
$('cx').onsubmit = async (e) => { e.preventDefault(); try { localStorage.setItem(N('rester'), $('rs').checked ? 'oui' : 'non'); } catch {} dit('Envoi du lien…'); try { const r = await fetch(`${BASE}/auth/v1/otp?redirect_to=${encodeURIComponent(location.origin + location.pathname)}`, { method: 'POST', headers: { apikey: CLE, ...J }, body: JSON.stringify({ email: $('em').value.trim(), create_user: true }) }); dit(r.ok ? 'Lien envoyé. Ouvrez votre boîte mail et cliquez dessus, sur ce même appareil.' : r.status === 429 ? 'Trop de demandes. Attendez une minute.' : 'Le lien n\'a pas pu être envoyé.'); } catch { dit('Pas de connexion au serveur.'); } };
$('dx').onclick = $('dx2').onclick = async () => { await fetch(`${BASE}/auth/v1/logout?scope=local`, { method: 'POST', headers: { apikey: CLE, Authorization: `Bearer ${jeton}` } }).catch(() => {}); garder('jeton'); garder('suite'); location.reload(); };
const maj = (id, statut) => api(`/rest/v1/depots?id=eq.${id}`, { method: 'PATCH', headers: { ...J, Prefer: 'return=minimal' }, body: JSON.stringify({ statut }) });
const fichiersDe = async (seau, id) => (await (await api(`/storage/v1/object/list/${seau}`, { method: 'POST', headers: J, body: JSON.stringify({ prefix: `${id}/`, limit: 10 }) })).json()).map((f) => `${id}/${f.name}`).filter((n) => /\/[1-4]\.(jpg|pdf)$/.test(n));
const effacer = (seau, L) => L.length && api(`/storage/v1/object/${seau}`, { method: 'DELETE', headers: J, body: JSON.stringify({ prefixes: L }) });
async function depublier(id) { await api(`/rest/v1/publications?depot_id=eq.${id}`, { method: 'DELETE' }); await effacer('publies', await fichiersDe('publies', id)); }

function carte(d) {
  const a = el('article'), t = el('h2', [d.personne, d.commune].filter(Boolean).join(', ') || 'Sans rattachement'), act = el('div', null, 'l'), im = [], surDate = d.genre === 'correction' && !!d.titre; // correction d'une date du site : à reporter dans le texte, jamais publiée telle quelle
  a.append(t, el('small', `${GENRE[d.genre]}, reçu le ${new Date(d.cree_le).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })}`), el('p', d.message, 'm'));
  if (surDate) a.append(el('p', 'À corriger dans le texte du site. Rien n\'est publié automatiquement : une fois la correction faite, touchez « Correction faite ».'));
  for (const [k, v] of [['Date visée', surDate && [d.annee, d.titre].filter((x) => x != null).join(', ')], ['Source', d.source], ['Nom', d.auteur], [d.personne ? 'Lien avec la personne' : 'Lien avec le village', d.lien], ['Relu par', d.relu_par && `${d.relu_par}, le ${new Date(d.relu_le).toLocaleDateString('fr-FR', { dateStyle: 'long' })}`]]) if (v) a.append(el('p', `${k} : ${v}`));
  if (moi.role === 'responsable') rpc('contact_du_depot', { depot: d.id }).then((m) => { if (m) zone.before(el('p', `E-mail, visible de vous seul : ${m}`)); }).catch(() => {});
  const zone = el('div'); zone.style.cssText = 'display:grid;gap:12px'; a.append(zone);
  fichiersDe('depots', d.id).then(async (L) => { for (const n of L) { const pdf = n.endsWith('.pdf'), b = new Blob([await (await api(`/storage/v1/object/authenticated/depots/${n}`)).blob()], { type: pdf ? 'application/pdf' : 'image/jpeg' }), u = URL.createObjectURL(b), f = el('figure'); if (pdf) { const l = el('a', 'Ouvrir le PDF déposé'); l.href = u; l.target = '_blank'; l.rel = 'noopener'; f.append(l); } else { const i = el('img'); i.src = u; i.alt = 'Fichier déposé'; const c = el('label', null, 'c'), k = el('input'); k.type = 'checkbox'; k.checked = true; c.append(k, ' Publier cette image'); f.append(i, c); im.push([n, b, k]); } zone.append(f); } }).catch(() => zone.append(el('p', 'Les fichiers n\'ont pas pu être chargés.')));
  const tx = el('textarea'), si = el('input'), l1 = el('label', 'Texte à publier (vous pouvez le corriger)'), l2 = el('label', 'Signature affichée'); tx.rows = 6; tx.value = d.message; si.value = [d.auteur, d.lien].filter(Boolean).join(', '); l1.append(tx); l2.append(si); const ya = el('input'), ti = el('input'), l3 = el('label', 'Année sur la frise'), l4 = el('label', 'Titre de la date'); ya.value = d.annee ?? ''; ya.inputMode = 'numeric'; ti.value = d.titre || ''; ti.maxLength = 80; l3.append(ya); l4.append(ti);
  const bt = (x, f, c) => { const b = el('button', x, c); b.type = 'button'; b.onclick = async () => { act.querySelectorAll('button').forEach((q) => { q.disabled = true; }); try { await f(); await charger(); } catch (e) { dit(`L'opération n'a pas marché (${e.message}). Réessayez.`); act.querySelectorAll('button').forEach((q) => { q.disabled = false; }); } }; act.append(b); };
  if (d.statut !== 'publie') {
    if (surDate) bt('Correction faite', () => maj(d.id, 'publie'), 'p'); else if (d.genre !== 'retrait') { if (d.genre === 'date') a.append(l3, l4); a.append(l1, l2); if (d.commune_code) bt('Publier', async () => { if (d.genre === 'date' && !/^\d{1,4}$/.test(ya.value.trim())) throw new Error('année à vérifier'); const I = []; for (const [n, b, k] of im) if (k.checked) { await api(`/storage/v1/object/publies/${n}`, { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: b }); I.push(n); } await api('/rest/v1/publications', { method: 'POST', headers: { ...J, Prefer: 'return=minimal' }, body: JSON.stringify({ depot_id: d.id, commune_code: d.commune_code, personne_ref: d.personne_ref, personne: d.personne, texte: tx.value.trim(), signature: si.value.trim() || null, source: d.source, images: I, ...(d.genre === 'date' && { annee: +ya.value.trim(), titre: ti.value.trim() || null }) }) }); await maj(d.id, 'publie'); }, 'p'); }
    if (d.statut !== 'a_verifier') bt('Mettre à vérifier', () => maj(d.id, 'a_verifier')); if (d.statut !== 'refuse') bt('Refuser', () => maj(d.id, 'refuse'));
  } else if (surDate) bt('Remettre à vérifier', () => maj(d.id, 'a_verifier'), 'p'); else bt('Retirer du site', async () => { await depublier(d.id); await maj(d.id, 'a_verifier'); }, 'p');
  const s = el('button', 'Effacer pour toujours'); s.type = 'button'; let sur = false; s.onclick = async () => { if (!sur) { sur = true; s.textContent = 'Confirmer l\'effacement'; return; } s.disabled = true; try { await depublier(d.id); await effacer('depots', await fichiersDe('depots', d.id)); await api(`/rest/v1/depots?id=eq.${d.id}`, { method: 'DELETE' }); await charger(); } catch { s.disabled = false; dit('L\'effacement n\'a pas marché. Réessayez.'); } }; if (moi.role === 'responsable') act.append(s);
  a.append(act); return a;
}
const rpc = async (nom, corps = {}) => { const t = await (await api(`/rest/v1/rpc/${nom}`, { method: 'POST', headers: J, body: JSON.stringify(corps) })).text(); return t ? JSON.parse(t) : null; };
const COLS = 'id,cree_le,genre,commune_code,commune,personne_ref,personne,message,source,auteur,lien,statut,annee,titre,relu_par,relu_le';
async function equipe() {
  const L = await rpc('equipe'), u = $('eq-l'); u.replaceChildren(...L.map((p) => { const l = el('li', null, 'l'); l.append(el('span', `${p.nom}, ${p.email}. ${p.role === 'responsable' ? 'Responsable' : p.departements ? `Département${p.departements.length > 1 ? 's' : ''} ${p.departements.join(', ')}` : 'Toute la France'}`)); if (p.role !== 'responsable') { const b = el('button', 'Retirer'); b.type = 'button'; let sur = false; b.onclick = async () => { if (!sur) { sur = true; b.textContent = 'Confirmer'; return; } try { await rpc('equipe_retirer', { p_email: p.email }); await equipe(); } catch { dit('Le retrait n\'a pas marché.'); } }; l.append(b); } return l; }));
}
$('eq-f').onsubmit = async (e) => { e.preventDefault(); const t = $('eq-d').value.trim(), D = t ? t.toUpperCase().split(/[\s,;]+/).filter(Boolean) : null; if (D && D.some((x) => !/^(\d{2,3}|2[AB])$/.test(x))) return dit('Écrivez les départements avec leur numéro, par exemple 11, 31.'); try { await rpc('equipe_ajouter', { p_email: $('eq-e').value, p_nom: $('eq-n').value, p_departements: D }); e.target.reset(); await equipe(); dit('Personne ajoutée. Envoyez-lui l\'adresse de cette page : elle se connectera avec son e-mail.'); } catch { dit('L\'ajout n\'a pas marché. Vérifiez l\'adresse e-mail.'); } };
async function demarrer() {
  [moi] = await rpc('mon_role') || []; if (!moi) { $('app').hidden = true; $('refus').hidden = false; return dit(''); }
  $('qui').textContent = `Connecté : ${moi.nom}. ${moi.role === 'responsable' ? 'Vous êtes responsable.' : moi.departements ? `Vous relisez : ${moi.departements.join(', ')}.` : 'Vous relisez toute la France.'}`; $('eq').hidden = moi.role !== 'responsable'; if (moi.role === 'responsable') await equipe(); await charger();
}
async function charger() {
  const T = await (await api(`/rest/v1/depots?select=${COLS}&order=cree_le.desc&limit=500`)).json(), L = T.filter((d) => d.statut === onglet);
  $('on').replaceChildren(...ONGLETS.map(([k, n]) => { const b = el('button', `${n} (${T.filter((d) => d.statut === k).length})`); b.type = 'button'; b.setAttribute('aria-pressed', k === onglet); b.onclick = () => { onglet = k; charger(); }; return b; }));
  $('ls').replaceChildren(...(L.length ? L.map(carte) : [el('p', 'Rien ici pour l\'instant.')])); dit('');
}
if (lire('jeton')) { jeton = lire('jeton'); $('cx').hidden = true; $('app').hidden = false; dit('Chargement…'); demarrer().catch((x) => { if (x.code !== 401 && x.code !== 403) return dit('Pas de connexion au serveur. Rechargez la page dans un moment : vous restez connecté.'); garder('jeton'); garder('suite'); $('cx').hidden = false; $('app').hidden = true; dit('Votre connexion a expiré. Demandez un nouveau lien.'); }); }
