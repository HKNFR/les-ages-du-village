// « Je sais quelque chose » : dépôts des familles, relus avant toute publication.
export const BASE = 'https://wyciqtbeukoegtfjorqi.supabase.co', CLE = 'sb_publishable_5qinLHqK5u0fZuGjn7WCAg_O5KGttoW';
const OUVERT = false; // passera à true quand le contact et les mentions légales seront complets
// ?essai=1 allume le mode essai sur cet appareil, ?essai=0 l'éteint
function essai() { const q = new URLSearchParams(location.search).get('essai'); try { if (q === '0') localStorage.removeItem('essai'); else if (q !== null) localStorage.setItem('essai', '1'); return q !== '0' && (q !== null || localStorage.getItem('essai') === '1'); } catch { return q !== null && q !== '0'; } }
export const actif = OUVERT || essai();
const $ = (i) => document.getElementById(i), T = { apikey: CLE, 'Content-Type': 'application/json' };
const GENRES = [['souvenir', 'Un souvenir ou une histoire'], ['photo', 'Une photo ou un document'], ['date', 'Une date importante du village'], ['correction', 'Une erreur à corriger'], ['recherche', 'Je cherche un disparu des guerres ou sa famille'], ['retrait', 'Je demande un retrait']];
const DEMANDE = { souvenir: 'Racontez, même en quelques mots', photo: 'Que montre cette photo ou ce document ?', date: 'Que s\'est-il passé, et pourquoi ?', correction: 'Qu\'est-ce qui est faux, et quelle est la bonne information ?', recherche: 'Que savez-vous de cette personne ?', retrait: 'Que faut-il retirer, et pourquoi ?' };
let sujet = {}, fichiers = [];
const demander = () => { $('dp-dz').hidden = $('dp-g').value !== 'date'; $('dp-u').hidden = $('dp-g').value !== 'recherche'; $('dp-ml').textContent = DEMANDE[$('dp-g').value]; };

const html = `<form id="dp-f" class="col" novalidate><div class="haut"><h2 id="dp-t">Je sais quelque chose</h2><button type="button" id="dp-x">Fermer</button></div>
<p id="dp-qui"></p><p id="dp-mail" hidden></p>
<label for="dp-g">Vous apportez</label><select id="dp-g">${GENRES.map((g) => `<option value="${g[0]}">${g[1]}</option>`).join('')}</select>
<div id="dp-cz"><label for="dp-c">Commune concernée <small>Si vous la connaissez</small></label><input id="dp-c" maxlength="120"></div>
<p id="dp-u" hidden>Ce site parle du passé. Pour une personne disparue aujourd'hui, appelez tout de suite la police ou la gendarmerie, au 17 ou au 112.</p>
<div id="dp-dz" hidden><label for="dp-y">L'année <small>Même approximative : 1175, 1850…</small></label><input id="dp-y" inputmode="numeric" maxlength="5"><label for="dp-tt">L'événement en quelques mots <small>Le village monte sur la hauteur, l'école ouvre, la grande inondation…</small></label><input id="dp-tt" maxlength="80"></div>
<label for="dp-m" id="dp-ml"></label><textarea id="dp-m" rows="7" maxlength="6000" required></textarea>
<label for="dp-s">D'où vient cette information ? <small>Souvenir de famille, livret militaire, acte d'état civil…</small></label><input id="dp-s" maxlength="500">
<label for="dp-p">Photos ou documents <small>Quatre au plus, en image ou en PDF</small></label><input id="dp-p" type="file" accept="image/*,application/pdf" multiple><ul id="dp-l"></ul>
<label for="dp-a">Votre nom <small>Facultatif. Il sera affiché avec votre texte si vous le remplissez.</small></label><input id="dp-a" maxlength="120" autocomplete="name">
<label for="dp-r"><span id="dp-rl"></span> <small id="dp-rs"></small></label><input id="dp-r" maxlength="200">
<label for="dp-e">Votre e-mail <small>Facultatif. Pour vous répondre, jamais affiché.</small></label><input id="dp-e" type="email" maxlength="200" autocomplete="email">
<div class="piege" aria-hidden="true"><label for="dp-w">Ne pas remplir</label><input id="dp-w" tabindex="-1" autocomplete="off"></div>
<label class="coche"><input id="dp-ok" type="checkbox"> <span>J'ai le droit de partager ces éléments et j'accepte qu'ils soient publiés après relecture. Je ne donne pas d'information sur une personne vivante sans son accord.</span></label>
<p id="dp-i" role="status" aria-live="polite"></p><button id="dp-go" type="submit">Envoyer aux Sages du village</button><p><small>Les Sages du village, c'est notre équipe de relecture. Elle vérifie chaque envoi, et rien n'est publié sans son accord. <button type="button" class="lien" id="dp-v">Ce que deviennent vos informations</button></small></p></form>`;

