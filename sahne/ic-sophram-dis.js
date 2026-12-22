// Sophram'ın dış yüzü: kesitte de kalan yeşil çerçeve, tente ve ışıklı tabela; açılan orta panel; girişteki döşeme ve eşyalar.
import { T, rastgele, std, isik, ekle, grup, sekil, blok, kup, sil, kure, yz, pano, doku, insan, birlestir } from './ortak.js';
import { agac } from './ic-mahalle.js';
import { ozel, plan, KES } from './ic-yeralti.js';
const PI = Math.PI, YS = '#2c5a47', YK = '#21463a', KR = '#fbf3e4', KI = '#b4532a', DUV = 3.5, ON = 5.65, YAN = 6.9;   // YAN: açılan panelin yarı genişliği
const ampul = isik('#ffd28a', 2.6), hale = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), d = x.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, '#ffffff'); d.addColorStop(.45, '#ffffff66'); d.addColorStop(1, '#ffffff00'); x.fillStyle = d; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
const isilti = (p, w, h, x, y, z, k = .4, yat) => { const g = new T.PlaneGeometry(w, h); if (yat) g.rotateX(-PI / 2); const o = ekle(g, new T.MeshBasicMaterial({ map: hale, color: '#ffa94d', transparent: true, opacity: k, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }), p, x, y, z); o.castShadow = o.receiveShadow = false; o.renderOrder = 3; return o; };
const cam = new T.MeshBasicMaterial({ color: '#ffb861', transparent: true, opacity: .3, depthWrite: false, toneMapped: false, fog: false });
// duvar lambası
const aplik = (p, x, y, z, yan) => { const g = grup(p, x, y, z); if (yan) g.rotation.y = PI / 2; blok(g, .2, .34, .08, '#d9a441', 0, -.17, 0, .03); kup(g, .06, .06, .26, '#d9a441', 0, .06, .14); sil(g, .1, .2, .2, '#d9a441', 0, -.1, .26, 16); kure(g, .13, ampul, 0, -.12, .26).castShadow = false; isilti(g, 1.7, 2.2, 0, -.35, .1, .5); return g; };
// camlı pencere: içerisi görünür; pervaz, kayıt ve çiçeklik dışarıda
const R = rastgele(77), yes = ['#4f9a63', '#5fae6d', '#3f8455'], pencere = (p, w, y0, y1, x, z, yan, n = 4) => {
  const g = grup(p, x, 0, z), h = y1 - y0, m = (y0 + y1) / 2; if (yan) g.rotation.y = PI / 2; [-1, 1].forEach(k => kup(g, .13, h + .26, .26, KR, k * (w / 2 + .03), m, .1)); kup(g, w + .32, .13, .26, KR, 0, y1 + .04, .1); blok(g, w + .5, .11, .5, KR, 0, y0 - .1, .2, .04); for (let i = 1; i < n; i++) kup(g, .06, h, .12, KR, -w / 2 + w * i / n, m, .06); kup(g, w, .05, .12, KR, 0, y1 - h * .26, .06);
  const c = ekle(new T.PlaneGeometry(w, h), cam, g, 0, m, .02); c.castShadow = c.receiveShadow = false; c.renderOrder = 2;
  blok(g, w * .86, .26, .32, '#8c5f3a', 0, y0 - .4, .32, .05); for (let i = 0; i < w * 2.6; i++) { const a = -w * .38 + i * .3; if (a > w * .4) break; ekle(new T.IcosahedronGeometry(.16 + R() * .06, 1), std(yes[i % 3], { flatShading: true }), g, a, y0 - .1, .34); if (i % 2) kure(g, .07, i % 4 === 1 ? '#e2604a' : '#fbf3e4', a + .08, y0 + .06, .42); }
};
const tabelaCiz = (x, w, h) => { x.fillStyle = '#17342a'; x.fillRect(0, 0, w, h); const f = `700 ${h * .76}px Fr`; x.font = f; const X = (w - x.measureText('Sophram.').width) / 2, s = x.measureText('Sophram').width; x.shadowColor = '#ffb95e'; for (const b of [h * .3, h * .12, h * .04]) { x.shadowBlur = b; yz(x, 'Sophram', X, h * .7, f, '#fff3d6'); yz(x, '.', X + s, h * .7, f, '#ff8a4c'); } x.shadowBlur = 0; };

