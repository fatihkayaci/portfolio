// "Leyla Pektaş": bir siparişin yolu, ~47 sn. Sabah dükkân açılır, müşteri evinden şampuan seçer, sipariş dükkânın panelinde yanar, hazırlanır, kapıya gider; akşam dükkân doluyken vitrin yenilenir.
// Mahalle, gökyüzü, sade insanlar ve oynatıcı film-gun-kaynak.js'ten kopyalandı; dükkânın içi, panel, müşterinin evi ve kamera bu filme özel. Derleme: sh film-leyla-derle.sh
import { T, kis, ara, mix, yum, gec, rastgele, std, ekle as oekle, grup as ogrup, sekil, blok, kup, sil, kure, torna, doku, insan, birlestir, kur } from './ortak.js';
import { sesli } from './film-leyla-ses.js';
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
// ---- saç bakım ürünleri (film-gun'daki tanım): i = 3 müşterinin seçtiği pompalı şampuan. Raf, vitrin, telefon ve panel aynı tanımdan çizilir.
// ['t', [[yarıçap, yükseklik]...], renk] dönel gövde · ['k', x, y, en, boy, derinlik, renk, z] köşeli parça
const SYH = '#201d22', BYZ = '#f7f1ea', LIL = '#c9b3c4', CAMK = '#cfc8c2';
const hal = (r, a, b, c = ALT) => ['t', [[0, a], [r, a], [r, b], [0, b]], c];
const URUN = [
  [['t', [[0, 0], [.46, 0], [.5, .05], [.5, 1.72], [.4, 1.9], [0, 1.9]], BYZ], hal(.51, .45, 1.3, LIL), hal(.33, 1.9, 2.5, BYZ)],   // kapaklı uzun bakım şişesi
  [['t', [[0, 0], [.34, 0], [.37, .04], [.37, 1.02], [.3, 1.12], [0, 1.12]], SYH], hal(.25, 1.12, 1.34), hal(.22, 1.34, 1.78, CAMK), ['k', 0, .55, .2, .2, .02, ALT, .37]],   // küçük saç yağı
  [['t', [[0, 0], [.4, 0], [.44, .05], [.44, 1.3], [.22, 1.62], [0, 1.62]], SYH], hal(.23, 1.62, 1.76), hal(.15, 1.76, 1.95, SYH), ['k', .06, 2.05, .56, .22, .26, SYH], ['k', .29, 1.84, .07, .3, .12, SYH], ['k', 0, .72, .24, .24, .02, ALT, .44]],   // sprey
  [['t', [[0, 0], [.55, 0], [.6, .06], [.6, 1.5], [.52, 1.6], [0, 1.6]], SYH], hal(.33, 1.6, 1.84), hal(.1, 1.84, 2.1), hal(.21, 2.1, 2.26, SYH), ['k', .3, 2.2, .56, .12, .16, SYH], ['k', 0, .85, .36, .36, .02, ALT, .6], hal(.61, .2, .25)],   // pompalı şampuan
  [['t', [[0, 0], [.56, 0], [.6, .05], [.6, .62], [0, .62]], BYZ], hal(.61, .16, .48, LIL), hal(.63, .62, .88, ALT)]];   // maske kavanozu
const siseYap = (p, i, n = 28) => {   // n: yuvarlaklık; rafta duranlar daha sade
  const g = ogrup(p); URUN[i].forEach(([k, ...a]) => { if (k === 't') oekle(new T.LatheGeometry(a[0].map(b => new T.Vector2(b[0], b[1])), n), std(a[1], a[1] === ALT ? altinO : { roughness: .42 }), g); else kup(g, a[2], a[3], a[4], a[5], a[0], a[1], a[6] || 0); });
  if (n > 20) birlestir(g); return g;
};
const UR = .18, rafUrun = (i, x, y, z, s = UR) => { const g = siseYap(D, i, 12); g.position.set(x, y, z); g.scale.setScalar(s); return g; };
[[0, 0, 4, 2, 2, 1, 1, 4, 4], [2, 1, 1, 0, 4, 4, 0, 2, 2, 1]].forEach((l, j) => l.forEach((i, n) => rafUrun(i, 1.48 + n * .275, [.98, 1.5][j], -5.56)));   // alttaki rafın sağ ucu filmdeki şişenin yeri
[[4, 4, 4, 4, 4], [1, 0, 1, 0, 1], [2, 2, 3, 3, 2]].forEach((l, j) => l.forEach((i, n) => rafUrun(i, 1.39, [.545, 1.025, 1.545][j], -4.82 + n * .29, .17)));
// ---- Sayda
{
  const g = yap(-3.6, -3.7), s = '#f6b417'; blok(g, 3.6, 7.62, 3.6, '#454a86', .5, 0, .3, .12);
  for (let k = 0; k < 7; k++) { const y = .95 + k * 1.02; blok(g, 3.72, .1, 3.72, '#e8e6f2', .5, y + .42, .3, .12); for (let i = 0; i < 4; i++) { if (k > 1 || i !== 1 && i !== 2) kup(g, .6, .66, .08, herCam(), -.78 + i * .85, y, 2.1); kup(g, .08, .66, .6, herCam(), 2.3, y, -.98 + i * .85); } }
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
  const b = grup(D, 13.45, 6.8, -5.8); b.rotation.y = 2.5; blok(b, .6, .56, .6, sari, 0, -.1, 0, .08); kup(b, 5.2, .1, .1, sari, 1.6, .58, 0); kup(b, 4, .06, .06, sari, 1.4, .88, 0); for (let i = 0; i < 10; i++) kup(b, .04, .4, .04, sari, -.4 + i * .4, .73, 0).rotation.z = i % 2 ? .6 : -.6; blok(b, .6, .5, .5, '#8f8a80', -.85, .12, 0, .06); kup(b, .025, 1.8, .025, '#333', 3, -.3, 0); blok(b, .32, .8, .32, '#2fb583', 3, -2, 0, .04); }
birlestir(D); [taksi, vapur].forEach(g => birlestir(g));

// ================= GÖKYÜZÜ VE IŞIK =================
// GD: ışığın geldiği yön (cepheler aydınlansın), GG: gökte görünen güneş (kadraja girsin). Bilerek biraz ayrı.
// Her satır günün bir anı. Renkler aradaki anlarda karışır; güneş doğudan (mahallenin arkasından) yükselir.
const Rk = c => new T.Color(c);
// her satır günün bir anı; aradaki anlarda renkler karışır. az: ışığın geldiği yön, gz: gökte görünen güneş (bilerek biraz ayrı)
const GUN = [
  { t: 0,    ust: '#4f84c4', orta: '#f0c3a4', ufuk: '#ffcc8c', deniz: '#23697a', sig: '#2f888c', gunes: '#ffb269', gi: 3, el: .2, gok: '#c3cdee', yer: '#a07a60', hi: .7, ort: .16, poz: .95, lamba: .25, az: .62, gz: -.319 },
  { t: 5,    ust: '#6db4e2', orta: '#cfe3e6', ufuk: '#ffeac0', deniz: '#17707a', sig: '#2a908f', gunes: '#ffe0ae', gi: 4, el: .46, gok: '#dcefff', yer: '#c79a6a', hi: 1.05, ort: .32, poz: .93, lamba: 0, az: .62, gz: -.319 },
  { t: 14,   ust: '#62b2e8', orta: '#c6e6f2', ufuk: '#f6f0dc', deniz: '#17757f', sig: '#2b9695', gunes: '#fff0d4', gi: 3.9, el: .72, gok: '#e2f1ff', yer: '#cfa67a', hi: 1.1, ort: .34, poz: .92, lamba: 0, az: .6, gz: -.319 },
  { t: 19,   ust: '#58aeea', orta: '#bfe3f4', ufuk: '#f4f4e6', deniz: '#177a86', sig: '#2c9a99', gunes: '#fff8ea', gi: 3.9, el: .95, gok: '#e6f3ff', yer: '#d2ad82', hi: 1.1, ort: .34, poz: .92, lamba: 0, az: .55, gz: -.319 },
  { t: 26,   ust: '#58aeea', orta: '#c2e3f2', ufuk: '#f6f2de', deniz: '#177a86', sig: '#2c9a99', gunes: '#fff4dc', gi: 3.9, el: .9, gok: '#e6f3ff', yer: '#d2ad82', hi: 1.1, ort: .34, poz: .91, lamba: 0, az: -.75, gz: 2.2 },
  { t: 34,   ust: '#5fa9dd', orta: '#d3e2e4', ufuk: '#fbe7bf', deniz: '#1a737f', sig: '#2d9392', gunes: '#ffe6bb', gi: 3.9, el: .62, gok: '#e6ecf5', yer: '#d0a273', hi: 1.08, ort: .33, poz: .92, lamba: .1, az: -1.0, gz: 2.7 },
  { t: 37.5, ust: '#5c8cc6', orta: '#f0cda2', ufuk: '#ffcd8c', deniz: '#1d6674', sig: '#2c8486', gunes: '#ffbe70', gi: 3.6, el: .42, gok: '#d6d6ea', yer: '#b98a66', hi: 1.02, ort: .3, poz: .95, lamba: .4, az: -1.4, gz: 3.0 },
  { t: 39.2, ust: '#45629f', orta: '#e8a184', ufuk: '#ff9f5e', deniz: '#215468', sig: '#2c6f7c', gunes: '#ff9850', gi: 2.4, el: .22, gok: '#b4aede', yer: '#8a6560', hi: 1, ort: .25, poz: 1, lamba: .9, az: -2.6, gz: 3.2 },
  { t: 41.4, ust: '#31478a', orta: '#b87b98', ufuk: '#f78c62', deniz: '#1f4660', sig: '#2a6074', gunes: '#ff8450', gi: 1.1, el: .24, gok: '#a9aee0', yer: '#75606c', hi: 1.08, ort: .23, poz: 1.06, lamba: 1, az: -3.7, gz: 3.25 },
  { t: 48,   ust: '#223368', orta: '#7d5d8e', ufuk: '#d67464', deniz: '#1a3e58', sig: '#26566c', gunes: '#ff9a68', gi: 1.5, el: .36, gok: '#a7afe0', yer: '#7a6472', hi: 1.15, ort: .24, poz: 1.12, lamba: 1, az: -4.05, gz: 3.28 }];
