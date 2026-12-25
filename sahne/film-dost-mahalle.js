// "Dost" filminin mahallesi: sahne/film-leyla-kaynak.js'teki kopyadan alındı (Dost ile CyfTech burada yok, onlar film-dost-kaynak.js'te). Yalnız son sahnede görünür.
import { T, kis, mix, rastgele, std, ekle as oekle, grup as ogrup, sekil, blok, kup, sil, kure, torna, doku, birlestir } from './ortak.js';
export const mahalleKur = kok => {
const sc = ogrup(kok), R = rastgele(5), PI = Math.PI, D = ogrup(sc), IC = new T.MeshStandardMaterial({ color: '#f3c98d', emissive: '#ff9d45', emissiveIntensity: .5, roughness: .9 });
const ekle = (g, m, p = D, x = 0, y = 0, z = 0) => oekle(g, m, p, x, y, z), grup = (p = D, x = 0, y = 0, z = 0) => ogrup(p, x, y, z);
const cokgen = n => new T.Shape(n.map(a => new T.Vector2(a[0], a[1])));
const duz = (s, c, y, o, p = D) => { const m = ekle(new T.ShapeGeometry(s, 24), new T.MeshStandardMaterial({ color: c, roughness: .82, ...o }), p, 0, y, 0); m.rotation.x = -PI / 2; m.castShadow = false; return m; };
const yz = (x, s, a, b, f, c, al = 'center') => { x.font = f; x.fillStyle = c; x.textAlign = al; x.fillText(s, a, b); };
const isikli = [];   // [malzeme, gündüz, gece]
const pano = (p, w, h, f, x, y, z, ry = 0, gece = .9) => {
  const t = doku(Math.round(w * 200), Math.round(h * 200), f), m = new T.MeshStandardMaterial({ map: t, roughness: .7, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0 });
  isikli.push([sirayla(m), .04, gece]); const o = ekle(new T.PlaneGeometry(w, h), m, p, x, y, z); o.rotation.y = ry; o.castShadow = false; return o;
};
const sirayla = m => m;
const camM = (renk = '#ffcf87', g = 1.5, gunduz = '#5f8fa3') => { const m = new T.MeshStandardMaterial({ color: gunduz, roughness: .18, envMapIntensity: 1.6, emissive: renk, emissiveIntensity: 0 }); isikli.push([m, 0, g]); return sirayla(m); };
const CAM = camM(), CAM2 = camM('#ffb96a', 1.1), CAM0 = camM('#7fa0ff', .12);
const herCam = () => R() < .33 ? CAM0 : R() < .5 ? CAM2 : CAM;
const pencere = (p, w, h, x, y, z, yan = 0, cerc = '#fff6e6', m) => {
  const g = grup(p, x, y, z); g.rotation.y = yan ? PI / 2 : 0;
  kup(g, w + .16, h + .16, .1, cerc, 0, 0, 0); kup(g, w, h, .13, m || herCam(), 0, 0, 0).castShadow = false; kup(g, .05, h, .16, cerc, 0, 0, 0);
  blok(g, w + .3, .08, .22, cerc, 0, -h / 2 - .14, .06, .03); return g;
};
const tente = (p, w, d, a, b, x, y, z) => {
  const g = grup(p, x, y, z), n = Math.round(w / .42), s = w / n; g.rotation.x = .42;
  for (let i = 0; i < n; i++) { const c = i % 2 ? a : b, X = -w / 2 + s * (i + .5); kup(g, s, .07, d, c, X, 0, d / 2); const e = ekle(new T.CylinderGeometry(s / 2, s / 2, .06, 18), std(c), g, X, -.02, d - .02); e.rotation.x = PI / 2 - .42; }
};

const sig = duz(sekil(26, 26, 7), '#2a8f8e', -.93, { roughness: .6 });
const kopuk = [0, 1].map(i => { const s = sekil(22.2, 22.2, 5); s.holes.push(sekil(21.9, 21.9, 4.9, new T.Path())); const m = duz(s, '#fff', -.9 + i * .005, {}, sc); m.material = new T.MeshBasicMaterial({ transparent: true, opacity: .5, depthWrite: false }); m.receiveShadow = false; return m; });
blok(D, 20.6, .5, 20.6, '#c9a877', 0, -1.0, 0, 3.4); blok(D, 20, .62, 20, '#eadfc9', 0, -.62, 0, 3.2);
{ const s = sekil(17.5, 17.5, 2.8); s.holes.push(sekil(14.1, 14.1, 1.5, new T.Path())); duz(s, '#565d70', .012); }
const YOL = sekil(15.8, 15.8, 2.2).getSpacedPoints(400).map(v => new T.Vector3(v.x, 0, -v.y));
{
  const n = 56, im = new T.InstancedMesh(new T.BoxGeometry(.1, .01, .5), std('#f4ead6'), n), m = new T.Object3D();
  for (let i = 0; i < n; i++) { const k = Math.floor(i / n * 400), a = YOL[k], b = YOL[k + 1]; m.position.set(a.x, .02, a.z); m.lookAt(b.x, .02, b.z); m.updateMatrix(); im.setMatrixAt(i, m.matrix); }
  im.receiveShadow = true; sc.add(im);
}
[[-3.6, 3.7, '#a9c983'], [3.6, 3.7, '#b5cb8e'], [3.6, -3.7, '#eec9b6'], [-3.6, -3.7, '#c9c0ae']].forEach(([x, z, c]) => blok(D, 6.1, .1, 6, c, x, 0, z, .5));
blok(D, 1.1, .03, 14, '#dccbab', 0, 0, 0, .2); blok(D, 14, .034, 1.1, '#dccbab', 0, 0, 0, .2);
const lacivert = '#1b2238', sari = '#F2A900';
const yap = (x, z) => grup(D, x, .1, z);

// ---- Borsa Panel (şantiyede)
const BX = 16.35, BZ = -4.65;
{
  const g0 = yap(15.2, -3.6), g = grup(g0, 1.15, 0, -1.05), on = .95, gv = '#3565c4', ac = '#f1f4fb';
  g0.position.y = 0; g.scale.setScalar(.75);
  blok(g, 5.07, .14, 4.9, '#cdd5e6', .115, 0, -.3, .1); blok(g, 4.88, .14, 4.5, ac, .06, .14, -.35, .1);
  blok(g, 3.2, 3, 3, gv, -.7, .28, -.75, .1); [[2.12, .5], [2.12, -2], [1.1, -2]].forEach(([x, z]) => blok(g, .28, 2.9, .28, '#c9c6be', x, .28, z, .03));
  for (let j = 0; j < 10; j++) { const n = 5 - (j > 6 ? j - 6 : 0); for (let i = 0; i < n; i++) kup(g, .25, .19, .16, (i + j) % 2 ? '#d9694a' : '#c85c3f', 1 + i * .27, .4 + j * .21, on - .3); }
  kup(g, 1, 1.75, .08, herCam(), -1.45, 1.45, on - .18); kup(g, 1, 2, .08, camM('#bfe0ff', 1.6, '#9fc6d6'), 0, 1.3, on - .18);
  [-2.05, -.8, .8, 2.05].forEach((x, i) => { const ac = i > 2 ? '#c9c6be' : '#f1f4fb'; blok(g, .5, .14, .5, ac, x, .28, on + .4, .04); if (!i) return; sil(g, .17, .2, 2.5, ac, x, .42, on + .4, 20); blok(g, .5, .16, .5, ac, x, 2.9, on + .4, .04); });
  blok(g, 3.94, .82, 4.4, ac, .53, 3.06, -.35, .1);   // sol köşenin sütunu ve saçağı oyuncu, aşağıda
  pano(g, 3.7, .6, (x, w, h) => { x.fillStyle = ac; x.fillRect(0, 0, w, h); yz(x, 'BORSA PANEL', w / 2, h * .71, `900 ${h * .6}px Archivo`, '#1f3f8a'); }, .53, 3.47, 1.87, 0, .8);
  const cz = (x, w, h) => {
    x.fillStyle = '#111728'; x.fillRect(0, 0, w, h); x.strokeStyle = '#26304a'; x.lineWidth = 2; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, h * i / 5); x.lineTo(w, h * i / 5); x.stroke(); }
    [['#38bdf8', .42, 0], ['#34d399', .6, 2.1], ['#f59e0b', .72, 4.2]].forEach(([c, o, f]) => { x.strokeStyle = c; x.lineWidth = 7; x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, v = o + Math.sin(u * 5 + f) * .12 + Math.sin(u * 17 + f * 3) * .045 - u * (c === '#34d399' ? .28 : .04); i ? x.lineTo(u * w, v * h) : x.moveTo(0, v * h); } x.stroke(); });
  };
  blok(g, .12, 2.2, 2.6, '#0c1120', 2.32, .6, -.75, .05); const ek = pano(g, 2.4, 2, cz, 2.4, 1.7, -.75, PI / 2, 1); isikli.find(a => a[0] === ek.material)[1] = .55;
  const X = 15.2, Z = -3.6, is2 = '#d9a441';
  const s2 = duz(sekil(10.2, 9.6, 3.4), '#2a8f8e', -.925); s2.position.x = X; s2.position.z = Z; s2.material = sig.material;
  blok(D, 7.6, .5, 7, '#c9a877', X, -1, Z, 2); blok(D, 7.2, .62, 6.6, '#d9b98a', X, -.62, Z, 1.9);
  for (let i = 0; i < 6; i++) blok(D, .3, .09, 1.2, i % 2 ? '#b98552' : '#a9794e', mix(9.8, 11.7, i / 5), -.03, Z, .03);
  for (const x of [1.75, 2.45, 3.15]) for (const z of [.72, 1.12]) sil(g0, .028, .028, 2.15, is2, x, 0, z, 6);
  for (const y of [.65, 1.35]) { blok(g0, 1.65, .06, .5, '#b98552', 2.45, y, .92, .02); kup(g0, 1.5, .035, .035, is2, 2.45, y + .5, 1.12); } kup(g0, .03, 1.15, .03, is2, 2.1, .42, 1.13).rotation.z = .85;
  const v = grup(g0, -1.75, 0, -2.2); blok(v, 1, .3, 1, '#a9a498', 0, 0, 0, .08); for (let i = 0; i < 4; i++) kup(v, .06, 6.6, .06, sari, i & 1 ? .2 : -.2, 3.5, i & 2 ? .2 : -.2);
  for (let i = 0; i < 12; i++) { const y = .55 + i * .53, a = i % 2 ? .65 : -.65; kup(v, .04, .66, .04, sari, 0, y, .2).rotation.z = a; kup(v, .04, .66, .04, sari, .2, y, 0).rotation.x = a; }
  const usta = grup(g0, 2.4, 1.41, .92); sil(usta, .12, .16, .46, '#e2604a', 0, .14, 0, 12); kure(usta, .13, '#e7b48e', 0, .74, 0); ekle(new T.SphereGeometry(.16, 16, 8, 0, PI * 2, 0, PI / 2), std(sari), usta, 0, .77, 0); sil(usta, .19, .19, .03, sari, 0, .76, .02, 16); [-.07, .07].forEach(x => sil(usta, .045, .045, .18, '#2b3148', x, 0, 0, 6));
  // danışma masası
  blok(D, .55, .62, 1.1, ac, 16.3, 0, -2, .08); blok(D, .68, .07, 1.24, '#1f3f8a', 16.3, .62, -2, .05); sil(D, .09, .11, .08, sari, 16.3, .69, -1.7, 14);
}
const SOP0 = isikli.length;
// ---- Sophram: teras
const masalar = [], MUT = camM('#ffc98a', .95, '#e9c79a');
{
  const g = yap(3.6, 3.7), on = -.5, altin = { metalness: .55, roughness: .3 };
  { const d = '#2c5a47'; blok(g, 5.2, 2.5, 1.2, d, 0, 0, -2.1, .14); kup(g, 2.2, 2.5, 1.1, d, -1.5, 1.25, -1.05); kup(g, .5, 2.5, 1.1, d, 2.35, 1.25, -1.05); kup(g, 2.5, .62, 1.1, d, .85, .31, -1.05); kup(g, 2.5, .42, 1.1, d, .85, 2.29, -1.05); }   // önde mutfağın servis penceresi oyuk
  kup(g, 2.5, 1.5, .02, MUT, .85, 1.35, -1.49).castShadow = false; blok(g, 2.66, .07, .5, '#fbf3e4', .85, .63, -.42, .03); kup(g, .08, 1.48, .1, '#fbf3e4', -.4, 1.36, -.48); kup(g, .08, 1.48, .1, '#fbf3e4', 2.1, 1.36, -.48); blok(g, 5.4, .2, 2.4, '#fbf3e4', 0, 2.5, -1.6, .14);
  blok(g, .85, 1.5, .12, '#b4532a', -1.75, .04, on, .05); kup(g, .5, .7, .06, CAM, -1.75, 1, on + .06);
  pencere(g, 1, .9, 2.6, 1.1, -1.6, 1);
  tente(g, 5, .95, '#fbf3e4', '#b4532a', 0, 2.1, on);
  const tab = (x, w, h) => { const f = `700 ${h * .8}px Fr`; x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); x.font = f; const n = x.measureText('Sophram.').width, X = (w - n) / 2; yz(x, 'Sophram', X, h * .7, f, '#24392f', 'left'); yz(x, '.', X + x.measureText('Sophram').width, h * .7, f, '#b4532a', 'left'); };
  blok(g, 3.6, 1, .14, '#fbf3e4', 0, 2.62, on - .05, .08); pano(g, 3.4, .86, tab, 0, 3.12, on + .035, 0, 1);
  blok(g, 5.4, .06, 3.1, '#c98e5c', 0, .02, 1.25, .2);
  for (let i = 0; i < 6; i++) {
    const x = -1.7 + (i % 3) * 1.7, z = .55 + (i > 2 ? 1.45 : 0), m = new T.MeshStandardMaterial({ color: '#f5ead6', roughness: .6 });
    masalar[i] = { x: x + 3.6, z: z + 3.7 }; if (i === 1) continue;   // ön ortası boş: mutfak görünsün, garson geçsin
    sil(g, .06, .06, .5, '#6b5a4a', x, .08, z); sil(g, .46, .46, .08, m, x, .56, z, 32);
    [-.62, .62].forEach(a => { blok(g, .34, .07, .34, '#f5ead6', x + a, .36, z, .08); blok(g, .07, .36, .34, '#f5ead6', x + a * 1.27, .42, z, .03); sil(g, .12, .15, .28, '#8a6f55', x + a, .08, z, 8); });
  }
  blok(g, .12, 1, .12, '#8a6f55', -.88, .06, -.14, .03);   // ampul direkleri, kasanın ayağı
  const k = grup(g, 1.9, 2.7, -2.1); k.scale.setScalar(.8); torna(k, [[.75, .08], [.72, .3], [.55, .68], [.2, .92], [0, .95]], '#d9a441', altin); sil(k, .95, .95, .08, '#d9a441', 0, 0, 0, 32, altin); kure(k, .12, '#d9a441', 0, 1.05, 0, altin);
}
const SOP1 = isikli.length;
// ---- Leyla Pektaş: zemin katı boş, içi gezilir. Ön yüz z = -2.6, vitrin solda, kapı sağda, doğu duvarında paket penceresi
const LCV = '#22315a', KRM = '#fff4ec', ALT = '#e4b765', PEM = '#e88fa0', altinO = { metalness: .5, roughness: .3 };
const K3 = (x0, x1, y0, y1, z0, z1, c, p = D) => kup(p, Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0), c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
const DX0 = 1.05, DX1 = 6.2, DZ0 = -6.1, DZ1 = -2.6, DY = .115, TAV = 2.42;   // dükkânın dış sınırları, zemini, tavanı
const ahsap = '#d8ab7c', ahsap2 = '#b98552', icDuvar = '#efcdb4';
const lambaM = new T.MeshStandardMaterial({ color: '#fff3dc', emissive: '#ffcf87', emissiveIntensity: 0 });
{
  const pe = '#edc9bd';
  // duvarlar iki kat: dışı pembe, içi krem; boşluklar aynı yerde
  const on = (z0, z1, c) => { K3(DX0, 1.4, .1, TAV, z0, z1, c); K3(4.2, 4.6, .1, TAV, z0, z1, c); K3(5.75, DX1, .1, TAV, z0, z1, c); K3(1.4, 4.2, .1, .42, z0, z1, c); K3(1.4, 5.75, 2, TAV, z0, z1, c); };
  on(-2.69, DZ1, pe); on(-2.76, -2.69, icDuvar);
  const yanD = (x0, x1, c) => { K3(x0, x1, .1, TAV, -5.55, DZ0, c); K3(x0, x1, .1, TAV, -2.65, -2.98, c); K3(x0, x1, .1, TAV, -4.1, -4.35, c); [[-4.35, -5.55], [-2.98, -4.1]].forEach(([a, b]) => { K3(x0, x1, .1, .95, a, b, c); K3(x0, x1, 1.92, TAV, a, b, c); }); };
  yanD(6.12, DX1 - .001, pe); yanD(6.05, 6.12, icDuvar);
  K3(DX0 + .001, 1.14, .1, TAV, DZ0, -2.65, pe); K3(1.14, 1.2, .1, TAV, DZ0, -2.7, icDuvar); K3(DX0 + .002, DX1 - .002, .1, TAV, DZ0, -5.95, pe); K3(1.14, 6.1, .1, TAV, -5.95, -5.8, icDuvar);
  K3(DX0 + .05, DX1 - .05, .1, DY, DZ0 + .05, DZ1 - .02, ahsap); for (let i = 0; i < 8; i++) K3(1.2, 6.05, DY, DY + .002, -5.4 + i * .36, -5.385 + i * .36, '#c2946a');
  K3(1.14, 6.1, 2.34, TAV, -5.9, -2.7, '#fdf1e4').castShadow = false;
  // üst kat
  const f = DZ1; blok(D, 5.15, 1.92, 3.5, pe, 3.625, 2.48, -4.35, .1); blok(D, 5.35, .18, 3.7, KRM, 3.625, 4.38, -4.35, .12); blok(D, 5.27, .12, 3.62, KRM, 3.625, 2.42, -4.35, .1);
  pano(D, 3.7, .8, (x, w, h) => { x.fillStyle = pe; x.fillRect(0, 0, w, h); yz(x, 'Leyla Pektaş', w / 2, h * .7, `italic 600 ${h * .74}px Fr`, LCV); }, 3.5, 3.08, f + .012, 0, .55);
  [1.9, 3.6, 5.3].forEach(x => pencere(D, .75, .56, x, 3.9, f, 0, KRM)); [-3.3, -5.2].forEach(z => pencere(D, .75, .62, DX1, 3.45, z, 1, KRM));
  // vitrin ve kapı çerçevesi
  const cer = (x0, x1, y0, y1, c, d = .1) => { K3(x0 - .07, x0 + .012, y0, y1, f - .18, f + d, c); K3(x1 - .012, x1 + .07, y0, y1, f - .18, f + d, c); K3(x0 - .07, x1 + .07, y1 - .012, y1 + .07, f - .181, f + d, c); };
  cer(1.4, 4.2, .42, 2, LCV); K3(1.3, 4.3, .34, .43, f - .1, f + .2, KRM); cer(4.6, 5.75, .1, 2, LCV, .06); blok(D, 1.3, .07, .34, KRM, 5.175, .08, f + .14, .03);
  K3(6.0, 6.3, .88, .96, -5.6, -4.3, KRM); K3(6.03, 6.24, .96, 1.92, -5.6, -5.535, LCV); K3(6.03, 6.24, .96, 1.92, -4.365, -4.3, LCV); K3(6.029, 6.24, 1.905, 1.97, -5.6, -4.3, LCV);   // paket penceresi
  K3(6.03, 6.24, .96, 1.92, -4.15, -4.085, LCV); K3(6.03, 6.24, .96, 1.92, -2.995, -2.93, LCV); K3(6.029, 6.24, 1.905, 1.97, -4.15, -2.93, LCV); K3(6.0, 6.28, .9, .96, -4.16, -2.92, KRM);   // yan pencere
  K3(1.38, 4.22, .42, .5, -3.28, -2.76, '#fbe9dc'); K3(1.38, 4.22, .1, .42, -3.26, -3.2, icDuvar);   // vitrinin tablası
  // arka duvarın rafları ve dolabı
  K3(1.3, 4.18, DY, .5, -5.8, -5.42, KRM); K3(1.28, 4.2, .5, .55, -5.8, -5.4, ahsap2); for (let i = 0; i < 4; i++) { K3(1.34 + i * .71, 1.99 + i * .71, .17, .46, -5.43, -5.405, '#f6ddcf'); kure(D, .022, ALT, 1.665 + i * .71, .32, -5.39); }
  [.98, 1.5].forEach(y => K3(1.28, 4.2, y - .045, y, -5.8, -5.36, ahsap2)); [1.28, 4.17].forEach(x => K3(x, x + .03, .55, 1.96, -5.8, -5.4, ahsap2)); K3(1.28, 4.2, 1.95, 1.99, -5.8, -5.4, ahsap2);
  // batı duvarının rafları
  K3(1.2, 1.56, DY, .5, -5.0, -3.5, KRM); [.5, .98, 1.5].forEach(y => K3(1.2, 1.58, y, y + .045, -5.02, -3.48, ahsap2));
  // tezgâh ve arkadaki çalışma masası
  blok(D, 1.95, .5, .42, LCV, 3.28, DY, -4.58, .06); blok(D, 2.05, .07, .52, KRM, 3.28, .61, -4.58, .05); K3(2.45, 4.1, .2, .52, -4.372, -4.36, '#2d3f70');
  blok(D, 1.06, .5, .32, ahsap2, 5.47, DY, -4.6, .05); blok(D, 1.16, .06, .42, KRM, 5.47, .61, -4.6, .04);
  // sarkan lambalar, halı, saksı
  [[2.3, -4.05], [3.7, -4.05], [5.1, -4.05]].forEach(([x, z]) => { sil(D, .01, .01, .2, LCV, x, 2.14, z, 6); ekle(new T.SphereGeometry(.1, 16, 10), lambaM, D, x, 2.07, z).castShadow = false; sil(D, .05, .12, .05, ALT, x, 2.13, z, 16, altinO); });
  blok(D, 2.6, .008, 1.0, '#eec3bb', 3.0, DY, -3.8, .3); blok(D, 2.4, .01, .82, '#f9e0d8', 3.0, DY, -3.8, .24);
  sil(D, .15, .11, .28, '#f2efe8', 4.4, DY, -2.96, 16); for (let i = 0; i < 7; i++) { const a = i * 2.4, m = ekle(new T.SphereGeometry(.1, 10, 8), std(i % 2 ? '#4f9a63' : '#6fae5e'), D, 4.4 + Math.cos(a) * .08, .58 + (i % 3) * .1, -2.96 + Math.sin(a) * .1); m.scale.set(.7, 1.9, .7); }
}
// arka cephelerin pencereleri: filmde ışık arkadan geçerken görünür
const ARKAC = [camM('#ffcf87', 1.2), camM('#5f8fd8', .35)];
[1.9, 3.6, 5.3].forEach((x, i) => { [[3.2, .56], [1.05, .66]].forEach(([y, h], k) => { K3(x - .4, x + .4, y - .04, y + h + .04, DZ0 - .03, DZ0 + .02, '#fff4ec'); kup(D, .72, h, .02, ARKAC[(i + k) % 2], x, y + h / 2, DZ0 - .04).castShadow = false; }); });
// ---- Sayda
{
  const g = yap(-3.6, -3.7), s = '#f6b417'; blok(g, 3.6, 7.62, 3.6, '#454a86', .5, 0, .3, .12);
  for (let k = 0; k < 7; k++) { const y = .95 + k * 1.02; blok(g, 3.72, .1, 3.72, '#e8e6f2', .5, y + .42, .3, .12); for (let i = 0; i < 4; i++) { if (k > 1 || i !== 1 && i !== 2) kup(g, .6, .66, .08, herCam(), -.78 + i * .85, y, 2.1); kup(g, .08, .66, .6, herCam(), 2.3, y, -.98 + i * .85); } }
  for (let k = 0; k < 7; k++) for (let i = 0; i < 4; i++) kup(g, .6, .66, .08, ARKAC[(k * 3 + i * 5 + (k & i)) % 3 ? 0 : 1], -.78 + i * .85, .95 + k * 1.02, -1.5);
  blok(g, 1.46, 1.66, .16, '#e8e6f2', .5, 0, 2.1, .05); blok(g, 1.3, .05, .3, '#cfcabd', .5, 0, 2.24, .02); blok(g, 1.62, .07, .42, '#f6b417', .5, 1.64, 2.2, .03);   // giriş; cam kanatlar ve içerisi oyuncu
  pano(g, 1.46, .34, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .82, `900 ${h * .8}px Archivo`, '#2f3192'); }, .5, 1.96, 2.17, 0, .8);
  const ta = (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .76, `900 ${h * .74}px Archivo`, '#2f3192'); };
  blok(g, 3.76, .16, 3.76, '#e8e6f2', .5, 7.56, .3, .12); blok(g, 3.7, .34, .12, '#e8e6f2', .5, 7.7, -1.5, .05); blok(g, .12, .34, 3.7, '#e8e6f2', -1.3, 7.7, .3, .05);
  blok(g, 3, .74, .12, '#fff', .5, 7.74, 2.12, .05); pano(g, 2.8, .62, ta, .5, 8.11, 2.2, 0, .8); blok(g, .12, .74, 3, '#fff', 2.32, 7.74, .3, .05); pano(g, 2.8, .62, ta, 2.4, 8.11, .3, PI / 2, .8);
  sil(g, .95, 1.05, 1.02, '#cfcabd', .5, 7.7, .3, 32); const b = grup(g, .5, 8.8, .3), sr = std(s, { roughness: .32 }); b.rotation.y = .42; b.scale.setScalar(1.12);
  const kub = ekle(new T.SphereGeometry(1.14, 48, 20, 0, PI * 2, 0, PI / 2), sr, b); kub.scale.set(1, .98, 1.16);
  [[0, .1, 1], [-.42, .065, .925], [.42, .065, .925]].forEach(([x, q, k]) => { const o = ekle(new T.TorusGeometry(1.14 * k, q, 10, 40, PI), sr, b, x, 0, 0); o.rotation.y = PI / 2; o.scale.set(1.16, .98, 1); });
  const kn = sil(b, 1.3, 1.34, .1, sr, 0, -.08, 0, 56); kn.scale.z = 1.16; const sp = sil(b, 1.02, 1.1, .09, sr, 0, -.09, .86, 48); sp.scale.z = .98;
}
// ---- Fatih'in evi (Fatih filmde oyuncu)
{
  const X = -14.6, Z = 1.6, kr = '#fff4e2', kir = '#c4492f';
  const s2 = duz(sekil(9.4, 8.6, 3.4), '#2a8f8e', -.925, { roughness: .6 }); s2.position.x = X; s2.position.z = Z; s2.material = sig.material;
  blok(D, 6.5, .5, 5.9, '#c9a877', X, -1, Z, 2.1); blok(D, 6.1, .62, 5.5, '#a9c983', X, -.62, Z, 2);
  for (let i = 0; i < 9; i++) { const k = i / 8, y = Math.sin(k * PI) * .38; blok(D, .3, .1, 1.1, i % 2 ? '#b98552' : '#a9794e', mix(-11.9, -9.6, k), -.02 + y, Z, .03); if (i % 2 === 0) [-.52, .52].forEach(z => sil(D, .035, .035, .5, '#f6e9d0', mix(-11.9, -9.6, k), y, Z + z, 8)); }
  [-.52, .52].forEach(z => ekle(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(-11.95, .5, Z + z), new T.Vector3(-10.75, 1.28, Z + z), new T.Vector3(-9.55, .5, Z + z)), 16, .035, 6), std('#f6e9d0')));
  const g = yap(X, Z); g.position.y = 0;
  // gövde: kapının arkasında küçük bir giriş boşluğu var (yerel x .02..1.13, z -1.6..0.45)
  const kutu3 = (x0, x1, y0, y1, z0, z1, c) => kup(g, x1 - x0, y1 - y0, z1 - z0, c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const on0 = new T.ExtrudeGeometry(cokgen([[-2.25, 0], [.14, 0], [.14, 1.78], [1.13, 1.78], [1.13, 0], [1.25, 0], [1.25, 2.3], [-2.25, 2.3]]), { depth: .15, bevelEnabled: false }); ekle(on0, std(kr), g, 0, 0, .3);   // ön duvar tek parça, kapı yeri oyuk
  kutu3(-2.249, .02, 0, 2.3, -2.05, .4, kr); kutu3(-.1, 1.2, 0, 2.3, -2.05, -1.6, kr); kutu3(1.13, 1.249, 0, 2.3, -2.05, .4, kr); kutu3(-.1, 1.2, 1.78, 2.3, -1.7, .4, kr);
  kutu3(-2.31, .1, 0, .2, -2.11, .51, '#2f6f78'); kutu3(.1, 1.31, 0, .2, -2.11, -1.62, '#2f6f78'); kutu3(1.12, 1.31, 0, .2, -1.62, .51, '#2f6f78');
  kutu3(.02, 1.13, 0, .1, -1.6, .45, '#b98552'); kutu3(.02, 1.13, .1, 1.78, -1.6, -1.57, IC); kutu3(.02, .05, .1, 1.78, -1.57, .3, IC); kutu3(1.1, 1.13, .1, 1.78, -1.57, .3, IC);
  kutu3(.06, .16, 0, 1.86, .4, .53, '#fff'); kutu3(1.08, 1.18, 0, 1.86, .4, .53, '#fff'); kutu3(.06, 1.18, 1.76, 1.88, .4, .53, '#fff');
  const ct = new T.ExtrudeGeometry(cokgen([[-1.68, 0], [1.68, 0], [0, 1.45]]), { depth: 3.9, bevelEnabled: true, bevelThickness: .04, bevelSize: .05, bevelSegments: 2 }); ct.rotateY(PI / 2); ct.translate(-1.95, 0, 0);
  ekle(ct, std(kir), g, -.5, 2.3, -.8); for (let i = 0; i < 4; i++) { const k = (i + .6) / 4.4, b = kup(g, 3.96, .05, .07, '#a93a24', -.5, 2.34 + (1 - k) * 1.45 + .05, -.8 + k * 1.68 + .02); b.rotation.x = .71; }
  blok(g, .42, 1.3, .42, '#e9d6bb', -1.5, 2.9, -1.3, .05); blok(g, .54, .14, .54, kir, -1.5, 4.16, -1.3, .05);
  const on = .45; blok(g, 1.3, .1, .6, '#e9d6bb', .62, 0, on + .3, .05);
  pencere(g, 1.6, 1.05, -1.15, 1.18, on, 0, '#fff', camM('#ff9a3d', .95, '#7fb0bb')); kup(g, .74, .46, .05, camM('#9fd0ff', 2, '#24392f'), -.98, 1.02, on + .1);
  blok(g, 1.8, .2, .3, '#a9794e', -1.15, .42, on + .2, .04); blok(g, 1.66, .16, .2, '#3f7d55', -1.15, .6, on + .2, .08);
  pencere(g, .9, .8, 1.26, 1.25, -.8, 1, '#fff');
  sil(g, .05, .05, .75, '#7d5638', 1.95, 0, -1.2, 8); blok(g, .36, .32, .56, sari, 1.95, .72, -1.2, .12);   // posta kutusu köprünün öbür yanında: yürüyüşün önünü kapatmasın
  blok(g, 1.1, .08, .4, '#b98552', -1.5, .34, 1.75, .04); [-1.9, -1.1].forEach(x => blok(g, .08, .34, .34, '#2b3148', x, 0, 1.75, .02));
  const sn = grup(D, X + .3, -.62, Z + 3.75); sn.rotation.y = 1.2; ekle(new T.SphereGeometry(.62, 24, 12, 0, PI * 2, PI / 2, PI / 2), std('#e2604a', { side: T.DoubleSide }), sn, 0, .3, 0).scale.set(.75, .8, 1.7); [-.35, .25].forEach(z => kup(sn, .84, .05, .18, '#f6e9d0', 0, .2, z));
}
// ---- Postane adası
const teker = (g, x, z, q) => { ekle(new T.CylinderGeometry(q, q, .11, 16), std('#1c2030'), g, x, q, z).rotation.z = PI / 2; };
{
  const PX = -3.2, PZ = 14.7, YX = -1.5;
  const zarf = (p, w, h, d, c = '#fffaf0') => { const g = grup(p); blok(g, w, h, d, c, 0, -h / 2, 0, .04); const L = Math.hypot(w / 2, h * .52), a = Math.atan2(h * .52, w / 2), q = h * .045; [-1, 1].forEach(s => { const b = kup(g, L, q, d * .2, '#cdbf9f', s * w / 4, h * .46 - h * .26, d / 2 + .004); b.rotation.z = s * a; }); const m = sil(g, h * .13, h * .13, d * .3, '#c4492f', 0, -h * .06, d / 2 - d * .05, 20); m.rotation.x = PI / 2; return g; };
  const s2 = duz(sekil(10, 8.6, 3.2), '#2a8f8e', -.925); s2.position.x = PX; s2.position.z = PZ; s2.material = sig.material;
  blok(D, 7.2, .5, 5.9, '#c9a877', PX, -1, PZ, 2); blok(D, 6.8, .62, 5.5, '#e6d8bd', PX, -.62, PZ, 1.9); blok(D, 1.25, .022, 4.4, '#565d70', YX, 0, PZ - .5, .2);
  for (let i = 0; i < 9; i++) { const k = i / 8, y = Math.sin(k * PI) * .3; blok(D, 1.3, .1, .32, i % 2 ? '#b98552' : '#a9794e', YX, -.02 + y, mix(12.1, 9.75, k), .03); if (i % 2 === 0) [-.62, .62].forEach(x => sil(D, .035, .035, .42, '#f6e9d0', YX + x, y, mix(12.1, 9.75, k), 8)); }
  [-.62, .62].forEach(x => ekle(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(YX + x, .42, 12.15), new T.Vector3(YX + x, 1.04, 10.92), new T.Vector3(YX + x, .42, 9.7)), 16, .035, 6), std('#f6e9d0')));
  const g = yap(PX - 1.1, PZ - .35), on = 1.2; g.position.y = 0;
  blok(g, 3.5, 2.5, 2.4, '#f7ecd6', 0, 0, 0, .12); blok(g, 3.62, .3, 2.52, '#2f4a86', 0, 0, 0, .1); blok(g, 3.74, .24, 2.64, sari, 0, 2.46, 0, .1);
  blok(g, .86, 1.5, .12, '#2f4a86', 0, .04, on, .06); kup(g, .56, .72, .05, CAM, 0, 1.08, on + .09); blok(g, 1.2, .09, .55, '#e0d2b4', 0, 0, on + .3, .04); blok(g, 1.2, .08, .5, sari, 0, 1.66, on + .22, .03);
  [-1.12, 1.12].forEach(x => pencere(g, .78, .86, x, 1.08, on, 0, '#fff', CAM)); pencere(g, .9, .86, 1.75, 1.2, -.45, 1, '#fff', CAM);
  blok(g, .1, .5, .8, sari, 1.78, .75, .62, .04); kup(g, .04, .07, .5, lacivert, 1.85, 1.08, .62);
  blok(g, 2.9, .56, .12, '#2f4a86', 0, 1.84, on + .02, .05); pano(g, 2.78, .46, (x, w, h) => { x.fillStyle = '#2f4a86'; x.fillRect(0, 0, w, h); yz(x, 'POSTANE', w / 2, h * .77, `900 ${h * .72}px Archivo`, '#fff6e4'); }, 0, 2.12, on + .1, 0, 1);
  sil(g, .5, .6, .3, '#cfcabd', 0, 2.68, -.1, 24); const z = zarf(g, 2.3, 1.45, .3); z.position.set(0, 3.72, -.1); z.rotation.set(-.12, .62, 0);
  sil(g, .05, .05, .6, '#2b3148', -1.35, 0, 2, 8); blok(g, .44, .56, .4, sari, -1.35, .5, 2, .12); kup(g, .28, .05, .02, lacivert, -1.35, .88, 2.2);
  const a = grup(D, YX, .04, 15.2), kr = '#fffaf0'; a.rotation.y = PI; a.scale.setScalar(1.2); blok(a, .74, .16, 1.62, lacivert, 0, .14, 0, .1); blok(a, .76, .74, 1.02, kr, 0, .28, -.28, .1); blok(a, .77, .14, 1.03, sari, 0, .44, -.28, .05); blok(a, .72, .34, .56, sari, 0, .28, .52, .12); blok(a, .64, .3, .38, '#26304a', 0, .58, .42, .1); blok(a, .68, .06, .44, sari, 0, .86, .4, .05);
  [[-.35, .52], [.35, .52], [-.35, -.5], [.35, -.5]].forEach(([x, q]) => teker(a, x, q, .18));
}
// ---- müşterinin evi: mahallenin güney kıyısında; penceresi ve kapısı kuzeye, dükkâna bakar
const HX = 4.7, HK = [3.25, 4.05, 13.0], EVY = .115;   // kapı boşluğu x0, x1 · ön yüz
{
  const Z = 14.6, dv = '#f6e7c8', ic2 = '#fbf0dc', ct = '#3f7f86', f = 13.0, AR = 16.4;
  const s2 = duz(sekil(10.4, 9, 3.4), '#2a8f8e', -.925); s2.position.x = HX; s2.position.z = Z - .1; s2.material = sig.material;
  blok(D, 7.4, .5, 6.2, '#c9a877', HX, -1, Z - .1, 2.1); blok(D, 7, .62, 5.8, '#a9c983', HX, -.62, Z - .1, 2);
  blok(D, 1.3, .022, 4.2, '#565d70', 2.45, 0, 11.2, .2); [-.68, .68].forEach(x => [9.95, 10.6, 11.25].forEach(z => sil(D, .035, .035, .34, '#f6e9d0', 2.45 + x, 0, z, 8)));   // kıyıdan eve küçük geçit
  blok(D, 3.5, .1, 1.1, '#e9dcc2', 4.85, 0, 12.52, .16);   // kapının önü
  const on = (z0, z1, c) => { K3(2.7, HK[0], 0, 2.3, z0, z1, c); K3(HK[1], 4.5, 0, 2.3, z0, z1, c); K3(6.4, 6.75, 0, 2.3, z0, z1, c); K3(4.5, 6.4, 0, .82, z0, z1, c); K3(HK[0], HK[1], 1.84, 2.3, z0, z1, c); K3(4.5, 6.4, 1.98, 2.3, z0, z1, c); };
  on(f, f + .09, dv); on(f + .09, f + .16, ic2);
  [[2.7, 2.79, 2.79, 2.85], [6.75, 6.66, 6.66, 6.6]].forEach(([a, b, c, d]) => { K3(a, b, 0, 2.3, f + .001, AR, dv); K3(c, d, 0, 2.3, f + .1, AR, ic2); }); K3(2.7, 6.75, 0, 2.3, AR - .08, AR, dv); K3(2.8, 6.65, 0, 2.3, AR - .15, AR - .08, ic2);
  K3(2.8, 6.65, 0, EVY, f + .02, AR - .05, '#cf9f6e'); K3(2.8, 6.65, 2.24, 2.3, f + .05, AR - .05, '#fdf6e8').castShadow = false;
  const g = new T.ExtrudeGeometry(cokgen([[-2.05, 0], [2.05, 0], [0, 1.3]]), { depth: 4.4, bevelEnabled: true, bevelThickness: .05, bevelSize: .06, bevelSegments: 2 }); g.rotateY(PI / 2); g.translate(-2.2, 0, 0); ekle(g, std(ct), D, 4.725, 2.34, (f + AR) / 2);
  for (let i = 0; i < 4; i++) { const k = (i + .6) / 4.4; kup(D, 4.52, .05, .07, '#356d74', 4.725, 2.38 + (1 - k) * 1.3, (f + AR) / 2 - k * 2.05 - .02).rotation.x = -.565; }
  blok(D, .42, 1.1, .42, '#e9d6bb', 5.9, 2.75, 15.4, .05); blok(D, .54, .13, .54, '#e2604a', 5.9, 3.82, 15.4, .05);
  // çerçeveler
  K3(4.42, 4.512, .78, 2.05, f - .07, f + .18, '#fff'); K3(6.388, 6.48, .78, 2.05, f - .07, f + .18, '#fff'); K3(4.42, 6.48, 1.968, 2.06, f - .07, f + .18, '#fff'); K3(4.36, 6.54, .76, .83, f - .16, f + .22, '#fff');
  K3(HK[0] - .08, HK[0] + .012, .1, 1.92, f - .07, f + .17, '#fff'); K3(HK[1] - .012, HK[1] + .08, .1, 1.92, f - .07, f + .17, '#fff'); K3(HK[0] - .08, HK[1] + .08, 1.828, 1.93, f - .07, f + .17, '#fff');
  blok(D, 1.7, .16, .24, '#a9794e', 5.45, .5, f - .16, .04); for (let i = 0; i < 7; i++) { kure(D, .1, '#4f9a63', 4.75 + i * .235, .7, f - .16).scale.y = .8; kure(D, .05, i % 2 ? '#e88fa0' : '#fff4e2', 4.79 + i * .235, .79, f - .2); }
  // oda: koltuk, halı, sehpa, kitaplık
  blok(D, 2.2, .01, 1.7, '#e9b7a4', 5.3, EVY, 14.3, .3);
  const k = grup(D, 5.26, EVY, 14.0); k.rotation.y = -PI / 2; blok(k, .62, .2, .52, '#5b7fa6', 0, .1, 0, .08); blok(k, .62, .62, .14, '#5b7fa6', 0, .12, .28, .06); [-.34, .34].forEach(x => blok(k, .1, .34, .54, '#4f7197', x, .1, .02, .04)); [[-.26, -.18], [.26, -.18], [-.26, .24], [.26, .24]].forEach(([x, z]) => sil(k, .025, .02, .1, ahsap2, x, 0, z, 6));
  sil(D, .2, .2, .03, ahsap2, 6.3, .5, 14.6, 20); sil(D, .03, .05, .4, ahsap2, 6.3, EVY, 14.6, 8); sil(D, .09, .07, .13, '#fffaf0', 6.3, .53, 14.6, 14); for (let i = 0; i < 5; i++) ekle(new T.SphereGeometry(.07, 10, 8), std('#4f9a63'), D, 6.3 + Math.cos(i * 1.3) * .06, .75 + (i % 2) * .07, 14.6 + Math.sin(i * 1.3) * .06).scale.y = 1.6;
  sil(D, .02, .02, 1.15, LCV, 3.1, EVY, 14.9, 8); sil(D, .12, .13, .02, LCV, 3.1, EVY, 14.9, 16); sil(D, .1, .17, .2, lambaM, 3.1, 1.2, 14.9, 20).castShadow = false;
}
// ---- doğudaki koyda iki yelkenli ve iki şamandıra: kamera denizin üstünden dönerken kadraj boş kalmasın
[[14.5, 5.2, .5, '#e2604a', 1], [18.5, 9.2, -.4, '#22315a', 1.15], [11.7, 11.9, 2.2, '#F2A900', .8], [12.6, 17, 1.9, '#3f7f86', 1]].forEach(([x, z, a, c, o]) => {
  const g = grup(D, x, -.9, z); g.rotation.y = a; g.scale.setScalar(o); blok(g, .8, .42, 2.3, c, 0, 0, 0, .3); blok(g, .66, .06, 2.0, '#fff4e2', 0, .4, 0, .03); sil(g, .035, .035, 2.6, '#8a5a34', 0, .4, .15, 8);
  [[[[0, 0], [1.05, 0], [0, 2.1]], '#fffaf0', -.08], [[[0, 0], [.7, 0], [0, 1.6]], c === '#22315a' ? '#f2a79b' : '#dfe9ee', .34]].forEach(([p, r, dz], i) => { const e = new T.ExtrudeGeometry(cokgen(p), { depth: .02, bevelEnabled: false }); e.rotateY(i ? -PI / 2 : PI / 2); ekle(e, std(r, { side: T.DoubleSide }), g, 0, .72, dz); });
});
[[11.8, 7.4], [14.2, 15]].forEach(([x, z]) => { kure(D, .2, '#e2604a', x, -.82, z); sil(D, .03, .03, .4, '#fff', x, -.7, z, 8); });
// ---- park, ağaçlar, lambalar, kediler
{
  const g = grup(D, -3.6, .1, 3.7), ts = '#e9e2d2', su = new T.MeshStandardMaterial({ color: '#4fb3c4', roughness: .2 });
  blok(g, .9, .02, 5.6, '#e3d2a8', 0, 0, 0, .2); blok(g, 5.7, .024, .9, '#e3d2a8', 0, 0, 0, .2); sil(g, 1.75, 1.75, .03, '#e3d2a8', 0, 0, 0, 40);
  sil(g, 1.15, 1.2, .3, ts, 0, .02, 0, 36); sil(g, 1, 1, .02, su, 0, .315, 0, 32); sil(g, .12, .18, .8, ts, 0, .3, 0, 14); sil(g, .5, .2, .16, ts, 0, 1, 0, 24); sil(g, .42, .42, .02, su, 0, 1.15, 0, 24); kure(g, .12, ts, 0, 1.26, 0);
  [[0, -2.15, 0], [-2.15, 0, PI / 2], [2.15, 0, -PI / 2]].forEach(([x, z, y]) => { const b = grup(g, x, 0, z); b.rotation.y = y; blok(b, 1.2, .07, .4, '#b98552', 0, .32, 0, .03); blok(b, 1.2, .36, .06, '#b98552', 0, .42, -.2, .03); [-.45, .45].forEach(a => blok(b, .07, .32, .34, '#2b3148', a, 0, 0, .02)); });
  [[-2, 2.1, '#e88fa0'], [2, 2.2, '#f0b23c'], [2.1, -1.7, '#e2604a']].forEach(([x, z, c]) => { for (let i = 0; i < 7; i++) kure(g, .1, i % 3 ? c : '#fff4e2', x + Math.cos(i * 2.4) * .32, .1, z + Math.sin(i * 2.4) * .32); });
}
const agac = (x, z, s = 1, c = '#4f9a63') => { const g = grup(D, x, .02, z); g.scale.setScalar(s); g.rotation.y = R() * 6; sil(g, .09, .13, .8, '#7d5638', 0, 0, 0, 8); [[0, 1.25, 0, .62], [.34, 1, .16, .42], [-.3, 1.02, -.2, .44]].forEach(([a, b, d, q]) => ekle(new T.IcosahedronGeometry(q, 2), std(c, { flatShading: true }), g, a, b, d)); };
const yesil2 = '#6fae5e', pembe = '#e88fa0';   // filmde kadraja giren üç ağaç yok: (6, 9.1), (1.15, -1.2), (-1.15, 1.2)
[[-9.1, 4.4, .95], [-16.9, 0, .95, yesil2], [-16.6, 3.3, .7, pembe], [-9.1, -4.6, 1], [9.15, 5, .95, yesil2], [9.1, -.6, 1.1], [9.1, -5.6, .95], [4.5, -9.1, 1, yesil2], [-2.6, -9.1, 1.1], [-5.7, 1.7, .9], [-1.9, 5.8, .75, yesil2], [-5.6, 5.5, .8, pembe]].forEach(a => agac(...a));
const lm = new T.MeshStandardMaterial({ color: '#fff3d6', emissive: '#ffcf87', emissiveIntensity: 0, roughness: .3 });
[[-1.1, 6.4], [1.1, -6.4], [-6.4, -1.1]].forEach(([x, z]) => { sil(D, .04, .06, 1.7, '#2b3148', x, 0, z, 8); ekle(new T.SphereGeometry(.17, 14, 10), lm, D, x, 1.82, z); });
const kedi = (x, z, c, ry, y = .03) => { const g = grup(D, x, y, z); g.rotation.y = ry; kure(g, .2, c, 0, .15, 0).scale.set(.8, .75, 1.35); kure(g, .13, c, 0, .28, .28); [-.07, .07].forEach(a => ekle(new T.ConeGeometry(.05, .1, 6), std(c), g, a, .41, .28)); ekle(new T.TorusGeometry(.2, .035, 8, 16, 2.6), std(c), g, .08, .06, -.22).rotation.x = PI / 2; };
kedi(-5.8, 6.55, '#f3eadb', .4); kedi(-15.9, 3.36, '#e59a4c', .5, .42);   // turuncu kedi bahçedeki sırada
blok(D, 4, .16, 1.3, '#a9794e', 11, -.4, 2.4, .05); [9.9, 11.4, 12.8].forEach(x => [1.9, 2.9].forEach(z => sil(D, .09, .09, .9, '#7d5638', x, -1, z, 8)));
// taksi, vapur, martılar (kımıldar)
const taksi = grup(sc); {
  blok(taksi, .78, .34, 1.6, '#f2b705', 0, .16, 0, .16); blok(taksi, .68, .32, .85, '#26304a', 0, .46, -.05, .14); blok(taksi, .7, .06, .8, '#f2b705', 0, .76, -.05, .12); blok(taksi, .3, .12, .14, '#fff7e8', 0, .82, -.05, .03);
  [[-.36, .5], [.36, .5], [-.36, -.5], [.36, -.5]].forEach(([x, z]) => teker(taksi, x, z, .17)); const f = camM('#fff0c0', 4, '#fff7e8'); [-.25, .25].forEach(x => kup(taksi, .14, .08, .04, f, x, .36, .8));
}
const surdur = (g, u) => { const i = ((u % 1) + 1) % 1 * 400, n = i | 0, k = i - n, a = YOL[n], c = YOL[(n + 1) % 400], b = YOL[(n + 3) % 400], dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1; g.position.set(mix(a.x, c.x, k) - dz / l * .42, .02, mix(a.z, c.z, k) + dx / l * .42); g.rotation.y = Math.atan2(dx, dz); };
const vapur = grup(sc); {
  const govde = (s, h, c, y) => ekle(new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-PI / 2), std(c), vapur, 0, y, 0);
  govde(sekil(1.9, 6.4, .9), .7, '#f7f2e6', -1); govde(sekil(1.96, 6.46, .93), .14, lacivert, -.62); blok(vapur, 1.5, .62, 4.4, '#f7f2e6', 0, -.3, 0, .3); blok(vapur, 1.2, .5, 2.8, '#f7f2e6', 0, .32, .2, .25);
  sil(vapur, .28, .32, .8, sari, 0, .8, -.3); sil(vapur, .285, .285, .16, lacivert, 0, 1.5, -.3); for (let i = 0; i < 7; i++) [-.76, .76].forEach(x => kup(vapur, .04, .26, .36, CAM, x, .04, -1.7 + i * .56));
}
const marti = [0, 1, 2, 3].map(i => { const g = grup(sc), m = std('#fffaf0', { side: T.DoubleSide }); kure(g, .09, '#fffaf0', 0, 0, 0).scale.z = 2.4; const kn = [1, -1].map(s => { const k = new T.BufferGeometry(); k.setAttribute('position', new T.Float32BufferAttribute([0, 0, .12, 0, 0, -.14, s * .62, 0, -.1], 3)); k.computeVertexNormals(); return ekle(k, m, g); }); return { g, kn, q: 6 + i * 1.8, h: 11.6 + i * .7, f: i * 1.7 }; });
// ---- film-gun'da oynayan, burada duran parçalar: Fatih'in kapısı, Sayda'nın kapısı, Borsa'nın vinci
{ const k = grup(D, -13.53, .1, 1.99); blok(k, .91, 1.66, .07, '#2f6f78', -.455, 0, 0, .03); [.22, .92].forEach(y => blok(k, .6, .5, .03, '#3a828c', -.455, y, .035, .02)); kure(k, .045, sari, -.8, .8, .07); }
{ const c = camM('#ffcf87', .9, '#8fc0cf'); [-1, 1].forEach(s => { kup(D, .55, 1.42, .03, c, -3.1 + s * .275, .86, -1.47); kup(D, .03, .5, .05, '#f7f2e6', -3.1 + s * .075, .87, -1.445); }); }
{ const a = '#eef1f8', g = grup(D, 14.8125, .315, -3.6375); g.scale.setScalar(.75); sil(g, .17, .2, 2.5, a, 0, 0, 0, 20); blok(g, .5, .16, .5, a, 0, 2.48, 0, .04); blok(g, 1.08, .82, 1.08, a, .1, 2.64, -.04, .1);
  const b = grup(D, 13.45, 6.8, -5.8); b.rotation.y = .6; blok(b, .6, .56, .6, sari, 0, -.1, 0, .08); kup(b, 5.2, .1, .1, sari, 1.6, .58, 0); kup(b, 4, .06, .06, sari, 1.4, .88, 0); for (let i = 0; i < 10; i++) kup(b, .04, .4, .04, sari, -.4 + i * .4, .73, 0).rotation.z = i % 2 ? .6 : -.6; blok(b, .6, .5, .5, '#8f8a80', -.85, .12, 0, .06); kup(b, .025, 1.8, .025, '#333', 3, -.3, 0); blok(b, .32, .8, .32, '#2fb583', 3, -2, 0, .04); }
