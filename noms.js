// Les vrais noms, département par département. Source : ministère des Armées, Mémoire des hommes.
const DEPS = ['11'], charges = {};
export const net = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
export const connu = (code) => DEPS.includes((code || '').slice(0, 2));
export const chargerNoms = (code) => { const d = code.slice(0, 2); return charges[d] ??= fetch(`./noms-${d}.json?v=12300136`).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((j) => { j.p.forEach((x) => { x.cle = ' ' + net(x[1] + ' ' + x[0]); x.ou = ' ' + net(x[7]); x[7] = x[7].replace(' ; ', ', '); }); return j.p; }).catch((e) => { charges[d] = null; throw e; }); };
// g : 1 = 14-18, 2 = 39-45, 3 = Indochine
export const duVillage = (P, code, g) => P.filter((x) => x[2] === g && (x[11] === code || x[12] === code));
export const chercher = (P, q) => { const n = net(q), m = n.split(' ').filter(Boolean); if (n.length < 3) return []; const exact = (x) => net(x[0]) === n || net(x[1] + ' ' + x[0]) === n; const L = P.filter((x) => m.every((w) => x.cle.includes(' ' + w))).sort((a, b) => exact(b) - exact(a)); return L.length || n.length < 4 ? L : P.filter((x) => m.every((w) => x.ou.includes(w))); };
// Lieux où se trouvait un camp nazi, ou l'un de ses camps annexes
const CAMP = /buchenwald|buckenwald|dachau|\bdora\b|auschwitz|gusen|bergen belsen|ellrich|oranienb|sachsenhausen|flossenb|mauthausen|\bmelk\b|ebensee|hersbruck|neuengamme|harzungen|langenstein|drutte|watenstedt/;
export const camp = (x) => x[2] === 2 && CAMP.test(net(x[7]));
export const emmenes = (P) => P.filter((x) => x[3] === 2 || camp(x));

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const date = (d) => { const [a, m, j] = d.split('-').map(Number); return !a ? '' : j ? `le ${j === 1 ? '1er' : j} ${MOIS[m - 1]} ${a}` : m ? `en ${MOIS[m - 1]} ${a}` : `en ${a}`; };
export const age = (x) => { const [a, m = 0, j = 0] = x[4].split('-').map(Number), [b, n = 0, k = 0] = x[6].split('-').map(Number); if (!a || !b) return null; let e = b - a; if (m && n && (n < m || (n === m && j && k && k < j))) e--; return e >= 0 && e < 105 ? e : null; };
export const nomDe = (x) => `${x[1]} ${x[0]}`.trim();
const maj = (s) => s ? s[0].toUpperCase() + s.slice(1) : s;
export function fiche(x, code, nomC) {
  const e = x[14] ? 'e' : '', a = age(x), an = a == null ? '' : a === 0 ? 'moins d\'un an' : `${a} an${a > 1 ? 's' : ''}`, qui = [maj(x[9]), x[10]].filter(Boolean).join(', ');
  const role = x[3] === 1 ? 'Victime civile' : x[3] === 2 ? 'Victime de la répression' : maj(qui);
  const lieu = x[7] ? (x[8] ? `${x[7]} (${x[8]})` : x[7]) : x[8], ou = x[7] ? ` à ${lieu}` : '';
  const sort = `Mort${e}${x[6] ? ' ' + date(x[6]) : ''}${ou}${!x[7] && x[8] ? `. ${x[8]}, commune inconnue` : ''}`.replace(' à Le ', ' au ').replace(' à Les ', ' aux ');
  const ne = !!code && x[12] === code, la = !!code && x[11] === code, tags = [ne && `Né${e} ici`, la && 'Décès enregistré ici', camp(x) && 'Lieu d\'un camp nazi'].filter(Boolean);
  const lien = [!ne && x[5] && `Né${e} à ${x[5]}.`.replace(' à Le ', ' au ').replace(' à Les ', ' aux '), !la && x[11] && `Décès enregistré à ${nomC(x[11])}.`].filter(Boolean).join(' ');
  return [nomDe(x), [role, an].filter(Boolean).join(' · '), !x[6] && !lieu ? 'Date et lieu de la mort non indiqués' : !lieu ? sort + '. Lieu inconnu' : sort, lien, x[13] ? `https://www.memoiredeshommes.defense.gouv.fr/ark:/40699/${x[13]}` : '', tags];
}
// Combien d'enfants la commune a perdus : seuls ceux dont la fiche dit qu'ils y sont nés.
export function compte(L, code, quand) {
  const k = L.filter((x) => x[12] === code).length, r = L.length - k, s = k > 1 ? 's' : '';
  return (k ? `Au moins ${k.toLocaleString('fr-FR')} enfant${s} de la commune ${k > 1 ? 'sont' : 'est'} mort${s} ${quand}.` : 'Aucune personne née ici retrouvée pour l\'instant.') + (r ? ` ${r.toLocaleString('fr-FR')} autre${r > 1 ? 's' : ''} y ${r > 1 ? 'ont' : 'a'} ${r > 1 ? 'leur' : 'son'} décès enregistré.` : '');
}
