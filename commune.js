// La fiche d'une commune : population et monuments, département par département.
const $ = (i) => document.getElementById(i), DEPS = ['11', '31'], charges = {}, nb = (n) => n.toLocaleString('fr-FR');
const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; };
export const charger = (code) => { const d = (code || '').slice(0, 2); return DEPS.includes(d) ? (charges[d] ??= fetch(`./dep-${d}.json`).then((r) => { if (!r.ok) throw 0; return r.json(); }).catch(() => { charges[d] = null; return {}; })).then((j) => j[code] || null) : Promise.resolve(null); };
const en = (f, a) => f.p.find((q) => q[0] === a)?.[1], hab = (n) => `${nb(n)} habitant${n > 1 ? 's' : ''}`;

// Une phrase vraie pour chaque époque, seulement quand la source le permet.
export function phrase(f, i) {
  if (i < 2) {
    const [s, an] = [[13, 1350], [17, 1789]][i], L = f.m.filter((m) => m[2] <= s);
    return L.length ? `Un lieu protégé plus ancien que ${an} : ${L[0][0]}${L.length > 1 ? `, et ${L.length - 1} autre${L.length > 2 ? 's' : ''}` : ''}.` : '';
  }
  if (i === 11) { const n = en(f, 1954), v = en(f, 1936); return n == null ? '' : `${hab(n)} en 1954${v != null ? `, contre ${nb(v)} en 1936` : ''}.`; }
  if (i === 13) { const n = en(f, 1936), v = en(f, 1921); return n == null ? '' : `${hab(n)} en 1936${v != null ? `, contre ${nb(v)} en 1921` : ''}.`; }
  if (i === 4) { const n = en(f, 1936); return n == null ? '' : `Au dernier recensement, en 1936 : ${hab(n)}.`; }
  const a = [1911, 1921, 1936, 2025][i - 2], n = en(f, a), v = en(f, 1911); if (n == null) return '';
  return i === 3 && v != null ? `${hab(n)} en 1921, contre ${nb(v)} en 1911.` : `${hab(n)} en ${a}.`;
}

const N = 'http://www.w3.org/2000/svg', sv = (t, a, x) => { const e = document.createElementNS(N, t); for (const k in a) e.setAttribute(k, a[k]); if (x != null) e.textContent = x; return e; };
function courbe(p) {
  const boite = el('div', null, 'courbe'), bulle = el('p', null, 'bulle'), W = Math.min(720, Math.max(300, $('fiche-c').clientWidth - 40)), H = 250, g = 52, d = 14, h = 14, b = 30, max = Math.max(...p.map((q) => q[1]));
  let pas = 10 ** Math.floor(Math.log10(max || 1)); while (max / pas > 4) pas *= max / pas > 8 ? 5 : 2; while (max / pas < 2 && pas > 1) pas /= 2; pas = Math.max(1, Math.round(pas)); const haut = Math.ceil(max / pas) * pas || 1;
  const x = (a) => g + (a - 1876) / (2025 - 1876) * (W - g - d), y = (n) => H - b - n / haut * (H - h - b), s = sv('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Population de ${p[0][0]} à ${p.at(-1)[0]}. Le détail est dans le tableau.` });
  for (const [u, v] of [[1914, 1918], [1939, 1945]]) s.append(sv('rect', { x: x(u), y: h, width: x(v) - x(u), height: H - h - b, class: 'gu' }));
  for (let n = 0; n <= haut; n += pas) s.append(sv('line', { x1: g, x2: W - d, y1: y(n), y2: y(n), class: 'gr' }), sv('text', { x: g - 8, y: y(n) + 5, 'text-anchor': 'end' }, nb(n)));
  for (const a of W < 480 ? [1876, 1916, 1942, 1980, 2025] : [1876, 1900, 1916, 1942, 1960, 1980, 2000, 2025]) s.append(sv('text', { x: x(a), y: H - 8, 'text-anchor': a === 2025 ? 'end' : a === 1876 ? 'start' : 'middle' }, a === 1916 ? '14-18' : a === 1942 ? '39-45' : a));
  s.append(sv('path', { d: p.map((q, i) => `${i ? 'L' : 'M'}${x(q[0]).toFixed(1)} ${y(q[1]).toFixed(1)}`).join(''), class: 'li' }));
  const fil = sv('line', { y1: h, y2: H - b, class: 'fil' }), pt = sv('circle', { r: 5, class: 'pt' }); s.append(fil, pt);
  const voir = (q) => { fil.setAttribute('x1', x(q[0])); fil.setAttribute('x2', x(q[0])); pt.setAttribute('cx', x(q[0])); pt.setAttribute('cy', y(q[1])); bulle.textContent = `${q[0]} : ${hab(q[1])}`; };
  s.addEventListener('pointermove', (e) => { const B = s.getBoundingClientRect(), a = (e.clientX - B.left) / B.width * W; voir(p.reduce((m, q) => Math.abs(x(q[0]) - a) < Math.abs(x(m[0]) - a) ? q : m)); });
  voir(p.at(-1)); boite.append(bulle, s); return boite;
}

export function ouvrirFiche(v, f) {
  const c = $('fc-corps'); c.replaceChildren(); $('t-fc').textContent = v[0]; $('fiche-c').showModal(); $('fiche-c').scrollTop = 0;
  if (f.p.length > 1) {
    const m = f.p.reduce((a, q) => q[1] > a[1] ? q : a), t = el('table'), r = el('details');
    c.append(el('h3', 'La population'), el('p', `Le plus d'habitants : ${nb(m[1])}, au recensement de ${m[0]}. Touchez la courbe pour lire une année.`), courbe(f.p));
    const tb = el('tbody'); for (const q of f.p) { const l = el('tr'); l.append(el('td', q[0]), el('td', nb(q[1]))); tb.append(l); } const th = el('tr'); for (const k of ['Année', 'Habitants']) { const h = el('th', k); h.scope = 'col'; th.append(h); } const te = el('thead'); te.append(th); t.append(te, tb); r.append(el('summary', 'Voir tous les recensements'), t); c.append(r);
  }
  if (f.m) c.append(el('h3', 'Les lieux protégés'));
  if (!f.m) ; else if (f.m.length) { const u = el('ul', null, 'lieux'); for (const m of f.m) { const l = el('li'), a = el('a', 'Fiche du ministère'); a.target = '_blank'; a.rel = 'noopener'; a.href = `https://www.pop.culture.gouv.fr/notice/merimee/${m[4]}`; l.append(el('strong', m[0]), el('span', m[1] || 'Date non précisée')); if (m[3]) l.append(el('p', m[3])); l.append(a); u.append(l); } c.append(u); }
  else c.append(el('p', 'Aucun monument historique n\'est recensé ici. L\'église, le lavoir, les vieilles rues : c\'est aux habitants de les raconter.'));
  const a = el('a', 'Comparer les cartes et les photos aériennes anciennes'); a.target = '_blank'; a.rel = 'noopener'; a.href = `https://remonterletemps.ign.fr/comparer?lon=${v[1]}&lat=${v[2]}&z=14`; const q = el('p'); q.append(a);
  c.append(el('h3', 'Vu du ciel'), q, el('p', 'Sur le site de l\'IGN, de la carte de Cassini à aujourd\'hui.'), el('small', 'Sources : Insee, recensements de 1876 à 2025, dans les limites communales de 2026. Ministère de la Culture, base Mérimée, copie de février 2024.'));
}
