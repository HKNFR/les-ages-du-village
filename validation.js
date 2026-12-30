import { BASE, CLE } from './depot.js';
const $ = (i) => document.getElementById(i), el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; }, dit = (t) => { $('info').textContent = t; };
const ONGLETS = [['nouveau', 'Nouveaux'], ['a_verifier', 'À vérifier'], ['publie', 'Publiés'], ['refuse', 'Refusés']], GENRE = { souvenir: 'Souvenir', photo: 'Photo ou document', correction: 'Correction', recherche: 'Recherche', retrait: 'Demande de retrait' };
let jeton = '', onglet = 'nouveau';
const lire = (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, garder = (k, v) => { try { v ? sessionStorage.setItem(k, v) : sessionStorage.removeItem(k); } catch {} };
const h = new URLSearchParams(location.hash.slice(1)); if (h.get('access_token')) { garder('jeton', h.get('access_token')); garder('suite', h.get('refresh_token')); history.replaceState(null, '', location.pathname); } else if (h.get('error_description')) dit('Le lien n\'est plus valable. Demandez-en un nouveau.');
async function api(chemin, o = {}, deja) {
  const r = await fetch(BASE + chemin, { ...o, headers: { apikey: CLE, Authorization: `Bearer ${jeton}`, ...(o.headers || {}) } });
  if ((r.status === 401 || (r.status === 400 && chemin.startsWith('/storage'))) && !deja && lire('suite')) { const q = await fetch(`${BASE}/auth/v1/token?grant_type=refresh_token`, { method: 'POST', headers: { apikey: CLE, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: lire('suite') }) }); if (q.ok) { const j = await q.json(); jeton = j.access_token; garder('jeton', jeton); garder('suite', j.refresh_token); return api(chemin, o, true); } }
  if (!r.ok) throw new Error(`Erreur ${r.status}`); return r;
}
const J = { 'Content-Type': 'application/json' };
$('cx').onsubmit = async (e) => { e.preventDefault(); dit('Envoi du lien…'); try { const r = await fetch(`${BASE}/auth/v1/otp?redirect_to=${encodeURIComponent(location.origin + location.pathname)}`, { method: 'POST', headers: { apikey: CLE, ...J }, body: JSON.stringify({ email: $('em').value.trim(), create_user: true }) }); dit(r.ok ? 'Lien envoyé. Ouvrez votre boîte mail et cliquez dessus, sur ce même appareil.' : r.status === 429 ? 'Trop de demandes. Attendez une minute.' : 'Le lien n\'a pas pu être envoyé.'); } catch { dit('Pas de connexion au serveur.'); } };
$('dx').onclick = () => { garder('jeton'); garder('suite'); location.reload(); };
const maj = (id, statut) => api(`/rest/v1/depots?id=eq.${id}`, { method: 'PATCH', headers: { ...J, Prefer: 'return=minimal' }, body: JSON.stringify({ statut }) });
const fichiersDe = async (seau, id) => (await (await api(`/storage/v1/object/list/${seau}`, { method: 'POST', headers: J, body: JSON.stringify({ prefix: `${id}/`, limit: 10 }) })).json()).map((f) => `${id}/${f.name}`).filter((n) => /\/[1-4]\.(jpg|pdf)$/.test(n));
const effacer = (seau, L) => L.length && api(`/storage/v1/object/${seau}`, { method: 'DELETE', headers: J, body: JSON.stringify({ prefixes: L }) });
async function depublier(id) { await api(`/rest/v1/publications?depot_id=eq.${id}`, { method: 'DELETE' }); await effacer('publies', await fichiersDe('publies', id)); }