// ---- her zaman duran çerçeve: iki yan ayak, alınlık, tabela, tente. t: 0 giriş, 1 kesit (tente toplanır)
export const cerceve = sc => {
  const g = grup(sc), a = grup(g, 0, DUV - .08, ON + .16);
  [-1, 1].forEach(k => { const x = k * (YAN + .75); blok(g, 1.5, DUV, .34, YS, x, 0, ON, .06); blok(g, 1.62, .34, .46, YK, x, 0, ON, .06); blok(g, .92, 1.9, .06, YK, x, .62, ON + .18, .04); blok(g, .76, 1.74, .06, YS, x, .7, ON + .2, .04); aplik(g, x, 2.05, ON + .24); });
  blok(g, 17, .92, .36, YS, 0, DUV - .08, ON, .06); blok(g, 17.3, .14, .62, KR, 0, DUV + .82, ON + .03, .05); blok(g, 17.1, .08, .46, '#d9a441', 0, DUV - .1, ON + .02, .03);
  // tabela: harfler kendi ışığıyla yanar, çevresinde ampuller
  blok(g, 7.1, 1.56, .22, '#d9a441', 0, DUV - .06, ON + .24, .08); const tb = pano(g, 6.8, 1.3, tabelaCiz, 0, DUV + .72, ON + .37, 0, 1, 150); for (let i = 0; i < 17; i++) [.0, 1.44].forEach(y => { const o = kure(g, .06, ampul, -3.36 + i * .42, DUV + y, ON + .38); o.castShadow = false; }); isilti(g, 11, 4.6, 0, DUV + .7, ON + .2, .34);
  { const n = 26, s = 16.9 / n; for (let i = 0; i < n; i++) { const c = i % 2 ? KR : KI, X = -8.45 + s * (i + .5); kup(a, s, .09, 1.7, c, X, 0, .85); ekle(new T.CylinderGeometry(s / 2, s / 2, .08, 14), std(c), a, X, -.03, 1.68).rotation.x = PI / 2 - .42; } }
  birlestir(a); birlestir(g, [a, tb]); ozel(g);
  return { g, kare: t => { a.rotation.x = .42 + t * .72; a.scale.z = 1 - t * .6; } };
};

// ---- açılan orta panel: kapı boşluğu, iki geniş pencere
// iki kanat: ayağın yanından menteşeli; açılırken yana, sütunun arkasına toplanır
export const onPanel = kok => [-1, 1].map(k => {
  const p = grup(kok, k * YAN, 0, 0), S = x => k * (x - YAN), x0 = 1, x1 = YAN, a = 1.75, b = 6.45, kp = (u, v, y, h) => blok(p, v - u, h, .3, YS, S((u + v) / 2), y, ON, .03); kp(x0, a, 0, DUV); kp(b, x1, 0, DUV); kp(a, b, 0, .95); kp(a, b, 2.75, DUV - 2.75); kup(p, x1 - x0, .3, .4, YK, S((x0 + x1) / 2), .15, ON); pencere(p, b - a, .95, 2.75, S((a + b) / 2), ON + .1);
  kp(0, 1, 2.72, DUV - 2.72); blok(p, .16, 2.72, .5, KR, S(1.04), 0, ON + .05, .04); aplik(p, S(1.4), 2.12, ON + .18); blok(p, 1.2, .18, .56, KR, S(.6), 2.7, ON + .05, .04); blok(p, 1.25, .1, 1, '#cdbd9f', S(.625), .02, ON + .55, .06); return p;
});
export const yanDuvar = p => { const X = 8.15, d = (z0, z1, y, h) => blok(p, .3, h, z1 - z0, YS, X + .04, y, (z0 + z1) / 2, .03), P = [[-4.6, -2.2], [-1.1, 1.3], [2.4, 4.8]]; d(-5.8, 5.5, 0, .95); d(-5.8, 5.5, 2.75, DUV - 2.75); let s = -5.8; P.forEach(([a, b]) => { d(s, a, .9, 1.9); s = b; pencere(p, b - a, .95, 2.75, X + .1, (a + b) / 2, 1, 3); }); d(s, 5.5, .9, 1.9); kup(p, .4, .3, 11.3, YK, X, .15, -.15); [-1.65, 1.85].forEach(z => aplik(p, X + .18, 2.2, z, 1)); blok(p, .7, .14, 11.8, KR, X + .1, DUV - .1, -.1, .05); };