GUN.forEach(g => ['ust', 'orta', 'ufuk', 'deniz', 'sig', 'gunes', 'gok', 'yer'].forEach(k => g[k] = Rk(g[k])));
const gunes = new T.DirectionalLight('#fff', 1), gok = new T.HemisphereLight('#fff', '#fff', 1); sc.add(gunes, gunes.target, gok);
gunes.castShadow = true; gunes.shadow.mapSize.set(2048, 2048); Object.assign(gunes.shadow.camera, { left: -19, right: 19, top: 18, bottom: -18, near: 1, far: 100 }); gunes.shadow.normalBias = .05; gunes.shadow.radius = 3;
const yon = new T.Vector3();
const dukIsik = new T.PointLight('#ffc489', 0, 6.5, 1.3), evIsik = new T.PointLight('#ffd09a', 0, 5, 1.3); dukIsik.position.set(3.9, 1.95, -3.75); evIsik.position.set(4.9, 1.9, 14.2); sc.add(dukIsik, evIsik);   // filmin iki ek ışığı, gölgesiz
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
const zemin = (x, z) => z > 13.02 ? EVY : z > 11.97 && x > 3.1 && x < 6.6 ? .1 : z > 9 ? 0 : z < -2.62 && z > -6 && x > 1.1 && x < 6.1 ? DY : Math.abs(x) > .55 && Math.abs(z) > .7 && Math.abs(z) < 6.7 && Math.abs(x) < 6.6 ? .1 : Math.abs(x) < 7 && Math.abs(z) < .55 || Math.abs(x) < .55 && Math.abs(z) < 7 ? .034 : 0;
const pirM = new T.MeshBasicMaterial({ color: '#fff6d8', side: T.DoubleSide, toneMapped: false, fog: false }), pirS = cokgen(Array.from({ length: 8 }, (_, i) => { const q = i % 2 ? .2 : 1, a = i * PI / 4; return [Math.cos(a) * q, Math.sin(a) * q]; }));
const pir = Array.from({ length: 12 }, () => { const m = new T.Mesh(new T.ShapeGeometry(pirS), pirM); m.visible = false; sc.add(m); return m; });
const parla = (i, x, y, z, k, b = .1) => { const m = pir[i], s = tepe(k) * b; m.visible = s > .002; if (!m.visible) return; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.rotateZ(k * 1.2); m.scale.setScalar(s); };

// ================= SAATLER =================
const Z = { isik: .9, tente: 1.05, sec: 10.15, al: 11.3, ode: 12.45, ucus: 13.0, var: 18, don1: 19.5, tut: 20.45, don2: 20.65, kutuda: 21.85, kapak: 22.3, kur: 22.95, kaldir: 24.0, yuru: 24.2, ver: 26.4, kargo: 27.0, yol: 27.85, vardi: 31.45, in: 31.55, masa: 32.5, cal: 32.7, ac: 33.35, git: 34.45, coz: 35.0, ackapak: 35.65, cikar: 36.25, aksam: 38.5, bas: 41.3, yeni: 42.95 };

// ================= ÖN YÜZ VE VİTRİN =================
const ampulM = new T.MeshStandardMaterial({ color: '#fff3dc', emissive: '#ffcf87', emissiveIntensity: 0 }), vitrinCam = new T.MeshStandardMaterial({ color: '#dff0f4', roughness: .08, envMapIntensity: 1.4, transparent: true, opacity: .13, depthWrite: false });
{ const m = kup(sc, 2.8, 1.58, .02, vitrinCam, 2.8, 1.21, -2.66); m.castShadow = m.receiveShadow = false; m.renderOrder = 3; }
{ const a = ogrup(sc); for (let i = 0; i < 12; i++) kure(a, .042, ampulM, 1.5 + i * .372, 2.1, -2.5).castShadow = false; birlestir(a); }
const tenteler = [LCV, '#e4705f'].map(c => { const g = ogrup(sc, 3.6, 2.44, -2.59); tente(g, 4.9, .78, KRM, c, 0, 0, 0); const i = g.children[0]; birlestir(i); return i; });
const SO = .2, vSise = [0, 1, 2, 3, 4].map(i => { const g = siseYap(sc, i); g.position.set(1.8 + i * .5, .5, -2.99); g.scale.setScalar(SO); return g; });
// yeni vitrin: basamaklı kaideler, arkasında altın halka, iki yanda çiçek
const KAIDE = [[1.72, .12, '#c9b3c4', 4], [2.22, .24, '#f2a79b', 0], [2.8, .36, '#e4705f', 3], [3.38, .24, '#f2a79b', 2], [3.88, .12, '#c9b3c4', 1]];
const kaide = KAIDE.map(([x, h, c, i]) => { const g = ogrup(sc, x, .5, -3.02); sil(g, .21, .22, h, c, 0, 0, 0, 28); birlestir(g); const s = siseYap(sc, i); return { g, s, x, h, o: i === 3 ? .25 : .21 }; });
const halka = ogrup(sc, 2.8, .52, -3.18); { oekle(new T.TorusGeometry(1.24, .026, 10, 64, PI), std(ALT, altinO), halka); for (let i = 0; i < 20; i++) { const a = i < 10 ? .05 + i * .075 : PI - .05 - (i - 10) * .075, y = i % 3, k = kure(halka, .05, y ? '#5f9f62' : ['#e88fa0', '#fff4e2'][i % 2], Math.cos(a) * (1.24 + (y - 1) * .035), Math.sin(a) * (1.24 + (y - 1) * .035), .03); if (y) { k.scale.set(.6, 1.5, .5); k.rotation.z = a + (y - 1.5) * 1.6; } else k.scale.setScalar(.95); } birlestir(halka); }

// ================= ŞAMPUAN VE KUTU =================
const RAF = V3(3.97, .98, -5.45), TEZ = V3(3.75, .68, -4.6), sampuan = siseYap(sc, 3);
const KE = .38, KH = .47, paket = ogrup(sc), kutuG = ogrup(paket), kapakG = ogrup(paket, -KE / 2 - .015, KH, 0), kurG = ogrup(paket), fiyonk = ogrup(sc), serit = []; {
  const c = '#f4cfc4', d = .022; kup(kutuG, KE, d, KE, '#d9a99b', 0, d / 2, 0); [-1, 1].forEach(s => { kup(kutuG, d, KH, KE, c, s * (KE - d) / 2, KH / 2, 0); kup(kutuG, KE, KH, d, c, 0, KH / 2, s * (KE - d) / 2); }); birlestir(kutuG);
  blok(kapakG, KE + .04, .06, KE + .04, '#fbe3da', KE / 2 + .015, -.02, 0, .03); birlestir(kapakG);
  [0, 1].forEach(i => { const g = ogrup(kurG); g.rotation.y = i * PI / 2; kup(g, .06, KH + .045, KE + .05, LCV, 0, (KH + .045) / 2, 0); serit.push(g); });
  [-1, 1].forEach(s => { const o = oekle(new T.TorusGeometry(.078, .024, 8, 18), std(LCV), fiyonk, s * .088, .055, 0); o.rotation.set(.35, 0, s * .5); o.scale.set(1.15, .72, 1.5); kup(fiyonk, .045, .014, .18, LCV, s * .065, .012, .09).rotation.y = s * .5; }); kure(fiyonk, .04, LCV, 0, .042, 0); birlestir(fiyonk);
}

