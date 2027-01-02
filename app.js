// Les âges du village : accueil, carte, époques, son et recueillement.
import { creerGravure } from './gravure.js?v=01011600';
import { preparerPhoto } from './photo.js?v=12300555';
import { connu, chargerNoms, duVillage, chercher, fiche as ficheDe, nomDe, age, compte, emmenes, net as netN } from './noms.js?v=12300555';
import { actif, BASE, ouvrirDepot, publies, montrerPublies } from './depot.js?v=01022071';
import { REPERES, decorDe, sommet } from './reperes.js?v=01022100';
import { charger, phrase, ouvrirFiche } from './commune.js?v=01022100';
const $ = (i) => document.getElementById(i), nommerB = (b, t) => { if (b.querySelector('svg')) { b.setAttribute('aria-label', t); b.title = t; } else b.textContent = t; }, EPOQUES = [
  ['1350', 'Le Moyen Âge, la nuit', 'Les portes vont fermer. Un cortège de torches passe le pont et remonte vers les remparts.'],
  ['1789', 'La veille de la Révolution', 'On rentre les blés. Sur le pont, un messager apporte des nouvelles de Paris.'],
  ['1914', 'Août, le départ', 'Le tocsin a sonné. Les hommes partent, le village les regarde s\'éloigner.'],
  ['1920', 'Le monument', 'Tout le village est là, autour de ses morts. On lit les noms, un par un.'],
  ['1944', 'L\'Occupation, avant le couvre-feu', 'La nuit tombe. Devant la boutique, on se presse. Une seule fenêtre restera allumée.'],
  [String(Math.max(2027, new Date().getFullYear())), 'Aujourd\'hui', 'Même colline, même rivière, même vent. À vous de raconter la suite.'],
];
EPOQUES[11] = ['1946', 'Les noms ajoutés', 'La paix est revenue, avec de nouveaux noms à graver. Les chiens de guerre aussi sont là.'];
EPOQUES[13] = ['1936', 'L\'été des congés payés', 'On danse, on se baigne, on veut croire que la guerre est finie pour toujours.'];
const ORDRE = [0, 1, 2, 3, 13, 4, 11, 5], LUS = { 3: [1], 11: [2], 5: [0, 3, 4, 5] }; // ordre des dates, et guerres que l'on lit à chacune
let decor; try { decor = await creerGravure($('vue'), $('calque')); } catch (e) { console.warn(e); document.body.classList.add('fixe'); decor = { aller() {}, taille() {}, image() {} }; }
const { villes, terre } = await (await fetch('./france.json?v=12292152')).json(), X = (lo) => (lo - 2.6) * 7.0, Z = (la) => -(la - 46.5) * 10.1;

// ---------- la carte, dessinée à partir des communes réelles
const CT = 1500, carte = $('carte'), cx = carte.getContext('2d'); carte.width = carte.height = CT;
const E = CT / 108, MX = (lo) => CT / 2 + X(lo) * E, MY = (la) => CT / 2 + Z(la) * E + 6, NV = villes.length;
function dessinerCarte() {
  const chemin = () => { cx.beginPath(); for (const r of terre) { r.forEach(([lo, la], i) => i ? cx.lineTo(MX(lo), MY(la)) : cx.moveTo(MX(lo), MY(la))); cx.closePath(); } };
  cx.lineJoin = 'round'; chemin(); for (const [l, c] of [[34, '#b9cbc84d'], [22, '#a9c0bf66'], [12, '#94b1b280'], [5, '#7d9da0a0']]) { cx.lineWidth = l; cx.strokeStyle = c; cx.stroke(); }
  cx.fillStyle = '#efe3c6'; cx.fill(); cx.save(); cx.clip();
  const rel = [[6.6, 45.2, 150, 0.30], [0.6, 42.8, 95, 0.26], [-0.6, 43, 70, 0.2], [2.4, 42.6, 70, 0.22], [3, 45, 150, 0.2], [7, 48.1, 70, 0.18], [6.2, 46.7, 90, 0.18], [9.1, 42.1, 60, 0.25]];
  for (const [lo, la, ray, o] of rel) { const g = cx.createRadialGradient(MX(lo), MY(la), 0, MX(lo), MY(la), ray); g.addColorStop(0, `rgba(150,112,66,${o})`); g.addColorStop(1, 'rgba(150,112,66,0)'); cx.fillStyle = g; cx.fillRect(0, 0, CT, CT); }
  let h = 5; const al = () => (h = (h * 16807) % 2147483647) / 2147483647; const P = villes.slice(0, 2600).map((v) => [MX(v[1]), MY(v[2])]);
  const route = (n, vois, l, c) => { cx.lineWidth = l; cx.strokeStyle = c; for (let i = 1; i < n; i++) { const p = P[i], d = []; for (let k = 0; k < Math.max(3, i); k++) if (k !== i && P[k]) d.push([Math.hypot(P[k][0] - p[0], P[k][1] - p[1]), k]); d.sort((x, y) => x[0] - y[0]); for (const [D, k] of d.slice(0, vois)) { if (D > 210 || D < 2) continue; const o = P[k]; cx.beginPath(); cx.moveTo(p[0], p[1]); cx.bezierCurveTo(p[0] + (o[0] - p[0]) * 0.33 + (al() - 0.5) * D * 0.25, p[1] + (o[1] - p[1]) * 0.33 + (al() - 0.5) * D * 0.25, p[0] + (o[0] - p[0]) * 0.66 + (al() - 0.5) * D * 0.25, p[1] + (o[1] - p[1]) * 0.66 + (al() - 0.5) * D * 0.25, o[0], o[1]); cx.stroke(); } } };
  route(2600, 2, 0.8, '#8c6a4a80'); route(420, 2, 1.7, '#7a4a30b0'); route(70, 3, 2.8, '#9c4a34c0'); cx.restore();
  chemin(); cx.lineWidth = 2; cx.strokeStyle = '#5b4a38'; cx.stroke();
  cx.fillStyle = '#4a3527'; for (let i = 0; i < NV; i++) { const r = i < 40 ? 3.6 : i < 400 ? 1.9 : i < 8000 ? 0.8 : 0.5; cx.beginPath(); cx.arc(MX(villes[i][1]), MY(villes[i][2]), r, 0, 7); cx.fill(); }
  const pris = []; cx.textAlign = 'left'; cx.lineWidth = 4; cx.strokeStyle = '#efe3c6d0';
  for (let i = 0; i < 90 && pris.length < 34; i++) { const x = MX(villes[i][1]) + 7, y = MY(villes[i][2]) - 6; if (pris.some((p) => Math.abs(p[0] - x) < 100 && Math.abs(p[1] - y) < 34)) continue; pris.push([x, y]); cx.font = `italic ${i < 12 ? 25 : 19}px "Cormorant Garamond",Georgia,serif`; cx.strokeText(villes[i][0], x, y); cx.fillText(villes[i][0], x, y); }
}
document.fonts.load('italic 600 20px "Cormorant Garamond"').catch(() => 0).then(dessinerCarte);

