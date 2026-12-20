// "Sayda İnşaat": kimsenin dönüp bakmadığı bina, ~45 sn. Fatih kolu indirir, bina kat kat yenilenir; eski yollar yeni kapıya bağlanır, sorular cevap bulur; aynı kişi yeniden arar ve bulur, akşam sayaç 33'ten 453'e çıkar.
// Mahalle, gökyüzü, sade insanlar ve oynatıcı film-leyla-kaynak.js'ten kopyalandı; iki Sayda, iskele, yollar, sayaç ve kamera bu filme özel. Derleme: sh film-sayda-derle.sh
import { T, kis, ara, mix, yum, gec, rastgele, std, ekle as oekle, grup as ogrup, sekil, blok, kup, sil, kure, torna, doku, insan, birlestir, kur } from './ortak.js';
import { sesli } from './film-sayda-ses.js';
import { fatihYukle, yolKur, BOY } from './fatih-yuru.js';

const FATIH_MODEL = 'fatih.bin?v=1';   // yüklenemezse yerine sade bir insan oynar
const modelSoz = fatihYukle(new URL(FATIH_MODEL, import.meta.url)).catch(h => { console.warn('Fatih modeli yüklenemedi, sade insan oynuyor', h); return null; });

await Promise.all(['900 40px Archivo', '700 40px Fr', 'italic 600 40px Fr', '700 40px Dm', '600 40px Dm'].map(f => document.fonts.load(f, 'Aaşğı1'))).catch(() => {});   // dokular ilk çizimde doğru yazı tipini bulsun
const S = kur(), { sc, r, cam } = S, R = rastgele(5), PI = Math.PI;
cam.near = .25; cam.far = 900;
const bulutM = new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .5, depthWrite: false, fog: false }), TAKSI = .58;
const IC = new T.MeshStandardMaterial({ color: '#f3c98d', emissive: '#ff9d45', emissiveIntensity: .5, roughness: .9 });   // evin içi: sıcak ışık
sc.background = new T.Color();
const D = ogrup(sc);   // kımıldamayan her şey; sonunda tek parçada birleşir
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

// ================= MAHALLE (kopya) =================
const deniz = duz(cokgen([[-400, -400], [400, -400], [400, 400], [-400, 400]]), '#12696f', -.95, { roughness: .55 }, sc);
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

// ---- Dost
{
  const g = yap(3, -14.8), on = 1.16; g.position.y = 0;
  blok(g, 4.9, 3.9, 3.7, '#d8652c', 0, 0, -.7, .14); blok(g, 5.1, .18, 3.9, '#f6e9d0', 0, 3.9, -.7, .14); blok(g, 5, .14, 3.8, '#f6e9d0', 0, 1.98, -.7, .14);
  blok(g, 4.5, 1.72, .12, lacivert, 0, .06, on, .05);
  pencere(g, 1.15, 1.1, -1.5, .92, on + .08, 0, sari, camM('#8fb4ff', 1.5)); pencere(g, 1.15, 1.1, 1.5, .92, on + .08, 0, sari, camM('#ff9c5c', 1.5));
  blok(g, .95, 1.55, .12, sari, 0, .06, on + .1, .05); kup(g, .6, .8, .05, CAM, 0, 1.05, on + .19);
  const tabela = (x, w, h) => {
    x.fillStyle = lacivert; x.fillRect(0, 0, w, h); x.strokeStyle = sari; x.lineWidth = 8; x.strokeRect(8, 8, w - 16, h - 16);
    const s = h * .52, X = w * .5 - h * 1.75, Y = h * .24; x.fillStyle = '#fff'; x.fillRect(X, Y, s * .36, s * .36); x.fillRect(X, Y + s * .64, s * .36, s * .36);
    x.lineWidth = s * .28; x.beginPath(); x.moveTo(X + s * .6, Y); x.lineTo(X + s * 1.08, Y + s / 2); x.lineTo(X + s * .6, Y + s); x.stroke();
    yz(x, 'DOST', w * .5 + h * .45, h * .74, `900 ${h * .66}px Archivo`, '#fff');
  };
  blok(g, 4.5, .78, .16, lacivert, 0, 2.06, on + .02, .05); pano(g, 4.36, .66, tabela, 0, 2.45, on + .115, 0, 1);
  [-1.6, 0, 1.6].forEach(x => pencere(g, .8, .62, x, 3.36, on - .02));
  pencere(g, 1, .62, 2.45, 3.1, 0, 1); pencere(g, 1, .62, 2.45, 3.1, -1.7, 1);
  kup(g, .1, 1.15, 3, camM('#7d7bff', .9, '#2c3350'), 2.45, 1.05, -.7);
  ['#ff5d6c', '#F2A900', '#48d6a0', '#58a6ff'].forEach((k, i) => kup(g, .06, .4, .55, camM(k, 2.2, k), 2.52, 1.1, .4 - i * .72));
  const rz = grup(g, 1.15, 4.06, -.5); rz.rotation.y = .75; sil(rz, .07, .07, .5, '#8d93a3', -.4); sil(rz, .07, .07, .5, '#8d93a3', .4);
  const ic = grup(rz, 0, 1.15, 0), b = { depth: .1, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2 };
  ekle(new T.ExtrudeGeometry(sekil(1.7, 1.7, .4), { ...b, depth: .22 }), std(lacivert), ic, 0, 0, -.14);
  const kr = new T.MeshStandardMaterial({ color: '#fff7e8', emissive: '#fff7e8', emissiveIntensity: 0 }), sr = new T.MeshStandardMaterial({ color: sari, emissive: sari, emissiveIntensity: 0 }); isikli.push([kr, .05, .9], [sr, .05, 1]);
  ekle(new T.ExtrudeGeometry(sekil(.34, .34, .04), b), kr, ic, -.42, -.3, .1); ekle(new T.ExtrudeGeometry(sekil(.34, .34, .04), b), kr, ic, -.42, .3, .1);
  ekle(new T.ExtrudeGeometry(cokgen([[-.14, -.6], [.14, -.6], [.68, 0], [.14, .6], [-.14, .6], [.4, 0]]), b), sr, ic, 0, 0, .1);
  blok(g, .9, .5, .7, '#b9bec9', -1.5, 4.06, -1.4, .08); sil(g, .34, .34, .7, '#e9e4d8', -.4, 4.06, -1.8);
}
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
// ---- Leyla Pektaş: bu filmde yalnız dışı görünür
{
  const g = yap(3.6, -3.7), on = 1.7, kr = '#fff4ec', lc = '#22315a';
  blok(g, 4.6, 4.2, 4, '#edc9bd', 0, 0, -.3, .14); blok(g, 4.8, .2, 4.2, kr, 0, 4.2, -.3, .14); blok(g, 4.7, .12, 4.1, kr, 0, 2.2, -.3, .14);
  kup(g, 2.66, .12, .34, kr, -.75, .28, on + .1); kup(g, 2.7, 1.5, .1, lc, -.75, 1.12, on); kup(g, 2.5, 1.34, .04, camM('#ffcf9a', 1.2, '#a9cbd2'), -.75, 1.12, on + .05); tente(g, 4.4, .78, kr, lc, 0, 2.2, on + .02);
  blok(g, .85, 1.6, .12, lc, 1.45, .04, on + .03, .05); kup(g, .55, 1, .06, CAM, 1.45, 1, on + .1);
  pano(g, 3.6, .84, (x, w, h) => { x.fillStyle = '#edc9bd'; x.fillRect(0, 0, w, h); yz(x, 'Leyla Pektaş', w / 2, h * .7, `italic 600 ${h * .68}px Fr`, lc); }, 0, 2.76, on + .03, 0, .5);
  [-1.4, 0, 1.4].forEach(x => pencere(g, .75, .6, x, 3.66, on - .02, 0, kr)); [.8, -.6, -1.8].forEach(z => { pencere(g, .7, .8, 2.3, 3.3, z, 1, kr); pencere(g, .7, .9, 2.3, 1.15, z, 1, kr); });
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
// ---- Şirketler adası: CyfTech
{
  const X = .45, Z = -14.8, KX = -.1, ko = '#151b2c', mv = '#38bdf8';
  const s2 = duz(sekil(14.4, 9.4, 3.4), '#2a8f8e', -.925); s2.position.x = X; s2.position.z = Z; s2.material = sig.material;
  blok(D, 12, .5, 6.3, '#c9a877', X, -1, Z, 2.1); blok(D, 11.6, .62, 5.9, '#d8d3c6', X, -.62, Z, 2);
  for (let i = 0; i < 9; i++) blok(D, 1.2, .09, .28, i % 2 ? '#cfd3da' : '#bfc4cd', KX, -.04, mix(-11.95, -9.6, i / 8), .03);
  [-.58, .58].forEach(x => { kup(D, .04, .04, 2.6, '#2b3148', KX + x, .5, -10.8); [-11.9, -11.15, -10.4, -9.7].forEach(z => sil(D, .03, .03, .5, '#2b3148', KX + x, 0, z, 8)); });
  const g = yap(-2.65, Z); g.position.y = 0;
  blok(g, 3.9, .16, 3.9, '#e9e6dc', 0, 0, -.3, .1); blok(g, 3.4, 5, 3.4, ko, 0, .12, -.3, .1); blok(g, 3.6, .16, 3.6, '#e9e6dc', 0, 5.1, -.3, .1);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) { if (k === 0 && i === 1) continue; kup(g, .72, .95, .06, herCam(), -1.17 + i * .78, .78 + k * 1.16, 1.41).castShadow = false; }
  kup(g, .78, 1.2, .08, camM('#bfe6ff', 1.6, '#9fc6d6'), -.39, .72, 1.42); blok(g, 1.3, .08, .6, mv, -.39, 1.42, 1.65, .03);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) kup(g, .06, .95, .72, herCam(), 1.71, .78 + k * 1.16, -1.47 + i * .78).castShadow = false;
  const tb = (x, w, h) => { x.fillStyle = ko; x.fillRect(0, 0, w, h); const f = `700 ${h * .74}px Dm`; x.font = f; const n = x.measureText('cyftech').width, a = (w - n) / 2; yz(x, 'cyf', a, h * .7, f, '#fff', 'left'); yz(x, 'tech', a + x.measureText('cyf').width, h * .7, f, mv, 'left'); };
  [-1, 1].forEach(x => sil(g, .05, .05, .5, '#8d93a3', x, 5.2, 1.1)); blok(g, 3.2, .95, .16, ko, 0, 5.55, 1.1, .06); pano(g, 3, .78, tb, 0, 6.02, 1.2, 0, 1);
  blok(g, .9, .5, .9, '#b9bec9', -.8, 5.26, -1.2, .06);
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
// ---- park: ortası bu filmde açık, üç eski yol geçer. Ağaçlar, lambalar, kediler
{
  const g = grup(D, -3.6, .1, 3.7), ts = '#e9e2d2', su = new T.MeshStandardMaterial({ color: '#4fb3c4', roughness: .2 }), h = grup(g, 1.45, 0, 1.75); h.scale.setScalar(.62);
  sil(h, 1.15, 1.2, .3, ts, 0, .02, 0, 36); sil(h, 1, 1, .02, su, 0, .315, 0, 32); sil(h, .12, .18, .8, ts, 0, .3, 0, 14); sil(h, .5, .2, .16, ts, 0, 1, 0, 24); sil(h, .42, .42, .02, su, 0, 1.15, 0, 24); kure(h, .12, ts, 0, 1.26, 0);
  [[-1.5, 1.75, 0]].forEach(([x, z, y]) => { const b = grup(g, x, 0, z); b.rotation.y = y + PI; blok(b, 1.2, .07, .4, '#b98552', 0, .32, 0, .03); blok(b, 1.2, .36, .06, '#b98552', 0, .42, -.2, .03); [-.45, .45].forEach(a => blok(b, .07, .32, .34, '#2b3148', a, 0, 0, .02)); });
  [[-1.3, .6, '#e88fa0'], [1.3, .35, '#f0b23c'], [-2.6, -.2, '#f0b23c']].forEach(([x, z, c]) => { for (let i = 0; i < 7; i++) kure(g, .1, i % 3 ? c : '#fff4e2', x + Math.cos(i * 2.4) * .32, .1, z + Math.sin(i * 2.4) * .32); });
}
const agac = (x, z, s = 1, c = '#4f9a63') => { const g = grup(D, x, .02, z); g.scale.setScalar(s); g.rotation.y = R() * 6; sil(g, .09, .13, .8, '#7d5638', 0, 0, 0, 8); [[0, 1.25, 0, .62], [.34, 1, .16, .42], [-.3, 1.02, -.2, .44]].forEach(([a, b, d, q]) => ekle(new T.IcosahedronGeometry(q, 2), std(c, { flatShading: true }), g, a, b, d)); };
const yesil2 = '#6fae5e', pembe = '#e88fa0';   // filmde kadraja giren ağaçlar yok
[[-9.1, 4.4, .95], [-16.9, 0, .95, yesil2], [-16.6, 3.3, .7, pembe], [-9.1, -4.6, 1], [9.15, 5, .95, yesil2], [9.1, -.6, 1.1], [9.1, -5.6, .95], [4.5, -9.1, 1, yesil2], [-2.6, -9.1, 1.1]].forEach(a => agac(...a));
const lm = new T.MeshStandardMaterial({ color: '#fff3d6', emissive: '#ffcf87', emissiveIntensity: 0, roughness: .3 });
[[1.1, -6.4], [6.4, -1.1], [-6.4, -1.15]].forEach(([x, z]) => { sil(D, .04, .06, 1.7, '#2b3148', x, 0, z, 8); ekle(new T.SphereGeometry(.17, 14, 10), lm, D, x, 1.82, z); });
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
{ const a = '#eef1f8', g = grup(D, 14.8125, .315, -3.6375); g.scale.setScalar(.75); sil(g, .17, .2, 2.5, a, 0, 0, 0, 20); blok(g, .5, .16, .5, a, 0, 2.48, 0, .04); blok(g, 1.08, .82, 1.08, a, .1, 2.64, -.04, .1);
  const b = grup(D, 13.45, 6.8, -5.8); b.rotation.y = 2.5; blok(b, .6, .56, .6, sari, 0, -.1, 0, .08); kup(b, 5.2, .1, .1, sari, 1.6, .58, 0); kup(b, 4, .06, .06, sari, 1.4, .88, 0); for (let i = 0; i < 10; i++) kup(b, .04, .4, .04, sari, -.4 + i * .4, .73, 0).rotation.z = i % 2 ? .6 : -.6; blok(b, .6, .5, .5, '#8f8a80', -.85, .12, 0, .06); kup(b, .025, 1.8, .025, '#333', 3, -.3, 0); blok(b, .32, .8, .32, '#2fb583', 3, -2, 0, .04); }
