// Sayda İnşaat'ın dış yüzü: kesitte de kalan lacivert-mor çerçeve, kat kuşakları ve tabela; yana açılan ön yüz; çatının arkasında dev sarı baret; bulvar, komşular; yer altında tek kat.
import { T, rastgele, isik, ekle, grup, blok, kup, sil, kure, yz, pano, insan, birlestir } from './ortak.js';
import { leyla, agac } from './ic-mahalle.js';
import { ozel, plan, taban, tuval, tas, duz, KES } from './ic-yeralti.js';
import { cerceve as sCerceve, onPanel as sPanel, yanDuvar as sYan } from './ic-sophram-dis.js';
import { cerceve as bCerceve, onYuz as bYuz, yanDuvar as bYan, yanAlin as bAlin, arkaBlok as bArka } from './ic-borsa-dis.js';
const PI = Math.PI;
export const GV = '#4a4f92', GK = '#2f3192', KO = '#26285f', AC = '#efecf8', GU = '#c6c1de', BA = '#f6b417', ON = 5.65, YAN = 6.9;
export const A1 = 5.1, A2 = 10.2, A3 = 15.3, DUV = 19.9, CT = DUV + .44, BY = -5.4;   // A1–A3: sonuç, aramalar, eski site katları · DUV: çatının altı · BY: bodrum
const GECE = '#101a33', lamba = isik('#ffdca8', 2.6), cam = new T.MeshBasicMaterial({ color: '#ffc98a', transparent: true, opacity: .24, depthWrite: false, toneMapped: false, fog: false });
const hale = tuval(128, 128, x => { const d = x.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, '#fff'); d.addColorStop(.45, '#ffffff66'); d.addColorStop(1, '#ffffff00'); x.fillStyle = d; x.fillRect(0, 0, 128, 128); });
const isilti = (p, w, h, x, y, z, k = .4, yat, c = '#ffb96a') => { const o = duz(p, w, h, new T.MeshBasicMaterial({ map: hale, color: c, transparent: true, opacity: k, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }), x, y, z); if (yat) o.rotation.x = -PI / 2; o.renderOrder = 3; return o; };
const saydaYaz = (x, w, h) => { x.fillStyle = '#fbfaff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .8, `900 ${h * .84}px Archivo`, GK, 'center'); };
// sarı baret: çatıda, giriş katında ve ziyaretçilerin başında aynı baret
const sr = new T.MeshStandardMaterial({ color: BA, roughness: .32 });
export const baret = (p, x, y, z, k = 1, ry = 0) => { const b = grup(p, x, y, z); b.rotation.y = ry; b.scale.setScalar(k); ekle(new T.SphereGeometry(1.14, 32, 14, 0, PI * 2, 0, PI / 2), sr, b).scale.set(1, .98, 1.16); [[0, .1, 1], [-.42, .065, .925], [.42, .065, .925]].forEach(([a, q, u]) => { const o = ekle(new T.TorusGeometry(1.14 * u, q, 8, 28, PI), sr, b, a, 0, 0); o.rotation.y = PI / 2; o.scale.set(1.16, .98, 1); }); sil(b, 1.3, 1.34, .1, sr, 0, -.08, 0, 40).scale.z = 1.16; sil(b, 1.02, 1.1, .09, sr, 0, -.09, .86, 32).scale.z = .98; return b; };

// ---- her zaman duran çerçeve: köşe ayakları, kat kuşakları, alınlık ve tabela
export const cerceve = sc => {
  const g = grup(sc); [-1, 1].forEach(k => { blok(g, 1.5, DUV, .5, GV, k * (YAN + .75), 0, ON, .06); blok(g, 1.66, .6, .66, KO, k * (YAN + .75), 0, ON, .05); kup(g, .16, DUV - .6, .1, AC, k * (YAN + .75), DUV / 2 + .3, ON + .29); });
  [A1, A2, A3].forEach(y => { blok(g, 17.2, .56, .8, AC, 0, y - .58, ON + .14, .08); kup(g, 17, .07, .05, isik('#ffd79c', 1.5), 0, y - .62, ON + .5); });
  blok(g, 17.3, .3, 1.1, AC, 0, DUV - .22, ON + .2, .08); blok(g, 17, 1.3, .8, GV, 0, DUV + .06, ON + .2, .06); blok(g, 17.4, .22, 1.1, AC, 0, DUV + 1.34, ON + .2, .07);
  blok(g, 6.9, 1.5, .2, '#fbfaff', 0, DUV - .04, ON + .72, .08); const tb = pano(g, 6.6, 1.3, saydaYaz, 0, DUV + .71, ON + .84, 0, 1, 170); isilti(g, 11, 4.4, 0, DUV + .7, ON + .7, .3, 0, '#cfd0ff');
  birlestir(g, [tb]); return { g: ozel(g) };
};
const pencere = (p, w, y0, y1, x, z, yan, n = 2) => { const g = grup(p, x, 0, z), h = y1 - y0, m = (y0 + y1) / 2; if (yan) g.rotation.y = PI / 2; [-1, 1].forEach(k => kup(g, .14, h + .26, .26, AC, k * (w / 2 + .05), m, .1)); [y1 + .06, y0 - .06].forEach(y => kup(g, w + .3, .14, .3, AC, 0, y, .1)); for (let i = 1; i < n; i++) kup(g, .07, h, .12, AC, -w / 2 + w * i / n, m, .06); const c = duz(g, w, h, cam, 0, m, .02); c.renderOrder = 2; };
// balkon: cam korkuluk, açık renk döşeme
const bcam = new T.MeshBasicMaterial({ color: '#b9bdf0', transparent: true, opacity: .32, depthWrite: false, toneMapped: false, fog: false });
const balkon = (p, w, y, x) => { blok(p, w, .16, 1, AC, x, y, ON + .62, .05); const c = duz(p, w - .1, .8, bcam, x, y + .56, ON + 1.08); c.renderOrder = 3; kup(p, w, .07, .08, GU, x, y + .98, ON + 1.08); [-1, 1].forEach(k => { kup(p, .06, .84, .06, GU, x + k * (w / 2 - .04), y + .56, ON + 1.08); kup(p, .05, .07, .9, GU, x + k * (w / 2 - .04), y + .98, ON + .62); }); };
// iki kanat: yan ayaklardan menteşeli, açılırken arkalarına toplanır
export const onYuz = kok => [-1, 1].map(k => {
  const p = grup(kok, k * YAN, 0, 0), S = x => k * (x - YAN), kp = (u, v, y, h) => blok(p, v - u, h, .3, GV, S((u + v) / 2), y, ON, .03), P = [[.35, 2], [2.6, 4.25], [4.85, 6.5]];
  // zemin: geniş camlı lobi, ortada çift kapı
  const a = 2.1, b = 6.5; kp(1.4, a, 0, 4.5); kp(b, YAN, 0, 4.5); kp(a, b, 0, .5); kp(a, b, 3.5, 1); kp(0, 1.4, 3.3, 1.2); pencere(p, b - a, .5, 3.5, S((a + b) / 2), ON + .1, 0, 4); blok(p, .2, 3.3, .56, AC, S(1.42), 0, ON + .05, .04);
  const kapi = grup(p, S(1.32), .05, ON); [.06, 1.14].forEach(x => kup(kapi, .1, 2.9, .1, GK, -k * x, 1.5, 0)); [.1, 2.9].forEach(y => kup(kapi, 1.16, .14, .1, GK, -k * .6, y, 0)); kup(kapi, 1, 2.7, .04, cam, -k * .6, 1.5, 0); sil(kapi, .035, .035, 1, BA, -k * .98, 1, .1, 8); birlestir(kapi); kapi.rotation.y = k * 1.2;
  // üst katlar: üçer pencere, ortadakiler balkonlu
  [A1, A2, A3].forEach((y, j) => { const h = j === 2 ? DUV - y : 4.6; kp(0, YAN, y, 1); kp(0, YAN, y + 3.7, h - 3.7); let s = 0; P.forEach(([u, v]) => { kp(s, u, y + .95, 2.8); s = v; pencere(p, v - u, y + 1, y + 3.7, S((u + v) / 2), ON + .1); }); kp(s, YAN, y + .95, 2.8); balkon(p, 1.9, y + .12, S(3.42)); });
  birlestir(p, [kapi]); return p;
});
export const yanDuvar = p => { const X = 8.15, d = (z0, z1, y, h) => blok(p, .3, h, z1 - z0, GV, X + .04, y, (z0 + z1) / 2, .03), P = [[-4.8, -2.6], [-1.2, 1], [2.4, 4.6]]; [0, A1, A2, A3].forEach((y, j) => { const h = j === 3 ? DUV - y : 5.1; d(-5.8, 5.4, y, 1); d(-5.8, 5.4, y + 3.7, h - 3.7); let s = -5.8; P.forEach(([a, b]) => { d(s, a, y + .95, 2.8); s = b; pencere(p, b - a, y + 1, y + 3.7, X + .1, (a + b) / 2, 1); }); d(s, 5.4, y + .95, 2.8); if (j) { blok(p, .8, .56, 11.4, AC, X + .1, y - .58, -.1, .08); kup(p, .05, .07, 11.2, isik('#ffd79c', 1.5), X + .52, y - .62, -.1); } }); kup(p, .46, .6, 11.2, KO, X, .3, -.15); birlestir(p); };
// alınlığın sağ yanı ve yan tabela: asansör çıkarken gizlenir
export const yanAlin = p => { const X = 8.3; blok(p, 1.1, .3, 11.4, AC, X, DUV - .22, -.2, .08); blok(p, .6, 1.3, 11.4, GV, X, DUV + .06, -.2, .06); blok(p, 1, .22, 11.5, AC, X, DUV + 1.34, -.2, .07); blok(p, .2, 1.5, 6.4, '#fbfaff', X + .42, DUV - .04, -.2, .08); const e = pano(p, 6.1, 1.3, saydaYaz, X + .55, DUV + .71, -.2, PI / 2, 1, 170); birlestir(p, [e]); };
// ---- binanın arkası: aynı boyda arka blok; çatının gerisinde kaide ve dev baret
export const arkaBlok = sc => {
  const g = grup(sc); blok(g, 17, DUV + .2, 5.4, GV, 0, 0, -8.7, .06); [A1, A2, A3].forEach(y => blok(g, 17.5, .56, 5.8, AC, 0, y - .58, -8.7, .08)); blok(g, 17.5, .4, 5.8, AC, 0, DUV + .1, -8.7, .08);
  const P = [isik('#ffd08a', .9), isik('#8f97e6', .2)], R = rastgele(6); [0, A1, A2, A3].forEach(y => [-10.2, -8.1].forEach(z => { kup(g, .1, 2.7, 1.5, AC, 8.52, y + 2.35, z); kup(g, .14, 2.5, 1.3, P[+(R() < .4)], 8.52, y + 2.35, z); }));
  sil(g, 2.5, 2.7, 3.5, GU, 5, DUV + .5, -8.7, 40); [1.2, 2.3].forEach(y => sil(g, 2.72, 2.72, .1, AC, 5, DUV + y, -8.7, 40)); for (let i = 0; i < 14; i++) { const w = i * PI / 7; kure(g, .1, lamba, 5 + Math.cos(w) * 2.72, DUV + .66, -8.7 + Math.sin(w) * 2.62).castShadow = false; } baret(g, 5, DUV + 4.25, -8.7, 3, .35);
  birlestir(g); return { g: ozel(g) };
};

// ---- uzaktan görünen komşular
export const sophramUzak = p => { const g = grup(p), f = sCerceve(g), c = grup(g), s = grup(g); sPanel(c); sYan(s); f.kare(0); kup(g, 15.6, 3, .2, isik('#ffcf8c', .8), 0, 1.7, 3.6); kup(g, .2, 3, 9, isik('#ffcf8c', .8), 6.8, 1.7, -1); blok(g, 17, .5, 11.7, '#fbf3e4', 0, 3.5, -.15, .1); blok(g, 16.4, 3.5, .3, '#2c5a47', 0, 0, -5.8, .05); birlestir(c); birlestir(s); return g; };
const borsaKomsu = p => { const g = grup(p), f = bCerceve(g), c = grup(g), s = grup(g); bYuz(c); bYan(s); bAlin(s); bArka(g); kup(g, 15.6, 4, .2, isik('#ffd9a0', .75), 0, 2.1, 3.4); blok(g, 17, .4, 11.7, '#f1f4fb', 0, 4.6, -.15, .1); f.kare(0); birlestir(c); birlestir(s); return g; };

// ---- çevre: geniş kaldırımlı bulvar; arkada Leyla Pektaş, Borsa Panel ve şehir. on: açılırken yere inen ön şerit
const kaldirim = (p, z0, z1) => { const t = tuval(1024, 512, (x, w, h) => { const Q = rastgele(12); x.fillStyle = '#8b87ab'; x.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = -1; i < 8; i++) { x.fillStyle = ['#c3bed8', '#b9b4d0', '#cbc7de', '#beb9d5'][Math.floor(Q() * 4)]; x.fillRect(i * 128 + j % 2 * 64 + 2, j * 64 + 2, 124, 60); } }), g = new T.ShapeGeometry(plan(-15.5, 27, z0, z1)), u = g.attributes.uv; t.wrapS = t.wrapT = T.RepeatWrapping; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 14, u.getY(i) / 7); const o = ekle(g.rotateX(-PI / 2), new T.MeshStandardMaterial({ map: t, roughness: .88 }), p, 0, .012, 0); o.castShadow = false; };
export const cevre = sc => {
  const g = grup(sc), on = grup(sc), R = rastgele(31), X = [-52, 52], yol = '#47476a', ser = '#efecf8', YX = -19.4; taban(g, ...X, -42, KES, -.64, -.04, '#aaa5c6'); taban(on, ...X, KES, 17.3, -.64, -.04, '#aaa5c6'); taban(on, X[0] - .4, X[1] + .4, KES, 17.9, -1.12, -.62, '#77739a'); kaldirim(g, -13, KES); kaldirim(on, KES, 11.9);
  blok(on, 104, .03, 4.4, yol, 0, -.03, 14.2, .5); for (let i = 0; i < 34; i++) kup(on, 1.5, .02, .14, ser, -50 + i * 3, .02, 14.2); kup(g, 4.4, .03, 47, yol, YX, -.02, KES - 23.5); kup(on, 4.4, .03, 7, yol, YX, -.02, KES + 3.5); for (let i = 0; i < 14; i++) kup(g, .14, .02, 1.5, ser, YX, .012, 4.4 - i * 3); for (let i = 0; i < 7; i++) kup(on, .46, .02, 3.6, ser, -3 + i, .022, 14.2);
  leyla(g, 21, -17, 1.7, R); { const b = borsaKomsu(g); b.position.set(-31, 0, -20); b.rotation.y = .3; b.scale.setScalar(.66); }
  [[14.2, -7, 1.4, 1], [25, -5, 1.4, 0], [27.5, 3.4, 1.3, 1], [33, -11, 1.5, 0], [-25, 4, 1.4, 0], [-28, -7.5, 1.3, 1], [-34, 3, 1.5, 0], [25, 9.6, 1.25, 0], [-13.4, 8.4, 1.15, 1], [-13.6, -8, 1.3, 0]].forEach(([x, z, k, r]) => agac(z > KES ? on : g, x, z, k, r ? '#c79be0' : '#5f9c7c', R));
  [[-10.8, 11.4], [12.8, 11.4], [13.6, 1.4], [-13, 2], [23, -1], [-23, -8]].forEach(([x, z]) => { const p = z > KES ? on : g; sil(p, .08, .13, 4.8, KO, x, 0, z, 8); kup(p, .1, .1, 1.5, KO, x, 4.8, z + .6); blok(p, .42, .14, .8, lamba, x, 4.62, z + 1.1, .06); });
  { const Q = rastgele(8), D = ['#34336b', '#3f3a78', '#2c2b5c', '#483f80'], P = isik('#ffc987', 1.1), S = isik('#9a90ff', .14); for (let i = 0; i < 15; i++) { const x = -52 + i * 7.4 + Q() * 1.5, h = 7 + Q() * 10, w = 4.8 + Q() * 1.8, z = -34 - Q() * 3; blok(g, w, h, 4.5, D[i % 4], x, -.04, z, .1); for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor(h / 1.7); b++) kup(g, .8, .9, .08, Q() < .4 ? P : S, x + (a - 1) * w * .3, 1.1 + b * 1.6, z + 2.27); } }
  // şirketin beyaz kamyoneti
  const t = grup(sc, 14, 0, 14.9), s = '#fbfaff'; blok(t, 4.2, .5, 1.7, s, 0, .36, 0, .16); blok(t, 1.5, 1.15, 1.6, s, -.95, .8, 0, .2); kup(t, .08, .6, 1.3, '#2a2c55', -1.7, 1.42, 0); [-1, 1].forEach(k => { kup(t, .9, .5, .06, '#2a2c55', -.95, 1.5, k * .8); kup(t, 2.1, .5, .1, s, 1.05, 1.08, k * .8); pano(t, 1.5, .36, saydaYaz, 1.05, 1.08, k * .86, k > 0 ? 0 : PI, .8, 160); }); kup(t, .1, .5, 1.6, s, 2.06, 1.08, 0); kup(t, 4.24, .1, 1.72, GK, 0, .55, 0);
  [-1.25, 1.25].forEach(x => [-.8, .8].forEach(z => { ekle(new T.CylinderGeometry(.4, .4, .2, 18), new T.MeshStandardMaterial({ color: '#1c2030' }), t, x, .4, z).rotation.x = PI / 2; })); [-.55, .55].forEach(z => kure(t, .13, isik('#fff0c0', 3), -2.1, .72, z)); [[.6, .2], [1.2, -.25], [1.7, .25]].forEach(([x, z]) => baret(t, x, .98, z, .26, x * 3));
  birlestir(t); birlestir(g); birlestir(on); ozel(g); ozel(t); return { g, on, taksi: t };
};

