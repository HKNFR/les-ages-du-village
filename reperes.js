// Les dates propres à chaque village. y : année ; s : décor d'évocation ; src : d'où vient l'information.
// sans : dates communes à tous que celles-ci remplacent.
export const REPERES = {
  '11259': { sans: [0], L: [
    { y: 934, s: 0, titre: 'Le village est en bas, au Baux', recit: 'Le premier village connu serait en bas, sous une immense voûte de roche, au-dessus de la Rougeanne. Le comte de Carcassonne donne ces terres et leur église à l\'abbaye de Montolieu.', src: 'Site de la commune, d\'après l\'archéologue Marie-Élise Gardel', url: 'https://www.moussoulens.fr/le-baux/' },
    { y: 1175, s: 0, titre: 'Le village monte sur la hauteur', recit: 'Roger, vicomte de Carcassonne, permet aux habitants de déplacer leur village sur une hauteur et d\'y bâtir une forteresse. Les textes consultés ne disent pas pourquoi. Sans doute pour mieux se protéger, mais cela reste à confirmer.', src: 'Site du château de Moussoulens', url: 'https://chateau-de-moussoulens.com/histoire/' },
    { y: 1355, s: 0, titre: 'Le Prince Noir brûle le château', recit: 'Début novembre, pendant la guerre de Cent Ans, l\'armée du Prince Noir vient de prendre Castelnaudary. Elle pille et incendie le château. Il sera reconstruit.', src: 'Site du château de Moussoulens', url: 'https://chateau-de-moussoulens.com/histoire/' },
  ] },
};
const nb = (n) => n.toLocaleString('fr-FR');
export const decorDe = (y) => y < 1700 ? 0 : y < 1860 ? 10 : y < 1919 ? 2 : y < 1930 ? 3 : y < 1939 ? 13 : y < 1945 ? 8 : y < 1960 ? 12 : 5;
// Date calculée : le recensement où la commune a compté le plus d'habitants
export function sommet(f, prises) {
  if (!f || f.p.length < 6) return null; const m = f.p.reduce((a, q) => q[1] > a[1] ? q : a), d = f.p.at(-1); if (m === d || prises.some((y) => Math.abs(y - m[0]) < 4)) return null;
  return { y: m[0], s: decorDe(m[0]), titre: 'Le plus d\'habitants', recit: `${nb(m[1])} habitants : c'est le plus haut chiffre connu depuis 1876.${d[1] < m[1] * 0.95 ? ` La commune en compte ${nb(d[1])} en ${d[0]}.` : ''}`, src: 'Insee, recensements depuis 1876' };
}