function carte(d) {
  const a = el('article'), t = el('h2', [d.personne, d.commune].filter(Boolean).join(', ') || 'Sans rattachement'), act = el('div', null, 'l'), im = [];
  a.append(t, el('small', `${GENRE[d.genre]}, reçu le ${new Date(d.cree_le).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })}`), el('p', d.message, 'm'));
  for (const [k, v] of [['Source', d.source], ['Nom', d.auteur], ['Lien avec la personne', d.lien], ['E-mail (jamais affiché)', d.email]]) if (v) a.append(el('p', `${k} : ${v}`));
  const zone = el('div'); zone.style.cssText = 'display:grid;gap:12px'; a.append(zone);
  fichiersDe('depots', d.id).then(async (L) => { for (const n of L) { const pdf = n.endsWith('.pdf'), b = new Blob([await (await api(`/storage/v1/object/authenticated/depots/${n}`)).blob()], { type: pdf ? 'application/pdf' : 'image/jpeg' }), u = URL.createObjectURL(b), f = el('figure'); if (pdf) { const l = el('a', 'Ouvrir le PDF déposé'); l.href = u; l.target = '_blank'; l.rel = 'noopener'; f.append(l); } else { const i = el('img'); i.src = u; i.alt = 'Fichier déposé'; const c = el('label', null, 'c'), k = el('input'); k.type = 'checkbox'; k.checked = true; c.append(k, ' Publier cette image'); f.append(i, c); im.push([n, b, k]); } zone.append(f); } }).catch(() => zone.append(el('p', 'Les fichiers n\'ont pas pu être chargés.')));
  const tx = el('textarea'), si = el('input'), l1 = el('label', 'Texte à publier (vous pouvez le corriger)'), l2 = el('label', 'Signature affichée'); tx.rows = 6; tx.value = d.message; si.value = [d.auteur, d.lien].filter(Boolean).join(', '); l1.append(tx); l2.append(si);
  const bt = (x, f, c) => { const b = el('button', x, c); b.type = 'button'; b.onclick = async () => { act.querySelectorAll('button').forEach((q) => { q.disabled = true; }); try { await f(); await charger(); } catch (e) { dit(`L'opération n'a pas marché (${e.message}). Réessayez.`); act.querySelectorAll('button').forEach((q) => { q.disabled = false; }); } }; act.append(b); };
  if (d.statut !== 'publie') {
    if (d.genre !== 'retrait') { a.append(l1, l2); if (d.commune_code) bt('Publier', async () => { const I = []; for (const [n, b, k] of im) if (k.checked) { await api(`/storage/v1/object/publies/${n}`, { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: b }); I.push(n); } await api('/rest/v1/publications', { method: 'POST', headers: { ...J, Prefer: 'return=minimal' }, body: JSON.stringify({ depot_id: d.id, commune_code: d.commune_code, personne_ref: d.personne_ref, personne: d.personne, texte: tx.value.trim(), signature: si.value.trim() || null, source: d.source, images: I }) }); await maj(d.id, 'publie'); }, 'p'); }
    if (d.statut !== 'a_verifier') bt('Mettre à vérifier', () => maj(d.id, 'a_verifier')); if (d.statut !== 'refuse') bt('Refuser', () => maj(d.id, 'refuse'));
  } else bt('Retirer du site', async () => { await depublier(d.id); await maj(d.id, 'a_verifier'); }, 'p');
  const s = el('button', 'Effacer pour toujours'); s.type = 'button'; let sur = false; s.onclick = async () => { if (!sur) { sur = true; s.textContent = 'Confirmer l\'effacement'; return; } s.disabled = true; try { await depublier(d.id); await effacer('depots', await fichiersDe('depots', d.id)); await api(`/rest/v1/depots?id=eq.${d.id}`, { method: 'DELETE' }); await charger(); } catch { s.disabled = false; dit('L\'effacement n\'a pas marché. Réessayez.'); } }; act.append(s);
  a.append(act); return a;
}
async function charger() {
  const T = await (await api('/rest/v1/depots?select=*&order=cree_le.desc&limit=500')).json(), L = T.filter((d) => d.statut === onglet);
  $('on').replaceChildren(...ONGLETS.map(([k, n]) => { const b = el('button', `${n} (${T.filter((d) => d.statut === k).length})`); b.type = 'button'; b.setAttribute('aria-pressed', k === onglet); b.onclick = () => { onglet = k; charger(); }; return b; }));
  $('ls').replaceChildren(...(L.length ? L.map(carte) : [el('p', 'Rien ici pour l\'instant.')])); dit('');
}
if (lire('jeton')) { jeton = lire('jeton'); $('cx').hidden = true; $('app').hidden = false; dit('Chargement…'); charger().catch(() => { garder('jeton'); garder('suite'); $('cx').hidden = false; $('app').hidden = true; dit('Votre connexion a expiré. Demandez un nouveau lien.'); }); }