let ici = null, fiche = null; const repereVu = () => repere, plusIci = () => repere ? null : REPERES[ici?.[4]]?.plus?.[epoque]; // ce qui s'est passé ici à une date commune à tous
const faits = () => {
  const plus = plusIci();
  if (repere || plus) { const repere = plus || repereVu(); $('faits').textContent = 'Source : '; if (!repere.imgs?.length) $('faits').prepend(Object.assign(document.createElement('span'), { className: 'lg', textContent: repere.image || REPERES[ici?.[4]]?.image || 'Image imaginée. ' })); if (repere.url) $('faits').append(Object.assign(document.createElement('a'), { href: repere.url, target: '_blank', rel: 'noopener', textContent: `${repere.src} ↗` })); else $('faits').append(repere.src); if (repere.imgs?.length) { const z = document.createElement('span'); z.className = 'vues'; for (const i of repere.imgs) { const l = Object.assign(document.createElement('a'), { href: `${BASE}/storage/v1/object/public/publies/${i}`, target: '_blank', rel: 'noopener' }), m = Object.assign(document.createElement('img'), { src: l.href, alt: 'Photo ou document sur cette date, à ouvrir en grand' }); m.onload = () => taille(); l.append(m); z.append(l); } $('faits').append(z); } }
  else $('faits').textContent = fiche && ORDRE.includes(epoque) ? phrase(fiche, epoque) : ''; if (!repere && !plus && mention(epoque)) $('faits').append(Object.assign(document.createElement('span'), { className: 'lg', textContent: ` ${mention(epoque)}` })); $('fc-ouvrir').hidden = !fiche && !souvenirsV.length;
}; $('fc-ouvrir').onclick = () => { if (!fiche && !souvenirsV.length) return; const v = ici; ouvrirFiche(v, fiche || { p: [] }); if (souvenirsV.length) { const h = document.createElement('h3'), d = document.createElement('div'); h.textContent = 'Les souvenirs des habitants'; d.className = 'souvenirs'; montrerPublies(souvenirsV, d); $('fc-corps').prepend(h, d); } if (connu(v[4]) && !v[5]) chargerNoms(v[4]).then((P) => { if (ici !== v) return; const L = P.filter((x) => x[11] === v[4] || x[12] === v[4]), h = document.createElement('h3'), p = document.createElement('p'); h.textContent = 'Ses morts à la guerre'; p.textContent = compte(L, v[4], 'à la guerre'); $('fc-corps').lastElementChild.before(h, p); }).catch(() => {}); };
let mode = 'france', intention = 0, epoque = 6, fige = matchMedia('(prefers-reduced-motion: reduce)').matches, soir = 14, filtre; const T = { value: 0 }, px = { x: 0, y: 0, u: 0, v: 0 };
{ const va = decor.aller; decor.aller = (i, sec) => va.call(decor, mode === 'village' ? REPERES[ici?.[4]]?.decors?.[i] ?? i : i, sec || fige); } // image figée : on change d'image d'un coup, sans fondu
let qual = Math.min(devicePixelRatio, 2); const taille = () => { if (mode === 'village') { decor.bas = $('panneau').offsetHeight; decor.haut = innerWidth <= 700 ? 52 : 58; } decor.taille($('scene').clientWidth, $('scene').clientHeight, qual); }; addEventListener('resize', taille); taille();
addEventListener('pointermove', (e) => { px.x = e.clientX / innerWidth * 2 - 1; px.y = e.clientY / innerHeight * 2 - 1; });

