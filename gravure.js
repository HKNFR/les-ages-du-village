// L'illustration animée : ciel qui glisse, feuillages au vent, rivière, fumées, fenêtres, torches, oiseaux.
export const L = 1344, Ht = 756; // dimensions de repère de l'illustration
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;
uniform sampler2D decorA,masquesA,lumieresA,decorB,masquesB,lumieresB,ciel;uniform float fondu;float K;uniform vec2 res;uniform vec4 cadre;uniform vec2 regard;uniform float t,marche,chiens,bal,nuit,brume,couleur,chaud,fen,seule,portrait,voile;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int k=0;k<5;k++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec4 D(vec2 p){return K<.002?texture2D(decorA,p):K>.998?texture2D(decorB,p):mix(texture2D(decorA,p),texture2D(decorB,p),K);}
vec4 M(vec2 p){return K<.002?texture2D(masquesA,p):K>.998?texture2D(masquesB,p):mix(texture2D(masquesA,p),texture2D(masquesB,p),K);}
vec4 Lu(vec2 p){return K<.002?texture2D(lumieresA,p):K>.998?texture2D(lumieresB,p):mix(texture2D(lumieresA,p),texture2D(lumieresB,p),K);}
void main(){
  vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);vec2 I=(px-cadre.xy)/cadre.z; // coordonnées de l'illustration
  float prof=smoothstep(180.,720.,I.y);I+=regard*(prof-.45)*9.;
  // l'aquarelle se répand depuis la colline
  if(fondu>.999)K=1.;else{float av=fbm(I*.011)*.55+fbm(I*.05)*.12+distance(I,vec2(700.,330.))/1500.;K=smoothstep(av-.09,av+.09,fondu*1.32-.10);}
  vec2 uv=I/vec2(1344.,756.);vec2 cu=clamp(uv,.002,.998);
  float dedans=smoothstep(43.,49.,I.x)*smoothstep(1301.,1295.,I.x)*smoothstep(37.,43.,I.y)*smoothstep(719.,713.,I.y);
  vec4 m=M(cu);float eau=m.b*(1.-smoothstep(.35,.7,m.g));
  float g=vn(I*.006+vec2(-t*.42,t*.05)),fr=vn(I*.05+vec2(-t*1.6,t*.7))-.5;
  vec2 dep=vec2((pow(g,1.6)*6.5-1.6)+fr*2.4,fr*1.3)*m.g;
  vec2 o=vec2(vn(I*vec2(.05,.22)+vec2(t*1.5,-t*.2)),vn(I*vec2(.045,.2)+vec2(t*1.1+9.,t*.3)))-.5;dep+=o*vec2(9.,3.)*eau;
  if(marche>.01){ // 1914 : la colonne marche, le drapeau flotte
    float a=clamp((I.x-882.)/151.,0.,1.),dc=abs(I.y-mix(641.,601.,a)),lg=mix(40.,24.,a);float w=(1.-smoothstep(lg*.72,lg,dc))*smoothstep(866.,876.,I.x)*(1.-smoothstep(1036.,1048.,I.x));
    float b=clamp((I.x-543.)/164.,0.,1.);w+=.55*(1.-smoothstep(13.,20.,abs(I.y-mix(480.,457.,b))))*smoothstep(538.,546.,I.x)*(1.-smoothstep(702.,710.,I.x));
    dep+=marche*w*vec2(.35*sin(t*3.1+I.x*.24),.95*sin(t*6.2+I.x*.48));
    vec2 q=I-vec2(676.,419.);dep+=marche*(1.-smoothstep(11.,18.,length(q)))*smoothstep(-13.,9.,q.y)*vec2(1.9*sin(t*4.2-q.y*.42),.8*sin(t*3.3-q.x*.4));}
  if(bal>.01){ // 1936 : on danse
    float w=smoothstep(446.,451.,I.x)*(1.-smoothstep(494.,500.,I.x))*smoothstep(436.,441.,I.y)*(1.-smoothstep(463.,469.,I.y));dep+=bal*w*vec2(1.1*sin(t*2.4+I.x*.09),.9*sin(t*4.8+I.x*.27));}
  if(chiens>.01){ // 1946 : les chiens remuent la queue
    float re=smoothstep(-.35,.25,sin(t*.55))*chiens;vec2 q=I-vec2(983.,663.);dep.y+=re*2.6*sin(t*8.)*smoothstep(-14.,12.,q.x)*(1.-smoothstep(13.,20.,abs(q.x)))*(1.-smoothstep(7.,12.,abs(q.y)));
    q=I-vec2(494.,639.);dep.y+=chiens*1.5*sin(t*3.1)*smoothstep(12.,-14.,q.x)*(1.-smoothstep(16.,24.,abs(q.x)))*(1.-smoothstep(6.,11.,abs(q.y)));}
  vec2 du=clamp((I-dep)/vec2(1344.,756.),.002,.998);
  vec3 c=D(du).rgb;
  // ciel : la plaque glisse derrière le clocher
  float sy=clamp((I.y-46.)/262.,0.,1.);vec2 su=vec2((I.x+t*5.5)/1568.,sy);su+=(vec2(fbm(I*.006+t*.02),fbm(I*.006+5.-t*.02))-.5)*vec2(.012,.03);
  vec3 cl=texture2D(ciel,vec2(fract(su.x),clamp(su.y,.01,.99))).rgb;float lc=dot(cl,vec3(.3,.59,.11));
  float sk=smoothstep(.45,.55,m.r)*dedans;
  float ny=sk>0.?fbm(vec2(I.x*.0042+t*.022,I.y*.010)+fbm(I*.008+t*.012)):.5;
  // jour : couleur et chaleur
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l)*vec3(1.05,1.,.90),c,couleur);
  c*=mix(vec3(1.),vec3(1.10,.93,.74),chaud*.8);
  vec3 cj=mix(vec3(lc)*vec3(1.04,1.,.92),cl,min(couleur,1.));cj*=.95+.12*ny;
  cj=mix(cj,cj*vec3(.80,.93,1.06),clamp(couleur-1.,0.,1.)*1.1);
  cj=mix(cj,cj*mix(vec3(1.05,.72,.46),vec3(.80,.70,.70),1.-sy),chaud);
  // nuit
  vec3 cn=pow(max(c,0.),vec3(1.35))*vec3(.20,.27,.47);cn+=vec3(.05,.07,.13)*smoothstep(.35,.8,l)*.7;
  vec4 lu=Lu(du);float vac=.88+.12*sin(t*3.+I.x*.3)*sin(t*1.7+I.y*.2);
  vec3 feu=vec3(1.,.60,.22);
  cn+=(vec3(1.,.72,.32)*lu.r*1.15+(c*feu*1.5+feu*.10)*lu.g*.75)*fen*vac;
  cn+=((vec3(1.,.72,.32)*step(.97,lu.b)+(c*feu*1.7+feu*.08)*lu.b)*seule)*vac;
  cn+=eau*vec3(.30,.40,.62)*pow(max(o.x+o.y+.32,0.),3.)*1.1;
  vec3 sn=mix(vec3(.035,.055,.14),vec3(.15,.19,.36),pow(sy,1.4));
  vec2 lun=vec2(556.,117.);float dl=length(I-lun);float nua=smoothstep(.46,.78,ny);
  vec2 ce=vec2(449.,-260.);float an=t*.006;vec2 q=I-ce;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;vec2 gi=floor(q/11.),gf=fract(q/11.)-.5;float r=h21(gi);
  vec2 dc=(vec2(h21(gi+3.),h21(gi+7.))-.5)*.6;float et=step(.86,r)*exp(-dot(gf-dc,gf-dc)*(60.+r*70.))*(.6+.4*sin(t*(1.+r*5.)+r*40.));
  sn+=vec3(.95,.92,.80)*et*1.5*(1.-nua)*(1.-sy*.6);
  sn+=vec3(1.,.95,.80)*(smoothstep(23.,21.,dl)*(.82+.18*vn(I*.12)))+vec3(.42,.46,.60)*exp(-dl*.016)*.55;
  sn=mix(sn,mix(vec3(.10,.13,.25),vec3(.36,.40,.54),clamp(lc*1.5-.72+exp(-dl*.006)*.5,0.,1.)),nua*.72);sn*=.62+.45*lc;
  sn+=vec3(.42,.17,.05)*smoothstep(.55,1.,sy)*fen*.35;
  c=mix(mix(c,cj,sk),mix(cn,sn,sk),nuit);
  c+=eau*(1.-nuit)*pow(max(o.x+o.y+.25,0.),3.)*.42;
  // brume : elle cache ce que l'on ignore encore
  float eg=smoothstep(120.,60.,abs(I.x-470.))*smoothstep(385.,300.,I.y);
  if(brume>.01){float br=smoothstep(.22,.86,fbm(I*vec2(.0045,.013)+vec2(t*.05,0.))+.27)*brume*smoothstep(215.,330.,I.y)*(1.-smoothstep(560.,700.,I.y)*.65)*(1.-eg);
  c=mix(c,mix(vec3(.90,.87,.80),vec3(.22,.27,.42)+vec3(.30,.13,.03)*fen,nuit),br*.96);}
  // papier et marge de la gravure
  vec3 marge=mix(D(cu).rgb,vec3(.040,.052,.115),nuit*.985);
  c=mix(marge,c,dedans);
  vec3 pap=vec3(.905,.862,.772);if(dedans<1.||portrait>.5)pap=vec3(.945,.905,.822)-.05*fbm(I*.012+3.)-.03*fbm(I*vec2(.7,.6));
  vec3 fond=mix(pap,vec3(.040,.052,.115)+vec3(.9,.88,.78)*step(.992,h21(floor(px/3.)))*.5*(.5+.5*sin(t+px.x)),nuit);
  float dehors=smoothstep(2.,26.,I.x)*smoothstep(1342.,1318.,I.x)*step(0.,uv.y)*smoothstep(754.,734.,I.y);
  float bord=mix(1.,smoothstep(60.,215.,I.y),portrait);c=mix(fond,c,bord*dehors);
  gl_FragColor=vec4(mix(c,pap,voile),1.);}`;
// chemin relevé sur l'illustration : route, porte du châtelet, tablier du pont, rue
const ROUTE = [[720, 698], [800, 687], [855, 667], [900, 655], [950, 638], [1000, 620], [1042, 603], [1060, 589], [1050, 576], [1030, 567], [1018, 561], [974, 551], [956, 547], [938, 543.5], [922, 541], [905, 539.5], [888, 539], [870, 538.5], [850, 533], [830, 528], [800, 521.5], [778, 515.5], [762, 508], [735, 503], [702, 501], [670, 495.5], [645, 491], [622, 486], [596, 484.5], [560, 491], [525, 500], [496, 511]];
// ce qui passe devant les marcheurs : parapets, châtelet, arbre, piles de la porte, muret
const DEVANT = [[[842, 523], [873, 524], [873, 536.5], [895, 536.5], [912, 538], [928, 540.5], [944, 544], [974, 551], [974, 604], [842, 604]], [[766, 523.5], [800, 529], [843, 533], [843, 600], [766, 575]], [[968, 486], [1009, 486], [1009, 578], [968, 578]], [[646, 497], [706, 508.5], [706, 545], [646, 535]], [[602, 452], [646, 452], [646, 518], [602, 518]], [[602, 490], [560, 499], [520, 510], [480, 521], [480, 570], [602, 545]], [[700, 512], [706, 498], [718, 489], [735, 485], [752, 489], [764, 500], [766, 515], [758, 526], [735, 532], [712, 527]]];
const long = [0]; for (let i = 1; i < ROUTE.length; i++) long[i] = long[i - 1] + Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]);
const surRoute = (u) => { const d = u * long.at(-1); let i = 1; while (i < long.length - 1 && long[i] < d) i++; const k = (d - long[i - 1]) / (long[i] - long[i - 1]), a = ROUTE[i - 1], b = ROUTE[i]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };

const REGLAGES = ['nuit', 'brume', 'couleur', 'chaud', 'fen', 'seule', 'torches', 'fumee', 'oiseaux', 'fleurs'];
const E = (s, ...v) => ({ s, ...Object.fromEntries(REGLAGES.map((k, i) => [k, v[i]])) });
// scène (0 village, 1 Moyen Âge, 2 monument), nuit, brume, couleur, chaud, fenêtres, seule, torches, fumée, oiseaux, fleurs
export const ETATS = [E(1, 1, .24, 1, 0, 1, 0, 1, .8, 0, 0), E(6, 0, .08, 1.05, .8, 0, 0, 0, 1, 1, 0), E(0, 0, .55, .30, 0, 0, 0, 0, 0, 0, 0), E(2, 0, .10, .92, 0, 0, 0, 0, .35, 0, 1), E(4, .86, .10, .85, 0, 0, 1, 0, 0, 0, 0), E(3, 0, 0, 1.45, 0, 0, 0, 0, .15, 1, .5), E(0, 0, .06, 1, 0, 0, 0, 0, 1, 1, 0), E(1, 1, .10, 1, 0, 1, 0, 1, .9, 0, 0), E(4, 0, .08, .72, .1, 0, 0, 0, .25, 0, 0), E(5, 0, .06, 1.2, .12, 0, 0, 0, .7, 1, 0), E(6, 0, .05, 1.3, .06, 0, 0, 0, 1, 1, 0), E(7, 0, .08, 1.1, 0, 0, 0, 0, .4, 1, .6), E(7, 0, .08, 1.1, 0, 0, 0, 0, .4, 1, .6), E(8, 0, .03, 1.4, .1, 0, 0, 0, 1, 1, 0), E(8, .82, .05, 1.2, .35, .75, 0, 0, .8, 0, 0), E(9, 0, 0, 1, 0, 0, 0, 0, .8, 0, 0), ...[10, 11, 12].map((s) => E(s, 1, .12, 1, 0, 1, 0, 0, 0, 0, 0)), E(16, 0, 0, 1, 0, 0, 0, 0, .8, 0, 0), E(13, 0, 0, .8, 0, 0, 0, 0, .8, 0, 0)];
ETATS.push(...[[3, 14], [11, 15], [12, 15]].map(([de, s]) => ({ ...ETATS[de], s, de }))); // Carcassonne : mêmes cérémonies, devant la Cité
const FICHIERS = [['decor.webp', 'masques.png', 'lumieres.png'], ['moyenage.webp', 'moyenage-masques.png', 'moyenage-lumieres.png'], ['monument.webp', 'monument-masques.png', null], ['aujourdhui.webp', 'aujourdhui-masques.png', null], ['occupation.webp', 'occupation-masques.png', 'lumieres.png'], ['depart.webp', 'depart-masques.png', null], ['moisson.webp', 'moisson-masques.png', null], ['souvenir.webp', 'souvenir-masques.png', null], ['fete.webp', 'fete-masques.png', 'lumieres.png'], ['cite.webp', 'cite-masques.png', null], ...[1209, 1247, 1355].map((a) => [`cite${a}.webp`, `cite${a}-masques.png`, `cite${a}-lumieres.png`]), ['cite1853.webp', 'cite1853-masques.png', null], ['cite1920.webp', 'cite1920-masques.png', null], ['cite1946.webp', 'cite1946-masques.png', null], ['cite1355.webp', 'cite1355-jour-masques.png', null]], CENTRE = [505, 560, 800, 610, 640, 760, 800, 760, 700, 430, 430, 430, 430, 430, 800, 760, 430], RE = (s) => s === 14 ? 2 : s === 15 ? 7 : s;
const TAN = [1787, 983], V36 = [1706, 977]; // coin des images découpées
const LAMPIONS = [[600, 836, 8], [656, 843, 6], [679, 846, 5], [690, 852, 7], [709, 847, 5], [732, 847, 5], [859, 793, 6], [879, 798, 6], [911, 809, 6], [927, 812, 6], [938, 814, 6], [957, 815, 6], [1001, 814, 6]];
// aujourd'hui : éoliennes (moyeu, pale) et trajet du cycliste, en pixels de l'image d'origine
const EOL = [[2225, 487, 36], [2306, 487, 38], [2367, 507, 26], [2420, 507, 23]], VELO = [[2062, 1116], [1990, 1090], [1930, 1073], [1846, 1050.5], [1800, 1038], [1750, 1031], [1690, 1029], [1630, 1022], [1570, 1008]], K0 = 1344 / 2576;

export async function creerGravure(toile, calque) {
  const gl = toile.getContext('webgl2', { antialias: false, alpha: true, powerPreference: 'high-performance' }) || toile.getContext('webgl', { antialias: false, alpha: true }); if (!gl) throw new Error('webgl');
  const sh = (ty, s) => { const o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = {}; const U = (n) => u[n] ??= gl.getUniformLocation(P, n);
  const texture = async (f) => { const im = f ? await createImageBitmap(await (await fetch('./' + f)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }) : null, x = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, x); if (im) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); if (im && gl.texStorage2D && !f.startsWith('ciel')) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } im?.close(); return x; };
  const grand = Math.max(innerWidth, innerHeight * 1.6) * Math.min(devicePixelRatio, 2) > 1250 && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 4096;
  const scenes = [], charger = (i) => scenes[i] ??= Promise.all(FICHIERS[i].map((f) => texture(grand && f ? f.replace('.webp', '-hd.webp') : f))).then((v) => (scenes[i].pret = v)).catch(() => { scenes[i] = undefined; });
  const lier = (n, x, u0) => { gl.activeTexture(gl.TEXTURE0 + u0); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(U(n), u0); }, poser = (c, i) => ['decor', 'masques', 'lumieres'].forEach((n, k) => lier(n + c, scenes[i].pret[k], (c === 'A' ? 0 : 3) + k));
  const [tc] = await Promise.all([texture('ciel.webp'), charger(0)]); lier('ciel', tc, 6); let sA = 0, sB = 0, fondu = 1, veut = 0, centre = CENTRE[0]; poser('A', 0); poser('B', 0);
  const suivre = () => { if (veut === sB || !scenes[veut]?.pret) { if (veut !== sB) charger(veut); return; } if (veut === sA && fondu < 1) { [sA, sB] = [sB, sA]; fondu = 1 - fondu; } else { if (fondu > 0.5) sA = sB; sB = veut; fondu = 0; } poser('A', sA); poser('B', sB); };
  setTimeout(() => { charger(1); charger(2); charger(3); charger(4); charger(5); charger(6); charger(7); charger(8); }, 1500);
  const cx = calque.getContext('2d'), e = { ...ETATS[6] }; let net = true; // cadrage : jusqu'où descendre pour que l'essentiel reste au-dessus du panneau
  const bas2 = (pied, vue, mi, ma) => Math.max(mi, Math.min(ma, pied - vue)), viser = (vue) => sB >= 9 && !but.de ? bas2(560, vue, 60, 150) : RE(sB) === 2 ? bas2(655, vue, 60, 122) : sB === 8 && but === ETATS[13] ? bas2(694, vue, 88, 178) : RE(sB) === 7 ? ((but === ETATS[12] || but.de === 12) ? bas2(684, vue, 60, 166) : bas2(655, vue, 60, 128)) : sB === 5 ? bas2(682, vue, 88, 185) : sB === 6 && but === ETATS[10] ? bas2(712, vue, 88, 195) : sB === 4 && but === ETATS[8] ? bas2(652, vue, 88, 150) : RE(sB) > 2 ? 88 : 60;
  let dec = 60, but = ETATS[6], t = 0, W = 1, H = 1, q = 1, por = false, reg = [0, 0];
  const velo = new Image(); velo.src = './cycliste.png'; const tandem = new Image(), velo36 = new Image(); tandem.src = './tandem.png'; velo36.src = './velo36.png';
  const bouffees = Array.from({ length: 34 }, (_, i) => ({ c: i % 4, k: i / 34 })), CH = [[281, 320], [369, 322], [727, 325], [683, 322]], ois = Array.from({ length: 9 }, (_, i) => i), pet = Array.from({ length: 26 }, (_, i) => [(i * 0.618) % 1, (i * 0.377) % 1, 0.6 + (i % 5) * 0.12, i % 3]);
  // un cycliste suit VELO de droite à gauche ; ax, ay : point de contact dans son image
  const rouler = (img, uu, al, ax, ay, pente, s, T) => { if (uu < 0 || uu >= 1 || !img.naturalWidth) return; const f = uu * (VELO.length - 1), i = Math.floor(f), [a, b, c, d] = [i - 1, i, i + 1, i + 2].map((n) => VELO[Math.max(0, Math.min(VELO.length - 1, n))]), w = f - i, cr = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * w + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * w * w + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * w ** 3);
    const [X, Y] = T(cr(0) * K0, cr(1) * K0), p = Math.atan2(b[1] - c[1], b[0] - c[0]), z2 = K0 * s * (0.9 + 0.1 * (cr(0) - 1570) / 276); cx.globalAlpha = al * Math.min(1, uu * 12, (1 - uu) * 9); cx.save(); cx.translate(X, Y); cx.rotate(p - pente); cx.scale(z2, z2); cx.drawImage(img, -ax, -ay); cx.restore(); };
  return {
    e, bas: 0, haut: 0, prete: (i) => charger(ETATS[i].s), aller(i, sec) { but = ETATS[i]; veut = but.s; if (sec) { Object.assign(e, but); charger(veut).then(() => { suivre(); fondu = 1; net = true; centre = CENTRE[veut]; }); } },
    taille(w, h, d) { W = w; H = h; q = d; por = w < h; for (const c of [toile, calque]) { c.width = Math.round(w * d); c.height = Math.round(h * d); } gl.viewport(0, 0, toile.width, toile.height); },
    image(dt, rx, ry) {
      t += dt; const k = 1 - Math.exp(-dt * 0.9); for (const n of REGLAGES) e[n] += (but[n] - e[n]) * k; reg = [rx, ry];
      suivre(); fondu = Math.min(1, fondu + dt / 3.2); centre += (CENTRE[veut] - centre) * (1 - Math.exp(-dt * 0.8)); gl.uniform1f(U('fondu'), fondu); const vm = sB === 1 ? fondu : sA === 1 ? 1 - fondu : 0;
      const z = 1.025 + Math.sin(t * 0.045) * 0.018, haut = por ? H * 0.40 : 0; let s = (por ? (this.bas && (but === ETATS[3] || but.de === 3) ? Math.min((H - haut) / 650, (H - this.bas * 0.94 - 60) / 700) : (H - haut) / 650) : this.bas ? Math.min(Math.max(W / 1290, (H - this.haut) / 700), (H - this.bas - this.haut) / 430) : Math.max(W / L, (H - 40) / 700)) * (this.bas ? 1 + (z - 1) * 0.35 : z); const x = por ? W * 0.5 - (centre + Math.sin(t * 0.05) * (60 - 20 * (RE(sB) === 2))) * s : (W - L * s) / 2 + Math.sin(t * 0.06) * 5, y = por ? Math.max(H - 735 * s - this.bas * 0.94, sB >= 9 ? 150 - 218 * s : -1e9) : this.bas ? this.haut - (dec += (viser((H - this.bas - this.haut) / s) - dec) * (net ? 1 : 1 - Math.exp(-dt * 0.7))) * s : (H - 6 - Ht * s) * (H > Ht * s ? 1 : 0.62);
      for (const n of ['nuit', 'brume', 'couleur', 'chaud', 'fen', 'seule']) gl.uniform1f(U(n), e[n]);
      net = false; gl.uniform1f(U('t'), t); gl.uniform1f(U('chiens'), RE(sB) === 7 ? fondu : RE(sA) === 7 ? 1 - fondu : 0); gl.uniform1f(U('bal'), sB === 8 ? fondu : sA === 8 ? 1 - fondu : 0); gl.uniform1f(U('marche'), sB === 5 ? fondu : sA === 5 ? 1 - fondu : 0); gl.uniform1f(U('portrait'), por ? 1 : 0); gl.uniform1f(U('voile'), 0); gl.uniform2f(U('res'), toile.width, toile.height); gl.uniform4f(U('cadre'), x * q, y * q, s * q, 0); gl.uniform2f(U('regard'), rx, ry); gl.drawArrays(gl.TRIANGLES, 0, 3);
      cx.setTransform(q, 0, 0, q, 0, 0); cx.clearRect(0, 0, W, H); const T = (X, Y) => { const p = Math.min(1, Math.max(0, (Y - 180) / 540)); const pr = p * p * (3 - 2 * p); return [x + (X - rx * (pr - 0.45) * 9) * s, y + (Y - ry * (pr - 0.45) * 9) * s]; };
      cx.save(); cx.beginPath(); cx.rect(x + 46 * s, por ? 0 : y + 40 * s, 1252 * s, por ? H : 676 * s); cx.clip();
      const lum = e.torches * Math.max(0, vm * 1.6 - 0.6);
      if (lum > 0.03) {
        const N = 17, M = []; for (let i = 0; i < N; i++) { const uu = (i / N + t * 0.0068) % 1, [X0, Y0] = surRoute(uu), ec = 0.42 + 0.58 * Math.min(1, Math.max(0, (Y0 - 480) / 220)), pres = Math.min(1, Math.max(0, (Y0 - 590) / 40)); const porte = Y0 < 566 && X0 > 970 && X0 < 1022 ? Math.min(1, (X0 - 970) / 5, (1022 - X0) / 6) : 0;
          const [X, Y] = T(X0, Y0 + (i % 2 ? 3 : -3) * pres), h = 25 * ec * s, pas = Math.abs(Math.sin(t * 3 + i)) * 1.1 * ec * s; M.push([X, Y - pas, h, Math.min(1, uu * 14, (1 - uu) * 12) * lum * (1 - porte), i, Y0 < 564]); }
        M.sort((m, n) => m[1] - n[1]);
        for (const loin of [true, false]) {
        for (const [X, Y, h, al, i, der] of M) { if (al < 0.02 || der !== loin) continue; cx.globalAlpha = al; cx.fillStyle = cx.strokeStyle = '#0a0910'; cx.beginPath(); cx.moveTo(X - h * 0.20, Y); cx.lineTo(X - h * 0.13, Y - h * 0.74); cx.lineTo(X + h * 0.13, Y - h * 0.74); cx.lineTo(X + h * 0.22, Y); cx.fill(); cx.beginPath(); cx.arc(X, Y - h * 0.86, h * 0.13, 0, 7); cx.fill(); cx.lineWidth = Math.max(0.8, h * 0.05); cx.beginPath(); cx.moveTo(X + h * 0.12, Y - h * 0.5); cx.lineTo(X + h * 0.3, Y - h * 1.05); cx.stroke();
          const fx = X + h * 0.3, fy = Y - h * 1.2, fl = h * (0.26 + 0.05 * Math.sin(t * 13 + i * 2)); cx.fillStyle = 'rgba(255,205,110,.95)'; cx.beginPath(); cx.moveTo(fx - h * 0.07, fy + h * 0.1); cx.quadraticCurveTo(fx - h * 0.09, fy - fl * 0.4, fx + Math.sin(t * 9 + i) * h * 0.05, fy - fl); cx.quadraticCurveTo(fx + h * 0.1, fy - fl * 0.4, fx + h * 0.07, fy + h * 0.1); cx.fill(); }
        cx.globalAlpha = 1; if (!loin) break; cx.globalCompositeOperation = 'destination-out'; for (const P2 of DEVANT) { cx.beginPath(); P2.forEach(([X, Y], n) => cx[n ? 'lineTo' : 'moveTo'](...T(X, Y))); cx.fill(); } cx.globalCompositeOperation = 'source-over'; }
        cx.globalCompositeOperation = 'lighter'; for (const [X, Y, h, al, i] of M) { if (al < 0.02) continue; cx.globalAlpha = al; const fx = X + h * 0.3, fy = Y - h * 1.2, R = h * 2.7 * (0.85 + 0.15 * Math.sin(t * 11 + i * 4)), g = cx.createRadialGradient(fx, fy, 0, fx, fy, R); g.addColorStop(0, 'rgba(255,150,50,.46)'); g.addColorStop(0.3, 'rgba(230,95,25,.16)'); g.addColorStop(1, 'rgba(200,60,10,0)'); cx.fillStyle = g; cx.fillRect(fx - R, fy - R, R * 2, R * 2); }
        cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1;
      }
      if (e.fumee > 0.03) for (const b of bouffees) { b.k += dt * 0.075; if (b.k > 1) b.k -= 1; const c = CH[b.c], v = b.k, [X, Y] = T(c[0] + v * v * 70 + Math.sin(t * 0.8 + v * 9 + b.c) * 7 * v, c[1] - v * 105), r = (3 + v * 21) * s, al = Math.min(1, v * 8) * (1 - v) * 0.42 * e.fumee, g = cx.createRadialGradient(X, Y, 0, X, Y, r), co = e.nuit > 0.5 ? '120,125,150' : '150,140,128'; g.addColorStop(0, `rgba(${co},${al})`); g.addColorStop(1, `rgba(${co},0)`); cx.fillStyle = g; cx.fillRect(X - r, Y - r, r * 2, r * 2); }
      if (vm > 0.4) for (const [fx, fy, n] of [[634, 122, 19], [692, 136, 15]]) { cx.globalAlpha = Math.min(1, (vm - 0.4) * 2.5); cx.fillStyle = e.nuit > 0.5 ? '#6b4a48' : '#cf7f52'; cx.strokeStyle = e.nuit > 0.5 ? '#1a1826' : '#5b3a26'; cx.lineWidth = 0.8 * s; cx.beginPath(); for (let k = 0; k <= 8; k++) { const [X, Y] = T(fx + k / 8 * n, fy + 1 + Math.sin(t * 5 - k * 0.8 + n) * k * 0.28); k ? cx.lineTo(X, Y) : cx.moveTo(X, Y); } for (let k = 8; k >= 0; k--) { const [X, Y] = T(fx + k / 8 * n, fy + 9 - k * 0.55 + Math.sin(t * 5 - k * 0.8 + n) * k * 0.28); cx.lineTo(X, Y); } cx.closePath(); cx.fill(); cx.stroke(); cx.globalAlpha = 1; }
      const vf = Math.min(1, Math.max(0, (sB === 8 ? fondu : sA === 8 ? 1 - fondu : 0) * 2.4 - 1.2));
      if (vf > 0.01) { // 1936 : tandem, vélo et lampions
        const ombre = e.nuit; if (ombre > 0.02) cx.filter = `brightness(${1 - ombre * 0.55})`;
        rouler(tandem, (t / 30 + 0.3) % 1 / 0.75, vf, 1826 - TAN[0], 1043.5 - TAN[1], 0.25, s, T);
        const u3 = (t / 30 + 0.62) % 1 / 0.34; if (u3 < 1 && velo36.naturalWidth) { const X0 = 1600 + 190 * u3, Y0 = X0 < 1690 ? 1022 + (X0 - 1630) * 0.1 : X0 < 1765 ? 1028 : 1028 + (X0 - 1765) * 0.22, [X, Y] = T(X0 * K0, Y0 * K0), z2 = K0 * s; cx.globalAlpha = vf * Math.min(1, u3 * 7, (1 - u3) * 7); cx.save(); cx.translate(X, Y); if (X0 > 1765) cx.rotate(0.16); cx.scale(z2, z2); cx.drawImage(velo36, V36[0] - 1735, V36[1] - 1028); cx.restore(); }
        cx.filter = 'none'; cx.globalAlpha = 1; const lu = vf * Math.min(1, Math.max(0, e.nuit * 1.9 - 0.15));
        if (lu > 0.01) { cx.globalCompositeOperation = 'lighter'; LAMPIONS.forEach(([X0, Y0, r0], i) => { const [X, Y] = T((X0 + Math.sin(t * 0.9 + i) * 0.8) * K0, Y0 * K0), v = lu * (0.86 + 0.14 * Math.sin(t * 2.3 + i * 1.7)), co = ['255,190,90', '255,140,90', '255,215,130'][i % 3]; for (const [r, al] of [[r0 * K0 * s * 1.15, 0.85], [r0 * K0 * s * 5.5, 0.34]]) { const g = cx.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, `rgba(${co},${al * v})`); g.addColorStop(r0 * 3 > r ? 0.8 : 0.3, `rgba(${co},${al * v * 0.55})`); g.addColorStop(1, `rgba(${co},0)`); cx.fillStyle = g; cx.fillRect(X - r, Y - r, 2 * r, 2 * r); } }); cx.globalCompositeOperation = 'source-over'; }
      }
      const vm2 = Math.min(1, Math.max(0, (sB === 6 ? fondu : sA === 6 ? 1 - fondu : 0) * 2.4 - 1.2));
      if (vm2 > 0.01) { // 1789 : le moulin tourne
        const [X, Y] = T(2313 * K0, 480 * K0), r = 84 * K0 * s; cx.globalAlpha = vm2; cx.strokeStyle = '#3f3024'; cx.lineJoin = 'round';
        for (let n = 0; n < 4; n++) { cx.save(); cx.translate(X, Y); cx.rotate(t * 0.42 + n * Math.PI / 2); cx.lineWidth = 0.7 * s; cx.fillStyle = '#efe3c8'; cx.fillRect(0, -r, r * 0.15, r * 0.74); cx.strokeRect(0, -r, r * 0.15, r * 0.74); cx.fillStyle = '#b39f80'; cx.fillRect(-r * 0.075, -r, r * 0.075, r * 0.72); cx.strokeRect(-r * 0.075, -r, r * 0.075, r * 0.72); cx.lineWidth = 0.4 * s; cx.beginPath(); for (let k = 1; k < 9; k++) { cx.moveTo(0, -r + k * r * 0.082); cx.lineTo(r * 0.15, -r + k * r * 0.082); } cx.stroke(); cx.lineWidth = 1.3 * s; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(0, -r); cx.stroke(); cx.restore(); }
        cx.fillStyle = '#6b563f'; cx.lineWidth = 0.7 * s; cx.beginPath(); cx.arc(X, Y, 2 * s, 0, 7); cx.fill(); cx.stroke(); cx.globalAlpha = 1;
      }
      const vo = Math.min(1, Math.max(0, (sB === 4 ? fondu : sA === 4 ? 1 - fondu : 0) * 2.4 - 1.2)) * Math.min(1, e.nuit * 1.2);
      if (vo > 0.01) { // 1944 : lueurs lointaines, lanterne du poste, patrouille sur le pont
        cx.save(); cx.globalCompositeOperation = 'lighter'; cx.beginPath(); [[1200, 100], [1200, 580], [1480, 565], [1760, 585], [1920, 598], [2060, 566], [2200, 544], [2492, 545], [2492, 100]].forEach(([X, Y], n) => cx[n ? 'lineTo' : 'moveTo'](...T(X * K0, Y * K0))); cx.clip();
        for (const [X0, Y0, pe, ph] of [[1560, 590, 11, 0], [1840, 610, 17, 6], [2300, 560, 23, 13]]) { const v = ((t + ph) % pe) / 3.4, al = v < 1 ? Math.sin(v * Math.PI) ** 2 * 0.34 * vo : 0; if (al < 0.01) continue; const [X, Y] = T(X0 * K0, Y0 * K0), r = 125 * s, g = cx.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, `rgba(255,150,80,${al})`); g.addColorStop(1, 'rgba(255,110,50,0)'); cx.fillStyle = g; cx.fillRect(X - r, Y - r, 2 * r, 2 * r); } cx.restore();
        const lampe = (X, Y, r, al) => { cx.globalCompositeOperation = 'lighter'; const g = cx.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, `rgba(255,190,95,${0.75 * al})`); g.addColorStop(0.12, `rgba(255,165,70,${0.34 * al})`); g.addColorStop(1, 'rgba(255,130,40,0)'); cx.fillStyle = g; cx.fillRect(X - r, Y - r, r * 2, r * 2); cx.globalCompositeOperation = 'source-over'; };
        { const [X, Y] = T((1612 + Math.sin(t * 1.3) * 3) * K0, 978 * K0); lampe(X, Y, 44 * s, vo * (0.88 + 0.12 * Math.sin(t * 7))); }
        const c0 = (t / 46) % 1, al2 = c0 < 0.5 ? c0 * 2 : 2 - c0 * 2, u2 = al2 * al2 * (3 - 2 * al2), f = 1.2 + u2 * 4.6, i = Math.floor(f), w = f - i, X0 = VELO[i][0] + (VELO[i + 1][0] - VELO[i][0]) * w, Y0 = VELO[i][1] + (VELO[i + 1][1] - VELO[i][1]) * w, [X, Y1] = T(X0 * K0, Y0 * K0), h = 26 * s, Y = Y1 - Math.abs(Math.sin(t * 3)) * 0.8 * s, dir = c0 < 0.5 ? -1 : 1;
        cx.globalAlpha = vo; cx.fillStyle = '#0c0b12'; cx.beginPath(); cx.moveTo(X - h * 0.15, Y); cx.lineTo(X - h * 0.13, Y - h * 0.76); cx.lineTo(X + h * 0.13, Y - h * 0.76); cx.lineTo(X + h * 0.15, Y); cx.fill(); cx.beginPath(); cx.arc(X, Y - h * 0.87, h * 0.11, 0, 7); cx.fill(); cx.globalAlpha = 1; lampe(X + dir * h * 0.3, Y - h * 0.32, 36 * s, vo);
      }
      const va = Math.min(1, Math.max(0, (sB === 3 ? fondu : sA === 3 ? 1 - fondu : 0) * 2.4 - 1.2));
      if (va > 0.01) {
        cx.globalAlpha = va; cx.strokeStyle = '#4b3c2f'; cx.fillStyle = '#f1e7d0'; cx.lineWidth = 0.75 * s;
        EOL.forEach(([X0, Y0, r0], i) => { const [X, Y] = T(X0 * K0, Y0 * K0), r = r0 * K0 * s; for (let n = 0; n < 3; n++) { cx.save(); cx.translate(X, Y); cx.rotate(t * (0.75 + i * 0.07) + i * 0.8 + n * 2.0944); cx.beginPath(); cx.moveTo(0, -r * 0.08); cx.quadraticCurveTo(r * 0.09, -r * 0.35, 0, -r); cx.quadraticCurveTo(-r * 0.05, -r * 0.4, 0, -r * 0.08); cx.fill(); cx.stroke(); cx.restore(); } cx.beginPath(); cx.arc(X, Y, r * 0.09, 0, 7); cx.fill(); cx.stroke(); });
        rouler(velo, (t / 26 + 0.45) % 1 / 0.8, va, 38, 60.5, 0.245, s, T);
        cx.globalAlpha = 1;
      }
      if (e.oiseaux > 0.03) { cx.strokeStyle = `rgba(52,38,28,${0.8 * e.oiseaux})`; cx.lineWidth = 1.5 * s; cx.lineCap = 'round'; for (const i of ois) { const an = t * 0.10 + i * 0.13 + Math.sin(i * 5) * 0.2, [X, Y] = T(560 + Math.cos(an) * (250 + Math.sin(i * 3) * 40), 165 + Math.sin(an) * 62 + Math.sin(i * 7) * 18), b = Math.sin(t * 6 + i * 2) * 3.4 * s, l = (5.5 + (i % 3)) * s; cx.beginPath(); cx.moveTo(X - l, Y - b); cx.quadraticCurveTo(X - l * 0.4, Y - Math.abs(b) * 0.4 - 1.5 * s, X, Y); cx.quadraticCurveTo(X + l * 0.4, Y - Math.abs(b) * 0.4 - 1.5 * s, X + l, Y - b); cx.stroke(); } }
      if (e.fleurs > 0.03) for (const [a0, b0, r0, c0] of pet) { const k2 = (b0 + t * 0.028 * r0) % 1, X = ((a0 + t * 0.012 + Math.sin(t * 0.5 + a0 * 30) * 0.012) % 1) * W, Y = k2 * H, r = 5 * r0 * Math.max(0.8, s), an = t * r0 + a0 * 9; cx.save(); cx.translate(X, Y); cx.rotate(an); cx.scale(1, 0.45 + 0.5 * Math.abs(Math.sin(an * 1.3))); cx.globalAlpha = 0.85 * e.fleurs * Math.sin(k2 * Math.PI); cx.fillStyle = c0 ? '#3d5fae' : '#b83a28'; cx.beginPath(); cx.ellipse(0, 0, r, r * 0.55, 0, 0, 7); cx.fill(); cx.restore(); }
      cx.restore();
    },
  };
}
