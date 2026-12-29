// Enchaînement : carte de France de nuit, plongée, puis village à quatre époques.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { creerMonde, mobile, U } from './monde.js';
import { preparerPhoto } from './photo.js';

const $ = (i) => document.getElementById(i), etat = $('etat');
const EPOQUES = [
  ['1350', 'Le Moyen Âge, la nuit', 'Les portes vont fermer. Un cortège de torches remonte vers les remparts.'],
  ['1789', 'La veille de la Révolution', 'Le soir tombe sur les moissons. On attend des nouvelles de Paris.'],
  ['1914', 'Août, le départ', 'Les fenêtres sont closes et les champs attendent. Les hommes sont partis.'],
  ['1920', 'Le monument', 'Tout le village est là. On lit les noms, un par un.'],
  ['1944', 'L\'Occupation, le couvre-feu', 'Tout est éteint, sauf une fenêtre. Quelqu\'un écoute, cache ou attend.'],
  ['2026', 'Aujourd\'hui', 'Même colline, même rivière, même vent. À vous de raconter la suite.'],
];
let R;
try { R = new THREE.WebGLRenderer({ canvas: $('vue'), antialias: false, powerPreference: 'high-performance' }); } catch (e) { etat.textContent = 'Cet appareil ne peut pas afficher la 3D. Essayez avec un autre navigateur.'; throw e; }
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping;

let filtre;
const { villes, terre } = await (await fetch('./france.json')).json();
const X = (lo) => (lo - 2.6) * 7.0, Z = (la) => -(la - 46.5) * 10.1;

// ---------- la carte routière ancienne, dessinée à partir des communes réelles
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
  cx.fillStyle = '#4a3527'; for (let i = 0; i < NV; i++) { const r = i < 40 ? 3.6 : i < 400 ? 1.9 : 0.8; cx.beginPath(); cx.arc(MX(villes[i][1]), MY(villes[i][2]), r, 0, 7); cx.fill(); }
  const pris = []; cx.textAlign = 'left'; cx.lineWidth = 4; cx.strokeStyle = '#efe3c6d0';
  for (let i = 0; i < 90 && pris.length < 34; i++) { const x = MX(villes[i][1]) + 7, y = MY(villes[i][2]) - 6; if (pris.some((p) => Math.abs(p[0] - x) < 100 && Math.abs(p[1] - y) < 34)) continue; pris.push([x, y]); cx.font = `italic ${i < 12 ? 25 : 19}px "Cormorant Garamond",Georgia,serif`; cx.strokeText(villes[i][0], x, y); cx.fillText(villes[i][0], x, y); }
}
(document.fonts?.load('italic 20px "Cormorant Garamond"') ?? Promise.resolve()).catch(() => 0).then(dessinerCarte);

// ---------- le village
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(52, 1, 0.1, 4000), monde = creerMonde(scene);
const VUES = [ // position, regard
  [[1, 4.6, 41], [3, 8, -62]], [[-2, 7.5, 43], [4, 7, -62]], [[4, 3.2, 40], [3, 7, -62]], [[24, 4.2, 38.5], [13.5, 6, 0]], [[3, 4.4, 41], [2, 8, -62]], [[17, 11, 34], [-2, 6, -64]], [[0, 7.4, 47], [42, 36, -66]], [[0, 7.0, 47], [42, 36, -66]],
];
function region([, lo, la]) {
  let r = { mur: '#c8b693', toit: '#744a38', pente: 0.72 };
  if (la < 44.75 && (lo > -0.6 || la < 43.8)) r = { mur: '#c9a878', toit: '#b0633f', pente: 0.32 };
  else if (la > 49.6) r = { mur: '#9c5a48', toit: '#6d3a30', pente: 0.72 };
  else if (lo > 6.6 && la > 47.3) r = { mur: '#d8c8ae', toit: '#84402f', pente: 1.0 };
  else if (lo < -1 && la > 47) r = { mur: '#8f8c88', toit: '#39424f', pente: 0.85 };
  else if (lo > 5.7 && la < 46.6) r = { mur: '#a39a8c', toit: '#55534f', pente: 0.6 };
  r.relief = lo > 5.7 && la < 46.5 && la > 43.9 ? 1 : lo > 8 && la < 43.1 ? 0.8 : la < 43.35 && lo < 2.9 ? 0.85 : la > 44 && la < 46.2 && lo > 2 && lo < 4.6 ? 0.55 : lo > 5.7 && la > 46.4 && la < 48.6 ? 0.5 : 0.17;
  return r;
}