birlestir(D); [taksi, vapur].forEach(g => birlestir(g));
// ================= SAYDA: eski ve yeni hâli aynı yerde durur =================
// Yükselen bir çizgi ikisini ayırır: çizginin üstünde eski bina, altında yenisi görünür. Çizgiyi sarı iskele kapatır.
r.localClippingEnabled = true;
const SX = -3.1, SZ = -3.4, SON = -1.6, KAPI = .66, TEPE = 7.72;   // binanın ortası, ön yüzü, kapı boşluğunun yarısı, çatının altı
let icC; const katC = [], usttenKes = new T.Plane(new T.Vector3(0, 1, 0), 0), alttanKes = new T.Plane(new T.Vector3(0, -1, 0), 0);   // eski: y > çizgi · yeni: y < çizgi
const kes = (g, p) => { birlestir(g); g.traverse(o => { if (!o.isMesh) return; const m = o.material.clone(), e = isikli.find(a => a[0] === o.material); if (e) isikli.push([m, e[1], e[2]]); m.clippingPlanes = [p]; m.clipShadows = true; if (m.userData.kat !== undefined) katC[m.userData.kat] = m; if (m.userData.ic) icC = m; o.material = m; }); return g; };   // katların ve girişin ışığı mahalleden ayrı yanar
const kubbeYap = (g, renk, o) => {
  sil(g, .95, 1.05, 1.02, '#cfcabd', .5, 7.7, .3, 32); const b = ogrup(g, .5, 8.8, .3), sr = std(renk, o); b.rotation.y = .42; b.scale.setScalar(1.12);
  const kub = oekle(new T.SphereGeometry(1.14, 48, 20, 0, PI * 2, 0, PI / 2), sr, b); kub.scale.set(1, .98, 1.16);
  [[0, .1, 1], [-.42, .065, .925], [.42, .065, .925]].forEach(([x, q, k]) => { const t = oekle(new T.TorusGeometry(1.14 * k, q, 10, 40, PI), sr, b, x, 0, 0); t.rotation.y = PI / 2; t.scale.set(1.16, .98, 1); });
  const kn = sil(b, 1.3, 1.34, .1, sr, 0, -.08, 0, 56); kn.scale.z = 1.16; const sp = sil(b, 1.02, 1.1, .09, sr, 0, -.09, .86, 48); sp.scale.z = .98;
};
// ---- eski hâli: aynı bina, güneşte solmuş. Bakımsız değil, zamanı geçmiş.
const eskiG = ogrup(sc, -3.6, .1, -3.7); {
  const g = eskiG, dv = '#b3ab9b', kt = '#c9c1b0', cm = '#75858a', cr = '#d6cebd';
  blok(g, 3.6, 7.62, 3.6, dv, .5, 0, .3, .12);
  for (let k = 0; k < 7; k++) { const y = .95 + k * 1.02; blok(g, 3.72, .1, 3.72, kt, .5, y + .42, .3, .12);
    for (let i = 0; i < 4; i++) { const X = -.78 + i * .85; if (k || i !== 1 && i !== 2) { kup(g, .62, .68, .05, cr, X, y, 2.1); kup(g, .52, .58, .07, cm, X, y, 2.1); kup(g, .04, .58, .09, cr, X, y, 2.1); kup(g, .52, .04, .09, cr, X, y + .08, 2.1); } kup(g, .05, .6, .54, cm, 2.3, y, -.98 + i * .85); if (R() < .6) kup(g, .05 + R() * .05, .16 + R() * .16, .012, '#a39b8b', X + (R() - .5) * .5, y - .48, 2.105); } }
  blok(g, 1.2, 1.5, .12, kt, .5, 0, 2.1, .04); kup(g, .96, 1.34, .08, '#6f5f50', .5, .69, 2.14); kup(g, .03, 1.34, .1, kt, .5, .69, 2.15); [-.16, .16].forEach(x => { kup(g, .28, .5, .1, '#8b9a9c', .5 + x * 1.45, .95, 2.15); kure(g, .03, '#b09a62', .5 + x * .45, .62, 2.21); });
  blok(g, 2.5, .5, .1, '#d8d0be', .5, 1.6, 2.13, .03);
  blok(g, 3.76, .16, 3.76, kt, .5, 7.56, .3, .12); blok(g, 3.7, .34, .12, kt, .5, 7.7, -1.5, .05); blok(g, .12, .34, 3.7, kt, -1.3, 7.7, .3, .05);
  const eskiYazi = (s, b) => (x, w, h) => { x.fillStyle = '#d8d0be'; x.fillRect(0, 0, w, h); yz(x, s, w / 2, h * .5 + h * b * .36, `900 ${h * b}px Archivo`, '#6d6c88'); x.globalAlpha = .5; x.fillStyle = '#d8d0be'; for (let i = 0; i < 26; i++) x.fillRect(R() * w, R() * h, 2 + R() * w * .035, 1 + R() * 3); x.globalAlpha = .28; x.fillStyle = '#9c8466'; for (let i = 0; i < 7; i++) x.fillRect(R() * w, 0, 3 + R() * 5, h * (.15 + R() * .4)); };
  pano(g, 2.42, .42, eskiYazi('SAYDA İNŞAAT', .6), .5, 1.85, 2.19, 0, .04);
  const ta = ogrup(g, .5, 8.11, 2.12); ta.rotation.z = -.025; blok(ta, 3, .74, .1, '#d8d0be', 0, -.37, 0, .04); pano(ta, 2.8, .6, eskiYazi('SAYDA', .78), 0, 0, .065, 0, .04); [-1.1, 1.1].forEach(x => sil(g, .03, .03, .5, '#8f8778', .5 + x, 7.6, 1.95, 8));
  kubbeYap(g, '#b09c6c', { roughness: .95 }); kes(g, usttenKes);
}
// ---- yeni hâli: mahallede bildiğimiz lacivert Sayda. Giriş boş, içi görünür.
const katM = Array.from({ length: 7 }, (_, i) => new T.MeshStandardMaterial({ color: '#86b3c4', roughness: .14, envMapIntensity: 1.8, emissive: i % 3 === 1 ? '#ffbf74' : '#ffd08a', emissiveIntensity: 0 })); katM.forEach((m, i) => m.userData.kat = i);
const icM = new T.MeshStandardMaterial({ color: '#ffe6bd', emissive: '#ffc87a', emissiveIntensity: .4, roughness: .9 }); icM.userData.ic = 1;
const yeniG = ogrup(sc, -3.6, .1, -3.7); {
  const g = yeniG, lc = '#454a86', kt = '#e8e6f2', s = '#f6b417', kt2 = (x0, x1, y0, y1, z0, z1, c) => kup(g, x1 - x0, y1 - y0, z1 - z0, c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), a = .5 - KAPI, b = .5 + KAPI;
  blok(g, 3.6, 6.02, 3.6, lc, .5, 1.6, .3, .12); kt2(-1.3, a, 0, 1.64, -1.5, 2.1, lc); kt2(b, 2.3, 0, 1.64, -1.5, 2.1, lc); kt2(a - .1, b + .1, 0, 1.64, -1.5, .6, lc);
  kt2(a, b, 0, 1.6, .6, .62, icM); kt2(a, a + .02, 0, 1.6, .6, 2.08, icM); kt2(b - .02, b, 0, 1.6, .6, 2.08, icM); kt2(a, b, 1.585, 1.6, .6, 2.08, icM); kt2(a, b, 0, .006, .6, 2.14, '#d8ab7c');
  blok(g, .6, .5, .22, s, .5, 0, .76, .04); blok(g, .68, .05, .3, '#fffaf0', .5, .5, .76, .03);
  for (let k = 0; k < 7; k++) { const y = .95 + k * 1.02; if (k) blok(g, 3.72, .1, 3.72, kt, .5, y + .42, .3, .12); else { kt2(-1.36, a - .1, y + .42, y + .52, -1.56, 2.16, kt); kt2(b + .1, 2.36, y + .42, y + .52, -1.56, 2.16, kt); }
    for (let i = 0; i < 4; i++) { if (k || i !== 1 && i !== 2) kup(g, .6, .66, .08, katM[k], -.78 + i * .85, y, 2.1).castShadow = false; kup(g, .08, .66, .6, katM[k], 2.3, y, -.98 + i * .85).castShadow = false; } }
  kt2(a - .11, a + .015, 0, 1.66, 2.0, 2.2, kt); kt2(b - .015, b + .11, 0, 1.66, 2.0, 2.2, kt); kt2(a - .11, b + .11, 1.56, 1.67, 2.0, 2.2, kt); blok(g, 1.72, .07, .42, s, .5, 1.66, 2.22, .03);
  blok(g, 1.7, .44, .1, '#fff', .5, 1.75, 2.13, .03); pano(g, 1.6, .36, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .82, `900 ${h * .8}px Archivo`, '#2f3192'); }, .5, 1.97, 2.19, 0, .6);
  blok(g, 3.76, .16, 3.76, kt, .5, 7.56, .3, .12); blok(g, 3.7, .34, .12, kt, .5, 7.7, -1.5, .05); blok(g, .12, .34, 3.7, kt, -1.3, 7.7, .3, .05);
  kubbeYap(g, s, { roughness: .32 }); kes(g, alttanKes);
}
const catiTabela = ogrup(sc, SX, 8.21, SON + .02); { blok(catiTabela, 3, .74, .12, '#fff', 0, -.37, 0, .05); birlestir(catiTabela); pano(catiTabela, 2.8, .62, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .76, `900 ${h * .74}px Archivo`, '#2f3192'); }, 0, 0, .075, 0, .6); }
const kanat = [-1, 1].map(() => { const g = ogrup(sc); kup(g, KAPI, 1.54, .03, new T.MeshStandardMaterial({ color: '#8fc0cf', roughness: .15, envMapIntensity: 1.6 }), 0, .77, 0); kup(g, .03, .5, .05, '#f7f2e6', 0, .78, .025); return g; });
// ---- iskele: binayı kat kat dolaşan sarı tabla
const iskele = ogrup(sc); { blok(iskele, 4.2, .12, 4.2, sari, 0, -.06, 0, .06); for (let i = 0; i < 5; i++) { const a = -2.02 + i * 1.01; [[a, 2.02], [a, -2.02], [2.02, a], [-2.02, a]].forEach(([x, z]) => kup(iskele, .05, .46, .05, '#2b3148', x, .28, z)); } [2.02, -2.02].forEach(z => kup(iskele, 4.1, .05, .05, sari, 0, .5, z)); [2.02, -2.02].forEach(x => kup(iskele, .05, .05, 4.1, sari, x, .5, 0)); birlestir(iskele); }
const direk = [-1, 1].map(s => { const g = ogrup(sc, SX + s * 2.0, .1, SON + .22); kup(g, .1, 1, .1, '#2b3148', 0, .5, 0); return g; });
// ---- sayaç: Google'da günlük görünme
const sayacT = doku(720, 430, (x, w, h, d) => {
  x.fillStyle = '#141b30'; x.fillRect(0, 0, w, h); x.strokeStyle = sari; x.lineWidth = 12; x.strokeRect(10, 10, w - 20, h - 20); yz(x, 'Google’da görünme', w / 2, 86, '700 62px Dm', '#fff6e4');
  const s = String(Math.max(0, Math.round(d))).padStart(3, ' '); for (let i = 0; i < 3; i++) { const X = 44 + i * 216; x.fillStyle = s[i] === ' ' ? '#1d2742' : '#fff8ea'; x.beginPath(); x.roundRect(X, 118, 200, 268, 22); x.fill(); if (s[i] !== ' ') { yz(x, s[i], X + 100, 346, '900 226px Archivo', '#1b2238'); x.fillStyle = '#1b223826'; x.fillRect(X, 249, 200, 6); } }
});
const sayac = ogrup(sc, SX, 5.5, SON + .2), sayacM = new T.MeshBasicMaterial({ map: sayacT, toneMapped: false }); { kup(sayac, 3.04, 1.84, .16, '#1b2238', 0, 0, -.06); [-1.2, 1.2].forEach(x => kup(sayac, .12, 1.5, .2, '#2b3148', x, 0, -.2)); birlestir(sayac); const e = oekle(new T.PlaneGeometry(2.94, 1.756), sayacM, sayac, 0, 0, .025); e.castShadow = false; }