// ================= EKRANLAR =================
const sise2 = (x, i, cx, alt, s) => {   // vitrindeki ürünlerin ekrandaki resmi
  x.save(); x.translate(cx, alt); x.scale(s, -s);
  URUN[i].forEach(([k, ...a]) => { x.fillStyle = k === 't' ? a[1] : a[5]; x.beginPath(); if (k === 't') { a[0].forEach(([r, y], n) => n ? x.lineTo(r, y) : x.moveTo(r, y)); [...a[0]].reverse().forEach(([r, y]) => x.lineTo(-r, y)); } else x.rect(a[0] - a[2] / 2, a[1] - a[3] / 2, a[2], a[3]); x.closePath(); x.fill(); });
  x.restore();
};
const kart = (x, a, b, e, f, c, q = 28) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, e, f, q); x.fill(); };
const tik = (x, a, b, s, c = '#fff', k = 16) => { x.strokeStyle = c; x.lineWidth = k; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(a - s, b); x.lineTo(a - s * .25, b + s * .72); x.lineTo(a + s * 1.1, b - s * .75); x.stroke(); };
const ekranT = doku(400, 720, (x, w, h, d) => {   // 0-12 mağaza kayar · 13 seçildi · 14 ürün · 15 basıldı · 16 ödeme · 17 basıldı · 18 tamam
  x.fillStyle = '#fff8f2'; x.fillRect(0, 0, w, h);
  if (d < 14) {
    const k = yum(kis(d / 12)) * 420; [[0, 24, 116], [2, 208, 116], [1, 24, 416], [4, 208, 416]].forEach(([i, a, b]) => { b -= k; kart(x, a, b, 168, 280, i % 2 ? '#f6e4da' : '#efe3ea'); sise2(x, i, a + 84, b + 250, 78); });
    const b = 716 - k; kart(x, 24, b, 352, 390, d > 12 ? '#f9c9cf' : '#f9d9d6'); if (d > 12) { x.strokeStyle = LCV; x.lineWidth = 12; x.stroke(); } sise2(x, 3, w / 2, b + 360, 142);
  } else if (d < 16) { kart(x, 24, 112, 352, 440, '#f9d9d6'); sise2(x, 3, w / 2, 520, 152); kart(x, 24, 576, 352, 118, d > 14 ? '#4a63a3' : LCV); yz(x, 'Satın al', w / 2, 654, '700 56px Dm', '#fff'); }
  else if (d < 18) { x.fillStyle = '#eef1f8'; x.fillRect(0, 0, w, h); kart(x, 34, 190, 332, 216, '#4a63a3', 30); kart(x, 62, 236, 66, 50, ALT, 12); for (let i = 0; i < 4; i++) kart(x, 62 + i * 72, 330, 54, 18, '#c9d4f0', 9); yz(x, 'Kartla öde', w / 2, 490, '700 48px Dm', LCV); kart(x, 24, 560, 352, 130, d > 16 ? '#2f9e6a' : '#F2A900'); yz(x, 'Öde', w / 2, 647, '700 66px Dm', d > 16 ? '#fff' : LCV); }
  else { x.fillStyle = '#2f9e6a'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.beginPath(); x.arc(w / 2, 300, 120, 0, 7); x.fill(); tik(x, w / 2, 302, 52, '#2f9e6a', 26); yz(x, 'Siparişin', w / 2, 530, '700 62px Dm', '#fff'); yz(x, 'alındı', w / 2, 604, '700 62px Dm', '#fff'); return; }
  x.fillStyle = '#fff8f2'; x.fillRect(0, 0, w, 100); yz(x, 'Leyla Pektaş', w / 2, 70, 'italic 600 54px Fr', LCV);
});
const KRG = ['Kargoda', '#d3def7', '#3d55a0'];   // durumun rengi her satırda aynı; yeni değişen satır sarı çerçeveyle belli olur
// panel: en üstte yeni sipariş. d: 0-10 satır iner · 11 hazırlanıyor · 12 kargoda · 20 vitrin hazır · 21-31 çubuk dolar · 32 yenilendi
const panelT = doku(780, 520, (x, w, h, d) => {
  x.fillStyle = '#fff8f2'; x.fillRect(0, 0, w, h);
  if (d < 20) {
    const k = yum(kis(d / 10)), satir = (y, i, s, c, yc, zc) => { kart(x, 22, y, w - 44, 122, zc, 26); kart(x, 34, y + 11, 100, 100, '#fff', 20); sise2(x, i, 84, y + 103, i === 3 ? 39 : 36); x.font = '700 58px Dm'; const n = x.measureText(s).width; kart(x, 158, y + 20, n + 52, 82, c, 41); yz(x, s, 184, y + 81, '700 58px Dm', yc, 'left'); };
    satir(114 + k * 134, 1, ...KRG, '#f4ebe4'); satir(248 + k * 134, 0, 'Teslim edildi', '#dcefe2', '#3c7a58', '#f4ebe4'); if (k < 1) satir(382 + k * 134, 4, 'Teslim edildi', '#dcefe2', '#3c7a58', '#f4ebe4');
    if (k > 0) { x.globalAlpha = kis(k * 1.6); const a = d < 11 ? ['Yeni sipariş', '#F2A900', LCV, '#ffe7ab'] : d < 12 ? ['Hazırlanıyor', '#e4705f', '#fff', '#fbd9d0'] : [...KRG, '#fff2cf']; satir(114 - (1 - k) * 130, 3, ...a); if (d === 12) { x.strokeStyle = '#F2A900'; x.lineWidth = 10; x.beginPath(); x.roundRect(27, 119, w - 54, 112, 22); x.stroke(); } x.globalAlpha = 1; }
    x.fillStyle = LCV; x.fillRect(0, 0, w, 96); yz(x, 'Siparişler', 34, 68, '700 60px Dm', '#fff', 'left');
  } else {
    x.fillStyle = LCV; x.fillRect(0, 0, w, 96); yz(x, 'Vitrin', 34, 68, '700 60px Dm', '#fff', 'left'); const k = kis((d - 21) / 10), son = d > 31;
    [[90, 4, '#c9b3c4', .6], [240, 0, '#f2a79b', .8], [w / 2, 3, '#e4705f', 1], [540, 2, '#f2a79b', .8], [690, 1, '#c9b3c4', .6]].forEach(([a, i, c, s]) => { kart(x, a - 62, 340 - 60 * s, 124, 60 * s, c, 10); sise2(x, i, a, 340 - 60 * s, 46 + 14 * s); });
    kart(x, 40, 376, w - 80, 108, son ? '#2f9e6a' : '#e7dfe6', 54); if (!son && k > 0) kart(x, 40, 376, 108 + (w - 188) * k, 108, '#F2A900', 54); if (son) tik(x, w / 2 - 175, 430, 26, '#fff', 14); yz(x, son ? 'Yenilendi' : 'Yeni vitrin hazır', w / 2 + (son ? 30 : 0), 449, '700 56px Dm', son ? '#fff' : LCV);
  }
});
const PX = 4.88, PY = 1.52, PZ = -5.77, panelG = ogrup(sc, PX, PY, PZ); { kup(panelG, 1.3, .9, .05, '#151b2c'); const e = oekle(new T.PlaneGeometry(1.2, .8), new T.MeshBasicMaterial({ map: panelT, toneMapped: false }), panelG, 0, 0, .03); e.castShadow = false; }
const haleM = new T.MeshBasicMaterial({ color: '#ffd45e', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), hale = new T.Mesh((() => { const s = sekil(1.46, 1.06, .1); s.holes.push(sekil(1.3, .9, .04, new T.Path())); return new T.ShapeGeometry(s); })(), haleM); hale.position.set(PX, PY, PZ + .03); sc.add(hale);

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
const onlukTak = (g, c) => { oekle(new T.CylinderGeometry(.258, .25, .56, 20, 1, true, -1.15, 2.3), std(c, { side: T.DoubleSide }), g.userData.ic, 0, 1.08, 0).scale.z = .82; };
const eller = (g, w, a, b) => { kolKoy(g, 0, -.06, -.12, a, w); kolKoy(g, 1, -.06, .12, b, w); };   // a: sağ el, b: sol el
const pA = V3(), pB = V3(), pC = V3(), pD = V3(), yerel = (g, v, x, y, z) => g.localToWorld(v.set(x, y, z));

// ---- satıcı
const satici = kisi({ ust: '#f3d9c4', alt: '#3a3f55', sac: '#2a1d18', uzun: 1, yurur: 1 }, 3.75, DY, -5.02, 0), SA = satici.userData; onlukTak(satici, LCV);
const SX0 = 3.75, SZ0 = -5.02, RY = Math.atan2(RAF.x - SX0, RAF.z - SZ0), YS = yolKur({ nokta: [[SX0, SZ0], [4.7, -5.03], [5.7, -4.95]], zemin, t0: Z.yuru, adim: .42, temposu: .36 }), YSB = YS.yon(0), YSS = YS.yon(YS.L), YSV = YS.TT[YS.N];
// ---- müşteri ve telefonu
const musteri = kisi({ ust: '#e9804f', alt: '#3d5a80', sac: '#6b3a22', uzun: 1, yurur: 1 }, 5.3, EVY, 14.0, PI / 2), MU = musteri.userData;
const telefon = ogrup(MU.ic, .17, 1.52, .56); { telefon.rotation.order = 'YXZ'; telefon.rotation.set(-.4, PI + .12, 0); blok(telefon, .33, .58, .04, '#1c2030', 0, -.29, 0, .02); const e = oekle(new T.PlaneGeometry(.3, .54), new T.MeshBasicMaterial({ map: ekranT, toneMapped: false }), telefon, 0, 0, .024); e.castShadow = false; }
const YC = yolKur({ nokta: [[3.68, 13.8], [3.68, 13.3], [3.68, 12.88]], zemin, t0: 33.25, adim: .46, temposu: .4 }), YCS = YC.yon(YC.L), YCV = YC.TT[YC.N];
const evKapi = ogrup(sc, HK[0] + .01, EVY, 13.07); { blok(evKapi, .78, 1.7, .06, '#e2604a', .39, 0, 0, .03); [.2, .95].forEach(y => blok(evKapi, .5, .55, .03, '#ef7a63', .39, y, -.035, .02)); kure(evKapi, .04, ALT, .68, .82, -.06); kure(evKapi, .04, ALT, .68, .82, .06); birlestir(evKapi); }
// ---- kapının önündeki küçük masa
const MASA = V3(3.94, .56, 12.53), MYN = Math.atan2(MASA.x - 3.68, MASA.z - 12.88); { const g = ogrup(sc, MASA.x, .1, MASA.z); sil(g, .25, .25, .04, KRM, 0, .42, 0, 28); sil(g, .035, .035, .4, LCV, 0, .02, 0, 10); sil(g, .15, .16, .025, LCV, 0, 0, 0, 20); birlestir(g); }
// ---- kurye
const kurye = ogrup(sc), motor = ogrup(kurye), sepet = new T.Vector3(0, .6, .62); {
  const c = '#2f9c95', k = '#26304a'; [.52, -.46].forEach(z => teker(motor, 0, z, .17));
  blok(motor, .26, .08, .7, c, 0, .2, .05, .04); blok(motor, .3, .36, .5, c, 0, .22, -.32, .1); blok(motor, .26, .08, .46, k, 0, .56, -.3, .04); blok(motor, .3, .52, .07, c, 0, .22, .36, .03).rotation.x = -.18; sil(motor, .025, .025, .42, k, 0, .55, .3, 8).rotation.x = -.18; kup(motor, .5, .035, .035, k, 0, .95, .23);
  blok(motor, .4, .05, .4, k, 0, .55, .62, .03); kup(motor, .05, .3, .05, k, 0, .42, .56); kure(motor, .06, '#fff3cf', 0, .72, .37); birlestir(motor);
}
const surucu = kisi({ ust: '#F2A900', alt: '#26304a', sac: '#2a1d18', yurur: 1 }, 0, .06, -.26, 0), SU = surucu.userData;
{ oekle(new T.SphereGeometry(.235, 20, 12, 0, PI * 2, 0, PI * .56), std('#f7f2e6'), SU.bas, 0, .03, -.02); blok(SU.bas, .3, .035, .12, '#f7f2e6', 0, .05, .2, .015); }
const egriYol = n => new T.CatmullRomCurve3(n.map(([x, z]) => new T.Vector3(x, 0, z)));
const PEN = -4.95, DUR = V3(2.62, 0, 11.75), KG = egriYol([[7.5, -9.4], [7.45, -7.6], [7.1, -6], [6.95, PEN + .26]]), KD = egriYol([[6.95, PEN + .26], [7.12, -3.4], [7.45, -1.2], [7.5, 2], [7.45, 5.4], [6.9, 7.0], [5.4, 7.5], [3.9, 7.62], [2.9, 8.3], [2.5, 9.6], [2.55, 10.8], [DUR.x, DUR.z]]);
const KY0 = V3(3.4, .1, 12.26), MYU = Math.atan2(MASA.x - KY0.x, MASA.z - KY0.z), KYM = Math.atan2(3.68 - KY0.x, 13.3 - KY0.z), YG = yolKur({ nokta: [[KY0.x, KY0.z], [3.28, 11.7], [3.1, 11], [2.95, 10]], zemin, t0: Z.git, adim: .44, temposu: .36 }), YGB = YG.yon(0);
const SEL = V3(6.36, .99, PEN), kTan = V3(), zilP = V3(3.6, 1.14, 12.98);

// ---- akşamın müşterileri: raftan bakan, kasada ödeyen, elindeki ürünü inceleyen, içeri giren
const AK = [kisi({ ust: '#4f8f7a', alt: '#3a3f55', sac: '#2a1d18' }, 1.98, DY, -4.3, -PI / 2), kisi({ ust: '#5b7fc0', alt: '#4a4038', sac: '#241a16' }, 3.05, DY, -4.0, PI), kisi({ ust: '#c65d7b', alt: '#2f3550', sac: '#8a5a34', uzun: 1 }, 3.92, DY, -3.78, -.15)], giren = kisi({ ust: '#e0a63c', alt: '#3d5a80', sac: '#6b3a22', uzun: 1, yurur: 1 }, 0, 0, 0, 0);
const YE = yolKur({ nokta: [[6.9, -1.15], [6.1, -1.3], [5.45, -1.75], [5.2, -2.6], [4.95, -3.4], [4.75, -4.0]], zemin, t0: 44.0, adim: .45, temposu: .38 }), YES = YE.yon(YE.L);
const eldeki = siseYap(sc, 0), poset = ogrup(sc, 3.1, .68, -4.62); { blok(poset, .24, .28, .15, '#fbe3da', 0, 0, 0, .02); [-1, 1].forEach(s => { oekle(new T.TorusGeometry(.05, .009, 6, 14, PI), std(LCV), poset, 0, .28, s * .05); }); kup(poset, .09, .09, .01, LCV, 0, .15, .08); birlestir(poset); }

// ================= FATİH =================
const FY = yolKur({ nokta: [[5.64, -5.75], [5.64, -4.97]], zemin, t0: 30, adim: .4 }), DUG = V3(5.46, .69, -4.69), dugB = ogrup(sc, DUG.x, DUG.y, DUG.z), dugM = new T.MeshStandardMaterial({ color: sari, emissive: '#ff9d20', emissiveIntensity: .2, roughness: .4 }), dugT = oekle(new T.SphereGeometry(.085, 24, 12, 0, PI * 2, 0, PI / 2), dugM, dugB, 0, .05, 0); sil(dugB, .115, .125, .05, LCV, 0, 0, 0, 28);
const kolInce = F => F.g.traverse(m => {   // tişört kolunun altında kalan ten incelir: kol öne uzanınca kumaştan taşmaz
  const a = m.isSkinnedMesh && m.geometry.attributes; if (!a?.color) return; const A = F.K.kolR.yer, B = F.K.onkolR.yer;
  for (let i = 0; i < a.position.count; i++) { if (a.color.getX(i) < .5) continue; const x = a.position.getX(i), y = a.position.getY(i), z = a.position.getZ(i), s = Math.sign(x); if (y < 1.15 || y > 1.3 || Math.abs(x) < .14) continue; const c = s * -mix(B.x, A.x, (y - B.y) / (A.y - B.y)), k = mix(1, .3, gec(y, 1.15, 1.2)); a.position.setXYZ(i, c + (x - c) * k, y, z * k); } a.position.needsUpdate = true;
});
let oyuncu = null; const tokD = V3();
const yeniOyna = F => {
  kolInce(F); const ust = F.K.kolR.o, on = F.K.onkolR.o, r0 = ust.quaternion.clone(), eks = on.position.clone().normalize(), q1 = new T.Quaternion();
  return { g: F.g, yeni: F, poz: (t, w, bak) => {   // omuzun kendi ekseninde burulması dirseğe verilir: tişörtün kolu yırtılmaz (film-gun'dan)
    F.poz(FY, t, { cantasiz: true, bak, uzan: { hedef: tokD, w } });
    if (w > 0) { q1.copy(r0).invert().multiply(ust.quaternion); let a = 2 * Math.atan2(q1.x * eks.x + q1.y * eks.y + q1.z * eks.z, q1.w); if (a > PI) a -= 2 * PI; if (a < -PI) a += 2 * PI; ust.quaternion.multiply(q1.setFromAxisAngle(eks, -a)); on.quaternion.premultiply(q1.setFromAxisAngle(eks, a)); }
  } };
};
const sadeOyna = () => { const g = kisi({ ust: '#54585f', alt: '#2b3148', sac: '#35241c' }, 5.64, DY, -5.14, 0); return { g, poz: (t, w, bak) => { kolKoy(g, 0, -.06, -.12, tokD, w); kolKoy(g, 1, -.06, .12); g.userData.bas.rotation.set(.1, bak, 0); } }; };
const oyuncuKoy = o => { if (oyuncu) sc.remove(oyuncu.g); oyuncu = o; sc.add(o.g); };

// ================= SİPARİŞ IŞIĞI =================
const isikM = new T.MeshBasicMaterial({ color: '#ffbb1c', toneMapped: false, fog: false }), iz = Array.from({ length: 10 }, (_, i) => { const m = new T.Mesh(new T.SphereGeometry(.05 * (1 - i * .085), 12, 8), isikM); sc.add(m); return m; });
const UCUS = new T.CatmullRomCurve3([[5.76, 1.06, 13.86], [5.85, 1.5, 13.0], [7.3, 2.4, 11.8], [9.9, 4.2, 8.6], [10.0, 4.9, 2.8], [7.4, 3.6, -1], [5.12, 1.75, -2.2], [5.1, 1.5, -3.6], [4.98, 1.62, -5.7]].map(a => V3(...a)), false, 'centripetal'); UCUS.arcLengthDivisions = 400;
const ucusU = t => { const k = ara(t, Z.ucus, Z.var); return mix(yum(k), k, .14); };

// ================= SAHNE: her şey yalnız saniyeye bağlı =================
// dikey ekranda sipariş paneli rafın önüne, şişeyle kutunun üstüne asılır: hazırlık sırasında durumu da görünür
const PK = panelG.position; let pd = null;
const panelKoy = d => { if (d === pd) return; pd = d; PK.set(...(d ? [4.34, 1.87, -5.3] : [PX, PY, PZ])); hale.position.set(PK.x, PK.y, PK.z + .03); UCUS.points.at(-1).set(PK.x + .1, PK.y + .1, PK.z + .07); UCUS.updateArcLengths(); };
panelKoy(false);
const dukkanKare = t => {
  panelKoy(KAM === DIKEY && t < Z.aksam);
  const ak = t > Z.aksam, yak = gec(t, Z.isik, Z.isik + .3), kp = t < Z.isik || t > Z.isik + .22 ? 1 : .75 + .25 * Math.sin((t - Z.isik) * 60), gece = gec(t, 37.6, 39.8);
  lambaM.emissiveIntensity = (1.5 + 1.2 * gece) * yak * kp; ampulM.emissiveIntensity = (2 + 1.4 * gece) * yak * kp; dukIsik.intensity = mix(4.2, 8, gece) * yak * kp; evIsik.intensity = 3 + gece;
  // tente ve vitrin
  const y0 = gec(t, Z.yeni - .1, Z.yeni + .45), y1 = zip(t, Z.yeni + .5, .8); tenteler[0].scale.z = mix(mix(.16, 1, zip(t, Z.tente, .9)), .16, y0); tenteler[0].visible = y0 < 1; tenteler[1].scale.z = mix(.16, 1, y1); tenteler[1].visible = y0 >= 1;
  for (const m of pir) m.visible = false;
  vSise.forEach((g, i) => { const a = Z.isik + .5 + i * .15, k = tepe(ara(t, a, a + .5)), c = Z.yeni + i * .2, e = gec(t, c, c + .28); g.visible = e < 1; g.position.y = .5 + k * .05; g.scale.setScalar(Math.max(.01, SO * (1 + k * .08) * (1 - e))); g.rotation.y = e * 2; if (t < 8) parla(i, g.position.x + .1, 1.0, -2.85, ara(t, a, a + .75), .15); });
  kaide.forEach(({ g, s, x, h, o }, i) => { const c = Z.yeni + .3 + i * .2, k = zip(t, c, .45), e = zip(t, c + .18, .45); g.visible = s.visible = k > .01; if (!g.visible) return; g.scale.setScalar(k); s.position.set(x, .5 + h * k, -3.02); s.scale.setScalar(Math.max(.01, e * o)); s.rotation.y = (1 - kis(e)) * -2.5; parla(i, x + .1, .95 + h, -2.8, ara(t, c + .25, c + 1), .16); });
  { const k = zip(t, Z.yeni + .9, .7); halka.visible = k > .01; halka.scale.set(Math.max(.01, k), Math.max(.01, k * 1.08), Math.max(.01, k)); if (t > 30) for (let i = 0; i < 4; i++) parla(5 + i, 2.8 + Math.cos(.5 + i * .72) * 1.24, .5 + Math.sin(.5 + i * .72) * 1.3, -2.9, ara(t, Z.yeni + 1.3 + i * .12, Z.yeni + 2.1 + i * .12), .15); }
  // panel
  panelT.ciz(ak ? t < Z.bas + .05 ? 20 : t < Z.yeni + 1.3 ? 21 + Math.floor(ara(t, Z.bas + .05, Z.yeni + 1.3) * 10) : 32 : t < Z.var ? 0 : t < Z.don1 ? Math.round(ara(t, Z.var, Z.var + .4) * 10) : t < Z.kargo ? 11 : 12);
  const nb = tepe(ara(t, Z.var, Z.var + .5)) + tepe(ara(t, Z.kargo, Z.kargo + .5)); panelG.scale.setScalar(1 + .05 * nb); haleM.opacity = kis(gec(t, Z.var, Z.var + .12) * (1 - gec(t, Z.var + .9, Z.var + 1.5)) + gec(t, Z.kargo, Z.kargo + .12) * (1 - gec(t, Z.kargo + .7, Z.kargo + 1.2))); hale.visible = haleM.opacity > .01;
  // ışık
  iz.forEach((m, i) => { const u = ucusU(t - i * .022); m.visible = t > Z.ucus && u > 0 && u < 1; if (m.visible) m.scale.setScalar(kis(UCUS.getPointAt(u, m.position).distanceTo(cam.position) / 3.2, 1, 2.6)); });   // uzaktayken de seçilsin
  if (t > Z.var && t < 20) for (let i = 0; i < 3; i++) parla(9 + i, PK.x + [-.62, .62, .5][i], PK.y + [.42, .38, -.42][i], PK.z + .12, ara(t, Z.var + i * .08, Z.var + .7 + i * .08), .15);
};
const musteriKare = t => {
  const v = t < 22 || t > 30 && t < Z.aksam; musteri.visible = v; evKapi.rotation.y = -1.75 * gec(t, Z.ac, Z.ac + .45); if (!v) return;
  if (t < 22) {   // evde, koltukta: mağazayı gezer, seçer, öder
    musteri.position.set(5.3, EVY, 14.0); musteri.rotation.y = PI / 2; MU.ic.position.y = -.3; MU.ic.rotation.set(0, 0, 0); MU.bac.forEach((b, i) => { b.rotation.set(-1.5, 0, 0); MU.diz[i].rotation.x = 1.42; MU.ayk[i].rotation.set(0, 0, 0); });
    telefon.visible = true; const kay = kis((t - 8.75) / .95); ekranT.ciz(t < Z.sec ? Math.round(kay * 12) : t < Z.sec + .3 ? 13 : t < Z.al ? 14 : t < Z.al + .2 ? 15 : t < Z.ode ? 16 : t < Z.ode + .25 ? 17 : 18);
    musteri.updateMatrixWorld(true); const ek = (v, x, y, z) => telefon.localToWorld(v.set(x, y, z)); kolKoy(musteri, 1, 0, .12, ek(pA, -.16, -.26, -.02), 1);
    ek(pA, .24, -.28, .1); const bas = (a, x, y) => { const k = tepe(ara(t, a - .32, a + .28)); if (k > 0) pA.lerp(ek(pB, x, y, .045), k); }; bas(Z.sec, .1, 0); bas(Z.al, .1, -.2); bas(Z.ode, .1, -.2);
    { const w = gec(t, 8.45, 8.75) * (1 - gec(t, 9.5, 9.8)); if (w) pA.lerp(ek(pB, .13, mix(-.2, .1, yum(kay)), .045), w); }
    kolKoy(musteri, 0, 0, -.12, pA, 1); const h = gec(t, Z.ucus, Z.ucus + .5); MU.bas.rotation.set(.2 - .38 * h, .1 * (1 - h), 0); return;
  }
  telefon.visible = false; const d = gec(t, YCV + .05, YCV + .45), m = t > YCV + .05; if (m) donKisi(musteri, 3.68, 12.88, .1, YCS, MYN, ara(t, YCV + .05, YCV + .55)); else yuruKisi(musteri, YC, t);
  const sv = gec(t, Z.cikar + .5, Z.cikar + .9); MU.bas.rotation.set(m ? .34 * d * (1 - sv) + .1 * sv : 0, .32 * sv, -.06 * sv);
  if (m) musteri.position.y += Math.abs(Math.sin(ara(t, Z.cikar + .6, Z.cikar + 1.4) * PI * 2)) * .06;
};
const saticiKare = t => {
  const a1 = ara(t, Z.don1, Z.don1 + .75), a2 = ara(t, Z.don2, Z.don2 + .8), a3 = ara(t, Z.kaldir - .3, Z.yuru + .1);
  if (t > 31) ayakta(satici, 3.05, SZ0, DY, 0); else if (t < Z.yuru + .1) donKisi(satici, SX0, SZ0, DY, ...(a3 > 0 ? [0, YSB, a3] : a2 > 0 ? [RY, 0, a2] : [0, RY, a1])); else if (t < YSV + .3) yuruKisi(satici, YS, t, { kolsuz: 1 }); else donKisi(satici, 5.7, -4.95, DY, YSS, YSS, 0);
  const bk = gec(t, Z.var + .25, Z.var + .6) * (1 - gec(t, Z.don1, Z.don1 + .3)); SA.bas.rotation.set(t > 31 ? .12 + .06 * Math.sin(t * 2.2) : .3 * gec(t, Z.kutuda - .6, Z.kutuda) * (1 - gec(t, Z.kaldir, Z.kaldir + .3)) - (pd ? .3 : .08) * bk, (pd ? .5 : 1.15) * bk, 0);
  if (t > YSV && t < 31) SA.ic.rotation.x = .1 * gec(t, Z.ver, Z.ver + .3) * (1 - gec(t, Z.ver + .6, Z.ver + 1));
};
const kuryeKare = t => {
  const v = t > 24 && t < Z.aksam; kurye.visible = surucu.visible = v; if (!v) return;
  const gel = t < Z.yol, C = gel ? KG : KD, k = gel ? ara(t, 24.3, 26.2) : ara(t, Z.yol, Z.vardi), u = gel ? 1 - (1 - k) ** 2 : yum(k), hz = gel ? 1 - k : tepe(k);
  C.getPointAt(u, kurye.position); C.getTangentAt(Math.min(u, .999), kTan); const yon = Math.atan2(kTan.x, kTan.z);
  kurye.position.y = kurye.position.z > 9.2 ? .022 : .012; kurye.rotation.set(0, yon, 0); motor.position.y = Math.sin(t * 31) * .004 * (.3 + hz) * (t < Z.in ? 1 : 0); kurye.updateMatrixWorld(true);
  const h = ara(t, Z.in, Z.in + .5), hy = yum(h);
  if (t < Z.git - .4) {
    const b2 = ara(t, Z.masa + .02, Z.masa + .37), b3 = ara(t, Z.ac + .1, Z.ac + .5);
    kurye.localToWorld(pA.set(0, .06, -.26)); if (h < 1) { ayakta(surucu, 0, 0, 0, aci2(yon, MYU, hy)); surucu.position.lerpVectors(pA, KY0, hy); surucu.position.y += Math.sin(h * PI) * .22; } else donKisi(surucu, KY0.x, KY0.z, .1, ...(b3 > 0 ? [.28, KYM, b3] : [MYU, .28, b2]));
    if (h < 1) { SU.ic.position.y = mix(-.3, 0, hy) + motor.position.y * 2; SU.ic.rotation.x = gel ? 0 : .1 * hz * (1 - h); } if (h < 1) SU.bac.forEach((b, i) => { b.rotation.set(mix(-1.25, 0, hy), 0, (i ? .12 : -.12) * (1 - hy)); SU.diz[i].rotation.x = mix(1.15, 0, hy) + Math.sin(h * PI) * .5; SU.ayk[i].rotation.set(0, 0, 0); });
  } else if (t < Z.git + .1) { donKisi(surucu, KY0.x, KY0.z, .1, KYM, YGB, ara(t, Z.git - .4, Z.git + .1)); } else yuruKisi(surucu, YG, t);
  SU.bas.rotation.set(0, gel ? -1.1 * gec(t, 26.1, 26.5) * (1 - gec(t, Z.kargo + .1, Z.yol)) : 0, 0);
};
// kutunun ve şişenin yolu, sonra eller
const kutuKare = t => {
  if (t > Z.aksam) { paket.visible = fiyonk.visible = sampuan.visible = false; return; }
  satici.updateMatrixWorld(true); surucu.updateMatrixWorld(true); musteri.updateMatrixWorld(true);
  // kutu: tezgâh · satıcının elleri · pencere · sepet · kuryenin elleri · kapıdaki masa
  const k1 = gec(t, Z.kaldir, Z.kaldir + .35), k2 = gec(t, Z.ver, Z.ver + .4), k3 = gec(t, Z.ver + .45, Z.kargo + .15), k4 = gec(t, Z.in, Z.in + .4), k5 = gec(t, Z.in + .5, Z.masa), P = paket.position;
  P.copy(TEZ); if (k1) P.lerp(yerel(satici, pC, 0, (1.0 - DY) / .76, .52), k1); if (k2) P.lerp(SEL, k2); if (k3) { P.lerp(kurye.localToWorld(pC.set(0, .6, .6)), k3); P.y += Math.sin(k3 * PI) * .1; } if (k4) { P.lerp(yerel(surucu, pC, 0, 1.0, .5), k4); P.y += Math.sin(k4 * PI) * .12; } if (k5) { P.lerp(MASA, k5); P.y += Math.sin(k5 * PI) * .12; }
  const ky = kurye.visible ? kurye.rotation.y : 0; paket.rotation.y = aci2(aci2(aci2(aci2(0, satici.rotation.y, k1), ky, k3), surucu.rotation.y, k4 * (1 - k5)), MYN, k5); paket.visible = t > 5; paket.updateMatrixWorld(true);
  const kp = gec(t, Z.kapak, Z.kapak + .45), ka = gec(t, Z.ackapak, Z.ackapak + .4); kapakG.rotation.z = 1.5 * ((1 - kp) + ka); kapakG.updateMatrixWorld(true);
  const co = gec(t, Z.coz, Z.coz + .35); serit.forEach((g, i) => { const b = gec(t, Z.kur + i * .16, Z.kur + .26 + i * .16) * (1 - co); g.visible = b > .01; g.scale.set(1, Math.max(.01, b), 1); });
  const fy = zip(t, Z.kur + .42, .35); fiyonk.visible = fy > .01 && co < .99; yerel(paket, fiyonk.position, 0, KH + .04, 0); fiyonk.position.y += co * .16; fiyonk.rotation.y = paket.rotation.y; fiyonk.scale.setScalar(Math.max(.01, fy * (1 - gec(co, .5, 1))));
  // şişe: raf · satıcının elleri · kutu · müşterinin elleri
  const s1 = gec(t, Z.tut, Z.tut + .3), s2 = gec(t, Z.kutuda - .55, Z.kutuda), s3 = gec(t, Z.cikar, Z.cikar + .5), B = sampuan.position; B.copy(RAF); if (s1) B.lerp(yerel(satici, pC, 0, (1.0 + .18 * gec(t, Z.don2 + .2, Z.don2 + .6) - DY) / .76, .54), s1);
  if (s2) { yerel(paket, pC, 0, .03, 0); const yu = gec(s2, .3, 1), yt = gec(s2, 0, .45); B.set(mix(B.x, pC.x, yt), mix(B.y, pC.y, yu), mix(B.z, pC.z, yt)); }
  if (s3) { yerel(musteri, pD, .27, 1.13, .42); B.set(mix(B.x, pD.x, gec(s3, .5, 1)), mix(B.y, pD.y, gec(s3, 0, .85)), mix(B.z, pD.z, gec(s3, .5, 1))); }
  sampuan.visible = t < Z.kapak + .42 || t > Z.ackapak; sampuan.rotation.y = t > 30 ? MYN + s3 * PI * 2 : aci2(0, satici.rotation.y, s1); sampuan.scale.setScalar(UR); sampuan.updateMatrixWorld(true);
  // satıcının elleri: tezgâh, şişe, kapak, kurdele, kutu, pencere
  if (t < 31) {
    const w1 = gec(t, Z.tut - .4, Z.tut), bir = gec(t, Z.kutuda - .1, Z.kutuda + .15), kk = gec(t, Z.kapak - .2, Z.kapak + .05) * (1 - gec(t, Z.kapak + .5, Z.kapak + .7)), kt = gec(t, Z.kapak + .5, Z.kapak + .75), son = gec(t, Z.ver + .42, Z.ver + .7), don = gec(t, Z.don1, Z.don1 + .25) * (1 - w1), c = Math.cos(satici.rotation.y), n = Math.sin(satici.rotation.y);
    const el = (s, o) => {
      o.set(SX0 + s * .17, .72, -4.74); if (w1) o.lerp(sampuan.localToWorld(pD.set(0, s1 < 1 ? .95 : .95 + .5 * s2, 0)).add(pB.set(c * s * .125, 0, -n * s * .125)), w1);
      if (bir) o.lerp(yerel(paket, pD, s * (KE / 2 + .03), KH * .75, -.06), bir); if (s < 0 && kk) o.lerp(kapakG.localToWorld(pD.set(KE * .8, .05, -.1)), kk);
      if (kt) { const u = tepe(ara(t, Z.kur + .1, Z.kur + .75)); o.lerp(yerel(paket, pD, s * mix(KE / 2 + .03, .09, u), mix(.15, KH + .07, u), -.05), kt); } return o;
    };
    eller(satici, (1 - don * .7) * (1 - son), el(-1, pA), el(1, pC));
  }
  // kuryenin elleri: gidon, pencere, sepet, masa, kapı, el sallama
  if (surucu.visible && t < Z.git + .05) {
    const gi = 1 - gec(t, Z.in, Z.in + .2), al = gec(t, Z.ver + .05, Z.ver + .42) * (1 - gec(t, Z.kargo + .1, Z.kargo + .35)), ku = gec(t, Z.in, Z.in + .25) * (1 - gec(t, Z.masa, Z.masa + .2)), vur = gec(t, Z.cal - .15, Z.cal + .05) * (1 - gec(t, Z.ac - .05, Z.ac + .15)), sal = gec(t, Z.ac + .3, Z.ac + .55) * (1 - gec(t, Z.git - .35, Z.git)), b = Math.max(al, ku);
    [0, 1].forEach(i => { const s = i ? 1 : -1; pA.set(s * .22, .97, .25).applyMatrix4(kurye.matrixWorld); let w = gi; if (b > 0) { pA.lerp(yerel(paket, pD, s * (KE / 2 + .02), .16, -.08), b); w = Math.max(gi, b); } if (!i && vur) { pA.copy(zilP); pA.z -= .02 + .1 * (1 - Math.abs(Math.sin(ara(t, Z.cal, Z.cal + .6) * PI * 3))); w = vur; } kolKoy(surucu, i, i ? 0 : -2.7 * sal, i ? .1 : -.12 - (.2 - .22 * Math.sin(t * 12)) * sal, pA, w); });
  }
  // müşterinin elleri: kurdele, kapak, şişe
  if (t > 30 && t > YCV) {
    const a = gec(t, YCV + .1, YCV + .45), kk = gec(t, Z.ackapak - .22, Z.ackapak) * (1 - gec(t, Z.ackapak + .42, Z.ackapak + .6)), fk = gec(t, Z.coz - .35, Z.coz - .02) * (1 - gec(t, Z.coz + .3, Z.coz + .5)), sb = gec(t, Z.cikar - .25, Z.cikar + .1), c = Math.cos(musteri.rotation.y), n = Math.sin(musteri.rotation.y);
    const el = (s, o) => { yerel(paket, o, s * (KE / 2 + .02), KH * .6, -.06); if (s < 0 && fk) { pD.copy(fiyonk.position).y += .04; o.lerp(pD, fk); } if (s < 0 && kk) o.lerp(kapakG.localToWorld(pD.set(KE * .8, 0, -KE / 2 - .04)), kk); if (sb) o.lerp(sampuan.localToWorld(pD.set(0, 1.0, 0)).add(pB.set(c * s * .125, 0, -n * s * .125)), sb); return o; };
    eller(musteri, a, el(-1, pA), el(1, pC)); for (let i = 0; i < 5; i++) { const q = i * 1.26 + .4; parla(i, B.x + Math.cos(q) * .28, B.y + .25 + Math.sin(q) * .28, B.z - .16, ara(t, Z.cikar + .45 + i * .12, Z.cikar + 1.15 + i * .12), .13); }
  }
};
const aksamKare = t => {
  const v = t > Z.aksam; AK.forEach(g => g.visible = v); giren.visible = t > YE.t0 - .2; eldeki.visible = poset.visible = v; if (oyuncu) oyuncu.g.visible = v;
  const bs = gec(t, Z.bas - .12, Z.bas) * (1 - gec(t, Z.bas + .25, Z.bas + .5)); dugT.scale.y = mix(1, .5, bs); dugM.emissiveIntensity = .25 + 1.6 * gec(t, Z.bas, Z.bas + .1) * (1 - gec(t, Z.bas + .9, Z.bas + 1.6)); if (!v) return;
  const uz = gec(t, Z.bas - .85, Z.bas - .25) * (1 - gec(t, Z.bas + .5, Z.bas + 1.1)); tokD.set(DUG.x, DUG.y + .105 + .07 * (1 - gec(t, Z.bas - .3, Z.bas - .05)) - .035 * bs, DUG.z); oyuncu?.poz(t, uz, -.25 * uz - .5 * gec(t, Z.bas + .9, Z.bas + 1.5) * (1 - gec(t, 45.8, 46.8)));
  // müşteriler alışverişe devam eder
  const n = (f, a) => .5 + .5 * Math.sin(t * f + a); AK.forEach(g => g.updateMatrixWorld(true));
  { const u = AK[0].userData, k = yum(kis(n(1.1, 0) * 1.6 - .3)); kolKoy(AK[0], 0, 0, -.12, pA.set(1.56, 1.2, -4.22), k); kolKoy(AK[0], 1, -.1, .12); u.bas.rotation.set(-.05 + .1 * n(.8, 2), .35 - .5 * n(.7, 1), 0); }
  { const u = AK[1].userData; kolKoy(AK[1], 0, 0, -.12, pA.set(3.32, .76, -4.42), 1); kolKoy(AK[1], 1, 0, .12, pA.set(3.0, .86 + .1 * n(1.3, 0), -4.5), .9); u.bas.rotation.set(.12, .12 * Math.sin(t * .9), 0); }
  { const g = AK[2], u = g.userData, e = eldeki; yerel(g, e.position, .02, 1.02 + .05 * n(.9, 0), .46); e.scale.setScalar(.17); e.rotation.y = .35 + .9 * Math.sin(t * .8); [0, 1].forEach(i => { const s = i ? 1 : -1; yerel(g, pA, .02 + s * .12, 1.2 + .05 * n(.9, 0), .46); kolKoy(g, i, 0, s * .12, pA, 1); }); u.bas.rotation.set(.28, .1 * Math.sin(t * .8), 0); }
  satici.updateMatrixWorld(true); eller(satici, 1, pA.set(2.94, .84, -4.66), pC.set(3.25, .84 + .03 * n(2, 0), -4.66));
  if (giren.visible) { if (t < YE.TT[YE.N] + .4) yuruKisi(giren, YE, t); else ayakta(giren, 4.75, -4.0, DY, YES); giren.userData.bas.rotation.y = -.3 * gec(t, 46, 46.8); }
};

// ================= KAMERA =================
// [saniye, kameranın yeri, baktığı yer, dikey görüş açısı]; aradan yumuşak eğri geçer
const YATAY = [
  // sabah: vitrin · yükselip doğuya dönerek, mahallenin üstünden müşterinin penceresine
  [0,    1.5, 1.25, -.2,    2.9, 1.15, -3.0,   46],
  [2.6,  1.8, 1.5, .1,      3.2, 1.4, -2.8,    47],
  [3.2,  2.8, 2.9, 1.0, 3.6, 2.2, -2.7,    47],
  [4.1, 4.2, 3.8, 0.9, 8.21, 2.00, -3.56, 48],
  [4.9, 6.3, 4.4, 2.8, 12.17, 2.60, 1.55, 48],
  [5.7, 7.0, 4.1, 5.9, 12.09, 2.42, 9.08, 48],
  [6.5, 6.0, 2.9, 9.0, 7.65, 1.10, 14.77, 48],
  [7.3,  5.0, 2.0, 10.6,   5.35, 1.1, 13.9,   45],
  [8.8,  4.92, 1.47, 13.45, 5.75, 1.0, 13.86,  44],
  [12.65, 4.92, 1.46, 13.47, 5.75, 1.0, 13.86, 44],
  [13.5, 5.0, 1.5, 13.3, 10.82, 1.74, 11.85, 47],
  [14.35, 7.1, 2.7, 11.8, 9.05, 3.30, 6.13, 47],
  [15.15, 10.2, 4.0, 9.5, 9.89, 3.88, 3.51, 47],
  [15.95, 11.4, 4.6, 4.0, 7.71, 3.40, -0.73, 47],
  [16.7, 9.4, 3.4, 0.4, 5.08, 2.02, -3.77, 47],
  [17.4, 5.7, 1.9, -0.6, 4.15, 1.30, -6.40, 47],
  // ışığın peşinden, yolun üstünden dükkâna; kapıdan panele
  [18.3, 5.05, 1.5, -2.7,   4.85, 1.45, -5.7,  44],
  [19.5, 4.95, 1.5, -3.1,   4.6, 1.4, -5.7,    43],
  // hazırlık · pencereden teslim
  [20.7, 4.5, 1.55, -2.92,  4.08, 1.3, -5,     46],
  [23.8, 4.3, 1.55, -2.92,  4.02, 1.26, -4.8,  46],
  [25.6, 3.75, 1.6, -3.0,   4.8, 1.2, -5.1,    47],
  [27.15, 3.75, 1.58, -3.15, 5.2, 1.15, -5.0,  46],
  [28.0, 5.6, 1.5, -3.53, 11.59, 1.08, -3.95, 47],
  [28.6, 6.45, 1.5, -3.45, 11.80, 0.90, -0.73, 47],
  [29.25, 7.0, 2.0, -2.2, 9.54, 1.10, 3.24, 47],
  // yan pencerenin ortasından çıkar, kuryenin peşinden eve
  [30.0, 7.25, 2.3, -1.0,   7.3, .7, 5.4,      48],
  [31.0, 6.9, 3.1, 5.6,     3.9, .75, 10.0,    48],
  [31.9, 6.0, 2.2, 9.1,     3.3, .9, 12,       45],
  [32.8, 5.55, 1.75, 10.1,  3.75, .92, 12.6,   42],
  [36.4, 5.3, 1.7, 10.3,    3.72, .98, 12.7,   39],
  [37.55, 5.2, 1.68, 10.4,   3.68, 1.02, 12.75, 38],
  [38.4, 3.0, 2.6, 8.8, -2.95, 1.10, 8.02, 47],
  [39.2, -1.0, 2.7, 5.4, -3.15, 1.74, -0.20, 47],
  [39.85, -1.2, 2.4, 1.8, 0.85, 1.62, -3.84, 47],
  [40.35, 1.0, 2.0, 0.1, 4.09, 1.34, -5.04, 47],
  // akşam: parkın üstünden dükkâna · Fatih · yenilenen vitrin
  [40.7, 3.6, 1.75, -.4,    4.9, 1.25, -4.6,   45],
  [41.25, 4.98, 1.5, -1.9,  5.2, 1.15, -5,     42],
  [41.75, 5.0, 1.5, -1.8,   5.1, 1.15, -5,     43],
  [43.0, 4.1, 1.55, .55,    3.65, 1.3, -3,     51],
  [45.4, 4.0, 1.55, .85,    3.6, 1.32, -3,     52],
  [48,   3.98, 1.55, .88,   3.6, 1.32, -3,     52]];
const DIKEY = [
  [0,    .9, 1.3, .2,       2.7, 1.2, -3.0,    58],
  [2.6,  1.1, 1.6, .5,      3.0, 1.5, -2.8,    60],
  [3.2,  2.1, 3.0, .6,      3.4, 2.2, -2.7,    62],
  [4.1, 4.2, 3.8, 0.9, 8.21, 2.00, -3.56, 60],
  [4.9, 6.3, 4.4, 2.8, 12.30, 2.60, 2.59, 60],
  [5.7, 7.0, 4.1, 5.9, 10.86, 2.30, 10.50, 60],
  [6.4, 6.0, 3.0, 8.8, 6.00, 1.32, 14.80, 60],
  [7.3,  4.9, 2.05, 10.4,  5.35, 1.1, 13.9,   57],
  [8.8,  4.82, 1.5, 13.35,  5.75, 1.0, 13.92,  56],
  [12.75, 4.82, 1.49, 13.37, 5.75, 1.0, 13.92, 56],
  [13.5, 5.0, 1.5, 13.3, 10.97, 1.62, 12.67, 60],
  [14.35, 7.1, 2.7, 11.8, 9.92, 3.30, 6.50, 60],
  [15.15, 10.2, 4.0, 9.5, 10.41, 3.88, 3.50, 60],
  [15.95, 11.4, 4.6, 4.0, 7.71, 3.40, -0.73, 60],
  [16.7, 9.4, 3.4, 0.4, 5.08, 2.02, -3.77, 60],
  [17.4, 5.7, 1.9, -0.6, 3.55, 1.30, -6.20, 60],
  [18.3, 4.95, 1.55, -2.55, 4.45, 1.6, -5.3,   60],
  [19.5, 4.65, 1.55, -2.9,  4.28, 1.55, -5.3,  62],
  [20.7, 4.05, 1.6, -2.85,  4.05, 1.32, -5,    68],
  [23.8, 3.95, 1.6, -2.85,  4.05, 1.3, -5,     68],
  [25.4, 2.6, 1.65, -2.92,  4.6, 1.35, -5.1,   72],
  [27.1, 2.5, 1.65, -2.95,  4.65, 1.35, -5.1,  72],
  [28.0, 5.6, 1.5, -3.53, 11.47, 1.08, -4.78, 60],
  [28.6, 6.45, 1.5, -3.45, 11.80, 0.90, -0.73, 60],
  [29.25, 7.0, 2.0, -2.2, 9.54, 1.10, 3.24, 60],
  [30.0, 7.25, 2.5, -1.0,   7.3, .7, 5.4,      60],
  [31.0, 6.9, 3.3, 5.4,     3.9, .75, 10.0,    60],
  [31.9, 6.1, 2.4, 8.7,     3.3, .9, 12,       58],
  [32.8, 5.8, 1.9, 9.5,     3.7, .95, 12.6,    55],
  [36.4, 5.5, 1.8, 9.8,     3.75, 1.0, 12.7,   50],
  [37.55, 5.4, 1.78, 9.9,    3.72, 1.02, 12.75, 49],
  [38.4, 3.0, 2.6, 8.8, -2.95, 1.10, 8.02, 60],
  [39.2, -1.0, 2.7, 5.4, -3.15, 1.74, -0.20, 60],
  [39.85, -1.2, 2.4, 1.8, 0.85, 1.62, -3.84, 60],
  [40.35, 1.0, 2.0, 0.1, 4.09, 1.34, -5.04, 60],
  [40.7, 3.5, 1.75, -.3,    4.9, 1.25, -4.6,   58],
  [41.25, 4.95, 1.5, -1.75, 5.25, 1.12, -5,    56],
  [41.75, 4.95, 1.5, -1.65, 5.15, 1.12, -5,    57],
  [43.0, 2.4, 1.7, .5,      3.1, 1.3, -3,      68],
  [45.4, -.3, 1.75, .85,    3.1, 1.3, -2.8,    68],
  [48,   -.4, 1.75, .9,     3.1, 1.3, -2.8,    68]];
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
  for (const [d, w] of AG) { const u = kis(s + d, 0, SAHNE), [x, y, z, a, b, c, g] = [1, 2, 3, 4, 5, 6, 7].map(j => egri(u, j)); kYer.addScaledVector(kGec.set(x, y, z), w); kYon.addScaledVector(kGec.set(a - x, b - y, c - z).normalize(), w); f += g * w; top += w; }
  cam.position.copy(kYer.divideScalar(top)); kYon.normalize(); const iw = (.8 - .45 * gec(s, 14.3, 15.2)) * gec(s, 12.4, 13.95) * (1 - gec(s, 16.2, 17.5)); if (iw) kYon.lerp(UCUS.getPointAt(ucusU(s - .05), kGec).sub(cam.position).normalize(), iw);   // sipariş ışığı kadrajdan çıkmasın
  cam.lookAt(kGec.copy(cam.position).add(kYon)); cam.fov = f / top;
};

