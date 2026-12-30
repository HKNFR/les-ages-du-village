import qrcode from './qrcode.js';
const $ = (i) => document.getElementById(i), net = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-' ]+/g, ' ').trim();
const { villes } = await (await fetch('./france.json?v=12292152')).json(), dep = (v) => v[4].startsWith('97') ? v[4].slice(0, 3) : v[4].slice(0, 2);
function poser(v) {
  const u = new URL(`./?commune=${v[4]}`, location.href).href, q = qrcode(0, 'Q'); q.addData(u); q.make(); const n = q.getModuleCount(), m = 4; let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + m} ${y + m}h1v1h-1z`;
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); p.setAttribute('fill', '#000'); $('qr').setAttribute('viewBox', `0 0 ${n + 2 * m} ${n + 2 * m}`); $('qr').setAttribute('shape-rendering', 'crispEdges'); $('qr').setAttribute('aria-label', `QR code vers la page de ${v[0]}`); $('qr').replaceChildren(p);
  $('nomA').textContent = v[0]; $('adr').textContent = u.replace(/^https:\/\//, ''); $('feuille').hidden = $('imprimer').hidden = false; $('choix').textContent = ''; $('nom').value = v[0]; document.title = `Affiche ${v[0]}`; history.replaceState(null, '', `?commune=${v[4]}`);
}
$('nom').oninput = () => { const q = net($('nom').value), c = $('choix'); c.replaceChildren(); if (q.length < 2) return; const L = villes.filter((v) => net(v[0]).startsWith(q)).sort((a, b) => (net(b[0]) === q) - (net(a[0]) === q)).slice(0, 12); if (!L.length) c.textContent = 'Aucune commune de ce nom.'; for (const v of L) { const b = document.createElement('button'); b.type = 'button'; b.textContent = `${v[0]} (${dep(v)})`; b.onclick = () => poser(v); c.append(b); } };
$('imprimer').onclick = () => print();
const v = villes.find((x) => x[4] === new URLSearchParams(location.search).get('commune')); if (v) poser(v);