// ================= ESKİ YOLLAR =================
// Parkın üç eski yolu. İlk parçaları baştan beri durur; gerisi taş taş döşenip yeni kapıya bağlanır.
const YOLLAR = [{ n: [[-6.5, 4.3], [-6.1, 3.2], [-5.6, 2.35], [-5.0, 1.2], [-4.3, .25], [-3.55, -.55], [-3.12, -1.3]], kes: .4, t: 20.5, son: 22.0 }, { n: [[-3.2, 6.6], [-3.05, 5], [-3.1, 3.2], [-3.0, 1.4], [-3.08, -.2], [-3.1, -1.3]], kes: .42, t: 21.6, son: 22.9 }, { n: [[-.9, 6.5], [-.85, 4.6], [-.8, 2.9], [-1.1, 1.3], [-1.95, .1], [-2.75, -.6], [-3.06, -1.3]], kes: .42, t: 22.5, son: 24.0 }];
const tasY = (x, z) => (Math.abs(z) < .6 ? .034 : .1) + .012, yeniTas = [], tasD = ogrup(sc);
YOLLAR.forEach((y, j) => {
  const c = new T.CatmullRomCurve3(y.n.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'), L = c.getLength(), n = Math.round(L / .36); y.L = L;
  for (let i = 0; i <= n; i++) { const u = i / n, p = c.getPointAt(u), q = c.getTangentAt(u), a = Math.atan2(q.x, q.z), eski = u < y.kes;
    if (eski) { const uc = (y.kes - u) * n, w = uc < 1.5 ? .46 : .8, o = blok(tasD, w, .05, .3, ['#97907f', '#8a8374', '#a49c8a'][i % 3], p.x + (uc < 1.5 ? .12 : 0), .085, p.z, .06); o.rotation.y = a + (R() - .5) * (uc < 2.5 ? .7 : .12); o.rotation.z = uc < 2.5 ? (R() - .5) * .12 : 0; }
    else yeniTas.push({ x: p.x, z: p.z, a, t: mix(y.t, y.son, (u - y.kes) / (1 - y.kes)), y: tasY(p.x, p.z), s: .97 + R() * .05, r: i % 2 }); }
});
birlestir(tasD);
// eski adres direkleri: yolu bağlanınca kendi çevresinde dönüp yeni yolun okunu gösterir, sonra yere iner
const direkT = [0, 1, 2, 3].map(k => doku(300, 110, (x, w, h) => { x.fillStyle = k ? '#F2A900' : '#e6dcc4'; x.fillRect(0, 0, w, h); x.strokeStyle = k ? '#1b2238' : '#8f8778'; x.lineWidth = 7; x.strokeRect(6, 6, w - 12, h - 12); if (!k) return yz(x, 'eski adres', w / 2, 72, '700 54px Dm', '#5f5a54'); x.translate(w / 2, h / 2); x.rotate([0, .75, 0, -.75][k]); x.lineWidth = 15; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(0, 33); x.lineTo(0, -31); x.moveTo(-24, -8); x.lineTo(0, -33); x.lineTo(24, -8); x.stroke(); x.setTransform(1, 0, 0, 1, 0, 0); }));
const direkler = [[-6.28, 2.5, .12], [-2.15, 3.2, .05], [-.1, 2.15, -.1]].map(([x, z, a], i) => { const g = ogrup(sc, x, .1, z), m = new T.MeshStandardMaterial({ map: direkT[0], roughness: .9 }); sil(g, .03, .035, .5, '#7d6a55', 0, 0, -.03, 8); blok(g, .8, .31, .04, '#8f8778', 0, .44, 0, .02); birlestir(g); const e = oekle(new T.PlaneGeometry(.76, .279), m, g, 0, .595, .023); e.castShadow = false; return { g, m, a, i }; });
const direkKare = t => direkler.forEach(({ g, m, a, i }) => { const t0 = YOLLAR[i].son, in1 = gec(t, t0 + 1.4, t0 + 1.9); const gel = zip(t, 19.9 + i * .18, .45); g.visible = in1 < 1 && gel > .01; g.scale.setScalar(Math.max(.01, gel)); g.rotation.y = a + gec(t, t0, t0 + .6) * PI * 2; m.map = direkT[t > t0 + .3 ? i + 1 : 0]; g.position.y = .1 - .95 * in1; });
const tasIM = new T.InstancedMesh(new T.BoxGeometry(.84, .05, .31), new T.MeshStandardMaterial({ color: '#fff', roughness: .7 }), yeniTas.length), tasO = new T.Object3D(); tasIM.receiveShadow = true; tasIM.frustumCulled = false; sc.add(tasIM); yeniTas.forEach((s, i) => tasIM.setColorAt(i, new T.Color(s.r ? '#eda81c' : '#f5bb35')));
let tasSon = -1; const tasKare = t => { const k = kis(t, 20, 25); if (k === tasSon) return; tasSon = k; yeniTas.forEach((s, i) => { const b = zip(t, s.t, .32); tasO.position.set(s.x, s.y + .35 * (1 - ara(t, s.t, s.t + .2)), s.z); tasO.rotation.set(0, s.a, 0); tasO.scale.setScalar(b > .01 ? b * s.s : 1e-4); tasO.updateMatrix(); tasIM.setMatrixAt(i, tasO.matrix); }); tasIM.instanceMatrix.needsUpdate = true; tasIM.visible = t > 20.4; };
// ================= GÖKYÜZÜ VE IŞIK =================
// GD: ışığın geldiği yön (cepheler aydınlansın), GG: gökte görünen güneş (kadraja girsin). Bilerek biraz ayrı.
// Her satır günün bir anı. Renkler aradaki anlarda karışır; güneş doğudan (mahallenin arkasından) yükselir.
const Rk = c => new T.Color(c);
// her satır günün bir anı; aradaki anlarda renkler karışır. az: ışığın geldiği yön, gz: gökte görünen güneş (bilerek biraz ayrı)
const GUN = [
  { t: 0,    ust: '#6aa6d8', orta: '#dfe0dc', ufuk: '#ffe2b6', deniz: '#1c6f7b', sig: '#2c8e8f', gunes: '#ffd6a0', gi: 3.6, el: .38, gok: '#d6e3f5', yer: '#b48d68', hi: 1, ort: .3, poz: .94, lamba: .05, az: .72, gz: -.8 },
  { t: 7,    ust: '#62b2e8', orta: '#c6e6f2', ufuk: '#f6f0dc', deniz: '#17757f', sig: '#2b9695', gunes: '#fff0d4', gi: 3.9, el: .62, gok: '#e2f1ff', yer: '#cfa67a', hi: 1.08, ort: .34, poz: .91, lamba: 0, az: .9, gz: -.8 },
  { t: 18,   ust: '#58aeea', orta: '#bfe3f4', ufuk: '#f4f4e6', deniz: '#177a86', sig: '#2c9a99', gunes: '#fff8ea', gi: 3.9, el: .9, gok: '#e6f3ff', yer: '#d2ad82', hi: 1.1, ort: .34, poz: .9, lamba: 0, az: 1.25, gz: -1.2 },
  { t: 29,   ust: '#5fa9dd', orta: '#d0e3e8', ufuk: '#fbecc9', deniz: '#1a737f', sig: '#2d9392', gunes: '#ffefcf', gi: 3.9, el: .7, gok: '#e6eef8', yer: '#d0a273', hi: 1.08, ort: .33, poz: .91, lamba: 0, az: 1.9, gz: -2 },
  { t: 34.5, ust: '#5c96cf', orta: '#ecd5b0', ufuk: '#ffd596', deniz: '#1d6a77', sig: '#2c898a', gunes: '#ffcb88', gi: 3.6, el: .44, gok: '#d9dcec', yer: '#bd9069', hi: 1.02, ort: .3, poz: .94, lamba: .3, az: 2.15, gz: -2.2 },
  { t: 39.5, ust: '#4d70ae', orta: '#efb48e', ufuk: '#ffb06c', deniz: '#225d70', sig: '#2c7781', gunes: '#ffab66', gi: 2.7, el: .27, gok: '#bdb8e0', yer: '#94706a', hi: 1, ort: .26, poz: .99, lamba: .85, az: 2.3, gz: -2.3 },
  { t: 45,   ust: '#3d5a9c', orta: '#d8978f', ufuk: '#ff9a62', deniz: '#215468', sig: '#2b6b7a', gunes: '#ff9a5a', gi: 2.1, el: .2, gok: '#b1addf', yer: '#836468', hi: 1.02, ort: .24, poz: 1.03, lamba: 1, az: 2.4, gz: -2.35 }];
GUN.forEach(g => ['ust', 'orta', 'ufuk', 'deniz', 'sig', 'gunes', 'gok', 'yer'].forEach(k => g[k] = Rk(g[k])));
const gunes = new T.DirectionalLight('#fff', 1), gok = new T.HemisphereLight('#fff', '#fff', 1); sc.add(gunes, gunes.target, gok);
gunes.castShadow = true; gunes.shadow.mapSize.set(2048, 2048); Object.assign(gunes.shadow.camera, { left: -19, right: 19, top: 18, bottom: -18, near: 1, far: 100 }); gunes.shadow.normalBias = .05; gunes.shadow.radius = 3;
const yon = new T.Vector3();
sc.fog = new T.Fog('#fff', 28, 300); sc.background = null;
const gk = { ust: { value: Rk('#fff') }, orta: { value: Rk('#fff') }, ufuk: { value: Rk('#fff') }, gunes: { value: Rk('#fff') }, yon: { value: yon } };
const kubbe = new T.Mesh(new T.SphereGeometry(600, 32, 20), new T.ShaderMaterial({
  side: T.BackSide, depthWrite: false, fog: false, uniforms: gk,
  vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `varying vec3 v; uniform vec3 ust, orta, ufuk, gunes, yon;
  void main(){ vec3 n = normalize(v); float y = max(n.y, 0.), a = max(dot(n, yon), 0.);
    vec3 c = mix(mix(ufuk, orta, smoothstep(0., .16, y)), ust, smoothstep(.1, .62, y));
    c += gunes * (pow(a, 9.) * .1 + pow(a, 70.) * .34); c = mix(c, vec3(1., .95, .8), smoothstep(.9983, .9990, a));
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }` }));
kubbe.renderOrder = -1; kubbe.frustumCulled = false; sc.add(kubbe);
// birkaç ince bulut: yassı, ucuz küreler
const bulut = [[230, 46, -70, 1], [260, 62, 60, 1.3], [250, 36, -150, .8], [120, 70, -230, 1.1], [-60, 60, -250, 1]].map(([x, y, z, s]) => { const g = ogrup(sc, x, y, z); g.lookAt(0, y, 0); [[0, 0, 16], [13, -1.5, 11], [-14, -1, 12], [25, -2.5, 7], [-26, -2.5, 7]].forEach(([a, b, q]) => { const m = new T.Mesh(new T.SphereGeometry(q, 20, 10), bulutM); m.scale.set(1.25, .22, .5); m.position.set(a, b, 0); g.add(m); }); g.scale.setScalar(s); return g; });
const isikKur = t => {
  let i = 0; while (i < GUN.length - 2 && t >= GUN[i + 1].t) i++; const a = GUN[i], b = GUN[i + 1], k = ara(t, a.t, b.t), m = n => mix(a[n], b[n], k), c = (h, n) => h.lerpColors(a[n], b[n], k);
  c(gk.ust.value, 'ust'); c(gk.orta.value, 'orta'); c(gk.ufuk.value, 'ufuk'); c(gk.gunes.value, 'gunes'); c(gunes.color, 'gunes'); c(gok.color, 'gok'); c(gok.groundColor, 'yer'); c(deniz.material.color, 'deniz'); c(sig.material.color, 'sig');
  sc.fog.color.copy(gk.ufuk.value).lerp(gk.orta.value, .25); bulutM.color.copy(gk.ufuk.value).lerp(Rk('#fff'), .35);
  const el = m('el'); const eg = el * .42; const ga = m('gz'), da = m('az'); yon.set(Math.cos(ga) * Math.cos(eg), Math.sin(eg), Math.sin(ga) * Math.cos(eg)); const gl = Math.max(el, .05); gunes.position.set(Math.cos(da) * Math.cos(gl), Math.sin(gl), Math.sin(da) * Math.cos(gl)).multiplyScalar(48); gunes.intensity = m('gi'); gok.intensity = m('hi');
  sc.environmentIntensity = m('ort'); r.toneMappingExposure = m('poz'); const l = m('lamba'); isikli.forEach(([x, g, n]) => x.emissiveIntensity = mix(g, n, l)); IC.emissiveIntensity = .18 + .5 * l;
  kopuk.forEach(x => x.material.color.copy(gk.ufuk.value).lerp(Rk('#fff'), .5)); return l;
};


// ================= ORTAK KÜÇÜK PARÇALAR =================
const V3 = (x, y, z) => new T.Vector3(x, y, z);
const zip = (t, a, d) => { const k = ara(t, a, a + d); return k <= 0 ? 0 : 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; }, tepe = k => Math.sin(kis(k) * PI);
const aci2 = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
const zemin = (x, z) => Math.abs(x) > .55 && Math.abs(z) > .7 && Math.abs(z) < 6.7 && Math.abs(x) < 6.6 ? .1 : Math.abs(x) < 7 && Math.abs(z) < .55 || Math.abs(x) < .55 && Math.abs(z) < 7 ? .034 : 0;
const pirM = new T.MeshBasicMaterial({ color: '#fff6d8', side: T.DoubleSide, toneMapped: false, fog: false }), pirS = cokgen(Array.from({ length: 8 }, (_, i) => { const q = i % 2 ? .2 : 1, a = i * PI / 4; return [Math.cos(a) * q, Math.sin(a) * q]; }));
const pir = Array.from({ length: 12 }, () => { const m = new T.Mesh(new T.ShapeGeometry(pirS), pirM); m.visible = false; sc.add(m); return m; });
const parla = (i, x, y, z, k, b = .1) => { const m = pir[i], s = tepe(k) * b; m.visible = s > .002; if (!m.visible) return; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.rotateZ(k * 1.2); m.scale.setScalar(s); };
// ================= SADE İNSANLAR =================
const kisi = (o, x, y, z, yon) => {
  const g = insan(sc, o), u = g.userData, alt = o.alt; u.ayk = []; g.scale.setScalar(.76); g.position.set(x, y, z); g.rotation.y = yon;
  u.diz = u.bac.map(b => { b.clear(); sil(b, .095, .082, .37, alt, 0, -.37, 0, 12); kure(b, .083, alt, 0, -.37, 0); const d = ogrup(b, 0, -.37, 0); sil(d, .08, .068, .34, alt, 0, -.34, 0, 12); let a = d; if (o.yurur) { a = ogrup(d, 0, -.34, 0); u.ayk.push(a); } blok(a, .17, .1, .3, '#f3efe6', 0, o.yurur ? -.07 : -.41, .05, .05); birlestir(b, [d]); birlestir(d, o.yurur ? [a] : []); return d; });
  birlestir(u.ic, [...u.bac, ...u.kol, u.bas]); u.kol.forEach(k => birlestir(k)); birlestir(u.bas); return g;
};
const uz0 = new T.Vector3(0, -1, 0), uzV = new T.Vector3(), uzQ = new T.Quaternion(), uzE = new T.Euler();
const kolKoy = (g, i, rx, rz, hedef, w = 0) => {   // düz kol: hedefe döner, boyu hedefe göre biraz kısalır ya da uzar
  const k = g.userData.kol[i]; k.quaternion.setFromEuler(uzE.set(rx, 0, rz)); k.scale.y = 1; if (w <= 0) return;
  g.updateWorldMatrix(true, true); g.userData.ic.worldToLocal(uzV.copy(hedef)).sub(k.position); const d = uzV.length(); k.quaternion.slerp(uzQ.setFromUnitVectors(uz0, uzV.divideScalar(d)), w); k.scale.y = mix(1, kis(d / .62, .55, 1.12), w);
};
const UYL = .37, BLD = .34;
const BILEK = .09;
// bileğin dünyadaki yerine göre bacağı büker: basan ayak yere çakılı kalır
const bacKur = (g, qx, qz, y, a, w, e, eg = 0) => {
  const u = g.userData, ca = Math.cos(a), sa = Math.sin(a), dx = e.x - qx, dz = e.z - qz, hx = (dx * ca - dz * sa) / BOY - (w ? .11 : -.11), hy = (e.y - y) / BOY - .02, hz0 = (dx * sa + dz * ca) / BOY, h = Math.hypot(hx, hy), d = Math.min(Math.hypot(h, hz0), UYL + BLD - .002);
  const y0 = Math.atan2(-hz0, h) - eg, A = Math.acos(kis((UYL * UYL + d * d - BLD * BLD) / (2 * UYL * d), -1, 1)), B = PI - Math.acos(kis((UYL * UYL + BLD * BLD - d * d) / (2 * UYL * BLD), -1, 1));
  u.bac[w].rotation.set(y0 - A, 0, Math.atan2(hx, -hy), 'ZXY'); u.diz[w].rotation.x = B; u.ayk[w].rotation.set(-(y0 - A) - B + e.aci - eg, e.yon - a, 0);
};
const yuruKisi = (g, Y, t, o = {}) => {
  const u = g.userData, f = Y.say(t), s = Y.yer(t), q = Y.p(s), a = Y.yon(s) + (o.don || 0), hz = yum(kis(Math.min(f * 1.1, (Y.N - f) * 1.1))), sn = Math.sin(PI * f);
  const dur = Math.max(1 - gec(t, Y.t0 - .15, Y.t0 + .3), gec(t, Y.TT[Y.N] - .05, Y.TT[Y.N] + .5)), y = mix(Y.kalca(f) - .078 * BOY, Y.zemin(q.x, q.z) + .772 * BOY, dur);
  g.position.set(q.x, y - .78 * BOY, q.z); g.rotation.y = a; u.ic.position.y = 0; u.ic.rotation.set(.03 * hz, 0, 0);
  [0, 1].forEach(w => bacKur(g, q.x, q.z, y, a, w, Y.ayak(f, w), .03 * hz));
  if (!o.kolsuz) [0, 1].forEach(i => kolKoy(g, i, (i ? -1 : 1) * sn * .5 * hz, i ? .12 : -.12)); u.bas.rotation.set(o.eg || 0, o.bak || 0, 0);
};
// olduğu yerde dönüş: ayaklar sırayla kalkar, biri havadayken öbürü yerde çakılıdır. k 0-1
const donKisi = (g, x, z, y, a0, a1, k) => {
  const u = g.userData, f = Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)), m = Math.max(1, Math.round(Math.abs(f) / 1.25)), il = f < 0 ? 0 : 1, a = a0 + f * mix(k, yum(k), .6), hy = y + (.772 - .025 * tepe(k)) * BOY;
  g.position.set(x, hy - .78 * BOY, z); g.rotation.y = a; u.ic.position.y = 0; u.ic.rotation.set(0, 0, 0);
  [0, 1].forEach(w => {
    const s = w ? 1 : -1, ikinci = w !== il ? .5 : 0, q = kis(k) * m - ikinci, j = kis(Math.floor(q), 0, m - 1), h = kis((q - j) / .5), pay = n => n <= 0 ? 0 : n >= m ? 1 : (n - (ikinci ? 0 : .25)) / m, yf = a0 + f * mix(pay(j), pay(j + 1), yum(h));
    bacKur(g, x, z, hy, a, w, { x: x + Math.cos(yf) * s * .105 * BOY, z: z - Math.sin(yf) * s * .105 * BOY, y: y + (BILEK + .07 * Math.sin(h * PI) * (f ? 1 : 0)) * BOY, aci: 0, yon: yf });
  });
};
const ayakta = (g, x, z, y, yon, kip = 0) => { const u = g.userData; g.position.set(x, y - .006, z); g.rotation.y = yon; u.ic.position.y = 0; u.ic.rotation.set(0, 0, 0); u.bac.forEach((b, i) => { const k = Math.max(0, Math.sin(kip * PI * 2 + i * PI)); b.rotation.set(-.35 * k, 0, 0); u.diz[i].rotation.x = .7 * k; u.ayk[i]?.rotation.set(-.35 * k, 0, 0); }); };
const pM = V3();
let oyuncu = null;
const kolInce = F => F.g.traverse(m => {   // tişört kolunun altında kalan ten incelir: kol öne uzanınca kumaştan taşmaz
  const a = m.isSkinnedMesh && m.geometry.attributes; if (!a?.color) return; const A = F.K.kolR.yer, B = F.K.onkolR.yer;
  for (let i = 0; i < a.position.count; i++) { if (a.color.getX(i) < .5) continue; const x = a.position.getX(i), y = a.position.getY(i), z = a.position.getZ(i), s = Math.sign(x); if (y < 1.15 || y > 1.3 || Math.abs(x) < .14) continue; const c = s * -mix(B.x, A.x, (y - B.y) / (A.y - B.y)), k = mix(1, .3, gec(y, 1.15, 1.2)); a.position.setXYZ(i, c + (x - c) * k, y, z * k); } a.position.needsUpdate = true;
});
const yeniOyna = F => {   // iki kol da hedefe uzanır (fatih-yuru.js yalnız sağ eli bilir)
  kolInce(F); const K = F.K, X = V3(1, 0, 0), q1 = new T.Quaternion(), qa = new T.Quaternion(), M0 = new T.Matrix4(), M1 = new T.Matrix4(), ax = V3(), ay = V3(), az = V3(), d1 = V3(), h = V3(), b = V3(), yan = V3(), n1 = V3(), n2 = V3(), hed = V3(), eu = new T.Euler();
  const G = (k, q) => { k.G.copy(q); k.o.quaternion.copy(k.ust.R).invert().multiply(q1.copy(k.ust.G).invert()).multiply(k.G).multiply(k.R); k.P.copy(k.yer).sub(k.ust.yer).applyQuaternion(k.ust.G).add(k.ust.P); };
  const cer = (mm, y, x) => { ay.copy(y).normalize(); az.crossVectors(x, ay).normalize(); ax.crossVectors(ay, az); return mm.makeBasis(ax, ay, az); }, yonle = (k, uc, yon, y, e, w) => { cer(M0, d1.copy(uc.yer).sub(k.yer), X).transpose(); cer(M1, yon, y); G(k, e.slerp(qa.setFromRotationMatrix(M1.multiply(M0)), w)); };
  const yan2 = ['R', 'L'].map(s => ({ kol: K['kol' + s], on: K['onkol' + s], el: K['el' + s], p1: K['parmak' + s], p2: K['parmak2' + s], bp: K['basp' + s], r0: K['kol' + s].o.quaternion.clone(), eks: K['onkol' + s].o.position.clone().normalize() }));
  const uzan = (i, hedef, w, kiv) => {
    if (!(w > 0)) return; const e = yan2[i], sg = i ? 1 : -1, eski = [e.kol, e.on, e.el].map(k => k.G.clone()); F.g.worldToLocal(hed.copy(hedef));
    e.kol.P.copy(e.kol.yer).sub(e.kol.ust.yer).applyQuaternion(e.kol.ust.G).add(e.kol.ust.P); const ucu = e.p1.yer.distanceTo(e.el.yer), yn = hed.clone().sub(e.kol.P).normalize(); hed.addScaledVector(yn, -ucu * .8);
    const A = e.kol.yer.distanceTo(e.on.yer), B = e.on.yer.distanceTo(e.el.yer); h.copy(hed).sub(e.kol.P); const d = kis(h.length(), Math.abs(A - B) + .02, A + B - .001); h.normalize(); b.set(sg * .35, -1, -.25); b.addScaledVector(h, -b.dot(h)).normalize(); yan.crossVectors(h, b).normalize(); const ca = kis((A * A + d * d - B * B) / (2 * A * d), -1, 1); n1.copy(h).multiplyScalar(ca).addScaledVector(b, Math.sqrt(1 - ca * ca)); n2.copy(h).multiplyScalar(d).addScaledVector(n1, -A);
    yonle(e.kol, e.on, n1, yan, eski[0], w); yonle(e.on, e.el, n2, yan, eski[1], w); yonle(e.el, e.p1, yn, yan, eski[2], w);
    const par = (k, z) => G(k, k.ust.G.clone().multiply(qa.setFromEuler(eu.set(0, 0, z)))); par(e.p1, -sg * mix(.28, kiv, w)); par(e.p2, -sg * mix(.42, kiv * 1.2, w)); par(e.bp, -sg * mix(.1, .3, w));
    q1.copy(e.r0).invert().multiply(e.kol.o.quaternion); let a = 2 * Math.atan2(q1.x * e.eks.x + q1.y * e.eks.y + q1.z * e.eks.z, q1.w); if (a > PI) a -= 2 * PI; if (a < -PI) a += 2 * PI; e.kol.o.quaternion.multiply(q1.setFromAxisAngle(e.eks, -a)); e.on.o.quaternion.premultiply(q1.setFromAxisAngle(e.eks, a));   // omuzun burulması dirseğe: kol yırtılmaz (film-gun'dan)
  };
  return { g: F.g, yeni: F, poz: (Y, t, o = {}) => { F.poz(Y, t, { cantasiz: true, bak: o.bak || 0 }); F.g.updateMatrixWorld(true); (o.el || []).forEach((e, i) => uzan(i, e[0], e[1], e[2] ?? .6)); if (o.egil) { K.bas.G.multiply(qa.setFromAxisAngle(X, o.egil)); G(K.bas, K.bas.G.clone()); } } };
};
const sadeOyna = () => { const g = kisi({ ust: '#54585f', alt: '#2b3148', sac: '#35241c', yurur: 1 }, 0, 0, 0, 0), u = g.userData; return { g, poz: (Y, t, o = {}) => { const p = Y.p(Y.yer(t)); if (Y.S) yuruKisi(g, Y, t, { kolsuz: 1 }); else ayakta(g, p.x, p.z, 0, Y.yon(0)); if (o.otur) { u.ic.position.y = -.36; u.bac.forEach((b, i) => { b.rotation.set(-1.4, 0, 0); u.diz[i].rotation.x = 1.4; }); } [0, 1].forEach(i => kolKoy(g, i, -.06, i ? .12 : -.12, o.el?.[i]?.[0], o.el?.[i]?.[1] || 0)); u.bas.rotation.set(o.egil || 0, o.bak || 0, 0); } }; };
const oyuncuKoy = o => { if (oyuncu) oyuncu.g.removeFromParent(); oyuncu = o; sc.add(o.g); };
// ================= SAATLER =================
const Z = { ac1: 10.1, kapa: 12.65, kay: 7.75, sonuc: 7.25, birak: 8.95, silk: 9.6, git: 10.4, tut: 14.2, cek: 14.35, indi: 14.85, kat: 14.8, cati: 18.2, kubbe: 18.75, tabela: 18.7, soru: [26.5, 29.15, 31.05], bak: 37.3, ac2: 38.8, say: 39.5, dur: 42.1 };
const katY = t => {   // çizginin yüksekliği: her katta kısa bir nefes
  if (t <= Z.kat) return 0; if (t >= Z.cati) return mix(TEPE, 10.6, gec(t, Z.cati, Z.kubbe)); const f = (t - Z.kat) / (Z.cati - Z.kat) * 7, i = Math.floor(f); return mix(.1, TEPE, (i + gec(f - i, 0, .78)) / 7);
};