// iki büyük dönüşte zaman yarımşar saniye uzar: kamera da sahne de birlikte yavaşlar. Film saniyesi -> sahne saniyesi
const ic = s => s - .5 * gec(s, 12.85, 14.8) - .5 * gec(s, 37.9, 40.2);

// ================= HER KARE =================
const SURE = 49, SAHNE = 48, YAZI = [[1.6, 4.5, 'Leyla Pektaş'], [8.4, 12.9, 'Ürünü evinden seçiyor.'], [15.4, 19.4, 'Sipariş panele düşüyor.'], [21.2, 25.6, 'Seçtiği ürün hazırlanıyor.'], [28.4, 31.9, 'Paket yola çıkıyor.'], [44.4, 99, 'Dükkân açıkken yenilendi.']];
const kare = t => {
  const l = isikKur(t); lm.emissiveIntensity = 5 * l;
  surdur(taksi, TAKSI + t * .036); vapur.position.set(mix(26, 34, t / 14.3), Math.sin(t) * .05, -30); vapur.rotation.set(0, PI / 2, Math.sin(t * .8) * .015);
  marti.forEach(o => { const a = t * .2 + o.f; o.g.position.set(Math.cos(a) * o.q, o.h * .8 + Math.sin(t + o.f) * .3, Math.sin(a) * o.q); o.g.rotation.y = PI - a; const k = Math.sin(t * 6 + o.f * 3) * .45; o.kn[0].rotation.z = k; o.kn[1].rotation.z = -k; });
  kopuk.forEach((o, i) => { const k = (t * .16 + i * .5) % 1; o.scale.setScalar(.97 + k * .09); o.material.opacity = Math.sin(k * PI) * .45; });
  bulut.forEach((g, i) => g.position.z = [-70, 60, -150, -230, -250][i] + t * .5);
  dukkanKare(t); saticiKare(t); kuryeKare(t); musteriKare(t); kutuKare(t); aksamKare(t);
};