let tombee = 0, repere = null, frise = [], proposees = [], souvenirsV = [];
// La frise : les dates communes à tous, celles du village, et celles proposées par les habitants puis relues
function tracer() {
  const R0 = REPERES[ici?.[4]], communes = ORDRE.filter((n) => !R0 || LUS[n] || R0.plus?.[n]).map((n) => ({ y: +EPOQUES[n][0], e: n })), S = [...communes, ...(R0?.L || []), ...proposees], m = sommet(fiche, S.map((x) => x.y)); if (m) S.push(m);
  frise = S.sort((p, q) => p.y - q.y); $('dates').replaceChildren(...frise.map((x, k) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.textContent = x.y; b.style.left = `${100 * k / (frise.length - 1)}%`; if (x.e == null) { b.className = 'propre'; b.title = x.titre; } b.onclick = () => aller(x); return b; })); $('curseur').max = frise.length - 1; marquer();
}
// La barre du temps : une seule date affichée, on fait glisser le bouton pour en changer
let tire = false, attenteT = 0; const curseur = $('curseur'), rangT = () => frise.findIndex((x) => repere ? x === repere : x.e === epoque);
const montrerDate = (k) => { const x = frise[k]; $('annee').textContent = x.y; $('epoque').textContent = x.e == null ? x.titre : `${EPOQUES[x.e][1]} (évocation)`; curseur.setAttribute('aria-valuetext', `${x.y}, ${$('epoque').textContent}`); [...$('dates').children].forEach((d, i) => { d.classList.toggle('vu', i <= k); d.setAttribute('aria-pressed', i === k); }); };
const remplir = () => curseur.parentElement.style.setProperty('--p', curseur.value / curseur.max);
const marquer = () => { const k = rangT(); if (k < 0 || tire) return; curseur.value = k; remplir(); montrerDate(k); };
const poser = () => { clearTimeout(attenteT); const k = Math.round(curseur.value); if (k !== rangT()) aller(frise[k]); else marquer(); };
curseur.oninput = () => { tire = true; remplir(); montrerDate(Math.round(curseur.value)); clearTimeout(attenteT); attenteT = setTimeout(poser, 260); };
curseur.onchange = curseur.onpointerup = curseur.onpointercancel = () => { tire = false; poser(); };
curseur.onkeydown = (e) => { const m = curseur.max * 1, k = Math.round(curseur.value), n = { ArrowLeft: k - 1, ArrowDown: k - 1, PageDown: k - 1, ArrowRight: k + 1, ArrowUp: k + 1, PageUp: k + 1, Home: 0, End: m }[e.key]; if (n === undefined) return; e.preventDefault(); tire = false; curseur.value = Math.max(0, Math.min(m, n)); poser(); };
const aller = (x, sec) => x.e != null ? choisirEpoque(x.e, sec) : choisirRepere(x, sec);
const EVOC = $('evoc').textContent, mention = (i) => { const R = REPERES[ici?.[4]]; return i === 5 && R?.image5 || R?.image; };
function choisirRepere(r, sec) {
  $('evoc').textContent = r.image || REPERES[ici?.[4]]?.image || EVOC;
  repere = r; epoque = r.s; clearTimeout(tombee); decor.aller(r.s, sec); $('epoque').textContent = r.titre; $('recit').textContent = r.recit; document.body.classList.toggle('nuit', r.s === 0 || r.s > 15 && r.s < 19);
  for (const i of ['lire', 'ph-ouvrir2', 'emmenes']) $(i).hidden = true; marquer(); faits(); regler(); taille();
}
function choisirEpoque(i, sec) { repere = null; $('evoc').textContent = mention(i) || EVOC; epoque = i; clearTimeout(tombee); decor.aller(i === 4 ? 8 : i === 2 ? 9 : i === 1 ? 10 : i, sec);
  if (i === 1) tombee = setTimeout(() => { decor.aller(1); $('recit').textContent = 'Le soir tombe. Personne ne sait encore que tout va changer.'; }, 10000); // 1789 : la moisson, puis le soir
  if (i === 13) tombee = setTimeout(() => { decor.aller(14); document.body.classList.add('nuit'); }, 11000); // 1936 : la fête, puis les lampions
  if (i === 11) tombee = setTimeout(() => decor.aller(12), 6000); // 1946 : la pierre, puis ceux qui se souviennent
  if (i === 4) tombee = setTimeout(() => { decor.aller(4); document.body.classList.add('nuit'); }, 8000); // 1944 : le jour, puis la nuit
  if (i === 2) { glas(); tombee = setTimeout(() => { decor.aller(2); $('recit').textContent = 'Les cheminées ne fument plus. Les hommes sont partis.'; }, 11000); } // 1914 : le départ, puis le village vidé
  $('epoque').textContent = `${EPOQUES[i][1]} (évocation)`; $('recit').textContent = plusIci()?.recit || EPOQUES[i][2]; document.body.classList.toggle('nuit', i === 0); marquer(); $('lire').hidden = !LUS[i]; $('lire').textContent = i === 5 ? 'Les autres guerres' : 'Lire les noms'; $('ph-ouvrir2').hidden = i !== 5; $('emmenes').hidden = i !== 4 || !connu(mere(ici)?.[4]); document.querySelectorAll('[data-v]').forEach((o) => o.setAttribute('aria-pressed', +o.dataset.v === +(i === 3 || i === 11))); faits(); regler(); taille(); }
