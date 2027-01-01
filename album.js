// « On ouvre l'album » : une page de vieux papier couvre l'écran pendant le chargement, puis se déchire de haut en bas.
// Script simple, lu avant app.js, pour que la page soit là tout de suite. app.js appelle ouvrirAlbum() quand le village est prêt.
(() => {
  const boite = document.getElementById('attente'), toile = document.createElement('canvas'), c = toile.getContext('2d');
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, ne = performance.now();
  let L, H, R, page, gauche, droite, bord, etat = 0; // etat : 0 attente, 1 déchirure, 2 fini
  const feuille = (l, h, r = R) => { const t = document.createElement('canvas'); t.width = Math.ceil(l * r); t.height = Math.ceil(h * r); const x = t.getContext('2d'); x.scale(r, r); return [t, x]; };
  const hasard = (g) => () => (g = (g * 16807) % 2147483647) / 2147483647;
  const bruit = (g, pas) => { const a = hasard(g), V = Array.from({ length: 2000 }, a); return (y) => { const k = y / pas, i = Math.floor(k), f = k - i, s = f * f * (3 - 2 * f); return (V[i] + (V[i + 1] - V[i]) * s) * 2 - 1; }; };

  function dessiner() {
    L = innerWidth; H = innerHeight; R = Math.min(devicePixelRatio || 1, 1.5); toile.width = Math.ceil(L * R); toile.height = Math.ceil(H * R);
    let x; [page, x] = feuille(L, H); const a = hasard(7), m = Math.min(L, H);
    x.fillStyle = '#f1e7d2'; x.fillRect(0, 0, L, H);
    for (let i = 0; i < 26; i++) { const px = a() * L, py = a() * H, r = m * (0.12 + a() * 0.4), g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, i % 3 ? '#b98d4f12' : '#fffaf030'); g.addColorStop(1, i % 3 ? '#b98d4f00' : '#fffaf000'); x.fillStyle = g; x.fillRect(px - r, py - r, 2 * r, 2 * r); }
    x.lineWidth = 0.6; for (let i = 0; i < L * H / 1500; i++) { const px = a() * L, py = a() * H, t = a() * 6.3; x.strokeStyle = a() < 0.5 ? '#7d5a3720' : '#ffffff50'; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(t) * 7, py + Math.sin(t) * 7); x.stroke(); }
    let g = x.createRadialGradient(L / 2, H / 2, m * 0.35, L / 2, H / 2, Math.hypot(L, H) * 0.56); g.addColorStop(0, '#8a5f2c00'); g.addColorStop(1, '#8a5f2c48'); x.fillStyle = g; x.fillRect(0, 0, L, H);
    const pli = Math.min(90, L * 0.13); g = x.createLinearGradient(0, 0, pli, 0); g.addColorStop(0, '#3a2412a0'); g.addColorStop(0.25, '#3a241248'); g.addColorStop(1, '#3a241200'); x.fillStyle = g; x.fillRect(0, 0, pli, H); // le creux de la reliure
    const e = Math.max(16, m * 0.045), d = Math.max(pli * 0.55, e); x.strokeStyle = '#7d5a37a0'; x.lineWidth = 1.5; x.strokeRect(d, e, L - d - e, H - 2 * e); x.lineWidth = 0.7; x.strokeRect(d + 6, e + 6, L - d - e - 12, H - 2 * e - 12);
    const mx = (d + L - e) / 2, my = H / 2, f = '"Cormorant Garamond",Georgia,serif', libre = L - d - e - 48; let t = 68; x.textAlign = 'center'; x.fillStyle = '#33241a';
    x.font = `700 ${t}px ${f}`; t = Math.min(t, t * libre / x.measureText('Les âges du village').width); x.font = `700 ${t}px ${f}`; x.fillText('Les âges du village', mx, my - 14);
    x.strokeStyle = '#7d5a37'; x.lineWidth = 1; x.beginPath(); x.moveTo(mx - 80, my + 14); x.lineTo(mx - 12, my + 14); x.moveTo(mx + 12, my + 14); x.lineTo(mx + 80, my + 14); x.stroke(); x.save(); x.translate(mx, my + 14); x.rotate(Math.PI / 4); x.fillStyle = '#7d5a37'; x.fillRect(-4, -4, 8, 8); x.restore();
    x.fillStyle = '#33241a'; x.font = `italic 600 25px ${f}`; x.fillText('On ouvre l\'album…', mx, my + 54);
    peindre(0);
  }
  function couper() { // les deux morceaux, avec le blanc du papier qui apparaît le long de la déchirure
    const g = Date.now() % 9973 + 1, A = bruit(g, 150), B = bruit(g + 1, 34), C = bruit(g + 2, 8), D = bruit(g + 3, 2.5), E = bruit(g + 4, 21), F = bruit(g + 5, 5), am = Math.min(46, L * 0.07);
    bord = (y) => L * (0.55 - 0.1 * y / H) + A(y) * am + B(y) * am * 0.3 + C(y) * 3.5 + D(y) * 1.3;
    const levre = (y) => 7 + E(y) * 4 + F(y) * 2, mince = (y) => 2.5 + F(y + 900) * 1.5;
    const morceau = (cote) => { const [t, x] = feuille(L, H), tracer = (f) => { x.beginPath(); x.moveTo(cote * L, 0); for (let y = 0; y <= H + 1; y++) x.lineTo(f(y), y); x.lineTo(cote * L, H + 1); x.closePath(); };
      tracer(cote ? bord : (y) => bord(y) + levre(y)); x.fillStyle = '#fffaf0'; x.fill(); x.lineWidth = 0.8; x.strokeStyle = '#a5835a90'; x.stroke(); tracer(cote ? (y) => bord(y) + mince(y) : bord); x.clip(); x.drawImage(page, 0, 0, L, H); return t; };
    gauche = morceau(0); droite = morceau(1);
  }
  let ombre; { let x; [ombre, x] = feuille(64, 1, 1); const g = x.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, '#1d120a'); g.addColorStop(0.35, '#1d120a60'); g.addColorStop(1, '#1d120a00'); x.fillStyle = g; x.fillRect(0, 0, 64, 1); }
  const doux = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const DUREE = 1.9;
  function peindre(s) { // s : secondes depuis le début de la déchirure
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, toile.width, toile.height); if (!s) { c.drawImage(page, 0, 0); return; }
    const front = H * (0.4 * doux(s / 0.38) + 0.75 * doux((s - 0.46) / 0.5)), fuite = Math.max(0, (s - 0.86) / (DUREE - 0.86)), loin = fuite * fuite * (L * 0.72 + 90), pas = Math.max(2, Math.round(3 * R)); // deux coups de main, puis les morceaux s'écartent
    for (let Y = 0; Y < toile.height; Y += pas) {
      const y = Y / R, h = Math.min(pas, toile.height - Y), v = (front - y) / H; if (v <= 0) { c.globalAlpha = 1; c.drawImage(page, 0, Y, toile.width, toile.height - Y, 0, Y, toile.width, toile.height - Y); break; }
      const k = L * 0.1 * Math.pow(v, 1.5) + loin * (1 + 0.35 * (1 - y / H)), ec = Math.round(k * R), b = bord(y) * R, la = 64 * R, o = Math.min(1, k / 26);
      c.globalAlpha = 0.5 * o; c.drawImage(ombre, b - ec, Y, la, h); c.save(); c.translate(b + ec, 0); c.scale(-1, 1); c.drawImage(ombre, 0, Y, la, h); c.restore();
      c.globalAlpha = 1; c.drawImage(gauche, 0, Y, toile.width, h, -ec, Y, toile.width, h); c.drawImage(droite, 0, Y, toile.width, h, ec, Y, toile.width, h);
      c.globalAlpha = 0.2 * o; c.drawImage(ombre, b + ec + 4 * R, Y, la, h); c.save(); c.translate(b - ec, 0); c.scale(-1, 1); c.drawImage(ombre, 0, Y, la, h); c.restore(); // le papier se courbe près du bord
    }
    c.globalAlpha = 1;
  }
  const finir = (suite) => { if (etat === 2) return; etat = 2; boite.remove(); removeEventListener('resize', dessiner); page = gauche = droite = null; suite?.(); };
  if (!calme && c) { boite.append(toile); boite.classList.add('album'); addEventListener('resize', dessiner); dessiner(); document.fonts?.load('700 40px "Cormorant Garamond"').then(() => document.fonts.load('italic 600 25px "Cormorant Garamond"')).then(() => { if (!etat) dessiner(); }).catch(() => {}); }
  window.ouvrirAlbum = (suite) => {
    if (calme || !c) { boite.style.opacity = 0; setTimeout(finir, 900, suite); return; } // animations réduites : simple fondu
    setTimeout(() => { // on laisse au moins le temps de lire la page
      removeEventListener('resize', dessiner); etat = 1; couper(); boite.classList.add('dechire'); let s = 0, avant = 0;
      const pas = (n) => { if (etat === 2) return; if (avant) s += Math.min(0.05, (n - avant) / 1000); avant = n; if (s >= DUREE) return finir(suite); peindre(s || 0.001); requestAnimationFrame(pas); };
      requestAnimationFrame(pas); setTimeout(finir, 6000, suite); // garde-fou : rien ne doit rester devant le site
    }, Math.max(0, 900 - (performance.now() - ne)));
  };
  window.__album = { peindre, couper, DUREE };
})();
