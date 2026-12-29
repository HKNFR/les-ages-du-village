// Le paysage : relief, ciel, herbe, arbres, eau, village, feux. Tout est animé par U.t (secondes).
import * as THREE from 'three';

export const mobile = matchMedia('(pointer: coarse)').matches || innerWidth < 800;
const C = (h) => new THREE.Color(h);
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export function hasard(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------- bruit, en JS et en GLSL
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function bruit(x, y) { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(h2(i, j), h2(i + 1, j), u), lerp(h2(i, j + 1), h2(i + 1, j + 1), u), v); }
const fbm = (x, y, o = 5) => { let a = 0.5, s = 0; for (let k = 0; k < o; k++) { s += a * bruit(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a *= 0.5; } return s; };
const GL = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int k=0;k<5;k++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
`;

// ---------- lumière commune à tous les matériaux
export const U = {
  t: { value: 0 }, soleil: { value: new THREE.Vector3(0.4, 0.6, -0.5).normalize() }, cSoleil: { value: C('#8fa8ff') }, haut: { value: C('#0a1230') }, bas: { value: C('#27325c') },
  amb: { value: C('#223') }, etoiles: { value: 1 }, nuages: { value: 0.5 }, disque: { value: 1 }, brume: { value: 0.0035 }, fleurs: { value: 0 }, feu: { value: 1 }, lueur: { value: 0 }, vent: { value: 1 },
};
const VENT = `
uniform float t,vent;
vec2 souffle(vec2 p){float g=vn(p*.055+vec2(-t*.55,t*.12));float r=vn(p*.35+vec2(-t*1.7,t*.6));return vec2(.95,.28)*(.12+pow(g,2.)*1.5+(r-.5)*.35)*vent;}
`;
const BRUME = `uniform float brume;uniform vec3 bas;vec3 voile(vec3 c,float d){float f=1.-exp(-d*d*brume*brume);return mix(c,bas,f);}`;
const pick = (...k) => Object.fromEntries(k.map((x) => [x, U[x]]));

// ---------- relief
let relief = 0.3;
const ruZ = (x) => 5 + 5 * Math.sin(x * 0.028) + 2 * Math.sin(x * 0.071 + 1);
export function H(x, z) {
  let y = 1.1 * bruit(x * 0.045 + 5, z * 0.045) + 0.3 * bruit(x * 0.22, z * 0.22);
  y += ss(14, 48, z) * 2.4;
  const r = Math.hypot((x - 6) / 60, (z + 66) / 40);
  y += 15 * (1 - ss(0.3, 1, r));
  const d = z - ruZ(x); y -= 2.9 * Math.exp(-(d * d) / 11);
  const loin = ss(105, 620, -z + Math.abs(x) * 0.35);
  if (loin > 0) { const q = 1 - Math.abs(2 * fbm(x * 0.0024 + 3, z * 0.0024 + 8, 6) - 1); y += loin * (q * q * 330 * relief + 26 * fbm(x * 0.009, z * 0.009, 3)); }
  return y;
}

export function creerMonde(scene) {
  const rnd = hasard(77), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler();
  const maj = [];
  scene.fog = new THREE.FogExp2('#27325c', 0.0035);

  // ciel
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(1800, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: pick('t', 'soleil', 'cSoleil', 'haut', 'bas', 'etoiles', 'nuages', 'disque', 'lueur'),
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform float t,etoiles,nuages,disque,lueur;uniform vec3 soleil,cSoleil,haut,bas;${GL}
    float couche(vec2 p){vec2 w=vec2(fbm(p*.7+t*.012),fbm(p*.7+4.-t*.01));return fbm(p+w*1.3);}
    void main(){vec3 v=normalize(d);float h=max(v.y,0.);
      vec3 c=mix(bas,haut,pow(h,.42));
      float s=max(dot(v,soleil),0.);
      c+=cSoleil*(pow(s,6.)*.10+pow(s,60.)*.22);
      if(etoiles>.01){float a=t*.012;vec3 q=v;vec3 ax=normalize(vec3(0.,.72,-.69));q=q*cos(a)+cross(ax,q)*sin(a)+ax*dot(ax,q)*(1.-cos(a));
        for(int k=0;k<2;k++){float e=k==0?95.:210.;vec3 g=q*e;vec3 i=floor(g);float r=h21(i.xy+i.z*17.3);if(r>(k==0?.982:.975)){vec3 f=fract(g)-.5;float m=h21(i.yz+i.x*3.1);float o=exp(-dot(f,f)*(k==0?48.:26.));
          c+=mix(vec3(.65,.78,1.),vec3(1.,.86,.66),m)*o*(k==0?1.7:.7)*(.6+.4*sin(t*(1.5+m*4.)+m*40.))*etoiles*smoothstep(0.,.22,v.y);}}
        float bande=exp(-pow(dot(q,normalize(vec3(.55,.35,.62))),2.)*22.);c+=vec3(.20,.24,.40)*bande*fbm(q.xy*7.+q.z*5.)*.42*etoiles*smoothstep(.05,.4,v.y);}
      float ds=smoothstep(.99935,.9996,s);c+=cSoleil*ds*2.6*disque;
      if(v.y>.012){vec2 p=v.xz/(v.y+.16)*1.15+vec2(t*.028,t*.009);float n=couche(p);float cv=1.-nuages;float al=smoothstep(cv*.62+.1,cv*.62+.36,n)*smoothstep(.012,.16,v.y);
        float ec=clamp((n-couche(p+normalize(soleil.xz+.001)*.16))*2.6+.45,0.,1.);
        vec3 nu=mix(mix(haut,bas,.45)*.55,cSoleil*.42+bas*.75,ec)+cSoleil*pow(s,10.)*.35*(1.-al*.6);
        nu+=vec3(1.,.36,.10)*lueur*.35*smoothstep(.55,0.,v.y)*smoothstep(-.2,-.95,v.z);
        c=mix(c,nu,al*.93);}
      gl_FragColor=vec4(c,1.);}`,
  }));
  ciel.frustumCulled = false; scene.add(ciel);

  // sol
  const n = mobile ? 190 : 260, gs = new THREE.PlaneGeometry(2, 2, n, n); gs.rotateX(-Math.PI / 2);
  const ps = gs.attributes.position, plan = [];
  for (let i = 0; i < ps.count; i++) { const u = ps.getX(i), v = ps.getZ(i); plan.push([Math.sign(u) * (Math.abs(u) * 75 + Math.abs(u) ** 4 * 1050), v > 0 ? v * 75 : v * 130 - Math.abs(v) ** 4 * 1050]); }
  function modeler() { plan.forEach(([x, z], i) => ps.setXYZ(i, x, H(x, z), z)); ps.needsUpdate = true; gs.computeVertexNormals(); }
  modeler();
  const mSol = new THREE.MeshStandardMaterial({ roughness: 1 });
  mSol.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vN2=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP;varying vec3 vN2;${GL}`).replace('#include <color_fragment>', `
      float n1=fbm(vP.xz*.35),n2=vn(vP.xz*3.1),pente=1.-normalize(vN2).y;
      vec3 herbe=mix(vec3(.050,.085,.022),vec3(.135,.155,.045),n1);
      vec2 ch=vP.xz*.013+vec2(vn(vP.xz*.01)*.5);vec2 id=floor(ch);float r=h21(id);
      vec3 champ=r<.35?vec3(.20,.165,.06):r<.6?vec3(.075,.11,.03):r<.8?vec3(.13,.085,.05):vec3(.10,.13,.04);
      champ*=.8+.35*sin(dot(vP.xz,r<.5?vec2(1.4,.5):vec2(.4,1.5))*1.1);
      vec2 bo=abs(fract(ch)-.5);float haie=smoothstep(.465,.485,max(bo.x,bo.y));champ=mix(champ,vec3(.022,.042,.014),haie);
      float zc=smoothstep(85.,125.,length(vP.xz-vec2(6.,-40.)));herbe=mix(herbe,champ,zc*(1.-smoothstep(.12,.3,pente)));
      float mont=smoothstep(60.,150.,vP.y);herbe=mix(herbe,mix(vec3(.028,.05,.022),vec3(.17,.17,.18),smoothstep(100.,190.,vP.y+n1*50.)),mont);
      herbe=mix(herbe,vec3(.75,.8,.9),smoothstep(185.,235.,vP.y+n1*60.)*(1.-smoothstep(.35,.6,pente)));
      herbe=mix(herbe,vec3(.15,.13,.11),smoothstep(.28,.5,pente)*.7);
      float chem=1.-smoothstep(.9,2.1,abs(vP.x-(8.+7.*sin(vP.z*.07))));chem*=smoothstep(-62.,-50.,vP.z)*(1.-smoothstep(-6.,0.,vP.z));herbe=mix(herbe,vec3(.21,.17,.12),chem*.85);
      diffuseColor.rgb=herbe*(.72+.5*n2);`);
  };
  const sol = new THREE.Mesh(gs, mSol); sol.receiveShadow = true; scene.add(sol);

  // rivière
  const ge = new THREE.PlaneGeometry(300, 34, 1, 1); ge.rotateX(-Math.PI / 2); ge.translate(0, -0.55, 6);
  scene.add(new THREE.Mesh(ge, new THREE.ShaderMaterial({
    uniforms: pick('t', 'soleil', 'cSoleil', 'haut', 'bas', 'brume', 'lueur'),
    vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader: `varying vec3 p;uniform float t,lueur;uniform vec3 soleil,cSoleil,haut;${GL}${BRUME}
    float o(vec2 q){return vn(q*vec2(.9,2.2)+vec2(-t*1.1,t*.25))+.5*vn(q*vec2(2.4,5.)+vec2(-t*1.9,0.));}
    void main(){vec2 q=p.xz;float e=.12;vec3 n=normalize(vec3((o(q)-o(q+vec2(e,0.)))*.55,1.,(o(q)-o(q+vec2(0.,e)))*.55));
      vec3 v=normalize(cameraPosition-p);vec3 r=reflect(-v,n);float f=.06+.94*pow(1.-max(dot(n,v),0.),4.);
      vec3 c=mix(haut*.25+vec3(.004,.012,.014),mix(bas,haut,pow(max(r.y,0.),.45)),f);
      c+=cSoleil*pow(max(dot(r,soleil),0.),180.)*4.+cSoleil*pow(max(dot(r,soleil),0.),18.)*.12;
      c+=vec3(1.,.42,.12)*lueur*pow(max(dot(r,normalize(vec3(.02,.24,-1.))),0.),26.)*.9;
      gl_FragColor=vec4(voile(c,length(cameraPosition-p)),1.);}`,
  })));

  // herbe : brins instanciés, couchés par des rafales qui traversent le pré
  const NB = mobile ? 52000 : 130000, brin = new THREE.PlaneGeometry(1, 1, 1, 4); brin.translate(0, 0.5, 0);
  { const p = brin.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - p.getY(i) ** 1.6 * 0.94)); }
  const gh = new THREE.InstancedBufferGeometry(); gh.index = brin.index; gh.attributes.position = brin.attributes.position;
  const a1 = new Float32Array(NB * 4), a2 = new Float32Array(NB * 3); let k = 0;
  while (k < NB) {
    const f = Math.pow(rnd(), 1.7), z = 45 - f * 62, x = (rnd() - 0.5) * (22 + (45 - z) * 2.1); const y = H(x, z);
    if (y < -0.45) continue;
    const touffe = 0.55 + 0.9 * bruit(x * 0.4, z * 0.4);
    a1.set([x, y - 0.03, z, rnd() * 6.283], k * 4); a2.set([(0.34 + rnd() * 0.5) * touffe, 0.018 + rnd() * 0.02 + f * 0.03, rnd()], k * 3); k++;
  }
  gh.setAttribute('a1', new THREE.InstancedBufferAttribute(a1, 4)); gh.setAttribute('a2', new THREE.InstancedBufferAttribute(a2, 3));
  const herbe = new THREE.Mesh(gh, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: pick('t', 'vent', 'soleil', 'cSoleil', 'amb', 'bas', 'brume'),
    vertexShader: `attribute vec4 a1;attribute vec3 a2;varying float vy,vr,vg;varying vec3 wp;${GL}${VENT}
    void main(){float y=position.y;vec2 w=souffle(a1.xz);float c=cos(a1.w),s=sin(a1.w);vec3 p=vec3(position.x*a2.y*c,0.,position.x*a2.y*s);
      vec2 b=(vec2(-s,c)*(.25+a2.z*.25)+w*1.15)*y*y*a2.x;float l=length(b);p.xz+=b;p.y=y*a2.x*sqrt(max(0.12,1.-min(l*l/(a2.x*a2.x),.86)));
      wp=a1.xyz+p;vy=y;vr=a2.z;vg=length(w);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    fragmentShader: `varying float vy,vr,vg;varying vec3 wp;uniform vec3 soleil,cSoleil,amb;${BRUME}
    void main(){vec3 v=normalize(cameraPosition-wp);vec3 b=mix(vec3(.018,.036,.010),mix(vec3(.13,.20,.045),vec3(.30,.27,.10),vr*vr),vy);
      float tr=pow(max(dot(-v,soleil),0.),3.);float lu=.35+.5*max(soleil.y,0.)+vg*.30*vy;
      vec3 c=b*(amb*(.35+.9*vy)+cSoleil*lu*(.3+.7*vy)+cSoleil*tr*1.6*vy);
      gl_FragColor=vec4(voile(c,length(cameraPosition-wp)),1.);}`,
  }));
  herbe.frustumCulled = false; scene.add(herbe);

  // bleuets
  const NF = mobile ? 700 : 1500, gf = new THREE.InstancedBufferGeometry(), cf = new THREE.PlaneGeometry(0.15, 0.15); cf.rotateX(-0.75);
  gf.index = cf.index; gf.attributes.position = cf.attributes.position; gf.attributes.uv = cf.attributes.uv; const af = new Float32Array(NF * 4);
  for (let i = 0; i < NF; i++) { const z = 38.5 - rnd() ** 1.3 * 31, x = (rnd() - 0.5) * (16 + (45 - z) * 1.9); af.set([x, H(x, z), z, 0.35 + rnd() * 0.4], i * 4); }
  gf.setAttribute('a1', new THREE.InstancedBufferAttribute(af, 4));
  const fleurs = new THREE.Mesh(gf, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: pick('t', 'vent', 'fleurs', 'amb', 'cSoleil', 'bas', 'brume'),
    vertexShader: `attribute vec4 a1;uniform float fleurs;varying vec3 wp;varying vec2 q;varying float k;${GL}${VENT}void main(){vec2 w=souffle(a1.xz);q=uv*2.-1.;k=h21(a1.xz);wp=a1.xyz+position*fleurs*(.75+k*.5)+vec3(w.x*.45,a1.w*fleurs,w.y*.45);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    fragmentShader: `varying vec3 wp;varying vec2 q;varying float k;uniform float fleurs;uniform vec3 amb,cSoleil;${BRUME}void main(){float r=length(q),a=atan(q.y,q.x);float rouge=step(.68,k);float b=mix(.66+.30*abs(sin(a*4.+k*9.)),.84+.1*sin(a*4.+k*9.),rouge);if(fleurs<.02||r>b)discard;vec3 c=mix(mix(vec3(.10,.05,.30),vec3(.07,.17,.85),smoothstep(.18,.5,r)),mix(vec3(.02,.01,.01),vec3(.85,.05,.02),smoothstep(.16,.32,r)),rouge);gl_FragColor=vec4(voile(c*(amb+cSoleil*.7)*1.3,length(cameraPosition-wp)),1.);}`,
  }));
  fleurs.frustumCulled = false; scene.add(fleurs);

  // arbres : tronc, branches et feuilles qui frémissent
  function arbre(nf, taille) {
    const pos = [], nor = [], col = [], r = hasard(nf);
    const cyl = (a, b, ra, rb) => { const g = new THREE.CylinderGeometry(rb, ra, a.distanceTo(b), 7, 1, true).toNonIndexed(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1))); pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) col.push(0.10, 0.075, 0.055, 0); };
    const o = new THREE.Vector3(0, -0.4, 0), f = new THREE.Vector3(0.1, 2.6, 0); cyl(o, f, 0.34, 0.24); const bouts = [];
    for (let i = 0; i < 9; i++) { const a = i * 2.4, b = f.clone().add(new THREE.Vector3(Math.cos(a) * (1.3 + r()), 1.3 + r() * 2, Math.sin(a) * (1.3 + r()))); cyl(f, b, 0.13, 0.07); for (let j = 0; j < 2; j++) { const e = b.clone().add(new THREE.Vector3((r() - 0.5) * 2.4, 0.5 + r() * 1.3, (r() - 0.5) * 2.4)); cyl(b, e, 0.08, 0.03); bouts.push(e); } }
    for (let i = 0; i < nf; i++) {
      const c = bouts[i % bouts.length], u = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), p = c.clone().addScaledVector(u, 1.75 * Math.cbrt(r())), ax = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), bx = new THREE.Vector3().crossVectors(ax, u).normalize();
      const s = taille * (0.6 + r() * 0.7), A = p.clone().addScaledVector(ax, s), B = p.clone().addScaledVector(bx, s * 0.5), D = p.clone().addScaledVector(ax, -s), G = p.clone().addScaledVector(bx, -s * 0.5), nn = p.clone().sub(new THREE.Vector3(0, 4.6, 0)).normalize().addScaledVector(u, 0.5).normalize(), t = 0.7 + r() * 0.6;
      for (const q of [A, B, D, A, D, G]) { pos.push(q.x, q.y, q.z); nor.push(nn.x, nn.y, nn.z); col.push(0.085 * t, 0.15 * t, 0.035 * t, 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('teinte', new THREE.Float32BufferAttribute(col, 4)); return g;
  }
  const mArbre = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  mArbre.onBeforeCompile = (s) => {
    s.uniforms.t = U.t; s.uniforms.vent = U.vent;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 teinte;varying vec3 vT;${GL}${VENT}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvT=teinte.rgb;vec3 oo=(instanceMatrix*vec4(position,1.)).xyz;vec2 ww=souffle(oo.xz*.7);transformed.xz+=ww*position.y*.045;transformed+=teinte.a*.07*vec3(sin(t*4.1+oo.x*3.+oo.y*2.),sin(t*5.3+oo.z*3.),sin(t*4.7+oo.y*4.))*(.4+length(ww));`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vT;').replace('#include <color_fragment>', 'diffuseColor.rgb=vT;').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');
  };
  const poser = (g, L) => { const m = new THREE.InstancedMesh(g, mArbre, L.length); L.forEach(([x, z, s], i) => m.setMatrixAt(i, M.compose(V.set(x, H(x, z), z), Q.setFromEuler(E.set(0, x * 7, 0)), S.setScalar(s)))); m.castShadow = true; m.frustumCulled = false; scene.add(m); };
  poser(arbre(mobile ? 9000 : 20000, 0.13), [[-12.5, 24, 1.5]]);
  const bois = []; for (let i = 0; i < 400 && bois.length < (mobile ? 45 : 80); i++) { const a = rnd() * 6.283, r = 1 + rnd() * 1.1, x = 6 + Math.cos(a) * 60 * r, z = -66 + Math.sin(a) * 42 * r; if (z > 8 || Math.abs(z - ruZ(x)) < 5 || (Math.abs(x - 8) < 22 && z > -45)) continue; bois.push([x, z, 0.75 + rnd() * 0.8]); }
  poser(arbre(mobile ? 700 : 1300, 0.34), bois);

  // ---------- village
  const VC = { x: 6, z: -66 }, groupe = new THREE.Group(); scene.add(groupe);
  const pierre = (c, tuile) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 }); m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vNo;').replace('#include <begin_vertex>', `#include <begin_vertex>\nmat4 imx=mat4(1.);\n#ifdef USE_INSTANCING\nimx=instanceMatrix;\n#endif\nvec4 wq=modelMatrix*imx*vec4(position,1.);vec3 ec=vec3(length(imx[0].xyz),length(imx[1].xyz),length(imx[2].xyz));vW=${tuile ? 'position*ec' : 'position*ec+wq.xyz*0.'};vNo=normal;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying vec3 vNo;${GL}`).replace('#include <color_fragment>', tuile
      ? 'float rg=vW.y*3.4+vW.z*0.;float cl=vW.x*3.2+floor(rg)*.5;diffuseColor.rgb*=(.72+.5*h21(vec2(floor(cl),floor(rg))))*(.62+.38*smoothstep(0.,.35,fract(rg)))*(.85+.15*sin(cl*6.283));'
      : 'vec2 pp=abs(vNo.x)>.5?vW.zy:vW.xy;pp*=vec2(1.5,2.6);pp.x+=floor(pp.y)*.5;vec2 fp=fract(pp);float jo=smoothstep(0.,.10,fp.x)*smoothstep(0.,.14,fp.y);diffuseColor.rgb*=(.66+.5*h21(floor(pp)))*(.7+.3*jo)*(.8+.35*fbm(vW.xy*.6+vW.zz*.5));');
  }; m.customProgramCacheKey = () => (tuile ? 'tuile' : 'pierre'); return m; };
  const mMur = pierre('#c9b48f'), mToit = pierre('#8a4a34', true), mGris = pierre('#a59c8c');
  const mFen = new THREE.MeshBasicMaterial({ color: '#ffb04a', toneMapped: false }); mFen.fog = true;
  const cube = new THREE.BoxGeometry(1, 1, 1); cube.translate(0, 0.5, 0);
  const prisme = new THREE.BufferGeometry(); { const a = [-.5, 0, .5], b = [.5, 0, .5], c = [.5, 1, 0], d = [-.5, 1, 0], e = [-.5, 0, -.5], f = [.5, 0, -.5]; prisme.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, a, c, d, f, e, d, f, d, c, b, f, c, e, a, d, e, f, b, e, b, a].flat(), 3)); prisme.computeVertexNormals(); }
  const fen = new THREE.PlaneGeometry(1, 1);
  const NM = 58, murs = new THREE.InstancedMesh(cube, mMur, NM), toits = new THREE.InstancedMesh(prisme, mToit, NM), fens = new THREE.InstancedMesh(fen, mFen, NM * 5);
  for (const m of [murs, toits, fens]) { m.frustumCulled = false; m.castShadow = m !== fens; m.receiveShadow = m !== fens; groupe.add(m); }
  let maisons = [], G = new Float32Array(NM), cible = new Float32Array(NM);
  const eglise = new THREE.Group(), chateau = new THREE.Group(); groupe.add(eglise, chateau);
  const bloc = (g, m, geo, x, y, z, sx, sy, sz, ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.y = ry; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  bloc(eglise, mGris, cube, 3, -3, 0, 15, 11, 7.5); bloc(eglise, mToit, prisme, 3, 8, 0, 16, 4.6, 8.8); bloc(eglise, mGris, cube, -7, -3, 0, 5.4, 21, 5.4);
  const fleche = bloc(eglise, mToit, new THREE.ConeGeometry(0.72, 1, 4).translate(0, 0.5, 0), -7, 18, 0, 5.6, 9, 5.6, 0); fleche.geometry.rotateY(Math.PI / 4);
  for (const x of [-1, 3, 7]) { const o = bloc(eglise, mFen, fen, x, 4.4, 3.8, 1, 3, 1); o.castShadow = false; } for (const x of [-7]) bloc(eglise, mFen, fen, x, 14.5, 2.75, 1, 2.4, 1).castShadow = false;
  eglise.position.set(9, H(9, -68), -68); eglise.rotation.y = 0.2;
  const cren = (x, y, z, l, ry) => { for (let i = 0; i < l; i += 1.7) bloc(chateau, mGris, cube, x + Math.cos(ry) * (i - l / 2 + 0.5), y, z - Math.sin(ry) * (i - l / 2 + 0.5), 0.95, 1.2, 0.95, ry); };
  const rond = new THREE.CylinderGeometry(0.5, 0.55, 1, 16).translate(0, 0.5, 0);
  bloc(chateau, mGris, cube, 0, -4, 0, 9, 25, 9); for (const z of [-4, 4]) cren(0, 21, z, 9, 0); for (const x of [-4, 4]) cren(x, 21, 0, 9, Math.PI / 2);
  for (const [x, z] of [[-13, 10], [13, 10], [-13, -10], [13, -10]]) { bloc(chateau, mGris, rond, x, -7, z, 6, 19, 6); bloc(chateau, mToit, new THREE.ConeGeometry(0.62, 1, 16).translate(0, 0.5, 0), x, 12, z, 6, 6, 6); }
  bloc(chateau, mGris, cube, 0, -7, 10, 22, 14.5, 1.6); cren(0, 7.5, 10, 21, 0); bloc(chateau, mGris, cube, -13, -7, 0, 1.6, 14.5, 18); bloc(chateau, mGris, cube, 13, -7, 0, 1.6, 14.5, 18);
  for (const y of [7, 14]) for (const x of [-2, 2]) bloc(chateau, mFen, fen, x, y, 4.55, 0.7, 1.9, 1).castShadow = false;
  chateau.position.set(-22, H(-22, -70) + 1.5, -70); chateau.rotation.y = 0.32;

  function batir(seed, reg) {
    relief = reg.relief; modeler(); mMur.color.set(reg.mur); mToit.color.set(reg.toit);
    fleche.scale.y = 5 + reg.pente * 13;
    const r = hasard(seed); maisons = [];
    for (let e = 0; e < 6000 && maisons.length < NM; e++) {
      const a = r() * 6.283, d = 0.2 + r() * 0.72, x = VC.x + Math.cos(a) * 58 * d, z = VC.z + Math.sin(a) * 37 * d + 3;
      if (Math.hypot(x - 9, z + 68) < 15 || Math.hypot(x + 22, z + 70) < 23 || (Math.abs(x - (8 + 7 * Math.sin(z * 0.07))) < 4.5 && z > -58) || maisons.some((m) => Math.hypot(m.x - x, m.z - z) < 8.2)) continue;
      const l = 6 + r() * 3.4; maisons.push({ x, z, y: H(x, z), l, p: 5 + r() * 1.6, h: 3.2 + r() * 2.8, ry: (r() - 0.5) * 0.9 + (r() < 0.3 ? 1.57 : 0), pt: reg.pente * (0.85 + r() * 0.3), d, tt: 0.8 + r() * 0.4 });
    }
    maisons.sort((a, b) => a.d - b.d);
    maisons.forEach((m, i) => { murs.setColorAt(i, C('#fff').multiplyScalar(m.tt)); toits.setColorAt(i, C('#fff').multiplyScalar(1.6 - m.tt)); });
    murs.instanceColor.needsUpdate = toits.instanceColor.needsUpdate = true; G.fill(0);
    maisons.slice(0, 16).forEach((m, i) => { for (let j = 0; j < 14; j++) { const o = (i * 14 + j) * 4; fumee[o] = m.x + m.l * 0.3; fumee[o + 1] = m.y + m.h + m.p * m.pt * 0.5 + 0.6; fumee[o + 2] = m.z; fumee[o + 3] = j / 14 + i * 0.13; } }); gfu.attributes.a.needsUpdate = true;
  }
  const cache = new THREE.Matrix4().makeScale(0, 0, 0);
  maj.push((dt) => {
    let f = 0;
    for (let i = 0; i < NM; i++) {
      const m = maisons[i]; if (!m) { murs.setMatrixAt(i, cache); toits.setMatrixAt(i, cache); for (let j = 0; j < 5; j++) fens.setMatrixAt(f++, cache); continue; }
      G[i] += (cible[i] - G[i]) * Math.min(1, dt * (0.9 + (i % 7) * 0.22)); const g = Math.max(0.0001, G[i]);
      Q.setFromEuler(E.set(0, m.ry, 0));
      murs.setMatrixAt(i, M.compose(V.set(m.x, m.y - 3, m.z), Q, S.set(m.l, (m.h + 3) * g, m.p)));
      toits.setMatrixAt(i, M.compose(V.set(m.x, m.y - 3 + (m.h + 3) * g - 0.02, m.z), Q, S.set(m.l * 1.1 * g, m.p * m.pt * g, m.p * 1.22 * g)));
      for (let j = 0; j < 5; j++) { if (g < 0.93 || ((i * 7 + j * 3) % 5) > 2) { fens.setMatrixAt(f++, cache); continue; } const et = m.h > 4.4 && j > 2 ? 1 : 0; V.set((j % 3 - 1) * m.l * 0.29, 1.5 + et * 2.1, m.p / 2 + 0.03).applyQuaternion(Q); V.x += m.x; V.y += m.y; V.z += m.z; fens.setMatrixAt(f++, M.compose(V, Q, S.set(0.7, 1.05, 1))); }
    }
    murs.instanceMatrix.needsUpdate = toits.instanceMatrix.needsUpdate = fens.instanceMatrix.needsUpdate = true;
  });

  // la fenêtre restée allumée pendant le couvre-feu
  const mSe = new THREE.MeshBasicMaterial({ color: '#ffb35a', transparent: true }), seule = new THREE.Mesh(fen, mSe), lSe = new THREE.PointLight('#ff9a45', 0, 16, 1.6); scene.add(seule, lSe);
  maj.push(() => { seule.visible = e.se > 0.02; mSe.opacity = e.se; lSe.intensity = 16 * e.se; const q = maisons.filter((x, i) => i < 50 && Math.abs(x.ry) < 0.5).sort((x, y) => (y.z - Math.abs(y.x + 6) * 0.6) - (x.z - Math.abs(x.x + 6) * 0.6))[0]; if (!q || !seule.visible) return; Q.setFromEuler(E.set(0, q.ry, 0)); V.set(0.2, 1.7, q.p / 2 + 0.07).applyQuaternion(Q); seule.position.set(q.x + V.x, q.y + V.y, q.z + V.z); seule.quaternion.copy(Q); seule.scale.set(0.95, 1.3, 1); lSe.position.copy(seule.position); lSe.position.z += 1.6; });

  // fumées des cheminées
  const fumee = new Float32Array(16 * 14 * 4), gfu = new THREE.BufferGeometry(); gfu.setAttribute('position', new THREE.BufferAttribute(new Float32Array(16 * 14 * 3), 3)); gfu.setAttribute('a', new THREE.BufferAttribute(fumee, 4));
  const uF = { value: 0 }; const pf = new THREE.Points(gfu, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...pick('t', 'cSoleil', 'amb', 'bas', 'vent'), force: uF },
    vertexShader: `attribute vec4 a;uniform float t,vent;varying float k;void main(){k=fract(a.w+t*.06);vec3 p=a.xyz+vec3(k*k*9.*vent+sin(t*.7+a.w*9.)*k,k*8.,k*2.);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=(1.+k*4.5)*620./-m.z;}`,
    fragmentShader: 'varying float k;uniform float force;uniform vec3 cSoleil,amb,bas;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4((amb+cSoleil*.35)*.42+bas*.3,a*a*.26*force*smoothstep(0.,.12,k)*(1.-k));}' }));
  pf.frustumCulled = false; scene.add(pf);

  // feux et torches : flammes face caméra, avec un cortège qui monte au village
  const NT = 26, feux = [[-22, 24.5, -62, 0], [9, 0, -48, 1], [20, 0, -40, 1], [-6, 0, -44, 1]].map(([x, y, z, b]) => ({ x, y: b ? H(x, z) + 0.2 : H(-22, -70) + 9, z, s: b ? 2.6 : 0.01 }));
  const NFl = feux.length + NT, gfl = new THREE.InstancedBufferGeometry(), pl = new THREE.PlaneGeometry(1, 1.9); pl.translate(0, 0.75, 0); gfl.index = pl.index; gfl.attributes.position = pl.attributes.position; gfl.attributes.uv = pl.attributes.uv;
  const af2 = new THREE.InstancedBufferAttribute(new Float32Array(NFl * 4), 4); af2.setUsage(THREE.DynamicDrawUsage); gfl.setAttribute('a', af2);
  const flammes = new THREE.Mesh(gfl, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: pick('t', 'feu'),
    vertexShader: 'attribute vec4 a;varying vec2 u;varying float s;void main(){u=uv;s=a.x+a.z;vec4 m=viewMatrix*vec4(a.xyz,1.);m.xy+=position.xy*a.w;gl_Position=projectionMatrix*m;}',
    fragmentShader: `varying vec2 u;varying float s;uniform float t,feu;${GL}void main(){vec2 p=u*2.-1.;p.y=u.y;p.x+=(fbm(vec2(u.x*2.+s,u.y*2.6-t*2.6))-.5)*u.y*1.5;float l=mix(.62,.02,pow(u.y,.8))*smoothstep(0.,.12,u.y);float a=smoothstep(l,l*.25,abs(p.x))*(1.-smoothstep(.6,1.,u.y+fbm(vec2(s,t*3.))*.35));vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.72,.22),a)*a;gl_FragColor=vec4(c*3.*feu,a*feu);}` }));
  flammes.frustumCulled = false; scene.add(flammes);
  const corps = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.27, 0.85, 3, 8).translate(0, 0.7, 0), new THREE.MeshStandardMaterial({ color: '#1c1613', roughness: 1 }), NT), tetes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 10, 8), new THREE.MeshStandardMaterial({ color: '#8a6248' }), NT);
  corps.frustumCulled = tetes.frustumCulled = false; scene.add(corps, tetes);
  const lampes = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight('#ff8a35', 0, 46, 1.7); scene.add(l); return l; });
  const uC = { value: 0 };
  maj.push(() => {
    const t = U.t.value, A = af2.array; feux.forEach((f, i) => A.set([f.x, f.y, f.z, f.s * (0.9 + 0.12 * Math.sin(t * 9 + i * 3))], i * 4));
    for (let i = 0; i < NT; i++) {
      const u = ((i / NT) * 0.86 + t * 0.006) % 1, z = 0 - u * 60 - 2, x = 8 + 7 * Math.sin(z * 0.07) + (i % 2 ? 0.75 : -0.75), y = H(x, z), pas = Math.abs(Math.sin(t * 3.2 + i)) * 0.07, v = uC.value > 0.02 ? 1 : 0;
      corps.setMatrixAt(i, M.compose(V.set(x, y + pas, z), Q.identity(), S.setScalar(v))); tetes.setMatrixAt(i, M.compose(V.set(x, y + 1.72 + pas, z), Q, S.setScalar(v)));
      A.set([x + 0.42, y + 1.95 + pas, z + 0.1, 0.62 * uC.value], (feux.length + i) * 4);
      if (i % 9 === 0 && lampes[i / 9]) { const l = lampes[i / 9]; l.position.set(x + 0.4, y + 2.6, z + 0.6); l.intensity = 34 * uC.value * U.feu.value * (0.85 + 0.2 * Math.sin(t * 13 + i) * Math.sin(t * 7.1)); }
    }
    const l = lampes[3]; l.position.set(9, H(9, -48) + 2.4, -47); l.intensity = 260 * U.feu.value * (0.85 + 0.12 * Math.sin(t * 11) + 0.08 * Math.sin(t * 17.3));
    af2.needsUpdate = corps.instanceMatrix.needsUpdate = tetes.instanceMatrix.needsUpdate = true;
  });

  // braises et lucioles
  const NE = mobile ? 160 : 320, ab = new Float32Array(NE * 4); for (let i = 0; i < NE; i++) { const b = feux[1 + (i % 3)]; if (i % 2) ab.set([b.x, b.y + 1, b.z, rnd()], i * 4); else ab.set([(rnd() - 0.5) * 34, 0.6 + rnd() * 2.4, 6 + rnd() * 30, 2 + rnd()], i * 4); }
  const gb = new THREE.BufferGeometry(); gb.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NE * 3), 3)); gb.setAttribute('a', new THREE.BufferAttribute(ab, 4));
  const pb = new THREE.Points(gb, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: pick('t', 'feu'),
    vertexShader: `attribute vec4 a;uniform float t;varying float v;varying float lu;void main(){vec3 p=a.xyz;lu=step(2.,a.w);if(lu<.5){float k=fract(a.w+t*.11);p+=vec3(sin(t*.8+a.w*40.)*k*4.+k*7.,k*17.,cos(t*.6+a.w*30.)*k*4.);v=(1.-k)*2.2;}else{p+=vec3(sin(t*.31+a.w*50.),sin(t*.5+a.w*90.)*.5,cos(t*.27+a.w*70.))*1.8;v=pow(max(sin(t*1.1+a.w*60.),0.),3.)*1.6;}vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp((lu<.5?90.:70.)/-m.z,1.5,9.);}`,
    fragmentShader: 'varying float v,lu;uniform float feu;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(vec3(1.,.42,.1),vec3(.75,1.,.3),lu)*v,smoothstep(1.,.1,d)*v*feu);}' }));
  pb.frustumCulled = false; scene.add(pb);

  // monument aux morts, drapeaux au vent et assemblée
  const mon = new THREE.Group(), MX = 22, MZ = 24, mPi = new THREE.MeshStandardMaterial({ color: '#cfc6b4', roughness: 0.9 }), mFon = new THREE.MeshStandardMaterial({ color: '#2b2621', roughness: 1 }); scene.add(mon); mon.position.set(MX, H(MX, MZ), MZ); mon.rotation.y = -0.1;
  bloc(mon, mPi, cube, 0, -1, 0, 5, 1.35, 5); bloc(mon, mPi, cube, 0, 0.3, 0, 3.8, 0.35, 3.8); bloc(mon, mPi, cube, 0, 0.6, 0, 2, 1.7, 2); bloc(mon, mPi, cube, 0, 2.25, 0, 2.25, 0.22, 2.25);
  const ob = new THREE.CylinderGeometry(0.5, 0.78, 1, 4).translate(0, 0.5, 0).rotateY(Math.PI / 4); bloc(mon, mPi, ob, 0, 2.4, 0, 1.15, 4.1, 1.15); bloc(mon, mPi, new THREE.ConeGeometry(0.5, 1, 4).translate(0, 0.5, 0).rotateY(Math.PI / 4), 0, 6.5, 0, 1.15, 0.6, 1.15);
  bloc(mon, new THREE.MeshStandardMaterial({ color: '#8d8474' }), cube, 0, 0.95, 1.0, 1.5, 1.05, 0.05); for (let i = 0; i < 7; i++) bloc(mon, mFon, cube, 0, 1.86 - i * 0.12, 1.03, 0.9 + 0.3 * h2(i, 3), 0.035, 0.03);
  const cour = new THREE.TorusGeometry(0.42, 0.12, 8, 22); const co = bloc(mon, new THREE.MeshStandardMaterial({ color: '#3c4f2a', roughness: 1 }), cour, 0, 0.98, 2.15, 1, 1, 1); co.rotation.x = -0.35;
  const mDra = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: pick('t', 'amb', 'cSoleil', 'vent'), vertexShader: 'varying vec2 u;varying float o;uniform float t,vent;void main(){u=uv;vec3 p=position;float k=uv.x;float f=t*5.5-k*7.+uv.y*1.2+modelMatrix[3].x;p.z+=sin(f)*.17*k*(.5+vent);p.y-=k*k*.22+sin(f*.6)*.05*k;o=cos(f)*k;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.);}', fragmentShader: 'varying vec2 u;varying float o;uniform vec3 amb,cSoleil;void main(){vec3 c=u.x<.333?vec3(.02,.06,.32):u.x<.666?vec3(.82):vec3(.62,.02,.03);gl_FragColor=vec4(c*(amb+cSoleil*.32)*(1.+o*.38),1.);}' });
  for (const [x, z] of [[-3.1, 0.4], [3.1, 0.4]]) { bloc(mon, mFon, rond, x, 0, z, 0.09, 5.2, 0.09); const d = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.25, 22, 8).translate(0.95, 0, 0), mDra); d.position.set(x, 4.5, z); mon.add(d); }
  const gens = [], man = ['#26231f', '#33302c', '#3d3a44', '#2a3340', '#4a4036', '#1f1c1a'];
  for (let i = 0; i < 17; i++) { const a = -0.25 + (i / 16) * 3.6 + (h2(i, 1) - 0.5) * 0.12, d = 4.7 + (i % 2) * 1.0 + h2(i, 5) * 0.7; const x = Math.cos(a) * d, z = -Math.sin(a) * d * 0.75 + 0.6, y = H(MX + x, MZ + z) - H(MX, MZ), k = 0.9 + h2(i, 9) * 0.16, m2 = new THREE.MeshStandardMaterial({ color: man[i % 6], roughness: 1 });
    const p = new THREE.Group(); p.position.set(x, y, z); p.scale.setScalar(k); const c1 = bloc(p, m2, new THREE.CylinderGeometry(0.2, i % 3 ? 0.29 : 0.4, 1.38, 9).translate(0, 0.75, 0), 0, 0, 0, 1, 1, 0.8); bloc(p, new THREE.MeshStandardMaterial({ color: '#b98f72' }), new THREE.SphereGeometry(0.125, 9, 8), 0, 1.6, 0, 1, 1.15, 1); bloc(p, mFon, new THREE.CylinderGeometry(0.13, 0.15, 0.12, 9), 0, 1.75, 0, 1, 1, 1); if (i % 3) bloc(p, mFon, new THREE.CylinderGeometry(0.24, 0.24, 0.025, 12), 0, 1.7, 0, 1, 1, 1); mon.add(p); gens.push(p); }
  maj.push(() => { mon.visible = e.mo > 0.02; mon.position.y = H(MX, MZ) - (1 - e.mo) * 9; gens.forEach((p) => p.visible = e.ge > 0.5); gens.forEach((p, i) => p.rotation.z = Math.sin(U.t.value * 0.7 + i * 2.1) * 0.018); });

  // oiseaux
  const NO = 18, go = new THREE.InstancedBufferGeometry(); go.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -.35, 0, 0, .35, -1.1, 0, .1, 0, 0, .35, 0, 0, -.35, 1.1, 0, .1], 3)); const ao = new Float32Array(NO); for (let i = 0; i < NO; i++) ao[i] = i; go.setAttribute('i', new THREE.InstancedBufferAttribute(ao, 1));
  const uO = { value: 0 }, ois = new THREE.Mesh(go, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { t: U.t, on: uO }, vertexShader: 'attribute float i;uniform float t,on;void main(){float a=t*.16+i*.09+sin(i*7.)*.25;float r=34.+sin(i*3.)*9.;vec3 c=vec3(6.+cos(a)*r,38.+sin(i*5.)*6.+sin(t*.5+i)*1.5,-58.+sin(a)*r);vec3 p=position*.85*on;p.y+=abs(p.x)*sin(t*7.+i*2.)*.75;float s=sin(-a),k=cos(-a);p.xz=mat2(k,-s,s,k)*p.xz;gl_Position=projectionMatrix*viewMatrix*vec4(c+p,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(.015,.017,.025,1.);}' }));
  ois.frustumCulled = false; scene.add(ois);

  // astres
  const astre = new THREE.DirectionalLight('#fff', 1); astre.castShadow = true; astre.shadow.mapSize.setScalar(mobile ? 1024 : 2048); Object.assign(astre.shadow.camera, { left: -75, right: 75, top: 60, bottom: -60, near: 1, far: 320 }); astre.shadow.bias = -0.0006; astre.shadow.normalBias = 0.35; astre.target.position.set(4, 4, -38); scene.add(astre, astre.target);
  const hemi = new THREE.HemisphereLight('#fff', '#000', 1); scene.add(hemi);

  // ---------- époques
  const T = (o) => ({ soleil: new THREE.Vector3(...o.s).normalize(), cS: C(o.c).multiplyScalar(o.i), haut: C(o.haut), bas: C(o.bas), amb: C(o.amb).multiplyScalar(o.ai), se: 0, ge: 0, ...o.n });
  const ETATS = [
    T({ s: [-0.42, 0.5, -0.78], c: '#a9bcff', i: 1.5, haut: '#0c1738', bas: '#33457a', amb: '#6a85c8', ai: 0.6, n: { et: 1, nu: 0.42, di: 1, br: 0.0040, fl: 0, feu: 1, lu: 1, ve: 1, fen: 1.6, cor: 1, ois: 0, fum: 0.9, nb: 30, ch: 1, mo: 0, expo: 1.35 } }),
    T({ s: [-0.62, 0.24, -0.62], c: '#ffbd78', i: 3.8, haut: '#5a78a4', bas: '#f3bd86', amb: '#b8b2c4', ai: 1.0, n: { et: 0, nu: 0.5, di: 1, br: 0.0028, fl: 0.3, feu: 0, lu: 0, ve: 1.1, fen: 0.7, cor: 0, ois: 1, fum: 0.8, nb: 44, ch: 1, mo: 0, expo: 0.95 } }),
    T({ s: [0.5, 0.42, -0.6], c: '#d3d4d2', i: 1.3, haut: '#7b838c', bas: '#c4c2ba', amb: '#b4b8bc', ai: 1.0, n: { et: 0, nu: 0.85, di: 0, br: 0.0046, fl: 0.9, feu: 0, lu: 0, ve: 0.6, fen: 0, cor: 0, ois: 0, fum: 0, nb: 52, ch: 0.34, mo: 0, expo: 0.95 } }),
    T({ s: [-0.5, 0.6, 0.45], c: '#efe6d2', i: 2.1, haut: '#8a9098', bas: '#d6d0c2', amb: '#bcbab4', ai: 1.0, n: { et: 0, nu: 0.7, di: 0, br: 0.0040, fl: 1, feu: 0, lu: 0, ve: 0.8, fen: 0, cor: 0, ois: 0, fum: 0.3, nb: 52, ch: 0.34, mo: 1, ge: 1, expo: 0.95 } }),
    T({ s: [-0.55, 0.5, -0.66], c: '#aebfe6', i: 1.25, haut: '#0b1428', bas: '#34425e', amb: '#6b7fa6', ai: 0.62, n: { et: 0.8, nu: 0.62, di: 1, br: 0.0044, fl: 0.4, feu: 0, lu: 0, ve: 0.8, fen: 0, cor: 0, ois: 0, fum: 0.25, nb: 54, ch: 0.34, mo: 1, se: 1, expo: 1.3 } }),
    T({ s: [0.62, 0.55, 0.35], c: '#fff0d2', i: 3.4, haut: '#4a7cb4', bas: '#cfdde4', amb: '#a9c0dc', ai: 1.0, n: { et: 0, nu: 0.5, di: 1, br: 0.0018, fl: 0.7, feu: 0, lu: 0, ve: 1.15, fen: 0, cor: 0, ois: 1, fum: 0.25, nb: 58, ch: 0.34, mo: 1, expo: 0.9 } }),
    T({ s: [-0.5, 0.55, 0.5], c: '#ffeccb', i: 2.9, haut: '#a8b4ba', bas: '#ece2cc', amb: '#cfc8b8', ai: 1.0, n: { et: 0, nu: 0.55, di: 0, br: 0.0036, fl: 1, feu: 0, lu: 0, ve: 1, fen: 0, cor: 0, ois: 1, fum: 0.7, nb: 54, ch: 0.34, mo: 1, ge: 1, expo: 1.0 } }),
    T({ s: [0.74, 0.44, -0.70], c: '#a9bcff', i: 1.5, haut: '#071030', bas: '#2f3f78', amb: '#6a85c8', ai: 0.62, n: { et: 1, nu: 0.46, di: 1, br: 0.0036, fl: 0.8, feu: 1, lu: 1, ve: 1.1, fen: 1.7, cor: 1, ois: 0, fum: 0.9, nb: 54, ch: 1, mo: 1, ge: 1, expo: 1.05 } }),
  ];
  const e = { ...ETATS[0], soleil: ETATS[0].soleil.clone(), cS: ETATS[0].cS.clone(), haut: ETATS[0].haut.clone(), bas: ETATS[0].bas.clone(), amb: ETATS[0].amb.clone() }; let but = 0;
  const m = { e, H, batir, aller(i, sec) { but = i; for (let k = 0; k < NM; k++) cible[k] = k < ETATS[i].nb ? 1 : 0; if (sec) { G.set(cible); for (const k in ETATS[i]) typeof ETATS[i][k] === 'number' ? e[k] = ETATS[i][k] : e[k].copy(ETATS[i][k]); } },
    avancer(dt) {
      U.t.value += dt; const b = ETATS[but], k = 1 - Math.exp(-dt * 0.9);
      for (const c in b) typeof b[c] === 'number' ? e[c] += (b[c] - e[c]) * k : e[c].lerp(b[c], k); e.soleil.normalize();
      U.soleil.value.copy(e.soleil); U.cSoleil.value.copy(e.cS); U.haut.value.copy(e.haut); U.bas.value.copy(e.bas); U.amb.value.copy(e.amb);
      U.etoiles.value = e.et; U.nuages.value = e.nu; U.disque.value = e.di; U.brume.value = e.br; U.fleurs.value = e.fl; U.feu.value = e.feu; U.lueur.value = e.lu; U.vent.value = e.ve; uF.value = e.fum; uC.value = e.cor * e.feu; uO.value = e.ois;
      scene.fog.color.copy(e.bas); scene.fog.density = e.br;
      astre.color.copy(e.cS); astre.intensity = 1; astre.position.copy(astre.target.position).addScaledVector(e.soleil, 150); hemi.color.copy(e.amb).multiplyScalar(1.6); hemi.groundColor.copy(e.amb).multiplyScalar(0.5);
      mFen.color.set('#ff9a3a').multiplyScalar(e.fen * (0.93 + 0.07 * Math.sin(U.t.value * 5)) + 0.012);
      chateau.position.y = H(-22, -70) + 1.5 - (1 - e.ch) * 24; eglise.visible = chateau.visible = true;
      maj.forEach((f) => f(dt));
    } };
  return m;
}