$('corriger').onclick = () => { const x = frise[rangT()]; ouvrirDepot({ code: ici[4], commune: ici[0], date: x && { y: x.y, titre: x.e == null ? x.titre : EPOQUES[x.e][1] } }, 'correction'); };
$('dateP').onclick = () => ouvrirDepot({ code: ici[4], commune: ici[0] }, 'date');
const jour = (n, sec) => { epoque = n ? 7 : 6; decor.aller(epoque, sec); document.body.classList.toggle('nuit', !!n); nommerB($('bascule'), n ? 'Revenir au jour' : 'Faire tomber la nuit'); soir = 1e9; regler(); };
$('bascule').onclick = () => jour(epoque === 6);
function entrer(v) {
  if (mode !== 'france') return; mode = 'passage'; ici = v; fiche = null; repere = null; proposees = []; souvenirsV = []; tracer(); (v[5] ? Promise.resolve(null) : charger(v[4])).then((f) => { if (ici !== v) return; fiche = f; tracer(); if (mode === 'village') { faits(); taille(); } });
  if (actif) publies(v[4]).then((P) => { if (ici !== v) return; proposees = P.filter((p) => p.annee != null).map((p) => ({ y: p.annee, s: decorDe(p.annee), imgs: (p.images || []).filter((i) => /^[0-9a-f-]{36}\/[1-4]\.jpg$/.test(i)), titre: p.titre || 'Une date du village', recit: p.texte, src: [p.source, p.signature && `proposé par ${p.signature}`].filter(Boolean).join(', ') || 'Proposé par un habitant' })); souvenirsV = P.filter((p) => p.annee == null && !p.personne_ref); tracer(); if (mode === 'village') { faits(); taille(); } }); { const R = REPERES[v[4]], d = R?.decors; decor.prete?.(d ? intention === 1 ? d[3] : R.L[0].s : intention === 1 ? 3 : 0); }  $('nom').blur(); $('voile').classList.add('on');
  setTimeout(() => { mode = 'village'; $('lieu').textContent = v[0]; if (v[5]) $('lieu').append(Object.assign(document.createElement('small'), { textContent: ` aujourd'hui ${v[5][0]}` })); document.body.classList.add('dedans');  scrollTo(0, 0); $('village').hidden = false; intention === 1 ? choisirEpoque(3, true) : aller(frise[0], true); taille(); $('voile').classList.remove('on'); }, 800);
}
function accueil(m) {
  if (mode === 'passage') return; for (const d of document.querySelectorAll('dialog[open]')) d.close();
  if (mode === 'france') { scrollTo({ top: 0, behavior: 'smooth' }); if (epoque === 7 && m === undefined) jour(0); return; }
  mode = 'passage'; clearTimeout(tombee); $('voile').classList.add('on');
  setTimeout(() => { mode = 'france'; $('village').hidden = true; document.body.classList.remove('dedans'); decor.bas = 0; scrollTo(0, 0); taille(); jour(0, true); if (m !== undefined) viser(m); $('voile').classList.remove('on'); }, 800);
}
$('retour').onclick = $('marque').onclick = () => accueil();
document.querySelectorAll('[data-v]').forEach((o) => o.onclick = () => { const m = +o.dataset.v; if (mode !== 'village') return; if (m === 2) return accueil(2); choisirEpoque(m ? 3 : 0); });
const AVIS = 'Pour l\'instant : 11 836 morts des guerres liés à l\'Aude.';
const MODES = [['Nom d\'un village ou d\'une ville', 'Entrer'], ['Nom de la commune à honorer', 'Se recueillir'], ['Nom d\'un soldat, d\'un déporté, ou d\'un camp', 'Rechercher']];
function viser(i) { intention = i; document.querySelectorAll('[data-m]').forEach((o) => o.setAttribute('aria-pressed', +o.dataset.m === i)); $('nom').placeholder = MODES[i][0]; $('nom').setAttribute('aria-label', MODES[i][0]); $('aller').textContent = MODES[i][1]; $('nom').value = ''; $('choix').textContent = i === 2 ? AVIS : ''; }
document.querySelectorAll('[data-m]').forEach((o) => o.onclick = () => { const m = +o.dataset.m; viser(m); if (mode === 'france') $('nom').focus({ preventScroll: true }); }); viser(0);
const net = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-' ]+/g, ' ').trim(), noms = villes.map((x) => net(x[0])), combien = {}; noms.forEach((n) => combien[n] = (combien[n] || 0) + 1);
const depart = (v) => v[4].startsWith('97') ? v[4].slice(0, 3) : v[4].slice(0, 2), titre = (v) => v[5] ? `${v[0]} (${depart(v[5])}), ancienne commune, aujourd'hui ${v[5][0]}` : combien[net(v[0])] > 1 ? `${v[0]} (${depart(v)})` : v[0];
// Les anciennes communes réunies à une autre depuis 1943 : [nom, lon, lat, 0, code, commune actuelle]. Chargées à part, après l'accueil.
let anciennes = [], nomsA = []; const mere = (v) => v?.[5] || v;
fetch('./anciennes.json?v=01011100').then((r) => { if (!r.ok) throw 0; return r.json(); }).then((L) => {
  const C = new Map(villes.map((v) => [v[4], v])); anciennes = L.map(([n, c, m = c]) => { const v = C.get(m); return v && [n, v[1], v[2], 0, c, v]; }).filter(Boolean); nomsA = anciennes.map((v) => net(v[0]));
  if (mode === 'france' && intention !== 2 && $('nom').value.trim()) $('nom').oninput({ target: $('nom') });
  const c = new URLSearchParams(location.search).get('commune'), v = c && !C.has(c) && anciennes.find((x) => x[4] === c); if (v) entrer(v);
}).catch(() => {});
function trouver(q, actuelles) { const m = q.match(/\((\w+)\)\s*$/); q = net(q.replace(/\(.*$/, '')); if (!q) return []; const e = [], d = [], c = []; const voir = (V) => (n, i) => { const v = V[i]; if (m && depart(mere(v)) !== m[1].toUpperCase()) return; if (n === q) e.push(v); else if (n.startsWith(q)) d.push(v); else if (n.includes(q)) c.push(v); }; noms.forEach(voir(villes)); if (actuelles !== true) nomsA.forEach(voir(anciennes)); return [...e.slice(0, 12), ...d, ...c].slice(0, Math.max(5, Math.min(12, e.length))); }
const montrer = (L, ou = $('choix'), vide) => { ou.textContent = vide ? 'Aucune commune de ce nom.' : ''; L.forEach((x) => { const o = document.createElement('button'); o.type = 'button'; o.textContent = titre(x); o.onclick = () => entrer(x); ou.append(o); }); };
$('nom').oninput = (e) => { if (intention === 2) return chercherNom(e.target.value); const L = trouver(e.target.value); attente++; if (!L.length && e.target.value.trim().length > 2) return chercherNom(e.target.value); montrer(L); };
$('forme').onsubmit = (e) => { e.preventDefault(); if (intention === 2) return chercherNom($('nom').value); const L = trouver($('nom').value); L.length ? entrer(L[0]) : chercherNom($('nom').value); };
$('hasard').onclick = () => entrer(villes[60 + Math.floor(Math.random() * (NV - 60))]);
carte.onclick = (e) => { const B = carte.getBoundingClientRect(), x = (e.clientX - B.left) / B.width * CT, y = (e.clientY - B.top) / B.height * CT, d = []; for (let i = 0; i < NV; i++) { const k = Math.hypot(MX(villes[i][1]) - x, MY(villes[i][2]) - y); if (k < 45) d.push([k, i]); } d.sort((a, b) => a[0] - b[0]); Object.assign($('repere').style, { left: x / CT * 100 + '%', top: y / CT * 100 + '%', opacity: 1 }); $('ici').textContent = d.length ? 'Près de votre clic :' : 'Aucune commune ici. Cliquez plus près d\'un point.'; montrer(d.slice(0, 5).map((k) => villes[k[1]]), $('choix2')); };
const ouvrirPhoto = preparerPhoto(villes, (q) => trouver(q, true)); $('ph-ouvrir').onclick = () => ouvrirPhoto(); $('ph-ouvrir2').onclick = () => ouvrirPhoto(mere(ici)[0]);
$('pause').onclick = $('pause0').onclick = () => { fige = !fige; majPause(); }; const majPause = () => { for (const b of [$('pause'), $('pause0')]) { nommerB(b, fige ? 'Animer' : 'Figer'); b.setAttribute('aria-pressed', fige); } }; majPause();
document.querySelectorAll('[data-d]').forEach((b) => b.onclick = () => $(b.dataset.d).showModal()); document.querySelectorAll('[data-x]').forEach((b) => b.onclick = () => b.closest('dialog').close());

// ---------- son, fabriqué sur place : vent, feu, glas
let ac, vent, son = false;
function regler() { if (!ac) return; const on = son && (mode === 'village' || epoque > 5), t = ac.currentTime; vent.gain.setTargetAtTime(on ? [0.10, 0.12, 0.06, 0.03, 0.05, 0.11, 0.09, 0.10][epoque] ?? 0.04 : 0, t, 1); }
function glas() { if (!ac || !son) return; const t = ac.currentTime + 0.05; [[98, 0.7, 10], [196, 1, 8], [235, 0.55, 6], [294, 0.3, 5], [392, 0.4, 3.6], [523, 0.16, 2.4], [659, 0.1, 1.6], [1046, 0.05, 0.7]].forEach(([f, g, d]) => { const o = ac.createOscillator(), k = ac.createGain(); o.frequency.value = f; k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g * 0.16, t + 0.012); k.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(k).connect(ac.destination); o.start(t); o.stop(t + d); }); }
$('son0').onclick = $('son').onclick = () => {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)(); const B = ac.createBuffer(1, ac.sampleRate * 5, ac.sampleRate), d = B.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * 0.985 + (Math.random() * 2 - 1) * 0.09; d[i] = l; }
      const s = ac.createBufferSource(); s.buffer = B; s.loop = true; filtre = ac.createBiquadFilter(); filtre.type = 'bandpass'; filtre.Q.value = 0.5; filtre.frequency.value = 380; vent = ac.createGain(); vent.gain.value = 0; s.connect(filtre).connect(vent).connect(ac.destination); s.start();
    }
    ac.resume(); son = !son; for (const b of [$('son'), $('son0')]) { nommerB(b, son ? 'Couper le son' : 'Son'); b.setAttribute('aria-pressed', son); } regler();
  } catch (e) { $('son').hidden = true; }
};

