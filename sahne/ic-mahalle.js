// İş sayfalarının girişi: binanın çevresindeki akşam mahallesi. Komşular mahalle-kaynak.js'teki binaların aynısıdır.
import { T, rastgele, std, isik, ekle, grup, sekil, blok, kup, sil, kure, torna, yz, pano, birlestir } from './ortak.js';
const cam = (c, e, g) => new T.MeshStandardMaterial({ color: c, emissive: e, emissiveIntensity: g, roughness: .2 });
const CAM = cam('#5f8fa3', '#ffcf87', 1.35), CAM2 = cam('#5f8fa3', '#ffb96a', .95), CAM0 = cam('#4d7488', '#7fa0ff', .12);
const pencere = (p, w, h, x, y, z, yan, cerc, m) => { const g = grup(p, x, y, z); g.rotation.y = yan ? Math.PI / 2 : 0; kup(g, w + .16, h + .16, .1, cerc); kup(g, w, h, .13, m).castShadow = false; kup(g, .05, h, .16, cerc); blok(g, w + .3, .08, .22, cerc, 0, -h / 2 - .14, .06, .03); };
const tente = (p, w, d, a, b, x, y, z) => { const g = grup(p, x, y, z), n = Math.round(w / .42), s = w / n; g.rotation.x = .42; for (let i = 0; i < n; i++) { const c = i % 2 ? a : b, X = -w / 2 + s * (i + .5); kup(g, s, .07, d, c, X, 0, d / 2); ekle(new T.CylinderGeometry(s / 2, s / 2, .06, 14), std(c), g, X, -.02, d - .02).rotation.x = Math.PI / 2 - .42; } };
export const agac = (p, x, z, k, c, R) => { const g = grup(p, x, 0, z); g.rotation.y = R() * 6; g.scale.setScalar(k); sil(g, .14, .2, 1.3, '#7d5638', 0, 0, 0, 8); [[0, 2, 0, 1], [.55, 1.6, .25, .68], [-.5, 1.65, -.3, .7]].forEach(([a, b, d, q]) => ekle(new T.IcosahedronGeometry(q, 2), std(c, { flatShading: true }), g, a, b, d)); return g; };

export const leyla = (p, x, z, k, R) => {
  const g = grup(p, x, .1, z), on = 1.7, kr = '#fff4ec', lc = '#22315a', c = () => R() < .33 ? CAM0 : R() < .5 ? CAM2 : CAM; g.scale.setScalar(k);
  blok(g, 4.6, 4.2, 4, '#edc9bd', 0, 0, -.3, .14); blok(g, 4.8, .2, 4.2, kr, 0, 4.2, -.3, .14); blok(g, 4.7, .12, 4.1, kr, 0, 2.2, -.3, .14); kup(g, 2.5, 1.35, .1, CAM, -.75, .98, on + .02); blok(g, .85, 1.6, .12, lc, 1.45, .04, on + .03, .05); tente(g, 4.3, .8, kr, lc, 0, 2.2, on);
  pano(g, 3.6, .84, (x, w, h) => { x.fillStyle = '#edc9bd'; x.fillRect(0, 0, w, h); yz(x, 'Leyla Pektaş', w / 2, h * .7, `italic 600 ${h * .68}px Fr`, lc, 'center'); }, 0, 2.76, on + .03, 0, .5);
  [-1.4, 0, 1.4].forEach(x => pencere(g, .75, .6, x, 3.66, on - .02, 0, kr, c())); [.8, -.6, -1.8].forEach(z => { pencere(g, .7, .8, 2.3, 3.3, z, 1, kr, c()); pencere(g, .7, .9, 2.3, 1.15, z, 1, kr, c()); });
  const s = grup(g, .2, 4.4, -.4); torna(s, [[0, 0], [.62, 0], [.68, .08], [.68, 1.25], [.55, 1.5], [.22, 1.62], [.22, 1.75], [0, 1.75]], kr); sil(s, .3, .3, .26, '#e4b765', 0, 1.72, 0, 24); sil(s, .07, .07, .3, '#e4b765', 0, 1.95, 0); blok(s, .22, .12, .62, '#e4b765', 0, 2.2, .16, .05); sil(s, .69, .69, .62, lc, 0, .37, 0, 32); return g;
};
export const sayda = (p, x, z, k, R) => {
  const g = grup(p, x, .1, z), ak = '#e8e6f2', c = () => R() < .33 ? CAM0 : R() < .5 ? CAM2 : CAM; g.scale.setScalar(k); blok(g, 3.6, 7.62, 3.6, '#454a86', .5, 0, .3, .12);
  for (let k = 0; k < 7; k++) { const y = .95 + k * 1.02; blok(g, 3.72, .1, 3.72, ak, .5, y + .42, .3, .12); for (let i = 0; i < 4; i++) { kup(g, .6, .66, .08, c(), -.78 + i * .85, y, 2.1); kup(g, .08, .66, .6, c(), 2.3, y, -.98 + i * .85); } }
  const ta = (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .76, `900 ${h * .74}px Archivo`, '#2f3192', 'center'); };
  blok(g, 3.76, .16, 3.76, ak, .5, 7.56, .3, .12); blok(g, 3, .74, .12, '#fff', .5, 7.74, 2.12, .05); pano(g, 2.8, .62, ta, .5, 8.11, 2.2, 0, .5); blok(g, .12, .74, 3, '#fff', 2.32, 7.74, .3, .05); pano(g, 2.8, .62, ta, 2.4, 8.11, .3, Math.PI / 2, .5);
  sil(g, .95, 1.05, 1.02, '#cfcabd', .5, 7.7, .3, 32); const b = grup(g, .5, 8.8, .3), sr = std('#f6b417', { roughness: .32 }); b.rotation.y = .42; b.scale.setScalar(1.12); ekle(new T.SphereGeometry(1.14, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), sr, b).scale.set(1, .98, 1.16);
  [[0, .1, 1], [-.42, .065, .925], [.42, .065, .925]].forEach(([x, q, k]) => { const o = ekle(new T.TorusGeometry(1.14 * k, q, 10, 40, Math.PI), sr, b, x, 0, 0); o.rotation.y = Math.PI / 2; o.scale.set(1.16, .98, 1); }); sil(b, 1.3, 1.34, .1, sr, 0, -.08, 0, 48).scale.z = 1.16; sil(b, 1.02, 1.1, .09, sr, 0, -.09, .86, 40).scale.z = .98; return g;
};

