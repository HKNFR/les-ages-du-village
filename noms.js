// Les vrais noms, département par département. Source : ministère des Armées, Mémoire des hommes.
const DEPS = ['11'], charges = {};
export const net = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
export const connu = (code) => DEPS.includes((code || '').slice(0, 2));
export const chargerNoms = (code) => { const d = code.slice(0, 2); return charges[d] ??= fetch(`./noms-${d}.json?v=12300049`).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((j) => { j.p.forEach((x) => { x.cle = ' ' + net(x[1] + ' ' + x[0]); }); return j.p; }).catch((e) => { charges[d] = null; throw e; }); };
// g : 1 = 14-18, 2 = 39-45, 3 = Indochine
export const duVillage = (P, code, g) => P.filter((x) => x[2] === g && (x[11] === code || x[12] === code));
export const chercher = (P, q) => { const m = net(q).split(' ').filter(Boolean); if (!m.length || net(q).length < 3) return []; const n = net(q); return P.filter((x) => m.every((w) => x.cle.includes(' ' + w))).sort((a, b) => (net(b[0]) === n || net(b[1] + ' ' + b[0]) === n) - (net(a[0]) === n || net(a[1] + ' ' + a[0]) === n)); };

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
  const ne = x[12] === code || (x[11] === x[12] && x[11] === code), la = x[11];
  const lien = la === code ? (x[5] && !ne && net(x[5]) !== net(nomC(code)) ? `Né${e} à ${x[5]}. Son décès a été enregistré ici.` : 'Son décès a été enregistré ici.') : la ? `Né${e} ici. Son décès a été enregistré à ${nomC(la)}.` : `Né${e} ici.`;
  return [nomDe(x), [role, an].filter(Boolean).join(' · '), !x[6] && !lieu ? 'Date et lieu de la mort non indiqués' : !lieu ? sort + '. Lieu inconnu' : sort, lien, x[13] ? `https://www.memoiredeshommes.defense.gouv.fr/ark:/40699/${x[13]}` : ''];
}