birlestir(D); [taksi, vapur].forEach(g => birlestir(g));


isikli.push([lm, 0, 2.4], [lambaM, 0, 2]);
// Sophram'ın terasındaki ampuller: ışık varınca yanar
const ampulM = new T.MeshBasicMaterial({ color: '#5b5046', toneMapped: false }), A0 = new T.Color('#5b5046'), A1 = new T.Color('#ffdf9a'), ampul = ogrup(sc, 3.6, .1, 3.7);
[[-2.6, -.2], [2.6, -.2], [-2.6, 2.7], [2.6, 2.7]].forEach(([x, z]) => sil(ampul, .035, .045, 2.35, '#8a6f55', x, 0, z, 8));
[[-2.6, -.2, -2.6, 2.7], [2.6, -.2, 2.6, 2.7], [-2.6, 2.7, 2.6, 2.7], [-2.6, -.2, 2.6, 2.7], [2.6, -.2, -2.6, 2.7]].forEach(([a, b, c, d]) => { for (let i = 1; i < 9; i++) { const k = i / 9; kure(ampul, .065, ampulM, mix(a, c, k), 2.3 - Math.sin(k * PI) * .34, mix(b, d, k)); } });
birlestir(ampul);
// l: gecenin koyuluğu, s: Sophram'ın ışığı (0 sönük, 1 yanık)
const kare = (t, l, s) => {
  isikli.forEach(([m, y, n], i) => m.emissiveIntensity = i >= SOP0 && i < SOP1 ? mix(.02, n * 1.25, s) : mix(y, n, l)); ampulM.color.lerpColors(A0, A1, s);
  surdur(taksi, .3 + t * .03); vapur.position.set(mix(26, 34, kis((t - 84.3) / 14)), Math.sin(t) * .05, -30); vapur.rotation.set(0, PI / 2, 0);
  marti.forEach(o => o.g.visible = false); kopuk.forEach((o, i) => { const k = (t * .16 + i * .5) % 1; o.scale.setScalar(.97 + k * .09); o.material.opacity = Math.sin(k * PI) * .3; });
};
return { g: sc, kare, sig };
};