// ---------- recueillement : un coup de glas, un nom, le silence. Noms fictifs en attendant les relevés.
const GUERRES = [
  ['1870', [['Baptiste Roumégas', 'Garde mobile, 23 ans', 'Mort de maladie à l\'hôpital, janvier 1871']]],
  ['1914-1918', [['Émile Castagnol', 'Soldat d\'infanterie, 21 ans', 'Tué à l\'ennemi en Lorraine, août 1914'], ['Joseph Vidalenc', 'Laboureur, 34 ans', 'Disparu à Verdun, juin 1916'], ['Marius Peyrolade', 'Instituteur, 28 ans', 'Mort de ses blessures, avril 1917'], ['Amadou Sankharé', 'Tirailleur sénégalais, environ 22 ans', 'Tué au Chemin des Dames, avril 1917']]],
  ['1939-1945', [['Lucien Fabrègoule', 'Soldat, 26 ans', 'Tué dans les Ardennes, mai 1940'], ['Jeanne Escoubeyrol', 'Résistante, agent de liaison, 24 ans', 'Déportée, morte en février 1945'], ['Samuel Rozenkier', 'Enfant caché puis arrêté, 9 ans', 'Déporté et assassiné, été 1944'], ['André Montarnal', 'Maquisard, 19 ans', 'Fusillé, juin 1944'], ['Marguerite Soulayrac', 'Victime civile, 61 ans', 'Morte sous un bombardement, août 1944']]],
  ['Indochine', [['Robert Delcausse', 'Parachutiste, 22 ans', 'Mort en captivité, 1954']]],
  ['Algérie, Maroc, Tunisie', [['Michel Tarrisse', 'Appelé du contingent, 20 ans', 'Tué dans les Aurès, 1957']]],
  ['Depuis 1962', [['Un nom, avec l\'accord de sa famille', '', 'Cette page ne s\'ouvrira qu\'à la demande des proches.']]],
];
let guerre = 1, rang = 0, suite = 0, vrais = null, lieuR = null; // vrais : noms réels du village, par guerre ; null = exemple fictif
const ATTENTE = [['À écrire avec les familles', '', 'Les noms de ce conflit seront ajoutés avec l\'accord des proches.', '', '']], VIDE = [['Aucun nom retrouvé', '', 'Un nom manque ? Les photos de monuments aideront à le retrouver.', '', '']];
const nomC = (c) => villes.find((v) => v[4] === c)?.[0] || '', liste = (g = guerre) => vrais ? vrais[g] || VIDE : GUERRES[g][1];
$('guerres').innerHTML = GUERRES.map((g) => `<button type="button">${g[0]}</button>`).join('');
function nommer(sonner = true) {
  const L = liste(), b = L[rang], n = b.cle ? ficheDe(b, $('pTout').getAttribute('aria-pressed') === 'true' && !$('portee').hidden ? '' : lieuR[4], nomC) : b, f = $('fiche'); f.classList.remove('la'); clearTimeout(suite); if (sonner) glas();
  setTimeout(() => { if (liste()[rang] !== b) return; $('qui').textContent = n[0]; $('quoi').textContent = n[1]; $('sort').textContent = n[2]; $('lien').textContent = n[3] || ''; $('tags').replaceChildren(...(n[5] || []).map((x) => Object.assign(document.createElement('span'), { textContent: x }))); $('voirF').hidden = !n[4]; temoigner(b); if (n[4]) $('voirF').href = n[4]; $('rang').textContent = b.cle || !vrais ? `${rang + 1} sur ${L.length}` : ''; f.classList.add('la'); }, sonner && !fige ? 900 : 60);
  $('suivant').hidden = L.length < 2; $('tous').hidden = !vrais || L.length < 2; $('suivant').textContent = rang < L.length - 1 ? 'Nom suivant' : 'Reprendre au premier';
}
const situer = (t) => { const n = net(t), L = n ? villes.filter((v) => net(v[0]) === n) : []; if (L.length) return L.length === 1 ? L[0] : null; const A = n ? anciennes.filter((v, i) => nomsA[i] === n) : []; return A.length === 1 ? A[0] : null; };
$('savoir1').onclick = () => ouvrirDepot({ situer }); $('savoir2').onclick = () => ouvrirDepot({ code: ici[4], commune: ici[0] });
// souvenirs publiés sur la personne, et bouton pour en déposer un
function temoigner(b) {
  $('souvenirs').replaceChildren(); $('savoir').hidden = !vrais; if (!actif || !b.cle) return; const c = b[11] || b[12];
  Promise.all([...new Set([b[11], b[12]].filter(Boolean))].map(publies)).then((L) => { if (liste()[rang] === b) montrerPublies(L.flat().filter((p) => p.personne_ref === refDe(b)), $('souvenirs')); });
}
const refDe = (b) => b[13] || `${b[0]}|${b[1]}|${b[4]}`.slice(0, 60);
$('savoir').onclick = (e) => { const g = e.target.dataset.g; if (!g) return; clearTimeout(suite); const b = liste()[rang], c = b.cle ? b[12] || b[11] : lieuR[4]; ouvrirDepot({ code: c, commune: nomC(c), ref: b.cle ? refDe(b) : null, personne: b.cle ? nomDe(b) : null }, g); };
const choisirGuerre = (i, r = 0) => { guerre = i; rang = r; $('compte').textContent = vrais?.[i]?.[0]?.cle ? compte(vrais[i], lieuR[4], ['', 'en 14-18', 'en 39-45', 'en Indochine'][i]) : ''; voirListe(false); [...$('guerres').children].forEach((b, k) => { b.setAttribute('aria-pressed', k === i); if (k === i) b.scrollIntoView({ inline: 'center', block: 'nearest' }); }); nommer(); };
function voirListe(on) {
  $('liste').hidden = !on; $('fiche').hidden = on; $('tous').textContent = on ? 'Revenir au nom' : 'Voir la liste'; if (!on) return; clearTimeout(suite);
  const u = $('listeN'); u.replaceChildren(); liste().map((x, k) => [x, k]).sort((p, q) => (p[0][0] + ' ' + p[0][1]).localeCompare(q[0][0] + ' ' + q[0][1], 'fr')).forEach(([x, k]) => { const l = document.createElement('li'), b = document.createElement('button'), an = age(x); b.type = 'button'; b.append(Object.assign(document.createElement('strong'), { textContent: `${x[0]} ${x[1]}` }), Object.assign(document.createElement('span'), { textContent: [!$('portee').hidden && $('pTout').getAttribute('aria-pressed') === 'true' ? nomC(x[12] || x[11]) : x[12] === lieuR[4] && `né${x[14] ? 'e' : ''} ici`, an != null && `${an} ans`, x[6].slice(0, 4)].filter(Boolean).join(', ') })); b.onclick = () => { rang = k; voirListe(false); nommer(); }; l.append(b); u.append(l); });
}
$('tous').onclick = () => voirListe($('liste').hidden);
[...$('guerres').children].forEach((b, i) => b.onclick = () => choisirGuerre(i));
$('suivant').onclick = () => { voirListe(false); rang = (rang + 1) % liste().length; nommer(); };
async function ouvrirNoms(v, L, qui) {
  let P = null; if (connu(v?.[4])) { $('lire').disabled = true; try { P = await chargerNoms(v[4]); } catch { $('lire').disabled = false; $('recit').textContent = 'Les noms n\'ont pas pu être chargés. Vérifiez la connexion et réessayez.'; return; } $('lire').disabled = false; }
  lieuR = v; vrais = P && { 1: null, 2: null, 3: null, 4: ATTENTE, 5: ATTENTE }; if (P) for (const g of [1, 2, 3]) { const l = duVillage(P, v[4], g); vrais[g] = l.length ? l : null; }
  $('titreR').textContent = P ? v[0] + (ici?.[5] === v ? ` (avec ${ici[0]})` : '') : 'Village d\'exemple'; $('fictif').hidden = !!P; $('source').hidden = !P;
  const M = P ? (qui ? [1, 2, 3].filter((g) => vrais[g]) : L.filter((g) => g !== 0 && (g !== 3 || vrais[3]))) : L; [...$('guerres').children].forEach((b, k) => b.hidden = !M.includes(k)); $('recueil').showModal();
  if (qui) choisirGuerre(qui[2], vrais[qui[2]].indexOf(qui)); else choisirGuerre(M[0]);
}
$('lire').onclick = () => ouvrirNoms(mere(ici), LUS[epoque] || [1]);
// ---------- 1944 : déportés, fusillés, emmenés ; la commune, puis tout le département
let portee = null;
const RIEN = [['Aucun nom retrouvé ici', '', 'Cela ne veut pas dire que personne n\'a été emmené. Regardez aussi toute l\'Aude.', '', '']];
function porter(tout) {
  const E = portee, L = tout ? E : E.filter((x) => x[11] === lieuR[4] || x[12] === lieuR[4]); $('pIci').setAttribute('aria-pressed', !tout); $('pTout').setAttribute('aria-pressed', tout);
  vrais = { 2: L.length ? L : RIEN }; choisirGuerre(2); $('compte').textContent = `Morts en déportation, fusillés, travailleurs morts en Allemagne : ${tout ? `${E.length} personnes liées à l'Aude` : L.length ? `${L.length} personne${L.length > 1 ? 's' : ''} liée${L.length > 1 ? 's' : ''} à la commune` : 'personne de la commune pour l\'instant'}. Cette liste est incomplète.`;
}
$('emmenes').onclick = async () => {
  const v = mere(ici), b = $('emmenes'); b.disabled = true; try { portee = emmenes(await chargerNoms(v[4])); } catch { $('recit').textContent = 'Les noms n\'ont pas pu être chargés. Vérifiez la connexion et réessayez.'; return; } finally { b.disabled = false; }
  lieuR = v; $('titreR').textContent = 'Emmenés, déportés, fusillés'; $('fictif').hidden = true; $('source').hidden = false; $('guerres').hidden = true; $('portee').hidden = false; $('pIci').textContent = v[0]; $('recueil').showModal(); porter(false);
};
$('pIci').onclick = () => porter(false); $('pTout').onclick = () => porter(true);
// ---------- « Un disparu » : chercher une personne par son nom
let attente = 0;
async function chercherNom(q) {
  const n = ++attente, m = intention, ou = $('choix'); if (netN(q).length < 3) { ou.textContent = m === 2 ? AVIS : q.trim() ? 'Aucune commune de ce nom.' : ''; return; } let P; ou.textContent = 'Recherche…'; try { P = await chargerNoms('11'); } catch { ou.textContent = 'La liste n\'a pas pu être chargée. Vérifiez la connexion.'; return; } if (n !== attente || intention !== m) return;
  const L = chercher(P, q); ou.textContent = L.length ? '' : m === 2 ? 'Personne de ce nom dans l\'Aude pour l\'instant.' : 'Aucune commune de ce nom, et personne de ce nom dans l\'Aude pour l\'instant.'; if (!L.length) { const o = document.createElement('button'); o.type = 'button'; o.textContent = 'Décrire la personne que je cherche'; o.onclick = () => ouvrirDepot({ situer }, 'recherche'); ou.append(o); } L.slice(0, 6).forEach((x) => { const c = x[11] || x[12], o = document.createElement('button'); o.type = 'button'; o.textContent = `${nomDe(x)}, ${[x[6] && `mort${x[14] ? 'e' : ''} en ${x[6].slice(0, 4)}`, nomC(c)].filter(Boolean).join(', ')}`; o.onclick = () => ouvrirNoms(villes.find((v) => v[4] === c), [x[2]], x); ou.append(o); });
  if (L.length > 6) ou.append(Object.assign(document.createElement('span'), { textContent: `et ${L.length - 6} autre${L.length > 7 ? 's' : ''}. Précisez la recherche.` }));
}
$('fermer').onclick = () => $('recueil').close();
$('cloche').onclick = () => { $('son').click(); $('cloche').textContent = son ? 'Couper la cloche' : 'Entendre la cloche'; if (son) glas(); };
$('recueil').addEventListener('close', () => { clearTimeout(suite); $('guerres').hidden = false; $('portee').hidden = true; });

// ---------- boucle
let avant = performance.now(), lent = 0, vu = 0, album = true; // album : la page d'ouverture est encore à l'écran
function image(dt) { const d = fige ? 0 : dt; T.value += d; px.u += (px.x - px.u) * 0.04; px.v += (px.y - px.v) * 0.04; if (mode === 'france' && scrollY < 80 && (soir -= d) < 0 && document.activeElement !== $('nom')) jour(1); decor.image(fige ? 1e-6 : dt, fige ? 0 : px.u, fige ? 0 : px.v); if (filtre && son) filtre.frequency.value = 330 + 170 * Math.sin(T.value * 0.4) * Math.sin(T.value * 0.17); }
// Si l'appareil peine, on affiche moins d'images par seconde avant de toucher à la netteté, qui ne descend jamais sous 1.
let saut = 1, tour = 0, cumul = 0; const net1 = Math.min(1, devicePixelRatio);
function boucle(n) {
  requestAnimationFrame(boucle); const brut = n - avant; avant = n; if (scrollY > innerHeight * 1.1 || document.hidden) return; cumul += brut; if (++tour % saut) return;
  image(Math.min(0.1, cumul / 1000)); lent = lent * 0.95 + cumul / saut * 0.05; cumul = 0; if (album) { vu = lent = 0; return; } // l'ouverture coûte cher : on ne juge pas l'appareil pendant ce temps
  if (++vu > 45 && lent > 24) { if (qual > 1.35) qual = 1.35; else if (saut < 2) saut = 2; else if (qual > net1) qual = Math.max(net1, qual * 0.85); else if (saut < 3) saut = 3; else return; taille(); vu = 0; lent = 0; }
}
image(0.016);
// arrivée directe dans un village, depuis le QR code d'une affiche : ?commune=11259
const venu = villes.find((v) => v[4] === new URLSearchParams(location.search).get('commune')); if (venu) entrer(venu);
setTimeout(() => window.ouvrirAlbum(() => { album = false; }), venu ? 900 : 0); // dans un village, on attend que le voile soit levé
window.__essai = { image, entrer, trouver, choisirEpoque, jour }; requestAnimationFrame(boucle);
