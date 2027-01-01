// Les dates propres à chaque village. y : année ; s : décor d'évocation ; src : d'où vient l'information.
// Un village qui a ses dates ne garde des dates communes que le mémorial (1920, 1946), aujourd'hui, et celles de plus. plus : ce qui s'est passé ici à une date commune à tous (clé : numéro de l'époque).
export const REPERES = {
  '11259': { L: [
    { y: 934, s: 0, titre: 'Le village est en bas, au Baux', recit: 'Le premier village connu serait en bas, sous une immense voûte de roche, au-dessus de la Rougeanne. Le comte de Carcassonne donne ces terres et leur église à l\'abbaye de Montolieu.', src: 'Site de la commune, d\'après l\'archéologue Marie-Élise Gardel', url: 'https://www.moussoulens.fr/le-baux/' },
    { y: 1175, s: 0, titre: 'Le village monte sur la hauteur', recit: 'Roger, vicomte de Carcassonne, permet aux habitants de déplacer leur village sur une hauteur et d\'y bâtir une forteresse. Les textes consultés ne disent pas pourquoi. Sans doute pour mieux se protéger, mais cela reste à confirmer.', src: 'Site du château de Moussoulens', url: 'https://chateau-de-moussoulens.com/histoire/' },
    { y: 1355, s: 0, titre: 'Le Prince Noir brûle le château', recit: 'Début novembre, pendant la guerre de Cent Ans, l\'armée du Prince Noir marche vers Carcassonne. Selon le site du château, elle le pille et l\'incendie. Il sera reconstruit. Un document d\'époque reste à trouver.', src: 'Site du château de Moussoulens', url: 'https://chateau-de-moussoulens.com/histoire/' },
    { y: 1592, s: 0, titre: 'Le château change de famille', recit: 'Le 10 octobre, Catherine de Voisins, dame de Moussoulens, épouse François de Saint-Jean. Par ce mariage, le château quitte les Voisins, qui le tenaient depuis 1296. Les Saint-Jean le garderont jusqu\'en 1705.', src: 'Généalogie des Voisins et site du château de Moussoulens', url: 'https://chateau-de-moussoulens.com/histoire/' },
    { y: 1874, s: 10, titre: 'Des milliers de soldats au village', recit: 'Après la défaite de 1870, l\'armée s\'entraîne en grand. À l\'automne, environ 6 000 hommes viennent ici, dans un village d\'environ 500 habitants. La commune prête 85 hectares et réclame un pont : une crue de la Rougeanne avait emporté l\'ancien.', src: 'Bernard Faine, site de la commune', url: 'https://www.moussoulens.fr/camp/' },
  ], plus: {
    4: { recit: 'Des officiers allemands logent au château et chez l\'habitant. En août, des avions alliés bombardent les convois sur la route nationale. Des habitants s\'abritent sous la roche du Baux.', src: 'souvenirs d\'habitants recueillis en 2017, site de la commune', url: 'https://www.moussoulens.fr/ete-1944-souvenirs/' },
  } },
};
const nb = (n) => n.toLocaleString('fr-FR');
export const decorDe = (y) => y < 1700 ? 0 : y < 1860 ? 10 : y < 1919 ? 2 : y < 1930 ? 3 : y < 1939 ? 13 : y < 1945 ? 8 : y < 1960 ? 12 : 5;
// Date calculée : le recensement où la commune a compté le plus d'habitants
export function sommet(f, prises) {
  if (!f || f.p.length < 6) return null; const m = f.p.reduce((a, q) => q[1] > a[1] ? q : a), d = f.p.at(-1); if (m === d || prises.some((y) => Math.abs(y - m[0]) < 4)) return null;
  return { y: m[0], s: decorDe(m[0]), titre: 'Le plus d\'habitants', recit: `${nb(m[1])} habitants : c'est le plus haut chiffre connu depuis 1876.${d[1] < m[1] * 0.95 ? ` La commune en compte ${nb(d[1])} en ${d[0]}.` : ''}`, src: 'Insee, recensements depuis 1876' };
}