// Sophram'ın çevresi: arkada Leyla Pektaş ve Sayda, solda park, önde yol
export const sophramCevresi = sc => {
  const g = grup(sc), R = rastgele(23), Y = '#4f9a63', P = '#e79ab0';
  { const s = ekle(new T.ShapeGeometry(sekil(78, 66, 16)).rotateX(-Math.PI / 2), std('#23546f'), g, -7, -1.04, -8); s.castShadow = false; }
  blok(g, 64, .5, 52, '#c9a877', -7, -1.12, -8, 9); blok(g, 62.6, .6, 50.6, '#eadfc9', -7, -.64, -8, 8.4);
  // yol: önde ve sağda, köşede birleşir
  const yol = '#565d70'; blok(g, 58, .03, 4.4, yol, -8.5, -.03, 14.2, .5); blok(g, 4.4, .03, 44, yol, 18.3, -.028, -5.6, .5); for (let i = 0; i < 18; i++) kup(g, 1.5, .02, .14, '#f4ead6', -34 + i * 3, .02, 14.2); for (let i = 0; i < 12; i++) kup(g, .14, .02, 1.5, '#f4ead6', 18.3, .022, 10 - i * 3);
  leyla(g, 3.2, -15, 1.75, R); sayda(g, -10.5, -14.5, 1.45, R); blok(g, 14, .08, 13, '#eec9b6', 3.2, -.04, -15, 1.2); blok(g, 13, .08, 13, '#c9c0ae', -11.4, -.04, -15, 1.2);
  blok(g, 15, .08, 17, '#a9c983', -20, -.04, 1.6, 1.4);   // park
  { const h = grup(g, -19.5, 0, 1); sil(h, 2.7, 2.9, .5, '#d9d2c0', 0, 0, 0, 32); sil(h, 2.3, 2.3, .06, '#6fb7c4', 0, .48, 0, 32); sil(h, .4, .55, 1.5, '#e8e2d2', 0, .4, 0, 18); sil(h, 1, .7, .2, '#e8e2d2', 0, 1.8, 0, 24); }
  [[-25, -4, 1.5, Y], [-25.4, 6, 1.35, P], [-14.6, -4.4, 1.25, P], [-14.4, 7.6, 1.3, Y], [12.6, -8.5, 1.3, Y], [13.2, 9.6, 1.25, Y], [-10.8, 10.4, 1.15, Y], [-5, -9.6, 1.2, Y], [12.8, .6, 1.15, P], [-32, 1, 1.5, Y], [22.6, 5, 1.3, Y], [22.8, -12, 1.4, Y]].forEach(([x, z, k, c]) => agac(g, x, z, k, c, R));
  const lamba = isik('#ffe2a8', 2.6); [[-9.6, 11.4], [10.4, 11.4], [15.3, -6], [-12, -6.4]].forEach(([x, z]) => { sil(g, .08, .12, 4, '#2b3148', x, 0, z, 8); kure(g, .36, lamba, x, 4.2, z); });
  // taksi
  { const t = grup(g, 9, 0, 13.4), s = '#f2b01e'; blok(t, 3.6, .75, 1.6, s, 0, .3, 0, .3); blok(t, 1.9, .62, 1.4, '#26304a', -.1, 1.02, 0, .25); blok(t, 1.7, .1, 1.3, s, -.1, 1.62, 0, .2); blok(t, .5, .22, .3, isik('#fff3cf', 1.6), -.1, 1.72, 0, .06); [-1.1, 1.1].forEach(x => [-.78, .78].forEach(z => { const w = ekle(new T.CylinderGeometry(.36, .36, .18, 18), std('#1c2030'), t, x, .36, z); w.rotation.x = Math.PI / 2; })); [-.5, .5].forEach(z => kure(t, .12, isik('#fff0c0', 3), -1.8, .7, z)); }
  birlestir(g); return g;
};