function monter() {
  if ($('depot')) return; const d = document.createElement('dialog'); d.id = 'depot'; d.className = 'texte'; d.setAttribute('aria-labelledby', 'dp-t'); d.innerHTML = html; document.body.append(d);
  $('dp-g').onchange = demander; $('dp-v').onclick = () => { $('vie').showModal(); $('vie').scrollTop = 0; }; $('dp-x').onclick = () => d.close(); $('dp-p').onchange = (e) => { for (const f of e.target.files) if (fichiers.length < 4) fichiers.push(f); e.target.value = ''; lister(); }; $('dp-f').onsubmit = envoyer;
}
function lister() { $('dp-l').replaceChildren(...fichiers.map((f, i) => { const l = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = 'Retirer'; b.onclick = () => { fichiers.splice(i, 1); lister(); }; l.append(f.name + ' ', b); return l; })); }

export function ouvrirDepot(s, genre = 'souvenir') {
  monter(); sujet = s; fichiers = []; lister(); $('dp-f').reset(); $('dp-g').querySelector('[value=date]').hidden = !!s.ref; $('dp-g').value = genre; demander(); $('dp-i').textContent = ''; $('dp-go').hidden = false; $('dp-go').disabled = false;
  $('dp-cz').hidden = !!s.code; $('dp-rl').textContent = s.personne ? 'Votre lien avec cette personne' : 'Votre lien avec le village'; $('dp-rs').textContent = s.personne ? 'Facultatif : petite-fille, voisin, historien…' : 'Facultatif : habitant, natif, historien…'; $('dp-qui').textContent = s.personne ? `Au sujet de ${s.personne}${s.commune ? `, ${s.commune}` : ''}.` : s.commune ? `Au sujet de ${s.commune}. Un événement, un lieu, un métier, une fête, une photo ancienne : ce qui a compté dans l'histoire du village, pas la vie privée des habitants.` : genre === 'recherche' ? 'Dites-nous qui vous cherchez parmi les disparus des guerres : nom, prénom, dates, lieux, dernières nouvelles.' : 'Un souvenir, une photo, une correction : dites-nous de qui ou de quel village il s\'agit.'; if (s.date) $('dp-qui').textContent = `Au sujet de ${s.commune}, ${s.date.y} : « ${s.date.titre} ». Dites-nous ce qui ne va pas et, si vous le pouvez, d'où vient la bonne information. Un Sage du village vérifie avant de changer le texte.`;
  $('dp-t').textContent = s.date ? 'Proposer une correction' : 'Je sais quelque chose'; $('dp-f').classList.toggle('ferme', !actif); $('dp-mail').hidden = actif || !s.date; if (!actif && s.date) parMail(s); else if (!actif) $('dp-qui').textContent += ' Les envois ne sont pas encore ouverts. Bientôt, vous pourrez ajouter ici un souvenir ou une photo, ou corriger une erreur. Les Sages du village, notre équipe de relecture, vérifieront chaque envoi.'; $('depot').showModal(); $('depot').scrollTop = 0;
}
// Tant que les envois sont fermés, une correction part par mail, déjà préparé
function parMail(s) {
  const a = document.createElement('a'), o = `Correction : ${s.commune}, ${s.date.y}`, c = `Village : ${s.commune} (${s.code})\nDate : ${s.date.y}, ${s.date.titre}\n\nCe qui est faux :\n\nLa bonne information :\n\nD'où vient cette information :\n`;
  a.href = `mailto:lesagesduvillage@gmail.com?subject=${encodeURIComponent(o)}&body=${encodeURIComponent(c.replace(/\n/g, '\r\n'))}`; a.textContent = 'Ouvrir un mail déjà préparé';
  $('dp-mail').replaceChildren('Le formulaire n\'est pas encore ouvert. En attendant, écrivez-nous par mail : ', a, '. Ou écrivez à lesagesduvillage@gmail.com, en indiquant le village et la date.');
}
// Une correction garde avec elle la date visée, pour que le Sage la retrouve
const visee = () => { const d = $('dp-g').value === 'correction' && sujet.date; if (!d) return {}; const ok = Number.isInteger(+d.y) && +d.y >= -5000 && +d.y <= 2100; return { ...(ok && { annee: +d.y }), titre: (ok ? d.titre : `${d.y} : ${d.titre}`).slice(0, 80) }; };
// Redessiner l'image retire aussi la position GPS et les autres données cachées.
async function alleger(f) {
  if (f.type === 'application/pdf') { if (f.size > 8e6) throw new Error('Ce PDF dépasse 8 Mo : ' + f.name); return [f, 'pdf', 'application/pdf']; }
  let b; try { b = await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch { throw new Error('Cette image ne peut pas être lue : ' + f.name + '. Essayez en JPG ou en PNG.'); }
  const k = Math.min(1, 2400 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
  return [await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.86)), 'jpg', 'image/jpeg'];
}
async function envoyer(e) {
  e.preventDefault(); const dit = (t) => { $('dp-i').textContent = t; }, m = $('dp-m').value.trim(), mail = $('dp-e').value.trim(); if ($('dp-w').value || !actif) return;
  const an = $('dp-g').value === 'date' ? $('dp-y').value.trim() : null; if (an !== null && !(/^\d{1,4}$/.test(an) && +an > 0 && +an <= new Date().getFullYear())) { dit('Indiquez l\'année en chiffres, par exemple 1850.'); return $('dp-y').focus(); }
  if (an !== null && !$('dp-tt').value.trim()) { dit('Donnez un titre court à cet événement.'); return $('dp-tt').focus(); }
  if (m.length < 5) { dit('Écrivez quelques mots avant d\'envoyer.'); return $('dp-m').focus(); }
  if (mail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) { dit('Cette adresse e-mail semble incomplète.'); return $('dp-e').focus(); }
  if (!$('dp-ok').checked) { dit('Cochez la case d\'accord pour envoyer.'); return $('dp-ok').focus(); }
  const go = $('dp-go'); go.disabled = true; let etape = 0;
  try {
    const P = []; for (const f of fichiers) { dit('Préparation des fichiers…'); P.push(await alleger(f)); }
    const saisie = sujet.code ? '' : $('dp-c').value.trim(), lieu = saisie && sujet.situer ? sujet.situer(saisie) : null, id = crypto.randomUUID(), v = (x) => x.trim() || null; dit('Envoi en cours…');
    const r = await fetch(`${BASE}/rest/v1/depots`, { method: 'POST', headers: { ...T, Prefer: 'return=minimal' }, body: JSON.stringify({ id, genre: $('dp-g').value, commune_code: sujet.code || lieu?.[4] || null, commune: sujet.commune || lieu?.[0] || saisie || null, personne_ref: sujet.ref || null, personne: sujet.personne || null, message: m, source: v($('dp-s').value), auteur: v($('dp-a').value), email: mail || null, lien: v($('dp-r').value), ...(an !== null && { annee: +an, titre: v($('dp-tt').value) }), ...visee(), accord: true }) });
    if (!r.ok) throw new Error((await r.text()).includes('trop_de_depots') ? 'Beaucoup d\'envois arrivent en ce moment. Réessayez dans une heure.' : 'L\'envoi n\'a pas marché. Votre texte est toujours là : réessayez dans un moment.');
    etape = 1; let rate = 0; for (const [i, [b, x, t]] of P.entries()) { dit(`Envoi du fichier ${i + 1} sur ${P.length}…`); const q = await fetch(`${BASE}/storage/v1/object/depots/${id}/${i + 1}.${x}`, { method: 'POST', headers: { apikey: CLE, 'Content-Type': t }, body: b }).catch(() => null); if (!q?.ok) rate++; }
    go.hidden = true; $('dp-m').value = ''; dit(`Merci. Votre envoi est arrivé chez les Sages du village, qui le vérifieront avant de ${$('dp-g').value === 'correction' ? 'corriger le site' : 'le publier'}.${rate ? ` ${rate} fichier${rate > 1 ? 's n\'ont' : ' n\'a'} pas pu être envoyé${rate > 1 ? 's' : ''}.` : ''}`);
  } catch (x) { if (!etape) go.disabled = false; dit(x instanceof TypeError ? 'Pas de connexion au serveur. Votre texte est toujours là : réessayez.' : x.message); }
}

// Ce qui a été relu et publié, commune par commune
const vus = {};
export const publies = (code) => vus[code] ??= fetch(`${BASE}/rest/v1/publications?commune_code=eq.${encodeURIComponent(code)}&select=personne_ref,personne,texte,signature,source,images,annee,titre&order=publie_le`, { headers: { apikey: CLE } }).then((r) => r.ok ? r.json() : []).catch(() => { vus[code] = undefined; return []; });
export function montrerPublies(L, ou) {
  ou.replaceChildren(...L.map((p) => { const a = document.createElement('article'), t = document.createElement('p'), s = document.createElement('small'); t.textContent = p.texte; s.textContent = [p.signature, p.source].filter(Boolean).join('. '); a.append(t); for (const i of p.images || []) if (/^[0-9a-f-]{36}\/[1-4]\.jpg$/.test(i)) { const m = document.createElement('img'); m.src = `${BASE}/storage/v1/object/public/publies/${i}`; m.alt = 'Document déposé par un proche ou un lecteur'; m.loading = 'lazy'; a.append(m); } a.append(s); return a; }));
}