// ---- girişte binanın önü: taş döşeme, ışık lekeleri, saksılar, menü tahtası, bisiklet, bekleyenler, kurye motoru
const teker = (p, r, x, y, z, kal, c = '#1c2030') => { ekle(new T.TorusGeometry(r, kal, 10, 28), std(c), p, x, y, z); sil(p, r * .16, r * .16, .1, '#c7cfdd', x, y, z, 10).rotation.x = PI / 2; };
const boru = (p, a, b, r, c) => { const u = new T.Vector3(...a), v = new T.Vector3(...b), o = sil(p, r, r, u.distanceTo(v), c, 0, 0, 0, 8); o.position.copy(u); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.clone().sub(u).normalize()); return o; };
let tasDoku; export const doseme = (p, z0, z1, kuyu) => { const t = tasDoku ??= doku(1024, 800, (x, w, h) => { const Q = rastgele(9), e = 40; x.fillStyle = '#cbbd9f'; x.fillRect(0, 0, w, h); for (let j = 0; j < h / e; j++) for (let i = -1; i < w / 64; i++) { x.fillStyle = ['#e6d9be', '#dfd0b2', '#ebdfc6', '#d9caac'][Math.floor(Q() * 4)]; x.beginPath(); x.roundRect(i * 64 + (j % 2) * 32 + 2, j * e + 2, 60, e - 4, 7); x.fill(); } }), g = new T.ShapeGeometry(plan(-13, 17.6, z0, z1, kuyu)), u = g.attributes.uv; t.wrapS = t.wrapT = T.RepeatWrapping; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 26, u.getY(i) / 20.6); const o = ekle(g.rotateX(-PI / 2), new T.MeshStandardMaterial({ map: t, roughness: .9 }), p, 0, .012, 0); o.castShadow = false; return o; };
export const onu = p => {
  doseme(p, KES, 11.9);
  isilti(p, 6.4, 6, -4.2, .13, 7.7, .5, 1); isilti(p, 6.4, 6, 4.2, .13, 7.7, .5, 1); isilti(p, 3.4, 7, 0, .17, 7.8, .55, 1); [-3.4, .1, 3.6].forEach(z => isilti(p, 5, 3.6, 9.9, .03, z, .5, 1));
  const saksi = (x, z, k, c, tur) => { const g = grup(p, x, .02, z); g.scale.setScalar(k); sil(g, .42, .32, .62, c, 0, 0, 0, 20); sil(g, .47, .47, .12, c, 0, .56, 0, 20); if (tur) { [[0, .95, .46], [0, 1.5, .37], [0, 1.95, .26]].forEach(([a, y, r]) => ekle(new T.IcosahedronGeometry(r, 2), std('#3f8455', { flatShading: true }), g, a, y, 0)); } else for (let i = 0; i < 7; i++) { const w = i * .9; ekle(new T.IcosahedronGeometry(.24, 1), std(yes[i % 3], { flatShading: true }), g, Math.cos(w) * .2, .82 + (i % 3) * .1, Math.sin(w) * .2); kure(g, .08, i % 2 ? '#e79ab0' : '#fbf3e4', Math.cos(w) * .34, .98 + (i % 2) * .1, Math.sin(w) * .34); } };
  [[-1.75, 6.5, 1.05, '#c4693f', 1], [1.75, 6.5, 1.05, '#c4693f', 1], [8.9, 6.1, 1.15, '#fbf3e4'], [9.7, 6.7, .85, '#c4693f'], [-8.9, 6.4, 1.1, '#fbf3e4'], [9, -5.4, 1, '#c4693f', 1], [8.8, 11.2, .95, '#fbf3e4']].forEach(a => saksi(...a));
  // menü tahtası
  { const g = grup(p, -1.75, .1, 10.9); g.rotation.y = .55; [-1, 1].forEach(k => { const o = grup(g, 0, 0, k * .22); o.rotation.x = -k * .16; blok(o, .95, 1.5, .07, '#8c5f3a', 0, 0, 0, .03); }); const t = pano(g, .8, 1.22, (x, w, h) => { x.fillStyle = '#24392f'; x.fillRect(0, 0, w, h); yz(x, 'Bugün', w / 2, 66, '700 50px Fr', '#f2c66d', 'center'); ['Köfte', 'Mercimek', 'Künefe'].forEach((s, i) => yz(x, s, w / 2, 134 + i * 46, '600 34px Dm', '#fbf3e4', 'center')); }, 0, .78, .175, 0, .8, 230); t.rotation.x = -.16; }
  // bisiklet: sağ duvarın önünde
  { const g = grup(p, 9.5, .02, 2.2), c = '#3f78b5'; g.rotation.y = PI / 2 - .1; g.rotation.x = -.08; g.scale.setScalar(1.15); [-.68, .68].forEach(x => teker(g, .42, x, .46, 0, .045)); const A = [-.68, .46, 0], B = [-.05, .42, 0], C = [-.28, 1.02, 0], D = [.44, 1.04, 0], F = [.68, .46, 0]; [[A, B], [A, C], [B, C], [B, D], [C, D], [D, F]].forEach(([u, v]) => boru(g, u, v, .035, c)); boru(g, D, [.4, 1.26, 0], .03, '#c7cfdd'); boru(g, [.4, 1.26, -.26], [.4, 1.26, .26], .03, '#2b3148'); blok(g, .34, .08, .18, '#6b4a33', -.32, 1.08, 0, .04); blok(g, .36, .26, .4, '#c08f5c', .72, .98, 0, .05); }
  // kurye motoru: yolun kenarında, dayalı
  { const g = grup(p, 10.7, .02, 9.2), c = KI; g.rotation.y = 2.55; g.scale.setScalar(1.25); [-.72, .74].forEach(x => teker(g, .32, x, .36, 0, .11)); blok(g, .9, .16, .42, c, 0, .4, 0, .08); blok(g, .78, .46, .42, c, -.5, .5, 0, .14); blok(g, .74, .13, .36, '#2b2020', -.42, .96, 0, .06); const n = grup(g, .52, .46, 0); n.rotation.z = .28; blok(n, .16, .92, .46, c, 0, 0, 0, .07); boru(g, [.74, .36, 0], [.42, 1.36, 0], .045, '#c7cfdd'); boru(g, [.4, 1.38, -.32], [.4, 1.38, .32], .035, '#2b3148'); kure(g, .12, ampul, .55, 1.16, 0).castShadow = false; blok(g, .72, .68, .68, YS, -.86, 1.06, 0, .07); blok(g, .74, .08, .7, KR, -.86, 1.7, 0, .06); boru(g, [0, .4, .1], [-.1, .02, .34], .03, '#2b3148'); }
  // kapıda masa bekleyen iki kişi
  [[-.55, 8.3, 2.75, { ust: '#3f78b5', alt: '#2b3148', sac: '#4b2f22' }], [.5, 8.5, -2.5, { ust: '#e79ab0', alt: '#54585f', sac: '#2b2020', uzun: 1 }]].forEach(([x, z, r, o], i) => { const k = insan(p, o); k.position.set(x, .14, z); k.rotation.y = r; k.userData.kol[i].rotation.x = -.9; k.userData.bas.rotation.y = i ? .3 : -.3; });
};
// ---- arka köşede baca ve ince duman
export const baca = p => { const g = grup(p, -8.75, 0, -4.4); blok(g, .7, 5.6, .7, '#a65a3c', 0, 0, 0, .05); blok(g, .92, .2, .92, KR, 0, 5.6, 0, .06); const d = [0, 1, 2, 3, 4].map(() => { const o = kure(g, .32, new T.MeshBasicMaterial({ map: null, color: '#cdd3ea', transparent: true, opacity: 0, depthWrite: false })); o.castShadow = o.receiveShadow = false; return o; }); birlestir(g, d); ozel(g); return { g, kare: t => d.forEach((o, i) => { const u = (t * .16 + i / 5) % 1; o.position.set(Math.sin(u * 5 + i) * .22 + u * .7, 6 + u * 3.4, 0); o.scale.setScalar(.5 + u * 1.5); o.material.opacity = .2 * Math.sin(u * PI); }) }; };