// ================= OYNATICI =================
// Yavaş cihazda kademe kademe iner, geri çıkmaz: [piksel oranı tavanı, gölge dokusu, kaç karede bir gölge]
const KADEME = [[1.75, 2048, 1], [1.4, 2048, 2], [1.15, 1024, 3], [.9, 1024, 6], [.7, 512, 20]], q = new URLSearchParams(location.search), sabit = q.get('kalite') === 'sabit';
const $ = s => document.querySelector(s), kutu = $('.film'), cubuk = $('#cubuk'), dugme = $('#oynat'), yazi = $('.altyazi'), az = matchMedia('(prefers-reduced-motion: reduce)').matches;
let t = 0, sonMs = 0, oynuyor = false, W = 1, H = 1, kd = 0, n = 0, top = 0, say = 0, onceki = 0, dur1 = false, gor = -1;
const adimlar = (Y, p, g) => Array.from({ length: Y.N }, (_, i) => [Y.an(Math.max(0, i + .54)), 'adim', p + (i & 1 ? .05 : -.05), g]);
const ses = sesli($('#ses'), [[Z.isik, 'dugme', .2, .45], [Z.tente, 'tente', .1, .4], [Z.isik + .5, 'pirilti', .2, .18], [8.8, 'dokun', 0, .16], [Z.sec, 'dokun', 0, .35], [Z.al, 'dokun', 0, .35], [Z.ode, 'dokun', 0, .35], [Z.ode + .25, 'siparis', 0, .4], [Z.ucus, 'ucus', 0, .3, Z.var - Z.ucus], [Z.var, 'siparis', .1, .45], [Z.var + .05, 'pirilti', .1, .14],
  [Z.tut, 'dokun', .05, .18], [Z.kutuda, 'kutu', 0, .4], [Z.kapak + .42, 'kutu', 0, .5], [Z.kur, 'kurdele', 0, .45], ...adimlar(YS, .15, .25), [24.4, 'motor', .4, .16, 1.7], [Z.ver + .6, 'kutu', .3, .35], [Z.kargo, 'siparis', 0, .4], [Z.yol, 'motor', .25, .26, Z.vardi - Z.yol],
  [Z.in + .46, 'adim', .1, .5], [Z.masa, 'kutu', -.1, .4], ...[0, .2, .4].map(d => [Z.cal + .1 + d, 'tik', .1, .55]), [Z.ac, 'kapiAc', 0, .4], ...adimlar(YC, 0, .3), ...adimlar(YG, .2, .3), [Z.coz, 'kurdele', -.05, .4], [Z.ackapak + .1, 'kutu', -.05, .35], [Z.cikar + .35, 'sevinc', 0, .35],
  [Z.bas, 'dugme', .1, .6], [Z.yeni, 'tente', .1, .35], ...[0, 1, 2, 3, 4].map(i => [Z.yeni + .4 + i * .2, 'pat', -.3 + i * .12, .34]), [Z.yeni + 1.4, 'pirilti', 0, .24], ...adimlar(YE, .3, .25)], SAHNE);
