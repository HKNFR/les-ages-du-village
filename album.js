// « On ouvre l'album » : des nuages couvrent l'écran pendant le chargement, puis s'écartent depuis le milieu et découvrent le village.
// Script simple, lu avant app.js, pour que les nuages soient là tout de suite. app.js appelle ouvrirAlbum() quand le village est prêt.
(() => {
  const boite = document.getElementById('attente'), toile = document.createElement('canvas'), c = toile.getContext('2d');
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, ne = performance.now(), DUREE = 2.8, N = 420;
  let L, H, R, D, nuages = [], etat = 0; // etat : 0 attente, 1 les nuages s'écartent, 2 fini
  const hasard = (g) => () => (g = (g * 16807) % 2147483647) / 2147483647, doux = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };

  // Un nuage, peint comme à l'aérographe : de grosses masses douces, puis des bosses de plus en plus petites, chacune avec son ombre en bas à droite et sa lumière en haut à gauche
  function coton(g) {
    const a = hasard(g), t = document.createElement('canvas'); t.width = N; t.height = N * 0.7; const x = t.getContext('2d'), h = t.height;
    const touche = (X, Y, r, coul, o) => { const k = x.createRadialGradient(X, Y, 0, X, Y, r); for (const [p, v] of [[0, 1], [0.35, 0.86], [0.65, 0.42], [0.85, 0.11], [1, 0]]) k.addColorStop(p, `rgba(${coul},${o * v})`); x.fillStyle = k; x.fillRect(X - r, Y - r, 2 * r, 2 * r); };
    const M = Array.from({ length: 9 }, (_, i) => { const u = (i - 4) / 4.4, r = N * (0.1 + 0.085 * (1 - u * u) + a() * 0.035); return [N * (0.5 + u * 0.33), h * 0.66 - r * (0.45 + a() * 0.55), r]; });
    for (const [X, Y, r] of M) touche(X, Y, r * 1.25, '222,214,200', 0.95); // la masse
    for (const [n, e, o] of [[26, 0.62, 0.5], [60, 0.38, 0.42], [50, 0.24, 0.22]]) for (let i = 0; i < n; i++) { const [X, Y, r] = M[Math.floor(a() * 9)], an = a() * 6.283, d = Math.sqrt(a()) * r * 0.95, q = r * e * (0.7 + a() * 0.6), px = X + Math.cos(an) * d, py = Y + Math.sin(an) * d * 0.9, haut = doux((h * 0.72 - py) / (h * 0.5)); touche(px + q * 0.3, py + q * 0.42, q, '176,168,158', o * 0.5); touche(px - q * 0.1, py - q * 0.14, q * 0.95, '255,252,244', o * (0.5 + 0.9 * haut)); }
    return t;
  }
  let cotons;
  function preparer() {
    L = innerWidth; H = innerHeight; R = Math.min(1, 900 / Math.max(L, H)); toile.width = Math.ceil(L * R); toile.height = Math.ceil(H * R); D = Math.hypot(L, H) / 2; // flou par nature : peu de points suffisent
    cotons ||= [11, 47, 83, 131].map(coton); const a = hasard(29), pas = Math.max(120, D / 5); nuages = [];
    for (let y = -pas / 2; y < H + pas; y += pas * 0.62) for (let x = -pas / 2; x < L + pas; x += pas) { const px = x + (a() - 0.5) * pas, py = y + (a() - 0.5) * pas * 0.7; nuages.push({ x: px, y: py, d: Math.hypot(px - L / 2, py - H / 2) / D, a: Math.atan2(py - H / 2, px - L / 2) + (a() - 0.5) * 0.5, t: pas * (1.9 + a() * 1.3), i: Math.floor(a() * 4), m: a() < 0.5 ? -1 : 1, v: 0.8 + a() * 0.5 }); }
    nuages.sort((p, q) => p.y - q.y); if (!etat) peindre(0, 0);
  }
  function peindre(s, flotte = s) { // s : secondes depuis le début de l'ouverture ; flotte : lente dérive pendant l'attente
    c.setTransform(R, 0, 0, R, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, L, H); c.fillStyle = '#d6cfc2'; c.fillRect(0, 0, L, H);
    if (s > 0) { const r = D * 1.75 * Math.pow(s / DUREE, 1.25), g = c.createRadialGradient(L / 2, H / 2, 0, L / 2, H / 2, Math.max(1, r)); g.addColorStop(0, '#000'); g.addColorStop(0.45, '#000'); g.addColorStop(1, '#0000'); c.globalCompositeOperation = 'destination-out'; c.globalAlpha = doux(s / 0.5); c.fillStyle = g; c.fillRect(0, 0, L, H); c.globalCompositeOperation = 'source-over'; }
    for (const n of nuages) {
      const u = Math.max(0, Math.min(1, (s - n.d * 1.05) / 1.7)), e = u * u * (2 - u), al = 1 - doux((u - 0.25) / 0.75); if (al <= 0.004) continue; // ceux du milieu partent les premiers
      const k = e * D * 1.05 * n.v, t = n.t * (1 + e * 0.55), x = n.x + Math.cos(n.a) * k + Math.sin(flotte * 0.5 + n.x) * 7, y = n.y + Math.sin(n.a) * k * 0.85 + Math.cos(flotte * 0.4 + n.y) * 4;
      c.globalAlpha = al; c.save(); c.translate(x, y); c.scale(n.m, 1); c.drawImage(cotons[n.i], -t / 2, -t * 0.35, t, t * 0.7); c.restore();
    }
    c.globalAlpha = 1;
  }
  const finir = (suite) => { if (etat === 2) return; etat = 2; boite.remove(); removeEventListener('resize', preparer); nuages = []; cotons = null; suite?.(); };
  if (!calme && c) {
    boite.prepend(toile); boite.classList.add('album'); addEventListener('resize', preparer); preparer();
    const attendre = (n) => { if (etat) return; peindre(0, (n - ne) / 1000); requestAnimationFrame(attendre); }; requestAnimationFrame(attendre);
  }
  window.ouvrirAlbum = (suite) => {
    if (calme || !c) { boite.style.opacity = 0; setTimeout(finir, 900, suite); return; } // animations réduites : simple fondu
    setTimeout(() => { // on laisse au moins le temps de voir les nuages
      const base = (performance.now() - ne) / 1000; etat = 1; boite.classList.add('ouvre'); let s = 0, avant = 0;
      const pas = (n) => { if (etat === 2) return; if (avant) s += Math.min(0.05, (n - avant) / 1000); avant = n; if (s >= DUREE) return finir(suite); peindre(s, base + s); requestAnimationFrame(pas); };
      requestAnimationFrame(pas); setTimeout(finir, 7000, suite); // garde-fou : rien ne doit rester devant le site
    }, Math.max(0, 900 - (performance.now() - ne)));
  };
  window.__album = { peindre, DUREE };
})();