// ================= İNSANLAR =================
const N = (nokta, t0, adim = .46, temposu = .4) => yolKur({ nokta, zemin, t0, adim, temposu });
// önünden geçenler: başlarını çevirmezler. Aynı üç kişi akşam yollarda yine yürür.
const gecen = [kisi({ ust: '#c65d7b', alt: '#2f3550', sac: '#8a5a34', uzun: 1, yurur: 1 }, 0, 0, 0, 0), kisi({ ust: '#5b7fc0', alt: '#4a4038', sac: '#241a16', yurur: 1 }, 0, 0, 0, 0), kisi({ ust: '#d8d2c4', alt: '#3d5a80', sac: '#6b3a22', yurur: 1 }, 0, 0, 0, 0)];
const GEC = [[N([[-6.9, .22], [-3, .24], [3.6, .24]], -1.3), N([[1.5, -.24], [-2, -.26], [-6.9, -.24]], -.6, .47, .41), N([[-7.2, .22], [-3, .26], [2.4, .24]], 1.9, .48, .4)],
  [N([[6.9, .3], [2, .3], [-1.3, .32]], 36.6, .5, .41), N([[2, -7.2], [.6, -6.9], [.22, -5.8], [.22, -1], [.26, 6.3]], 36.4, .5, .42), N([[-6.8, -.22], [-4.5, -.22], [.6, -.2], [5, -.22]], 39.6, .5, .42)]];