const tampon = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: mobile ? 2 : 4 }), comp = new EffectComposer(R, tampon);
const passe = new RenderPass(scene, cam), halo = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.6, 0.65, 0.85); comp.addPass(passe); comp.addPass(halo); comp.addPass(new OutputPass());
// ---------- la gravure : lavis, encre et papier, appliqués à l'image animée
const NK = mobile ? 2 : 3, gravure = new ShaderPass({ uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(1, 1) }, accueil: { value: 1 }, nuit: { value: 0 }, portrait: { value: 0 }, pas: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform vec2 res;uniform float accueil,portrait,pas,nuit;
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float a=.5,s=0.;for(int k=0;k<4;k++){s+=a*vn(p);p=p*2.03+7.;a*=.5;}return s;}
  float L(vec2 p){return dot(texture2D(tDiffuse,p).rgb,vec3(.3,.59,.11));}
  vec3 lavis(vec2 p,vec2 e){vec3 m[4],s[4];m[0]=m[1]=m[2]=m[3]=vec3(0.);s[0]=s[1]=s[2]=s[3]=vec3(0.);
    for(int y=0;y<=${NK};y++)for(int x=0;x<=${NK};x++){vec2 o=vec2(float(x),float(y))*e;vec3 c=texture2D(tDiffuse,p+vec2(-o.x,-o.y)).rgb;m[0]+=c;s[0]+=c*c;c=texture2D(tDiffuse,p+vec2(o.x,-o.y)).rgb;m[1]+=c;s[1]+=c*c;c=texture2D(tDiffuse,p+vec2(o.x,o.y)).rgb;m[2]+=c;s[2]+=c*c;c=texture2D(tDiffuse,p+vec2(-o.x,o.y)).rgb;m[3]+=c;s[3]+=c*c;}
    float n=${((NK + 1) ** 2).toFixed(1)},b=1e9;vec3 r=vec3(0.);for(int k=0;k<4;k++){vec3 a=m[k]/n,v=abs(s[k]/n-a*a);float q=v.r+v.g+v.b;if(q<b){b=q;r=a;}}return r;}
  void main(){vec2 as=vec2(res.x/res.y,1.),q=u*as,e=pas/res;
    vec3 pap=vec3(.957,.921,.842)-vec3(.05,.062,.085)*fbm(q*2.3+3.)-.035*fbm(q*vec2(190.,170.))+.018;
    vec2 w=(vec2(vn(q*95.),vn(q*95.+9.))-.5)*e*1.6;vec3 c=lavis(u+w,e);vec2 d=e*.9,p=u+w;
    float gx=L(p+vec2(d.x,0.))-L(p-vec2(d.x,0.)),gy=L(p+vec2(0.,d.y))-L(p-vec2(0.,d.y)),gz=L(p+d)-L(p-d);float tr=smoothstep(.05,.30,sqrt(gx*gx+gy*gy)+abs(gz)*.4);
    float g=dot(c,vec3(.3,.59,.11));vec3 vf=texture2D(tDiffuse,p).rgb;c=mix(c,vf,nuit*.45);c=mix(vec3(g),c,mix(.74,1.05,nuit));c=mix(c,vec3(g)*vec3(1.10,.98,.78),.32*(1.-nuit));
    c=c*.93+mix(.085,.012,nuit);c+=(fbm(q*7.)-.5)*.09*smoothstep(.0,.4,g);
    float ha=smoothstep(.36,.12,g)*smoothstep(.30,.75,sin((q.x+q.y)*res.y/pas*.62)*.5+.5);
    vec3 o=mix(pap,vec3(1.),nuit*.75)*min(c*1.12,vec3(1.04));o=mix(o,mix(vec3(.20,.135,.085),vec3(.03,.03,.07),nuit),(tr*.50+ha*.13)*(1.-nuit*.72));
    float b=(fbm(q*5.)-.5)*.16+(vn(q*46.)-.5)*.02;
    float haut=mix(mix(.40,.25,portrait),1.35,nuit*nuit);
    float ma=(1.-smoothstep(haut-.13,haut+.09,u.y+b))*smoothstep(-.02,.05,u.x+b*.3)*smoothstep(-.02,.05,1.-u.x+b*.3)*smoothstep(-.03,.10,u.y+b*.4);
    float bas=mix(.35,.31,portrait);float mv=(1.-smoothstep(mix(.70,.76,portrait),mix(.86,.93,portrait),u.y+b*.5))*smoothstep(bas-.07,bas+.07,u.y+b*.4)*smoothstep(.0,.07,u.x+b*.35)*smoothstep(.0,.07,1.-u.x+b*.35);
    gl_FragColor=vec4(mix(pap,o,mix(mv,ma,accueil)),1.);}` });
comp.addPass(gravure);
let qual = Math.min(devicePixelRatio, mobile ? 1.35 : 1.5);
function taille() { const w = innerWidth, h = innerHeight, por = w < h; R.setPixelRatio(qual); R.setSize(w, h, false); comp.setPixelRatio(qual); comp.setSize(w, h); cam.aspect = w / h; cam.fov = por ? 62 : 46; cam.updateProjectionMatrix(); gravure.uniforms.res.value.set(w * qual, h * qual); gravure.uniforms.pas.value = Math.max(1, h * qual / 760); gravure.uniforms.portrait.value = por ? 1 : 0; }
addEventListener('resize', taille); taille();

let mode = 'france', intention = 0, fige = matchMedia('(prefers-reduced-motion: reduce)').matches, epoque = 6, arrivee = 0; const px = { x: 0, y: 0, u: 0, v: 0 };
let nuit = 0, soir = 9;
const vue = (i) => mode === 'france' && innerWidth < innerHeight ? [[2, 6.5, 47], [6, 52, -62]] : VUES[i];
const p0 = new THREE.Vector3(), r0 = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(); const cadrer = (i) => { const V = vue(i); p0.set(...V[0]); r0.set(...V[1]); };
addEventListener('pointermove', (e) => { px.x = e.clientX / innerWidth * 2 - 1; px.y = e.clientY / innerHeight * 2 - 1; });

function choisirEpoque(i, sec) {
  epoque = i; monde.aller(i, sec); $('epoque').textContent = EPOQUES[i][1]; $('recit').textContent = EPOQUES[i][2];
  [...$('dates').children].forEach((d, k) => d.setAttribute('aria-pressed', k === i)); $('lire').hidden = i < 3; $('ph-ouvrir2').hidden = i !== 5; regler();
}
$('dates').innerHTML = EPOQUES.map((e) => `<button type="button">${e[0]}</button>`).join('');
[...$('dates').children].forEach((d, i) => d.onclick = () => choisirEpoque(i));
const jour = (n) => { epoque = n ? 7 : 6; monde.aller(epoque); document.body.classList.toggle('nuit', !!n); $('bascule').textContent = n ? 'Revenir au jour' : 'Faire tomber la nuit'; soir = 1e9; regler(); };
$('bascule').onclick = () => jour(epoque === 6);
const accueil = () => { epoque = 6; document.body.classList.remove('nuit'); $('bascule').textContent = 'Faire tomber la nuit'; monde.batir(1905, { mur: '#cdbb98', toit: '#96523a', pente: 0.72, relief: 0.22 }); monde.aller(6, true); cadrer(6); }; accueil();
function entrer(v) {
  if (mode !== 'france') return; mode = 'plonge'; $('nom').blur(); document.body.classList.add('part');
  const x = MX(v[1]) / CT * 100, y = MY(v[2]) / CT * 100; carte.style.transformOrigin = `${x}% ${y}%`; Object.assign($('repere').style, { left: x + '%', top: y + '%' });
  setTimeout(() => $('voile').classList.add('on'), fige ? 0 : 1500);
  setTimeout(() => { let s = 0; for (const c of v[0]) s = s * 31 + c.charCodeAt(0) | 0; $('lieu').textContent = v[0]; monde.batir(s, region(v)); mode = 'village'; nuit = 0; document.body.classList.remove('nuit'); const i = intention === 1 ? 3 : 0; choisirEpoque(i, true); cadrer(i); arrivee = fige ? 0 : 1; $('france').hidden = true; $('village').hidden = false; gravure.uniforms.accueil.value = 0; $('voile').classList.remove('on'); }, fige ? 700 : 2500);
}
$('retour').onclick = () => { $('voile').classList.add('on'); setTimeout(() => { mode = 'france'; accueil(); gravure.uniforms.accueil.value = 1; $('village').hidden = true; $('france').hidden = false; document.body.classList.remove('part'); $('voile').classList.remove('on'); regler(); }, 900); };
const MODES = [['Nom d\'un village ou d\'une ville', 'Entrer'], ['Nom de la commune à honorer', 'Se recueillir'], ['Nom d\'un disparu ou d\'un combattant', 'Rechercher']];
function viser(i) { intention = i; document.querySelectorAll('[data-m]').forEach((o) => o.setAttribute('aria-pressed', +o.dataset.m === i)); $('nom').placeholder = MODES[i][0]; $('nom').setAttribute('aria-label', MODES[i][0]); $('aller').textContent = MODES[i][1]; $('nom').value = ''; $('choix').textContent = i === 2 ? 'Cette recherche ouvrira avec les premiers dépôts des familles.' : ''; }
document.querySelectorAll('[data-m]').forEach((o) => o.onclick = () => { viser(+o.dataset.m); $('nom').focus({ preventScroll: true }); }); viser(0);
const net = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-' ]+/g, ' ').trim(), noms = villes.map((x) => net(x[0]));
function trouver(q) { q = net(q); if (!q) return []; const d = [], c = []; noms.forEach((n, i) => { if (n === q) d.unshift(i); else if (n.startsWith(q)) d.push(i); else if (n.includes(q)) c.push(i); }); return [...d, ...c].slice(0, 4).map((i) => villes[i]); }
const ouvrirPhoto = preparerPhoto(villes, trouver); $('ph-ouvrir').onclick = () => ouvrirPhoto(); $('ph-ouvrir2').onclick = () => ouvrirPhoto($('lieu').textContent);
const montrer = (L, vide) => { $('choix').textContent = vide ? 'Cette commune n\'est pas encore dans l\'essai.' : ''; L.forEach((x) => { const o = document.createElement('button'); o.type = 'button'; o.textContent = x[0]; o.onclick = () => entrer(x); $('choix').append(o); }); };
$('nom').oninput = (e) => { if (intention === 2) return; const L = trouver(e.target.value); montrer(L, e.target.value.trim().length > 2 && !L.length); };
$('forme').onsubmit = (e) => { e.preventDefault(); if (intention === 2) return; const L = trouver($('nom').value); L.length ? entrer(L[0]) : montrer([], true); };
$('hasard').onclick = () => entrer(villes[60 + Math.floor(Math.random() * (NV - 60))]);
carte.onclick = (e) => { if (mode !== 'france' || intention === 2) return; const B = carte.getBoundingClientRect(), x = (e.clientX - B.left) / B.width * CT, y = (e.clientY - B.top) / B.height * CT; let m = 40, k = -1; for (let i = 0; i < NV; i++) { const d = Math.hypot(MX(villes[i][1]) - x, MY(villes[i][2]) - y); if (d < m) { m = d; k = i; } } if (k >= 0) montrer([villes[k]]); };
$('pause').onclick = () => { fige = !fige; majPause(); }; const majPause = () => { $('pause').textContent = fige ? 'Animer' : 'Figer'; $('pause').setAttribute('aria-pressed', fige); }; majPause();

// ---------- son, fabriqué sur place : vent, feu, glas
let ac, vent, souffle, son = false;
function regler() { if (!ac) return; const on = son && (mode === 'village' || epoque > 5), t = ac.currentTime; vent.gain.setTargetAtTime(on ? [0.10, 0.12, 0.06, 0.03, 0.05, 0.11, 0.09, 0.10][epoque] : 0, t, 1); }
function glas() { if (!ac || !son) return; const t = ac.currentTime + 0.05; [[98, 0.7, 10], [196, 1, 8], [235, 0.55, 6], [294, 0.3, 5], [392, 0.4, 3.6], [523, 0.16, 2.4], [659, 0.1, 1.6], [1046, 0.05, 0.7]].forEach(([f, g, d]) => { const o = ac.createOscillator(), k = ac.createGain(); o.frequency.value = f; k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g * 0.16, t + 0.012); k.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(k).connect(ac.destination); o.start(t); o.stop(t + d); }); }
$('son0').onclick = $('son').onclick = () => {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)(); const B = ac.createBuffer(1, ac.sampleRate * 5, ac.sampleRate), d = B.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * 0.985 + (Math.random() * 2 - 1) * 0.09; d[i] = l; }
      const s = ac.createBufferSource(); s.buffer = B; s.loop = true; filtre = ac.createBiquadFilter(); filtre.type = 'bandpass'; filtre.Q.value = 0.5; filtre.frequency.value = 380; vent = ac.createGain(); vent.gain.value = 0; s.connect(filtre).connect(vent).connect(ac.destination); s.start();
      const W = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), w = W.getChannelData(0); for (let i = 0; i < w.length; i++) w[i] = Math.random() * 2 - 1;
      souffle = setInterval(() => { if (!son || epoque % 7 || fige || Math.random() > 0.55) return; const c = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(), t = ac.currentTime; c.buffer = W; f.type = 'bandpass'; f.frequency.value = 800 + Math.random() * 2800; g.gain.setValueAtTime(0.03 + Math.random() * 0.10, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06); c.connect(f).connect(g).connect(ac.destination); c.start(t, Math.random() * 0.9, 0.08); }, 80);
    }
    ac.resume(); son = !son; for (const b of [$('son'), $('son0')]) { b.textContent = son ? 'Couper le son' : 'Son'; b.setAttribute('aria-pressed', son); } regler();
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
let guerre = 1, rang = 0, suite = 0;
$('guerres').innerHTML = GUERRES.map((g) => `<button type="button">${g[0]}</button>`).join('');
function nommer(sonner = true) {
  const L = GUERRES[guerre][1], n = L[rang], f = $('fiche'); f.classList.remove('la'); clearTimeout(suite); if (sonner) glas();
  setTimeout(() => { $('qui').textContent = n[0]; $('quoi').textContent = n[1]; $('sort').textContent = n[2]; $('rang').textContent = `${rang + 1} sur ${L.length}`; f.classList.add('la'); }, sonner && !fige ? 900 : 60);
  $('suivant').textContent = rang < L.length - 1 ? 'Nom suivant' : 'Reprendre au premier';
}
const choisirGuerre = (i) => { guerre = i; rang = 0;[...$('guerres').children].forEach((b, k) => { b.setAttribute('aria-pressed', k === i); if (k === i) b.scrollIntoView({ inline: 'center', block: 'nearest' }); }); nommer(); };
[...$('guerres').children].forEach((b, i) => b.onclick = () => choisirGuerre(i));
$('suivant').onclick = () => { rang = (rang + 1) % GUERRES[guerre][1].length; nommer(); };
$('lire').onclick = () => { $('recueil').showModal(); choisirGuerre(epoque === 4 ? 2 : 1); };
$('fermer').onclick = () => $('recueil').close();
$('cloche').onclick = () => { $('son').click(); $('cloche').textContent = son ? 'Couper la cloche' : 'Entendre la cloche'; if (son) glas(); };
$('recueil').addEventListener('close', () => clearTimeout(suite));

// ---------- boucle
let avant = performance.now(), lent = 0, vu = 0;
function image(dt) {
  const d = fige ? 0 : dt; px.u += (px.x - px.u) * 0.04; px.v += (px.y - px.v) * 0.04;
  monde.avancer(fige ? 0.0001 : dt); arrivee = Math.max(0, arrivee - d / 5); const k = 1 - Math.exp(-dt * 0.7), t = U.t.value, V = vue(epoque), h = arrivee * arrivee * (3 - 2 * arrivee);
  p0.lerp(a.set(...V[0]), k); r0.lerp(b.set(...V[1]), k);
  cam.position.set(p0.x + Math.sin(t * 0.09) * 1.2 + px.u * 1.1, p0.y + Math.sin(t * 0.13) * 0.25 - px.v * 0.4 + h * 34, p0.z + h * 26);
  cam.position.y = Math.max(cam.position.y, monde.H(cam.position.x, cam.position.z) + 1.0); cam.lookAt(r0.x + px.u * 4, r0.y - px.v * 2, r0.z);
  if (mode === 'france' && (soir -= d) < 0 && document.activeElement !== $('nom')) jour(1);
  nuit += ((mode !== 'village' && epoque === 7 ? 1 : 0) - nuit) * (1 - Math.exp(-dt * 0.8)); gravure.uniforms.nuit.value = nuit;
  R.toneMappingExposure = monde.e.expo; halo.strength = 0.12 + 0.5 * monde.e.feu; halo.threshold = 0.95; if (filtre && son) filtre.frequency.value = 330 + 170 * Math.sin(t * 0.4) * Math.sin(t * 0.17);
  comp.render(dt);
}
function boucle(n) {
  requestAnimationFrame(boucle); const dt = Math.min(0.05, (n - avant) / 1000), brut = n - avant; avant = n; image(dt);
  if (++vu > 40 && !document.hidden) { lent = lent * 0.95 + brut * 0.05; if (lent > 34 && qual > 0.75) { qual = Math.max(0.75, qual * 0.85); taille(); vu = 0; lent = 0; } }
}
image(0.016); $('attente').style.opacity = 0; setTimeout(() => $('attente').remove(), 1100);
window.__essai = { image, entrer, trouver, choisirEpoque, nuitDirecte: () => { jour(1); monde.aller(7, true); nuit = 1; cadrer(7); } }; requestAnimationFrame(boucle);