// ---- kapının önü: cam saçak, sarı çizgili yol, saksılar, oturma sırası
export const onu = p => {
  blok(p, 4.6, .16, 6, '#dcd8ea', 0, .02, 8.7, .05); [-1, 1].forEach(k => { kup(p, .16, .03, 5.9, BA, k * 2.1, .19, 8.7); }); blok(p, 5.4, .26, 2.5, AC, 0, 3.62, 6.9, .08); kup(p, 5.2, .06, 2.3, lamba, 0, 3.6, 6.9).castShadow = false; [-1, 1].forEach(k => sil(p, .1, .1, 3.5, GU, k * 2.4, .15, 7.9, 14));
  blok(p, 3.2, .74, .14, '#fbfaff', 0, 3.42, 8.18, .05); pano(p, 3, .62, saydaYaz, 0, 3.79, 8.27, 0, 1, 170); isilti(p, 6, 7, 0, .22, 8.2, .5, 1); isilti(p, 6, 6, -5, .05, 8, .32, 1); isilti(p, 6, 6, 5, .05, 8, .32, 1); [-3.6, 0, 3.6].forEach(z => isilti(p, 5, 3.6, 10.1, .03, z, .36, 1));
  const yes = ['#4f8f74', '#5fa184', '#3f7a62']; [[-4.6, 7.2], [4.6, 7.2], [9.6, 6.6]].forEach(([x, z], n) => { blok(p, 2.4, .66, .9, KO, x, .02, z, .08); blok(p, 2.5, .1, 1, AC, x, .66, z, .05); for (let i = 0; i < 6; i++) ekle(new T.IcosahedronGeometry(.34 + (i % 2) * .08, 1), new T.MeshStandardMaterial({ color: yes[(i + n) % 3], roughness: .85, flatShading: true }), p, x - .9 + i * .36, .98, z + (i % 2 ? .12 : -.12)); });
  { const b = grup(p, -7.2, 0, 9.9); [-1, 1].forEach(k => blok(b, .16, .5, .7, KO, k * 1.05, .02, 0, .03)); [-.22, 0, .22].forEach(z => kup(b, 2.6, .08, .17, '#b98f62', 0, .56, z)); [.86, 1.1].forEach(y => kup(b, 2.6, .17, .07, '#b98f62', 0, y, -.34)); const m = insan(b, { ust: '#c96f8d', sac: '#4b2f22', uzun: 1 }); m.position.set(.3, .04, .02); m.userData.otur(); kup(b, .16, .3, .03, '#1b2238', .3, 1.02, .52).rotation.x = -.5; }
};