const AX = -2.2, AZ = 2.3, GX2 = -2.7, GZ2 = 2.95, YAR1 = N([[1.2, 2.9], [-.4, 2.75], [-1.7, 2.62], [AX, AZ]], 2.1, .44, .38), YA1V = YAR1.TT[YAR1.N], YAR2 = N([[AX, AZ], [AX + .108, AZ + .131], [-1.3, 2.8], [.1, 3.0], [2.2, 3.1]], Z.git, .46, .38);
const YAR3 = N([[0, 4.1], [-1.1, 3.5], [-1.9, 3.2], [GX2, GZ2]], 31.7, .46, .39), YA3V = YAR3.TT[YAR3.N];   // akşam aynı kişi geri gelir, aynı soruyu yeniden arar
const arayan = kisi({ ust: '#4f8f7a', alt: '#3a3f55', sac: '#2a1d18', yurur: 1 }, 0, 0, 0, 0), AR = arayan.userData;
const YES = N([[-6.5, 4.3], [-6.1, 3.2], [-5.6, 2.35], [-5.0, 1.2], [-4.3, .25], [-3.55, -.6], [-3.12, -1.3], [-3.1, -2.3]], 19.5, .5, .37), eskiYolcu = kisi({ ust: '#c9473a', alt: '#3d5a80', sac: '#35241c', yurur: 1 }, 0, 0, 0, 0);
// soranlar: gelir, düşünür, tabelayı okur, kapıya gider
const SOR = [[-5.0, 1.35, 'Kentsel dönüşüm?'], [-2.9, 1.5, '6306 sayılı kanun?'], [-.75, 1.4, 'İş bitirme belgesi?']], BAKIS = -.42;
const soran = [{ ust: '#e9804f', alt: '#2f3550', sac: '#2a1d18', uzun: 1, yurur: 1 }, { ust: '#8e6bb0', alt: '#2b3148', sac: '#6b3a22', yurur: 1 }, { ust: '#2f9c95', alt: '#4a4038', sac: '#8a5a34', uzun: 1, yurur: 1 }].map(o => kisi(o, 0, 0, 0, 0));
const SG = [N([[-6.95, .5], [-6.0, 1.0], [-5.0, 1.35]], 24.0), N([[1.9, .15], [.2, .35], [-1.6, 1.15], [-2.9, 1.5]], 23.9), N([[2.4, 2.9], [.7, 2.0], [-.75, 1.4]], 26.6)];
const SK = [N([[-5.0, 1.35], [-4.5, .55], [-3.75, -.45], [-3.2, -1.2], [-3.1, -2.3]], 28.55, .48, .39), N([[-2.9, 1.5], [-2.95, .6], [-3.05, -.8], [-3.1, -2.3]], 30.9, .48, .39), N([[-.75, 1.4], [-1.2, .75], [-2.1, 0], [-2.95, -.95], [-3.1, -2.3]], 32.9, .48, .39)];
const kapiVar = [YES, ...SK].map(y => { let a = y.t0; while (y.p(y.yer(a)).z > -.75) a += .05; return [a, y.TT[y.N] + .1]; });   // kapıya yaklaşma ve içeri girme saatleri
const kapiAc = t => Math.max(...kapiVar.map(([a, b]) => gec(t, a - .35, a + .15) * (1 - gec(t, b, b + .5))));

// ---- telefon: yazılan soru, sonuçlar; hiçbirinde Sayda yok. Sonuçlar adsız ve çizgiden.
const ekranT = doku(400, 720, (x, w, h, d0) => {   // 0-5 yazı · 6-18 sonuçlar kayar · 100 fazlası: akşam, bu kez sonuçların arasında Sayda da var
  const ak = d0 >= 100, d = d0 % 100, kart = (a, b, e, f, c, q = 28) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, e, f, q); x.fill(); }; x.fillStyle = '#eef3fa'; x.fillRect(0, 0, w, h);
  if (d > 5) { const k = yum(kis((d - 6) / 12)) * 560; for (let i = 0; i < 7; i++) { const y = 176 + i * 176 - k; if (y > h || y < -180) continue; kart(20, y, 360, 158, '#fff', 24);
    if (ak && i === 4) { x.strokeStyle = '#F2A900'; x.lineWidth = 8; x.beginPath(); x.roundRect(22, y + 2, 356, 154, 24); x.stroke(); kart(38, y + 22, 92, 114, '#cfe6f2', 14); x.fillStyle = '#454a86'; x.fillRect(60, y + 66, 48, 70); x.fillStyle = '#cfe6f2'; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) x.fillRect(67 + a * 20, y + 78 + b * 24, 13, 14); x.fillStyle = '#f6b417'; x.beginPath(); x.arc(84, y + 64, 24, PI, 0); x.fill(); x.fillRect(56, y + 60, 56, 8); yz(x, 'Sayda', 146, y + 70, '700 50px Dm', '#2f3192', 'left'); yz(x, 'İnşaat', 146, y + 122, '700 50px Dm', '#2f3192', 'left'); continue; }
    kart(38, y + 22, 92, 114, ['#cdd6e4', '#d9d3e2', '#d3ddd6'][i % 3], 14); x.fillStyle = '#9aa6ba'; x.fillRect(62, y + 58, 44, 78); x.fillStyle = '#e9eef6'; for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) x.fillRect(69 + a * 18, y + 66 + b * 20, 11, 12); kart(148, y + 30, 200 - (i * 37) % 60, 24, '#8795ae', 12); kart(148, y + 72, 206, 16, '#d5dce8', 8); kart(148, y + 102, 150 + (i * 53) % 50, 16, '#d5dce8', 8); } }
  x.fillStyle = '#eef3fa'; x.fillRect(0, 0, w, 158); kart(12, 26, 376, 112, '#1f2a4d', 40); kart(18, 32, 364, 100, '#fff', 34); x.strokeStyle = '#1f2a4d'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.arc(50, 77, 14, 0, 7); x.moveTo(61, 88); x.lineTo(71, 98); x.stroke();
  const s = 'kentsel dönüşüm'.slice(0, d > 5 ? 99 : d * 3); x.font = '700 40px Dm'; const n = x.measureText('kentsel dönüşüm').width; yz(x, s, 84, 91, `700 ${Math.min(40, 40 * 286 / n)}px Dm`, '#1f2a4d', 'left'); if (d < 6) for (let j = 0; j < 4; j++) { const n = [8, 8, 7, 3][j]; for (let i = 0; i < n; i++) j < 3 ? kart(200 - n * 23 + i * 46 + 3, 400 + j * 74, 40, 60, '#fff', 10) : kart([22, 96, 306][i], 622, [62, 198, 72][i], 60, i === 2 ? '#F2A900' : '#fff', 10); }
});
const telefon = ogrup(AR.ic, 0, 1.3, .59); { telefon.rotation.order = 'YXZ'; blok(telefon, .35, .61, .04, '#1c2030', 0, -.305, 0, .02); const e = oekle(new T.PlaneGeometry(.317, .57), new T.MeshBasicMaterial({ map: ekranT, toneMapped: false }), telefon, 0, 0, .024); e.castShadow = false; }