const ciz = () => {
  const s = ic(t); kameraKoy(s); cam.aspect = W / H; cam.setViewOffset(W, H, 0, H * .05, W, H); kubbe.position.copy(cam.position);
  kare(s); ses.kare(s, oynuyor); if (!oynuyor || n++ % KADEME[kd][2] === 0) r.shadowMap.needsUpdate = true; r.render(sc, cam);
  const g = kutu.classList.contains('basladi') ? YAZI.findIndex(y => s >= y[0] && s < y[1]) : -1; if (g !== gor) { gor = g; yazi.classList.remove('gor'); if (g >= 0) { void yazi.offsetWidth; yazi.textContent = YAZI[g][2]; yazi.classList.add('gor'); } }
  cubuk.value = t; cubuk.style.setProperty('--d', t / SURE * 100 + '%');
};
const boy = () => { W = kutu.clientWidth || 1; H = kutu.clientHeight || 1; KAM = W / H < 1 ? DIKEY : YATAY; panelKoy(W / H < 1 && ic(t) < Z.aksam); r.setPixelRatio(Math.min(devicePixelRatio || 1, W < 800 ? 1.6 : 1.75, KADEME[kd][0])); r.setSize(W, H, false); ciz(); };
const in1 = () => { kd++; const g = KADEME[kd][1]; if (gunes.shadow.mapSize.x !== g) { gunes.shadow.mapSize.set(g, g); gunes.shadow.map?.dispose(); gunes.shadow.map = null; n = 0; } boy(); };
const olc = d => {   // 30 karelik ortalama; inmek işe yaramıyorsa (ekran zaten 30 karede kilitliyse) daha fazla inme
  if (sabit || dur1 || kd >= KADEME.length - 1) return; if (d > 900) { top = say = 0; return; }   // pencere arkada kalmış, cihaz yavaş değil
  top += Math.min(d, 250); if (++say < 30 && top < 1500) return; const o = top / say; top = say = 0;
  if (o < 21) { onceki = 0; return; } if (onceki && o > onceki * .93 && o < 36) { dur1 = true; return; } onceki = o; in1(); say = -3; top = 0;
};
const don = ms => { if (!oynuyor) return; const d = ms - sonMs; sonMs = ms; t = Math.min(SURE, t + Math.min(.1, d / 1000)); ciz(); if (say < 0) say++; else olc(d); if (t >= SURE) { dur(); kutu.classList.add('bitti'); } else requestAnimationFrame(don); };
const bas = () => { if (t >= SURE) t = 0; oynuyor = true; kutu.classList.add('basladi', 'oynuyor'); kutu.classList.remove('bitti'); dugme.setAttribute('aria-label', 'Durdur'); sonMs = performance.now(); say = -3; top = 0; requestAnimationFrame(don); };
const dur = () => { oynuyor = false; ses.kare(ic(t), false); kutu.classList.remove('oynuyor'); dugme.setAttribute('aria-label', 'Oynat'); };
const degis = () => oynuyor ? dur() : bas();
dugme.onclick = degis; $('#sahne').onclick = degis; $('#basla').onclick = () => { bas(); dugme.focus({ preventScroll: true }); }; $('#bastan').onclick = () => { t = 0; bas(); };
addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('button,a')) { e.preventDefault(); degis(); } });
cubuk.max = SURE; const git = s => { t = kis(s, 0, SURE); kutu.classList.add('basladi'); kutu.classList.toggle('bitti', t >= SURE); ciz(); }; cubuk.oninput = () => git(+cubuk.value);
document.addEventListener('visibilitychange', () => document.hidden && dur());
// film başlamadan her sahne bir kez perde arkasında çizilir: malzemeler derlenir, dokular yüklenir, oynarken ilk kullanım takılmaz
const isit = l => { if (oynuyor) return; const s = t; for (const a of l) { t = a; ciz(); } t = s; ciz(); };
boy(); isit([3, 12, 16.5, 18.5, 23.6, 27.3, 32, 36.9, 44]); new ResizeObserver(boy).observe(kutu); kutu.classList.add('hazir');
const modelHazir = modelSoz.then(F => { const o = F ? yeniOyna(F) : sadeOyna(); if (t > Z.aksam && oynuyor) return; oyuncuKoy(o); isit([41, 43.5, 46]); });
window.FILM = { ic, UCUS, ucusU, git, r, sc, cam, T, kademe: () => kd, hazir: modelHazir, oyuncu: () => oyuncu, SURE, Z, YSV, YCV, YE1: YE.TT[YE.N], YG1: YG.TT[YG.N], taksi, kurye, surucu, satici, musteri, paket, sampuan, giren, AK, YS, YC, YG, YE, tokD };
if (q.has('t')) modelHazir.then(() => git(+q.get('t') || 0)); else if (location.hash === '#oynat' && !az) Promise.race([modelHazir, new Promise(c => setTimeout(c, 4000))]).then(() => oynuyor || bas());