// ---- yer altı: lacivert perde, tek katın çerçevesi, taş bordür
export const yeralti = p => {
  const g = grup(p), R = rastgele(41), a = -8.3, b = 11.3, x0 = -70, x1 = 70, zb = KES, B = BY, m = c => new T.MeshStandardMaterial({ color: c, roughness: .8 }), ce = m(GV), ko = m(KO), orta = (a + b) / 2, W = b - a;
  { const s = new T.Shape(); s.moveTo(x0, -.3); s.lineTo(x0, -70); s.lineTo(x1, -70); s.lineTo(x1, -.3); s.lineTo(b - .1, -.3); s.lineTo(b - .1, B - .1); s.lineTo(a + .1, B - .1); s.lineTo(a + .1, -.3); s.closePath(); duz(g, 1, 1, new T.MeshBasicMaterial({ color: GECE, toneMapped: false, fog: false }), 0, 0, zb - .02).geometry = new T.ShapeGeometry(s); }
  const kt = tas(R, ['#cfcae2', '#c3bedb', '#d8d4e8', '#bbb5d6'], '#9b96b8'), er = tuval(4, 128, x => { const q = x.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, '#77739a'); q.addColorStop(.25, '#4c4a72aa'); q.addColorStop(1, '#101a3300'); x.fillStyle = q; x.fillRect(0, 0, 4, 128); }), kenar = (u, v, alt) => { const t = kt.clone(); t.wrapS = T.RepeatWrapping; t.repeat.set((v - u) / 5.2, 1); t.needsUpdate = true; duz(g, v - u, .78, new T.MeshStandardMaterial({ map: t, roughness: .9 }), (u + v) / 2, -.39, zb + .01); if (alt) duz(g, v - u, 1, new T.MeshBasicMaterial({ map: er, transparent: true, depthWrite: false, toneMapped: false, fog: false }), (u + v) / 2, -1.28, zb + .005).renderOrder = 1; }; kenar(x0, a - .42, 1); kenar(b + .42, x1, 1); kenar(a - .42, b + .42);
  blok(g, W + .84, .36, .34, ce, orta, -1.12, zb - .08, .04); blok(g, W + .84, .42, .4, ko, orta, B - .42, zb - .08, .04); [a - .21, b + .21].forEach(x => blok(g, .42, -B - .9, .34, ce, x, B - .1, zb - .08, .04)); kup(g, W, .05, .06, isik('#ffd79c', 1.5), orta, -1.17, zb + .06);
  duz(g, W + 5, 2.3, new T.MeshBasicMaterial({ map: tuval(512, 128, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#6a66a8'); q.addColorStop(.3, '#353566'); q.addColorStop(1, '#101a3300'); x.fillStyle = q; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'destination-in'; const u = x.createLinearGradient(0, 0, w, 0); [[0, '#0000'], [.13, '#000'], [.87, '#000'], [1, '#0000']].forEach(n => u.addColorStop(...n)); x.fillStyle = u; x.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, toneMapped: false, fog: false }), orta, B - 1.55, zb + .02).renderOrder = 1;
  const sw = m('#8d88b6'); kup(g, W, .4, 1.1, sw, orta, -.95, zb - .62); kup(g, 3.3, -B, .2, sw, 9.85, B / 2 - .5, -1.45); kup(g, .2, -B - .5, 7.3, sw, 11.42, B / 2 - .35, 2.25); kup(g, W, .4, 1.02, sw, orta, B - .15, zb - .575); kup(g, .3, -B, 1.1, sw, a - .1, B / 2 - .3, zb - .62);
  birlestir(g); return { g: ozel(g) };
};
// gün batımı göğü: Sayda'ya özgü, ufukta altın, tepede mor; altı sayfanın rengi
export const gunBatimi = p => { const o = ekle(new T.SphereGeometry(220, 32, 48), new T.MeshBasicMaterial({ map: tuval(4, 1024, x => { const q = x.createLinearGradient(0, 0, 0, 1024); [[0, '#17173d'], [.3, '#23205a'], [.4, '#40327a'], [.452, '#7a4d8f'], [.482, '#c4738a'], [.496, '#eda06f'], [.502, '#f3b878'], [.506, '#3a3a62'], [.53, GECE], [1, GECE]].forEach(n => q.addColorStop(...n)); x.fillStyle = q; x.fillRect(0, 0, 4, 1024); }), side: T.BackSide, depthWrite: false, toneMapped: false, fog: false }), p); o.castShadow = o.receiveShadow = false; o.renderOrder = -20; o.frustumCulled = false; return o; };