// ---- soru balonları ve cevap tabelaları
const balonlar = SOR.map(([, , s]) => {
  const t = doku(720, 250, (x, w, h, d) => {
    x.fillStyle = d ? '#2f9e6a' : '#fffdf8'; if (d) { x.beginPath(); x.arc(w / 2, 104, 98, 0, 7); x.fill(); x.beginPath(); x.moveTo(w / 2 - 30, 190); x.lineTo(w / 2, 242); x.lineTo(w / 2 + 30, 190); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 26; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(w / 2 - 46, 108); x.lineTo(w / 2 - 12, 142); x.lineTo(w / 2 + 50, 66); x.stroke(); return; }
    x.beginPath(); x.roundRect(6, 6, w - 12, 176, 66); x.fill(); x.beginPath(); x.moveTo(w / 2 - 34, 178); x.lineTo(w / 2, 242); x.lineTo(w / 2 + 34, 178); x.fill(); yz(x, s, w / 2, 119, '700 72px Dm', '#1b2238'); });
  const m = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, toneMapped: false, fog: false })); m.center.set(.5, 0); m.renderOrder = 9; sc.add(m); return { m, t };
});
const CEV = [[-6.0, 1.15, ['Kentsel', 'dönüşüm'], .12], [-3.95, 1.2, ['6306 sayılı', 'kanun'], .02], [-1.85, 1.35, ['İş bitirme', 'belgesi'], -.06]];
const cevap = CEV.map(([x, z, l, a]) => {
  const g = ogrup(sc, x, .1, z), ic = ogrup(g); g.rotation.y = a; [-.42, .42].forEach(q => sil(ic, .035, .035, .5, '#2b3148', q, 0, -.03, 8)); blok(ic, 1.2, 1.04, .07, lacivert, 0, .36, 0, .03); birlestir(ic);
  const t = doku(480, 416, (c, w, h) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); c.fillStyle = '#2f3192'; c.fillRect(0, 0, w, 206); l.forEach((s, i) => yz(c, s, 28, 84 + i * 86, '700 76px Dm', '#fff', 'left')); c.fillStyle = '#F2A900'; c.beginPath(); c.roundRect(28, 236, 424, 46, 14); c.fill(); [[300, 396], [346, 270]].forEach(([y, n]) => { c.fillStyle = '#c3c8d6'; c.beginPath(); c.roundRect(28, y, n, 26, 12); c.fill(); }); });
  const e = oekle(new T.PlaneGeometry(1.12, .97), new T.MeshStandardMaterial({ map: t, roughness: .8, emissive: '#fff', emissiveMap: t, emissiveIntensity: .12 }), ic, 0, .88, .037); e.castShadow = false; return { g, ic };
});
// ---- akşam: aramalarda görünen Sayda. Büyüteçli küçük balonlar yalnız "göründü" der.
const gorT = doku(240, 270, (x, w) => { x.fillStyle = '#fffdf8'; x.beginPath(); x.arc(w / 2, 114, 108, 0, 7); x.fill(); x.beginPath(); x.moveTo(90, 210); x.lineTo(w / 2, 264); x.lineTo(150, 210); x.fill(); x.fillStyle = '#454a86'; x.fillRect(74, 98, 72, 76); x.fillStyle = '#f6b417'; x.beginPath(); x.arc(110, 98, 33, PI, 0); x.fill(); x.fillRect(70, 94, 80, 9); x.fillStyle = '#cfe6f2'; for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) x.fillRect(84 + k * 30, 114 + i * 28, 20, 18); x.strokeStyle = '#1b2238'; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath(); x.arc(110, 108, 72, 0, 7); x.moveTo(163, 161); x.lineTo(188, 186); x.stroke(); });
const gorM = new T.SpriteMaterial({ map: gorT, depthTest: false, toneMapped: false, fog: false }), gorB = Array.from({ length: 6 }, () => { const m = new T.Sprite(gorM); m.center.set(.5, 0); m.renderOrder = 8; m.visible = false; sc.add(m); return m; });

// ================= FATİH =================
// Kolun sağında, binaya yandan durur; sol eliyle indirir, yüzü ve kol açıkta kalır.
const LX = -1.55, LZ = 1.45, FX = LX + .6, FZ = 1.25, KB = .36, kolG = ogrup(sc, LX, .1, LZ), kolu = ogrup(kolG, 0, .74, 0);
{ const a = ogrup(kolG); blok(a, .34, .1, .34, '#2b3148', 0, 0, 0, .04); blok(a, .2, .62, .2, sari, 0, .08, 0, .04); blok(a, .26, .1, .14, '#2b3148', 0, .68, 0, .03); birlestir(a); kup(kolu, .05, KB, .05, '#d9dde6', 0, KB / 2, 0); kure(kolu, .062, '#e2604a', 0, KB, 0); birlestir(kolu); }
const YF1 = N([[2.6, .1], [.9, .25], [.1, .8], [-.4, 1.2], [FX + .3, FZ], [FX, FZ]], 9.9, .46, .4), YF2 = N([[FX, FZ], [FX - .13, FZ], [FX - .2, FZ - .3], [FX + .1, FZ - .9], [-.75, -1.5], [-.75, -4.2], [-.9, -7]], 20.2, .46, .38), YF3 = N([[-5.75, -4.8], [-5.75, -1.4], [-5.1, .3], [-4.9, 1.5], [-4.3, 2.8], [-4.4, 3.5]], 34.9, .46, .4);
const yolda = t => t < 20.15 ? YF1 : t < 30 ? YF2 : YF3, kolA = t => -mix(.12, 1.42, gec(t, Z.cek, Z.indi));

// ================= SAHNE: her şey yalnız saniyeye bağlı =================
const eA = V3(), eB = V3(), eC = V3(), eD = V3(), BASY = 1.52;
const yol = (g, Y, t, o) => { g.visible = t > Y.t0 - .1; if (g.visible) yuruKisi(g, Y, t, o); };
const binaKare = t => {
  const y = katY(t), bas = t > Z.kat, bit = t >= Z.kubbe; usttenKes.constant = -(y + .001); alttanKes.constant = y - .001; eskiG.visible = !bit; yeniG.visible = bas;
  const isk = bas && t < Z.kubbe + .3, sn = gec(t, Z.cati - .05, Z.cati + .35); iskele.visible = isk && sn < 1; iskele.position.set(SX, Math.min(y, TEPE), SZ); iskele.scale.set(mix(1, .84, sn), 1, mix(1, .84, sn));
  direk.forEach((g, i) => { const h = Math.min(y, TEPE) + .5; g.visible = isk && t < Z.kubbe; g.scale.y = Math.max(.01, h * (1 - gec(t, Z.cati, Z.kubbe))); });
  const tb = zip(t, Z.tabela + .28, .5); catiTabela.visible = t > Z.tabela; catiTabela.position.y = 8.21 + 1.5 * (1 - yum(ara(t, Z.tabela, Z.tabela + .4)) ** 1.5) - .07 * tepe(ara(t, Z.tabela + .38, Z.tabela + .62)); catiTabela.scale.setScalar(.6 + .4 * gec(t, Z.tabela, Z.tabela + .25));
  // camlar: yenilenen kat bir an parlar; akşam aşağıdan yukarı yanar
  katC.forEach((m, i) => { const a = Z.kat + (i + .75) / 7 * (Z.cati - Z.kat); m.emissiveIntensity = .9 * gec(t, a, a + .12) * (1 - gec(t, a + .25, a + 1.1)) + .8 * gec(t, 37.9 + i * .24, 38.3 + i * .24); });
  const ac = kapiAc(t); kanat.forEach((g, i) => { g.visible = katY(t) > 1.7; g.position.set(SX + (i ? 1 : -1) * (KAPI / 2 + ac * (KAPI - .03)), .106, SON + .01); }); icC.emissiveIntensity = .25 + .35 * ac + .4 * gec(t, 35.5, 39);
  // sayaç
  const s = ara(t, Z.say, Z.dur), v = t < Z.say ? 33 : 33 + Math.round(420 * (s < 1 ? yum(s) : 1)), vur = tepe(ara(t, Z.dur, Z.dur + .5)); sayacT.ciz(v); const acS = t < 30 ? zip(t, Z.ac1, .55) * (1 - gec(t, Z.kapa, Z.kapa + .35)) : zip(t, Z.ac2, .55), bu = 1 + .06 * vur; sayac.visible = acS > .01; sayac.scale.set(bu, bu * Math.max(.01, acS), 1); sayac.position.y = 5.5 + .92 * (1 - kis(acS)); sayacM.color.setScalar(mix(1, .96, gec(t, 38, 41)));
  for (let i = 0; i < 5; i++) { const a = Z.kat + (i * 1.4 + .9) / 7 * (Z.cati - Z.kat); parla(i, SX + (i % 2 ? 1 : -1) * (1.25 + .4 * R0[i]), .95 + i * 1.42, SON + .5, ara(t, a, a + .7), .3); }
  for (let i = 0; i < 3; i++) { const a = t < 30 ? Z.kubbe + .05 + i * .14 : Z.dur + i * .12; t < 30 ? parla(5 + i, SX + [-.9, .3, 1.1][i], [9.3, 10.1, 9.1][i], SON + .6, ara(t, a, a + .8), .42) : parla(5 + i, SX + [-1.55, 1.55, 1.3][i], [6.3, 6.4, 4.7][i], SON + .5, ara(t, a, a + .8), .42); }
};
const R0 = [.2, .8, .9, .4, .6];
const insanKare = t => {
  const ak = t > 36 ? 1 : 0; gecen.forEach((g, i) => { const Y = GEC[ak][i]; g.visible = ak ? t > Y.t0 - .1 : t < 8.5 && t > Y.t0 - .1; if (g.visible) yuruKisi(g, Y, t); });
  // arayan: gelir, durur, telefona bakar, omuz silkip gider. Akşam aynı soruyu yeniden arar, Sayda'yı görür, başını kaldırıp binaya bakar.
  const a2 = t > 25; arayan.visible = a2 ? t > YAR3.t0 - .1 : t < 16.5;
  if (arayan.visible) {
    const Y = a2 ? YAR3 : YAR1, V = a2 ? YA3V : YA1V, [x, z] = a2 ? [GX2, GZ2] : [AX, AZ], c0 = V - .55, bir = a2 ? Z.bak + .1 : Z.birak, yz0 = a2 ? V + .3 : 6.1, so = a2 ? V + 1.05 : Z.sonuc, ky = a2 ? V + 1.25 : Z.kay;
    const cik = gec(t, c0, c0 + .5) * (1 - gec(t, bir, bir + .4)); const tel = gec(cik, .55, 1), elw = gec(cik, 0, .6); telefon.visible = tel > .01; telefon.scale.setScalar(Math.max(.01, tel)); telefon.position.set(0, 1.3, .59); telefon.rotation.set(-.98, PI, 0);
    const sik = a2 ? 0 : gec(t, Z.silk, Z.silk + .22) * (1 - gec(t, Z.silk + .5, Z.silk + .78)), bk = .3 * gec(t, c0, c0 + .5) * (1 - gec(t, bir - .25, bir + .25)), yuk = a2 ? gec(t, Z.bak, Z.bak + .5) : 0, dur = a2 ? 99 : Z.git - .05, ys = Y.yon(Y.L);
    if (t < V + .1) yuruKisi(arayan, Y, t, { kolsuz: t > c0 - .05, eg: bk }); else if (t < dur) { const k = ara(t, V + .1, V + .55), e = a2 ? 0 : ara(t, Z.birak + .05, Z.birak + .6); donKisi(arayan, x, z, .1, ...(e > 0 ? [PI, PI - 2.45, e] : [ys, PI, k])); } else yuruKisi(arayan, YAR2, t);
    if (t > V + .1 && t < dur) { AR.ic.position.y = .05 * sik; AR.bas.rotation.set(bk - .1 * sik - .34 * yuk, sik * .2, .22 * sik); }
    if (t > c0 - .05 && (cik > .01 || sik || t < dur)) { arayan.updateMatrixWorld(true); const b = t < so ? Math.abs(Math.sin((t - yz0) / (a2 ? .13 : .2) * PI)) * gec(t, yz0 - .1, yz0 + .1) : tepe(ara(t, ky, ky + .5)) * .8;
      kolKoy(arayan, 1, -.25 * sik, .12 + .75 * sik, telefon.localToWorld(eA.set(-.19, -.24, -.02)), elw); kolKoy(arayan, 0, -.25 * sik, -.12 - .75 * sik, telefon.localToWorld(eB.set(mix(.2, .1, b), mix(-.24, -.2, b), mix(-.01, .05, b))), elw); }
    ekranT.ciz((a2 ? 100 : 0) + (t < so ? kis(Math.floor((t - yz0) / (a2 ? .13 : .2)) + 1, 0, 5) : 6 + Math.round(12 * ara(t, ky, ky + .85))));
  }
  eskiYolcu.visible = t > YES.t0 - .1 && t < YES.TT[YES.N] + .55; if (eskiYolcu.visible) yuruKisi(eskiYolcu, YES, t);
  soran.forEach((g, i) => {
    const q = Z.soru[i], G = SG[i], K = SK[i], gv = G.TT[G.N], ys = G.yon(G.L), yk = K.yon(0), d1 = ara(t, gv + .1, gv + .55), d2 = ara(t, K.t0 - .6, K.t0 - .02), [x, z] = SOR[i], T1 = q + .75, T2 = q + 1.45;
    g.visible = t > G.t0 - .1 && t < K.TT[K.N] + .55; if (g.visible) {
      const dus = gec(t, q - .1, q + .25) * (1 - gec(t, T1 + .1, T1 + .45)), oku = gec(t, T1 + .1, T1 + .5) * (1 - gec(t, K.t0 - .5, K.t0 - .1));
      if (t < gv + .1) yuruKisi(g, G, t); else if (t < K.t0 - .02) { donKisi(g, x, z, .1, ...(d2 > 0 ? [BAKIS, yk, d2] : [ys, BAKIS, d1])); g.userData.bas.rotation.set(-.12 * dus + .05 * oku, .12 * dus - .55 * oku, -.16 * dus); g.updateMatrixWorld(true); kolKoy(g, 1, 0, .12); kolKoy(g, 0, 0, -.12, g.localToWorld(eA.set(-.1, 1.56, .2)), dus); } else yuruKisi(g, K, t);
    }
    const B = balonlar[i], cev = t >= T2, k = cev ? zip(t, T2, .35) * (1 - gec(t, T2 + 1.25, T2 + 1.5)) : zip(t, q, .4) * (1 - gec(t, T2 - .14, T2)); B.t.ciz(cev ? 1 : 0); B.m.visible = k > .01; if (B.m.visible) { const e = (cev ? 1.75 : 2.0) * k; B.m.position.set(g.position.x, g.position.y + BASY, g.position.z); B.m.scale.set(e, e * 250 / 720, 1); }
    const c = cevap[i], z0 = zip(t, T1, .55); c.g.visible = z0 > .01; c.ic.scale.set(mix(.7, 1, kis(z0)), Math.max(.01, z0), 1); parla(8 + i, CEV[i][0] + .55, 1.55, CEV[i][1] + .15, ara(t, T1 + .4, T1 + 1.1), .2);
  });
  // akşam: aramalarda görünen Sayda
  const kafalar = [gecen[0], arayan, gecen[1], gecen[2], oyuncu?.g, null]; gorB.forEach((m, i) => { const g = kafalar[i]; let k = 0; if (t > 38 && g?.visible) for (const a of GORT[i]) k = Math.max(k, zip(t, a, .35) * (1 - gec(t, a + 1.1, a + 1.35))); m.visible = k > .01; if (m.visible) { m.position.copy(g.position); m.position.y = (i === 4 ? 0 : g.position.y) + BASY + .04; m.scale.set(.95 * k, 1.07 * k, 1); } });
};
const GORT = [[39.3, 41], [39.2, 41], [39.6, 41.4], [40.4, 41.9], [], []];
const fatihKare = t => {
  kolu.rotation.z = kolA(t); kolG.visible = t > 4 && t < 20.6; const gk = zip(t, 12.1, .5) * (1 - gec(t, 20.1, 20.5)); kolG.scale.setScalar(Math.max(.01, gk)); kolG.visible = gk > .01;
  const F = oyuncu; if (!F) return; F.g.visible = t > 9.8 && t < 27.2 || t > 34.8; if (!F.g.visible) return;
  const w = gec(t, Z.tut - .45, Z.tut) * (1 - gec(t, Z.indi + .15, Z.indi + .6)); kolu.rotation.z = kolA(Math.max(t, 0)); kolG.updateMatrixWorld(true); kolu.localToWorld(eC.set(.03, KB + .01, .05)); kolu.rotation.z = kolA(t);
  const yuk = gec(t, Z.indi + .3, Z.indi + .9) * (1 - gec(t, 19.5, 20.1)), sel = gec(t, 42.5, 42.95) * (1 - gec(t, 44.3, 44.8)), p = F.g.position; eD.set(p.x - .3 + .05 * Math.sin(t * 11), 1.52, p.z + .12);
  F.poz(yolda(t), t, { bak: t < 30 ? -.55 * yuk : 0, egil: -.34 * yuk - (t > 30 ? .22 * gec(t, 41.4, 42.2) : 0), el: [[eD, sel, .15], [eC, w, .9]] });
};

// ================= KAMERA =================
// [saniye, kameranın yeri, baktığı yer, dikey görüş açısı]; aradan yumuşak eğri geçer
const YATAY = [
  // solgun bina ve kesik yollar · arayan önden, sonra omzunun üstü · yukarı, açılan sayaca
  [0,    -.4, 8.6, 13.2,    -3.4, 3.9, -.6,    52],
  [2.9,  -1.2, 7.4, 12.4,   -3.2, 3.8, -.8,    52],
  [4.3,  -2.9, 3.6, 8.0,    -2.2, 1.8, .3,     49],
  [5.4,  -3.75, 1.6, 4.1,   -1.95, 1.1, 2.4,   45],
  [6.5,  -2.62, 1.96, 2.17,   -2.17, 1.1, 1.74,   39],
  [8.4,  -2.61, 1.95, 2.16,   -2.17, 1.1, 1.74,   38],
  [9.75,  -3.0, 1.75, 5.3,   -2.35, 1.3, 1.4,   44],
  [10.2, -2.9, 2.0, 7.0,    -2.75, 2.6, -.4,   47],
  [11,   -2.6, 2.4, 8.6,    -3.0, 3.8, -1.5,   48],
  [12.6, -2.6, 2.5, 8.7,    -3.0, 3.7, -1.5,   48],
  // Fatih ve kol · geri çekilirken Fatih sağda kalır, bina yükselerek yenilenir
  [14.0,  -2.5, 1.5, 4.3,   -1.65, 1.08, 1.2,   43],
  [15.0,  -2.55, 1.5, 4.5,   -1.7, 1.12, 1.1,   44],
  [16.6,  -2.85, 1.5, 5.9,   -2.3, 2.4, -1,   58],
  [18.4,  -2.9, 1.5, 6.7,   -2.25, 3.95, -1.6,   66],
  [19.7,  -2.95, 1.7, 7.0,   -2.3, 3.9, -1.6,   65],
  // yukarıdan yollar · kapı
  [21.3, -3.2, 6.0, 8.8,    -3.3, .6, .7,      50],
  [23.2, -3.4, 5.0, 7.9,    -3.2, .6, .3,      48],
  [25.0, -3.3, 3.2, 6.6,    -3.15, .95, -.6,   45],
  // sorular ve cevaplar
  [26.4, -3.5, 2.25, 7.3,   -3.2, 1.2, 1.0,    43],
  [32.6, -2.9, 2.25, 7.2,   -2.95, 1.2, 1.0,   43],
  // arayan geri gelir: önden, omzunun üstü, binaya bakış
  [33.7, -3.9, 1.8, 5.8,    -2.0, 1.1, 2.7,    44],
  [34.3, -4.1, 1.55, 4.5,   -2.5, 1.08, 3.0,   43],
  [35.2,  -3.12, 1.96, 2.82,   -2.67, 1.1, 2.39,   39],
  [37.0,  -3.11, 1.95, 2.81,   -2.67, 1.1, 2.39,   38],
  [38.5,  -4.3, 1.6, 4.7,   -2.85, 1.8, 1.9,   46],
  [39.4,  -4.7, 2.0, 7.6,   -3.4, 3.6, -1.5,   58],
  [40.8,  -5.4, 2.25, 9.2,   -4.4, 4.1, -1.5,   62],
  [42.4,  -5.6, 2.3, 9.6,   -4.7, 4.2, -1.5,   62],
  [45,  -5.65, 2.3, 9.7,   -4.7, 4.2, -1.5,   62]];
const DIKEY = [
  [0,    -1.6, 8.8, 13.2,   -3.1, 3.9, -.8,    60],
  [2.9,  -2.0, 7.6, 12.6,   -3.0, 3.8, -.9,    60],
  [4.3,  -2.9, 3.6, 8.2,    -2.1, 1.8, .3,     58],
  [5.4,  -3.75, 1.6, 4.2,   -1.95, 1.0, 2.4,   56],
  [6.5,  -2.62, 1.96, 2.17,   -2.15, 1.15, 1.74,   54],
  [8.4,  -2.61, 1.95, 2.16,   -2.15, 1.15, 1.74,   53],
  [9.75,  -3.0, 1.75, 5.5,   -2.35, 1.2, 1.4,   55],
  [10.2, -2.9, 2.0, 7.2,    -2.75, 2.6, -.4,   58],
  [11,   -2.8, 2.4, 8.7,    -3.05, 3.8, -1.5,  60],
  [12.6, -2.8, 2.5, 8.8,    -3.1, 3.8, -1.5,   60],
  [14.0, -2.3, 1.5, 4.5,    -1.3, 1.0, 1.2,    56],
  [15.0, -2.35, 1.5, 4.7,   -1.35, 1.05, 1.1,  56],
  [16.6,  -2.5, 1.6, 6.8,   -1.95, 2.4, -1,   66],
  [18.4,  -2.6, 1.6, 7.7,   -2.25, 3.9, -1.6,   73],
  [19.7,  -2.65, 1.8, 8.0,   -2.3, 3.9, -1.6,   72],
  [21.3, -3.4, 6.6, 9.0,    -3.5, .6, .7,      66],
  [23.2, -3.4, 5.4, 8.0,    -3.3, .6, .3,      64],
  [24.9, -3.7, 3.3, 7.0,    -3.6, .95, -.2,    58],
  [26.5, -5.3, 2.1, 7.0,    -5.3, 1.3, 1.2,    58],
  [28.75, -5.27, 2.1, 7.0,  -5.27, 1.3, 1.2,   58],
  [29.4, -3.2, 2.1, 7.0,    -3.2, 1.3, 1.2,    58],
  [30.75, -3.17, 2.1, 7.0,  -3.17, 1.3, 1.2,   58],
  [31.35, -1.1, 2.1, 7.0,    -1.1, 1.3, 1.2,    58],
  [32.9, -1.2, 2.1, 7.0,    -1.2, 1.3, 1.2,    58],
  [33.9, -3.7, 1.8, 5.9,    -1.9, 1.1, 2.7,    57],
  [34.3, -4.1, 1.55, 4.6,   -2.5, 1.0, 3.0,    55],
  [35.2,  -3.12, 1.96, 2.82,   -2.65, 1.15, 2.39,   54],
  [37.0,  -3.11, 1.95, 2.81,   -2.65, 1.15, 2.39,   53],
  [37.95,  -3.65, 1.75, 4.0,   -2.6, 1.5, 2.45,   56],
  [38.6,  -3.9, 1.6, 5.3,   -2.75, 1.9, 1.9,   58],
  [39.4,  -4.3, 2.0, 8.0,   -3.2, 3.0, -1.5,   66],
  [40.8,  -4.3, 2.4, 10.2,   -3.4, 2.4, -1.5,   70],
  [42.4,  -4.3, 2.5, 10.7,   -3.4, 2.3, -1.5,   70],
  [45,  -4.3, 2.5, 10.8,   -3.4, 2.3, -1.5,   70]];
let KAM = YATAY;
const egim = (n, j) => {   // noktadaki hız: iki yandaki eğimlerin süreye göre ortalaması; dönüş noktalarında sıfır, ani hızlanma yok
  if (n <= 0 || n >= KAM.length - 1) return 0; const h0 = KAM[n][0] - KAM[n - 1][0], h1 = KAM[n + 1][0] - KAM[n][0], d0 = (KAM[n][j] - KAM[n - 1][j]) / h0, d1 = (KAM[n + 1][j] - KAM[n][j]) / h1; if (d0 * d1 <= 0) return 0;
  const m = (d0 * h1 + d1 * h0) / (h0 + h1); return Math.sign(m) * Math.min(Math.abs(m), 2.6 * Math.min(Math.abs(d0), Math.abs(d1)));
};
const egri = (t, j) => {
  let i = 0; while (i < KAM.length - 2 && t >= KAM[i + 1][0]) i++; const a = KAM[i], b = KAM[i + 1], h = b[0] - a[0], k = ara(t, a[0], b[0]), k2 = k * k, k3 = k2 * k;
  return a[j] * (2 * k3 - 3 * k2 + 1) + egim(i, j) * h * (k3 - 2 * k2 + k) + b[j] * (3 * k2 - 2 * k3) + egim(i + 1, j) * h * (k3 - k2);
};
// kamera, çeyrek saniye öncesiyle sonrasının ortalamasında durur: dönüşler yumuşak başlar, yumuşak biter
const AG = Array.from({ length: 9 }, (_, i) => [(i - 4) * .085, Math.cos((i - 4) / 5 * PI / 2) ** 2]), kYer = V3(), kYon = V3(), kGec = V3();
const kameraKoy = s => {
  let f = 0, top = 0; kYer.set(0, 0, 0); kYon.set(0, 0, 0);
  for (const [d, w] of AG) { const u = kis(s + d, 0, SURE), [x, y, z, a, b, c, g] = [1, 2, 3, 4, 5, 6, 7].map(j => egri(u, j)); kYer.addScaledVector(kGec.set(x, y, z), w); kYon.addScaledVector(kGec.set(a - x, b - y, c - z).normalize(), w); f += g * w; top += w; }
  cam.position.copy(kYer.divideScalar(top)); kYon.normalize();
  cam.lookAt(kGec.copy(cam.position).add(kYon)); cam.fov = f / top;
};

// ================= HER KARE =================
const SURE = 45, YAZI = [[.7, 4.7, 'Sayda İnşaat, 1996’dan beri burada.'], [10.2, 13, 'Google’da günde 33 kez görünüyordu.'], [15.5, 19.6, 'Siteyi baştan yazdım.'], [21.8, 25.9, 'Eski adresler de yeni kapıya çıkıyor.'], [27.7, 33.6, 'Aranan soruların cevapları yazıldı.'], [41.8, 99, 'Şimdi günde 453 kez görünüyor.']];
const kare = t => {
  const l = isikKur(t); lm.emissiveIntensity = 5 * l;
  surdur(taksi, TAKSI + t * .036); vapur.position.set(mix(26, 34, t / 14.3), Math.sin(t) * .05, -30); vapur.rotation.set(0, PI / 2, Math.sin(t * .8) * .015);
  marti.forEach(o => { const a = t * .2 + o.f; o.g.position.set(Math.cos(a) * o.q, o.h * .8 + Math.sin(t + o.f) * .3, Math.sin(a) * o.q); o.g.rotation.y = PI - a; const k = Math.sin(t * 6 + o.f * 3) * .45; o.kn[0].rotation.z = k; o.kn[1].rotation.z = -k; });
  kopuk.forEach((o, i) => { const k = (t * .16 + i * .5) % 1; o.scale.setScalar(.97 + k * .09); o.material.opacity = Math.sin(k * PI) * .45; });
  bulut.forEach((g, i) => g.position.z = [-70, 60, -150, -230, -250][i] + t * .5);
  for (const m of pir) m.visible = false; tasKare(t); direkKare(t); binaKare(t); fatihKare(t); insanKare(t);
};

// ================= OYNATICI =================
// Yavaş cihazda kademe kademe iner, geri çıkmaz: [piksel oranı tavanı, gölge dokusu, kaç karede bir gölge]
const KADEME = [[1.75, 2048, 1], [1.4, 2048, 2], [1.15, 1024, 3], [.9, 1024, 6], [.7, 512, 20]], q = new URLSearchParams(location.search), sabit = q.get('kalite') === 'sabit';
const $ = s => document.querySelector(s), kutu = $('.film'), cubuk = $('#cubuk'), dugme = $('#oynat'), yazi = $('.altyazi'), az = matchMedia('(prefers-reduced-motion: reduce)').matches;
let t = 0, sonMs = 0, oynuyor = false, W = 1, H = 1, kd = 0, n = 0, top = 0, say = 0, onceki = 0, dur1 = false, gor = -1;
const adimlar = (Y, p, g) => Array.from({ length: Y.N }, (_, i) => [Y.an(Math.max(0, i + .54)), 'adim', p + (i & 1 ? .05 : -.05), g]);
const ses = sesli($('#ses'), [...adimlar(GEC[0][0], -.1, .2), ...adimlar(YAR1, .2, .25), ...[0, 1, 2, 3, 4].map(i => [6.15 + i * .2, 'dokun', 0, .14]), [Z.sonuc, 'dokun', 0, .25], [Z.kay, 'kagit', 0, .16], ...adimlar(YAR2, .25, .2), [Z.ac1 + .1, 'kutu', 0, .4], [Z.ac2 + .1, 'kutu', 0, .4], ...adimlar(YAR3, .1, .22), ...[0, 1, 2, 3, 4].map(i => [YA3V + .34 + i * .13, 'dokun', 0, .14]), [YA3V + 1.05, 'dokun', 0, .25], [YA3V + 1.9, 'siparis', 0, .3],
  ...adimlar(YF1, .3, .3), [Z.cek, 'dugme', -.2, .5], [Z.indi, 'kilit', -.2, .6], [Z.kat, 'motor', 0, .3, Z.cati - Z.kat], ...[0, 1, 2, 3, 4, 5, 6].map(i => [Z.kat + (i + .75) / 7 * (Z.cati - Z.kat), 'pat', -.2 + i * .06, .4]), [Z.kubbe, 'pirilti', 0, .28], [Z.tabela + .4, 'kutu', 0, .6], ...adimlar(YF2, .3, .22), ...adimlar(YF3, -.2, .2),
  ...YOLLAR.flatMap((y, j) => Array.from({ length: 7 }, (_, i) => [mix(y.t, y.son, i / 6), 'pat', -.3 + j * .25, .2])), ...adimlar(YES, -.15, .26), ...kapiVar.map(([a]) => [a - .3, 'tente', 0, .22]),
  ...Z.soru.flatMap((q, i) => [[q, 'dokun', -.4 + i * .35, .25], [q + .75, 'kutu', -.4 + i * .35, .4], [q + 1.45, 'siparis', -.4 + i * .35, .28]]), ...SK.flatMap((y, i) => adimlar(y, -.2 + i * .15, .2)), ...Array.from({ length: 16 }, (_, i) => [Z.say + .2 + i * .17, 'dokun', 0, .1]), [Z.dur, 'sevinc', 0, .35], [Z.dur + .1, 'pirilti', 0, .18]], SURE);
const ciz = () => {
  kameraKoy(t); cam.aspect = W / H; cam.setViewOffset(W, H, 0, H * .05, W, H); kubbe.position.copy(cam.position);
  kare(t); ses.kare(t, oynuyor); if (!oynuyor || n++ % KADEME[kd][2] === 0) r.shadowMap.needsUpdate = true; r.render(sc, cam);
  const g = kutu.classList.contains('basladi') ? YAZI.findIndex(y => t >= y[0] && t < y[1]) : -1; if (g !== gor) { gor = g; kutu.classList.toggle('kaynakli', g === YAZI.length - 1); yazi.classList.remove('gor'); if (g >= 0) { void yazi.offsetWidth; yazi.textContent = YAZI[g][2]; yazi.classList.add('gor'); } }
  cubuk.value = t; cubuk.style.setProperty('--d', t / SURE * 100 + '%');
};
const boy = () => { W = kutu.clientWidth || 1; H = kutu.clientHeight || 1; KAM = W / H < 1 ? DIKEY : YATAY; r.setPixelRatio(Math.min(devicePixelRatio || 1, W < 800 ? 1.6 : 1.75, KADEME[kd][0])); r.setSize(W, H, false); ciz(); };
const in1 = () => { kd++; const g = KADEME[kd][1]; if (gunes.shadow.mapSize.x !== g) { gunes.shadow.mapSize.set(g, g); gunes.shadow.map?.dispose(); gunes.shadow.map = null; n = 0; } boy(); };
const olc = d => {   // 30 karelik ortalama; inmek işe yaramıyorsa (ekran zaten 30 karede kilitliyse) daha fazla inme
  if (sabit || dur1 || kd >= KADEME.length - 1) return; if (d > 900) { top = say = 0; return; }   // pencere arkada kalmış, cihaz yavaş değil
  top += Math.min(d, 250); if (++say < 30 && top < 1500) return; const o = top / say; top = say = 0;
  if (o < 21) { onceki = 0; return; } if (onceki && o > onceki * .93 && o < 36) { dur1 = true; return; } onceki = o; in1(); say = -3; top = 0;
};
const don = ms => { if (!oynuyor) return; const d = ms - sonMs; sonMs = ms; t = Math.min(SURE, t + Math.min(.1, d / 1000)); ciz(); if (say < 0) say++; else olc(d); if (t >= SURE) { dur(); kutu.classList.add('bitti'); } else requestAnimationFrame(don); };
const bas = () => { if (t >= SURE) t = 0; oynuyor = true; kutu.classList.add('basladi', 'oynuyor'); kutu.classList.remove('bitti'); dugme.setAttribute('aria-label', 'Durdur'); sonMs = performance.now(); say = -3; top = 0; requestAnimationFrame(don); };
const dur = () => { oynuyor = false; ses.kare(t, false); kutu.classList.remove('oynuyor'); dugme.setAttribute('aria-label', 'Oynat'); };
const degis = () => oynuyor ? dur() : bas();
dugme.onclick = degis; $('#sahne').onclick = degis; $('#basla').onclick = () => { bas(); dugme.focus({ preventScroll: true }); }; $('#bastan').onclick = () => { t = 0; bas(); };
addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('button,a')) { e.preventDefault(); degis(); } });
cubuk.max = SURE; const git = s => { t = kis(s, 0, SURE); kutu.classList.add('basladi'); kutu.classList.toggle('bitti', t >= SURE); ciz(); }; cubuk.oninput = () => git(+cubuk.value);
document.addEventListener('visibilitychange', () => document.hidden && dur());
// film başlamadan her sahne bir kez perde arkasında çizilir: malzemeler derlenir, dokular yüklenir, oynarken ilk kullanım takılmaz
const isit = l => { if (oynuyor) return; const s = t; for (const a of l) { t = a; ciz(); } t = s; ciz(); };
boy(); isit([3, 8, 12, 16.5, 19, 23, 27.6, 28.3, 32.5, 37, 41, 44]); new ResizeObserver(boy).observe(kutu); kutu.classList.add('hazir');
const modelHazir = modelSoz.then(F => { const o = F ? yeniOyna(F) : sadeOyna(); oyuncuKoy(o); isit([14.5, 16, 38]); });
window.FILM = { git, r, sc, cam, T, kademe: () => kd, hazir: modelHazir, oyuncu: () => oyuncu, SURE, Z, YF1, YES, SG, SK, GEC, kisiler: { gecen0: gecen[0], gecen1: gecen[1], gecen2: gecen[2], arayan, eskiYolcu, soran0: soran[0], soran1: soran[1], soran2: soran[2] } };
if (q.has('t')) modelHazir.then(() => git(+q.get('t') || 0)); else if (location.hash === '#oynat' && !az) Promise.race([modelHazir, new Promise(c => setTimeout(c, 4000))]).then(() => oynuyor || bas());
