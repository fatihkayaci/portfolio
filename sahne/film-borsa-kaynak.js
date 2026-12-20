// "Borsa Panel": lotlar kurumlar arasında durmadan el değiştirir, elle izlenemez; panel dünü bugünün yanına koyar, payı değişen kurum öne çıkar, ~42 sn. Öğlen başlar, akşamüstü biter.
// Mahalle, gökyüzü, sade insanlar ve oynatıcı film-teknik-kaynak.js'ten kopyalandı; bina, salon, küpler, panel ve kamera bu filme özel. Derleme: sh film-borsa-derle.sh
import { T, kis, ara, mix, yum, gec, rastgele, std, ekle as oekle, grup as ogrup, sekil, blok, kup, sil, kure, torna, doku, insan, birlestir, kur } from './ortak.js';
import { sesli } from './film-borsa-ses.js';
import { fatihYukle, yolKur, BOY } from './fatih-yuru.js';

const FATIH_MODEL = 'fatih.bin?v=1';   // yüklenemezse yerine sade bir insan oynar
const modelSoz = fatihYukle(new URL(FATIH_MODEL, import.meta.url)).catch(h => { console.warn('Fatih modeli yüklenemedi, sade insan oynuyor', h); return null; });

await Promise.all(['900 40px Archivo', '700 40px Fr', 'italic 600 40px Fr', '700 40px Dm', '600 40px Dm'].map(f => document.fonts.load(f, 'Aaşğı1'))).catch(() => {});   // dokular ilk çizimde doğru yazı tipini bulsun
const S = kur(), { sc, r, cam } = S, R = rastgele(5), PI = Math.PI;
cam.near = .1; cam.far = 900;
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
  isikli.push([m, .04, gece]); const o = ekle(new T.PlaneGeometry(w, h), m, p, x, y, z); o.rotation.y = ry; o.castShadow = false; return o;
};
const camM = (renk = '#ffcf87', g = 1.5, gunduz = '#5f8fa3') => { const m = new T.MeshStandardMaterial({ color: gunduz, roughness: .18, envMapIntensity: 1.6, emissive: renk, emissiveIntensity: 0 }); isikli.push([m, 0, g]); return m; };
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
  pencere(g, 1.15, 1.1, -1.5, .92, on + .08, 0, sari, camM('#8fb4ff', 1.5, '#5f8fa3')); pencere(g, 1.15, 1.1, 1.5, .92, on + .08, 0, sari, camM('#ff9c5c', 1.5));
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
// ---- Leyla Pektaş: gece dışarıdan görünür, vitrini ışık gelince yanar
const LCV = '#22315a', KRM = '#fff4ec', ALT = '#e4b765', PEM = '#e88fa0', altinO = { metalness: .5, roughness: .3 };
const K3 = (x0, x1, y0, y1, z0, z1, c, p = D) => kup(p, Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0), c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
{
  const pe = '#edc9bd', f = -2.6;
  K3(1.05, 6.2, .1, 2.42, -6.1, f, pe); blok(D, 5.15, 1.92, 3.5, pe, 3.625, 2.48, -4.35, .1); blok(D, 5.35, .18, 3.7, KRM, 3.625, 4.38, -4.35, .12); blok(D, 5.27, .12, 3.62, KRM, 3.625, 2.42, -4.35, .1);
  pano(D, 3.7, .8, (x, w, h) => { x.fillStyle = pe; x.fillRect(0, 0, w, h); yz(x, 'Leyla Pektaş', w / 2, h * .7, `italic 600 ${h * .74}px Fr`, LCV); }, 3.5, 3.08, f + .012, 0, .9);
  [1.9, 3.6, 5.3].forEach(x => pencere(D, .75, .56, x, 3.9, f, 0, KRM)); [-3.3, -5.2].forEach(z => pencere(D, .75, .62, 6.2, 3.45, z, 1, KRM)); pencere(D, 1.1, .95, 6.2, 1.44, -3.55, 1, LCV);
  K3(1.32, 4.28, .36, 2.08, f, f + .07, LCV); K3(1.4, 4.2, .44, 2, f + .05, f + .09, camM('#ffcf9a', 1.2, '#a9cbd2')); K3(1.28, 4.32, .32, .42, f, f + .2, KRM);
  K3(4.53, 5.82, .1, 2.08, f, f + .07, LCV); K3(4.62, 5.73, .16, 2, f + .05, f + .08, '#3a4c82'); K3(5.5, 5.56, .9, 1.25, f + .08, f + .13, ALT); blok(D, 1.3, .07, .34, KRM, 5.175, .08, f + .14, .03);
  tente(D, 4.9, .62, KRM, LCV, 3.6, 2.44, f);
}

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
// ---- Fatih'in evi: gecenin yanan tek ışığı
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
  pencere(g, 1.6, 1.05, -1.15, 1.18, on, 0, '#fff', Object.assign(camM('#ff9a3d', .95, '#7fb0bb'), { roughness: 1 })); kup(g, .74, .46, .05, camM('#6fb0ff', 1.1, '#24392f'), -.98, 1.02, on + .1);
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
{ const c = camM('#ffcf87', .9, '#9fc6d6'); [-1, 1].forEach(s => { kup(D, .55, 1.42, .03, c, -3.1 + s * .275, .86, -1.47); kup(D, .03, .5, .05, '#f7f2e6', -3.1 + s * .075, .87, -1.445); }); }

// ================= BORSA ADASI VE ŞANTİYE =================
// Ön duvarda üç açıklık: solda pencere (arkasında panele bakan kişi), ortada kapı, sağda filmin sonunda cephe parçası takılan boşluk. Üst kat yarım.
const BX = 16, BZ = -3.9, SAGX = 1.43, SAGY = 1.165, BN = grup(D, BX, 0, BZ), U = 2.85; {
  const X = 15.2, Z = -3.6, is2 = '#d9a441', gv = '#3565c4', ac = '#f1f4fb', ham = '#c9c6be', g = BN, k = (...a) => K3(...a, g);
  const s2 = duz(sekil(10.2, 9.6, 3.4), '#2a8f8e', -.925); s2.position.x = X; s2.position.z = Z; s2.material = sig.material;
  blok(D, 7.6, .5, 7, '#c9a877', X, -1, Z, 2); blok(D, 7.2, .62, 6.6, '#d9b98a', X, -.62, Z, 1.9);
  for (let i = 0; i < 6; i++) blok(D, .3, .09, 1.2, i % 2 ? '#b98552' : '#a9794e', mix(9.8, 11.7, i / 5), -.03, Z, .03);
  blok(g, 5, .12, 3.3, '#cdd5e6', 0, 0, -1.3, .06); blok(g, 1.5, .06, .8, '#dfe4ee', 0, 0, .65, .05);
  // ön duvar, açıklıkların çevresi
  k(-2.3, -2.02, .12, 2.2, -.16, 0, gv); k(-.8, -.52, .12, 2.2, -.16, 0, gv); k(.52, .88, .12, 2.2, -.16, 0, gv); k(1.98, 2.3, .12, 2.2, -.16, 0, gv);
  k(-2.02, -.8, .12, .56, -.16, 0, gv); k(-2.02, -.8, 1.78, 2.2, -.16, 0, gv); k(.88, 1.98, .12, .54, -.16, 0, '#b8634a'); k(.88, 1.98, 1.79, 2.2, -.16, 0, gv); k(-.52, .52, 1.92, 2.2, -.16, 0, gv);
  k(-2.3, -2.16, .12, 2.2, -2.8, -.16, gv); k(2.16, 2.3, .12, 2.2, -2.8, -.16, gv); k(-2.3, 2.3, .12, 2.2, -2.8, -2.66, gv);
  // içerisi: üç oda, sıcak ışık
  k(-2.16, 2.16, .12, 2.2, -1.62, -1.6, IC); k(-2.16, -2.14, .12, 2.2, -1.6, -.16, IC); k(2.14, 2.16, .12, 2.2, -1.6, -.16, IC); [-.68, .66].forEach(x => k(x, x + .02, .12, 2.2, -1.6, -.16, IC)); k(-2.16, 2.16, 2.18, 2.2, -1.6, -.16, IC); k(-2.16, 2.16, .12, .126, -1.6, -.02, '#c9a27a');
  // pencere ve kapı çerçeveleri
  const cerc = (a, b, c, d, r = ac) => { k(a - .07, a + .01, c, d, -.18, .05, r); k(b - .01, b + .07, c, d, -.18, .05, r); k(a - .07, b + .07, d - .01, d + .07, -.18, .05, r); }; cerc(-2.02, -.8, .56, 1.78); k(-2.12, -.7, .48, .57, -.18, .1, ac); cerc(-.52, .52, .12, 1.92); k(-.6, .6, 1.98, 2.06, -.1, .26, '#F2A900');
  // duvara bitişik sütunlar; sağdaki daha boyanmadı
  [-2.18, -.66, .7, 2.14].forEach((x, i) => { const c = i > 2 ? ham : ac; blok(g, .3, .12, .22, c, x, .12, .08, .03); sil(g, .095, .11, 1.86, c, x, .24, .05, 18); blok(g, .3, .12, .22, c, x, 2.08, .08, .03); });
  blok(g, 4.86, .65, 3.1, ac, 0, 2.2, -1.36, .07); blok(g, 5.0, .08, 3.24, ac, 0, 2.8, -1.36, .03);
  pano(g, 3.4, .46, (x, w, h) => { x.fillStyle = ac; x.fillRect(0, 0, w, h); yz(x, 'BORSA PANEL', w / 2, h * .78, `900 ${h * .76}px Archivo`, '#1f3f8a'); }, 0, 2.5, .2, 0, .8);
  // yarım üst kat: solu duvar, sağı tuğla ve kolon
  k(-2.15, -.35, U, 4.05, -2.5, -.3, gv); pencere(g, .55, .6, -1.7, 3.45, -.28, 0, ac); pencere(g, .55, .6, -.8, 3.45, -.28, 0, ac); blok(g, 1.95, .12, 2.35, ac, -1.25, 4.05, -1.4, .04);
  for (let j = 0; j < 5; j++) { const n = 4 - Math.floor(j * .8); for (let i = 0; i < n; i++) kup(g, .24, .17, .2, (i + j) % 2 ? '#d9694a' : '#c85c3f', -.2 + i * .26 + (j % 2) * .04, U + .12 + j * .19, -.4); }
  [[.95, -.4], [2.05, -.4], [2.05, -2.4], [.95, -2.4]].forEach(([x, z]) => { blok(g, .18, 1.0, .18, ham, x, U, z, .02); [-.05, .05].forEach(a => sil(g, .012, .012, .3, '#8a6f55', x + a, U + 1, z, 6)); });
  // iskele: üst katın önünde ve sağ yanda
  for (const x of [-.3, .75, 1.8]) for (const z of [-.02, .28]) sil(g, .026, .026, 1.75, is2, x, U, z, 6); blok(g, 2.3, .05, .4, '#b98552', .75, U + .5, .13, .02); kup(g, 2.15, .03, .03, is2, .75, U + 1.05, .29); kup(g, 2.15, .03, .03, is2, .75, U + 1.65, .29);
  for (const z of [-.5, -1.5]) for (const x of [2.48, 2.78]) sil(g, .026, .026, 4.2, is2, x, 0, z, 6); for (const y of [1.2, 2.5]) blok(g, .4, .05, 1.2, '#b98552', 2.63, y, -1.0, .02); kup(g, .03, 1.55, .03, is2, 2.79, 1.9, -1).rotation.x = .7;
  const usta = grup(g, .25, U + .55, .13); sil(usta, .12, .16, .46, '#e2604a', 0, .14, 0, 12); kure(usta, .13, '#e7b48e', 0, .74, 0); ekle(new T.SphereGeometry(.16, 16, 8, 0, PI * 2, 0, PI / 2), std(sari), usta, 0, .77, 0); sil(usta, .19, .19, .03, sari, 0, .76, .02, 16); [-.07, .07].forEach(x => sil(usta, .045, .045, .18, '#2b3148', x, 0, 0, 6));
  // avlu: tuğla yığını, kalaslar; önü açık
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4 - j; i++) kup(D, .26, .14, .4, (i + j) % 2 ? '#d9694a' : '#c85c3f', 13.0 + i * .28 + j * .14, .07 + j * .15, -4.55); for (let i = 0; i < 4; i++) blok(D, 1.5, .06, .16, i % 2 ? '#b98552' : '#c99a66', 17.3, .02 + (i >> 1) * .065, -.95 + (i % 2) * .19, .01);
  // vincin ayağı ve direği
  const v = grup(D, 12.75, 0, -5.9); blok(v, 1, .3, 1, '#a9a498', 0, 0, 0, .08); for (let i = 0; i < 4; i++) kup(v, .06, 6.6, .06, sari, i & 1 ? .2 : -.2, 3.5, i & 2 ? .2 : -.2);
  for (let i = 0; i < 12; i++) { const y = .55 + i * .53, a = i % 2 ? .65 : -.65; kup(v, .04, .66, .04, sari, 0, y, .2).rotation.z = a; kup(v, .04, .66, .04, sari, .2, y, 0).rotation.x = a; }
}
birlestir(D); [taksi, vapur].forEach(g => birlestir(g));
// kımıldayan şantiye parçaları: vincin kolu, halatı, indirdiği duvar, sonda takılan cephe parçası
const VKOL = ogrup(sc, 12.75, 6.8, -5.9), HALX = 3.98, halat = kup(sc, .03, 1, .03, '#333'), kanca = blok(sc, .18, .16, .18, '#2b3148', 0, 0, 0, .04), yuk = ogrup(sc); {
  const b = VKOL; blok(b, .6, .56, .6, sari, 0, -.1, 0, .08); kup(b, 5.6, .1, .1, sari, 1.7, .58, 0); kup(b, 4.4, .06, .06, sari, 1.6, .88, 0); for (let i = 0; i < 11; i++) kup(b, .04, .4, .04, sari, -.4 + i * .4, .73, 0).rotation.z = i % 2 ? .6 : -.6; blok(b, .6, .5, .5, '#8f8a80', -.85, .12, 0, .06); kup(b, .05, .5, .05, '#333', HALX, .32, 0); birlestir(b);
  kup(yuk, 1.0, .95, .18, '#3565c4', 0, .475, 0); kup(yuk, .52, .5, .2, '#f1f4fb', 0, .5, 0); kup(yuk, .42, .4, .22, '#9fc6d6', 0, .5, 0); kup(yuk, 1.0, .07, .22, '#f1f4fb', 0, .98, 0); birlestir(yuk);
}
const camP = new T.MeshStandardMaterial({ color: '#bfe2ea', roughness: .1, emissive: '#ffcf87', emissiveIntensity: 0, transparent: true, opacity: .42, depthWrite: false }), parca = ogrup(sc); { const w = 1.08, h = 1.22, c = '#f1f4fb'; [[-w / 2, -w / 2 + .09, -h / 2, h / 2], [w / 2 - .09, w / 2, -h / 2, h / 2], [-w / 2, w / 2, -h / 2, -h / 2 + .1], [-w / 2, w / 2, h / 2 - .1, h / 2], [-.025, .025, -h / 2, h / 2]].forEach(a => K3(...a, -.05, .05, c, parca)); birlestir(parca); kup(parca, w - .1, h - .12, .02, camP).castShadow = false; }
// kapıdan görünen: salonun kendisi. Açılışta bir kez dokuya çizilir; kamera ona yaklaşınca aynı kareyle içeri geçilir
const KAPW = 1.32, KAPH = 2.06, kapiR = [0, 1].map(() => new T.WebGLRenderTarget(720, 1124, { type: T.HalfFloatType, samples: 4 })), kapiM = new T.MeshBasicMaterial({ map: kapiR[0].texture, fog: false }), kapiIc = new T.Mesh(new T.PlaneGeometry(KAPW, KAPH), kapiM); kapiIc.position.set(BX - .01, .126 + KAPH / 2, BZ - 1.59); sc.add(kapiIc);
const sehpa = [-.34, .34].map(x => { const g = ogrup(sc, BX + SAGX + x, 0, BZ + .7); [-1, 1].forEach(s => { kup(g, .05, .37, .05, '#a9794e', 0, .18, s * .11).rotation.x = s * -.32; }); kup(g, .07, .05, .34, '#b98552', 0, .345, 0); birlestir(g); return g; });

// ================= GÖKYÜZÜ VE IŞIK =================
// GD: ışığın geldiği yön (cepheler aydınlansın), GG: gökte görünen güneş (kadraja girsin). Bilerek biraz ayrı.
// Her satır günün bir anı. Renkler aradaki anlarda karışır; güneş doğudan (mahallenin arkasından) yükselir.
const Rk = c => new T.Color(c);
// her satır günün bir anı; aradaki anlarda renkler karışır. az: ışığın geldiği yön, gz: gökte görünen güneş (bilerek biraz ayrı)
const GUN = [
  { t: 0,    ust: '#58aeea', orta: '#bfe3f4', ufuk: '#f4f4e6', deniz: '#177a86', sig: '#2c9a99', gunes: '#fff8ea', gi: 3.9, el: .9, gok: '#e6f3ff', yer: '#d2ad82', hi: 1.1, ort: .34, poz: .9, lamba: 0, az: 1.25, gz: -1.2 },
  { t: 8,    ust: '#58aeea', orta: '#bfe3f4', ufuk: '#f4f4e6', deniz: '#177a86', sig: '#2c9a99', gunes: '#fff8ea', gi: 3.9, el: .9, gok: '#e6f3ff', yer: '#d2ad82', hi: 1.1, ort: .34, poz: .9, lamba: 0, az: 1.25, gz: -1.2 },
  { t: 31,   ust: '#5c96cf', orta: '#ecd5b0', ufuk: '#ffd596', deniz: '#1d6a77', sig: '#2c898a', gunes: '#ffcb88', gi: 3.4, el: .42, gok: '#d9dcec', yer: '#bd9069', hi: 1.02, ort: .3, poz: .96, lamba: .55, az: 1.5, gz: -2.2 },
  { t: 42,   ust: '#4d70ae', orta: '#efb48e', ufuk: '#ffb06c', deniz: '#225d70', sig: '#2c7781', gunes: '#ffab66', gi: 2.8, el: .32, gok: '#bdb8e0', yer: '#94706a', hi: 1.05, ort: .27, poz: 1.04, lamba: 1, az: 1.6, gz: -2.2 }];
GUN.forEach(g => ['ust', 'orta', 'ufuk', 'deniz', 'sig', 'gunes', 'gok', 'yer'].forEach(k => g[k] = Rk(g[k])));
const gunes = new T.DirectionalLight('#fff', 1), gok = new T.HemisphereLight('#fff', '#fff', 1); sc.add(gunes, gunes.target, gok);
gunes.castShadow = true; gunes.shadow.mapSize.set(2048, 2048); Object.assign(gunes.shadow.camera, { left: -19, right: 19, top: 18, bottom: -18, near: 1, far: 100 }); gunes.shadow.normalBias = .05; gunes.shadow.radius = 3;
const yon = new T.Vector3();
const odaIsik = new T.PointLight('#ffc98e', 0, 6.5, 1.2); sc.add(odaIsik);   // odaların tek ek ışığı, gölgesiz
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
const onlukTak = (g, c) => { oekle(new T.CylinderGeometry(.258, .25, .56, 20, 1, true, -1.15, 2.3), std(c, { side: T.DoubleSide }), g.userData.ic, 0, 1.08, 0).scale.z = .82; };
// ================= ODALAR =================
// Her oda başlangıç noktasında kurulur, yalnız kendi sahnesinde görünür. Ön duvar kameranın arkasında kalır.
const MAH = sc.children.filter(o => !o.isLight && o !== kubbe && o !== gunes.target);   // mahallenin bütün parçaları: odadayken gizlenir
const odaAc = () => { const g = ogrup(sc), s = ogrup(g); return { g, s }; };   // s: kımıldamayanlar, sonunda birleşir
const kabuk = (s, { x0, x1, z0, z1, h, duvar, alt, yer, cizgi, sol = 1, sag = 1, arka = 1 }) => {
  K3(x0 - .1, x1 + .1, -.1, 0, z0 - .1, z1, yer, s); for (let z = z0 + .4; z < z1; z += .42) K3(x0, x1, 0, .003, z, z + .014, cizgi, s);
  const w = [], D2 = (...a) => w.push(K3(...a));
  if (arka) { D2(x0 - .1, x1 + .1, 0, h, z0 - .1, z0, duvar, s); K3(x0, x1, 0, .12, z0, z0 + .03, alt, s); }
  if (sol) { D2(x0 - .1, x0, 0, h, z0 - .1, z1, duvar, s); K3(x0, x0 + .03, 0, .12, z0, z1, alt, s); } if (sag) { D2(x1, x1 + .1, 0, h, z0 - .1, z1, duvar, s); K3(x1 - .03, x1, 0, .12, z0, z1, alt, s); }
  D2(x0 - .1, x1 + .1, h, h + .1, z0 - .1, z1, '#fdf3e2', s); w.forEach(m => m.castShadow = false);
};
const lambaM = new T.MeshStandardMaterial({ color: '#fff3dc', emissive: '#ffd08a', emissiveIntensity: 2.4 });
const sarkan = (s, x, z, h, c) => { sil(s, .012, .012, .34, c, x, h - .34, z, 6); ekle(new T.SphereGeometry(.09, 16, 10), lambaM, s, x, h - .42, z).castShadow = false; sil(s, .05, .2, .12, c, x, h - .41, z, 20).castShadow = false; };
const saksi = (s, x, y, z, k = 1) => { sil(s, .12 * k, .09 * k, .2 * k, '#f2efe8', x, y, z, 16); for (let i = 0; i < 7; i++) { const a = i * 2.4, m = ekle(new T.SphereGeometry(.09 * k, 10, 8), std(i % 2 ? '#4f9a63' : '#6fae5e'), s, x + Math.cos(a) * .07 * k, y + (.3 + (i % 3) * .09) * k, z + Math.sin(a) * .08 * k); m.scale.set(.7, 1.9, .7); } };
const parlakDoku = (w, h, f, p, x, y, z, en, boy) => { const t = doku(w, h, f), m = oekle(new T.PlaneGeometry(en, boy), new T.MeshBasicMaterial({ map: t, toneMapped: false, fog: false }), p, x, y, z); m.castShadow = false; m.ciz = t.ciz; return m; };
const kart = (x, a, b, e, f, c, q = 28) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, e, f, q); x.fill(); };
const tik = (x, a, b, s, c = '#fff', k = 16) => { x.strokeStyle = c; x.lineWidth = k; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(a - s, b); x.lineTo(a - s * .25, b + s * .72); x.lineTo(a + s * 1.1, b - s * .75); x.stroke(); };

// ---- Salon: dört tezgâh, arka duvarda panel, sağ duvarda şalter. Yan duvarlar ve aralıklar ekrana göre yer değiştirir.
const SA = odaAc(), RH = 3.35, PANZ = -2.25; {
  const s = SA.s; kabuk(s, { x0: -4.4, x1: 4.4, z0: -2.4, z1: 8, h: RH, duvar: '#dfae72', alt: '#fff4e2', yer: '#c08a57', cizgi: '#a87545', sol: 0, sag: 0 });
  [-.95, .95].forEach(x => { sil(s, .012, .012, .25, '#1f3f8a', x, RH - .25, .1, 6); ekle(new T.SphereGeometry(.09, 16, 10), lambaM, s, x, RH - .32, .1).castShadow = false; sil(s, .05, .2, .12, '#1f3f8a', x, RH - .31, .1, 20).castShadow = false; });
  blok(s, 2.2, .014, 1.7, '#3f6f9e', 0, 0, .55, .3); blok(s, 1.98, .018, 1.48, '#5c8cba', 0, 0, .55, .24);
  K3(-4.4, 4.4, .12, .82, -2.4, -2.37, '#a86f42', s); K3(-4.4, 4.4, .82, .87, -2.4, -2.35, '#c58d59', s); for (let x = -4.2; x < 4.4; x += .4) K3(x, x + .014, .12, .82, -2.37, -2.366, '#8c5a34', s);
}
const disari = [0, 1].map(i => doku(360, 420, (x, w, h) => { const a = x.createLinearGradient(0, 0, 0, h); a.addColorStop(0, '#8ecbee'); a.addColorStop(.6, '#ffe9bf'); x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = '#fff6da'; x.beginPath(); x.arc(i ? 90 : 250, 130, 42, 0, 7); x.fill(); x.fillStyle = '#3aa3a6'; x.fillRect(0, h * .66, w, h); x.fillStyle = '#7dc7c0'; for (let k = 0; k < 5; k++) x.fillRect(30 + (k * 97) % 260, h * (.7 + k * .055), 70, 5); x.fillStyle = '#6fae5e'; x.beginPath(); x.ellipse(i ? 290 : 70, h * .68, 120, 46, 0, PI, 0); x.fill(); }));
const pencK = (g, x, y, z, en, boy, ry, i) => { const p = ogrup(g, x, y, z), c = '#fffaf0'; p.rotation.y = ry; oekle(new T.PlaneGeometry(en, boy), new T.MeshBasicMaterial({ map: disari[i], toneMapped: false, fog: false }), p, 0, 0, .012).castShadow = false; [[-en / 2 - .06, -en / 2, -boy / 2 - .06, boy / 2 + .06], [en / 2, en / 2 + .06, -boy / 2 - .06, boy / 2 + .06], [-en / 2, en / 2, boy / 2, boy / 2 + .06], [-en / 2 - .1, en / 2 + .1, -boy / 2 - .1, -boy / 2], [-.02, .02, -boy / 2, boy / 2], [-en / 2, en / 2, .1, .14]].forEach(a => K3(...a, 0, .05, c, p)); };
const DUV = [-1, 1].map(s => {
  const g = ogrup(SA.g), kl = (...a) => K3(...a, g); kl(s < 0 ? -.1 : 0, s < 0 ? 0 : .1, 0, RH, -2.4, 8, '#d6a267').castShadow = false; const ic = (a, b) => s < 0 ? [a, b] : [-b, -a];
  kl(...ic(0, .03), 0, .12, -2.4, 8, '#fff4e2'); kl(...ic(0, .03), .12, .82, -2.4, 8, '#a86f42'); kl(...ic(0, .05), .82, .87, -2.4, 8, '#c58d59'); for (let z = -2.2; z < 4; z += .4) kl(...ic(.03, .034), .12, .82, z, z + .014, '#8c5a34');
  pencK(g, -s * .52, 1.78, -2.4, .72, 1.2, 0, s < 0 ? 0 : 1); pencK(g, 0, 1.78, s < 0 ? -.7 : -1.2, s < 0 ? 1.5 : .95, 1.2, -s * PI / 2, s < 0 ? 1 : 0); if (s < 0) pencK(g, 0, 1.78, 1.6, 1.5, 1.2, PI / 2, 0); saksi(g, -s * .34, 0, -2.02, 1.35); birlestir(g); return g;
});
// pencereden yere düşen gün ışığı
[[-2.5, .4], [-2.2, 2.3]].forEach(([x, z]) => { const m = oekle(new T.ShapeGeometry(cokgen([[0, 0], [1.5, .35], [1.5, 1.45], [0, 1.1]])), new T.MeshBasicMaterial({ color: '#ffd98e', transparent: true, opacity: .3, depthWrite: false, toneMapped: false, fog: false }), SA.g, x, .02, z); m.rotation.x = -PI / 2; m.castShadow = m.receiveShadow = false; });
// 26 lot: dün ve bugün aynı toplam
const AD = ['Kurum A', 'Kurum B', 'Kurum C', 'Kurum D'], DUN = [6, 5, 9, 6], BUG = [7, 10, 4, 5], SRI = '#F2A900', MAV = '#2f7df0', TZ = [-.5, -1.0, -1.0, -.5], TH = .56, KP = .165;
const KXY = [-2.18, -.92, .92, 2.18], KXD = [-1.86, -.8, .8, 1.86]; let TX = KXY, DW = 3.5;
const tabT = AD.map((a, i) => doku(368, 200, (x, w, h, d) => {   // d: 0 yalnız ad · 1 altında Dün | Bugün · 2 öne çıktı
  x.fillStyle = d > 1 ? (i === 1 ? SRI : '#1a66e0') : '#1f3f8a'; x.fillRect(0, 0, w, h); const c = d > 1 && i === 1 ? '#1b2238' : '#fff'; yz(x, a, w / 2, d ? 84 : 124, '700 80px Dm', c); if (d) { x.fillStyle = '#fffdf6'; x.fillRect(0, 108, w, 92); yz(x, 'Dün', w * .26, 176, '700 60px Dm', '#5d6a86'); yz(x, 'Bugün', w * .725, 176, '700 60px Dm', '#1b2238'); }
}));
const lambaT = AD.map(() => new T.MeshStandardMaterial({ color: '#d9d3c4', emissive: '#000', emissiveIntensity: 1, roughness: .3 }));
const tezgah = AD.map((a, i) => { const g = ogrup(SA.g, 0, 0, TZ[i]); blok(g, .92, TH - .05, .46, '#c98e5c', 0, 0, 0, .03); blok(g, .98, .05, .52, '#fffaf0', 0, TH - .05, 0, .02); sil(g, .05, .06, .03, '#2b3148', 0, TH, .16, 14); birlestir(g); const m = oekle(new T.PlaneGeometry(.8, .435), new T.MeshStandardMaterial({ map: tabT[i], roughness: .8, emissive: '#fff', emissiveMap: tabT[i], emissiveIntensity: .25 }), g, 0, .275, .236); m.castShadow = false; ekle(new T.SphereGeometry(.058, 18, 12), lambaT[i], g, 0, TH + .075, .16); return g; });
// ---- lotların yolculuğu: önceden hesaplanır. Tepedeki küp kalkar, öbür tezgâhın tepesine konar; uçuş süresi hep aynı, o yüzden sıra hiç bozulmaz
const KT = 7.4, KS = 1.8, UC = .85, FZ = 16.45, FD = .95, LOT = []; let lotSon = 0; {
  const R3 = rastgele(23), st = DUN.map((n, i) => Array.from({ length: n }, (_, k) => { LOT.push({ ev: i, ilk: [i, k], yol: [] }); return LOT.length - 1; })), var1 = st.map(l => l.map(() => 0));
  const git1 = (i, j, t, s = UC) => { const n = st[i].length; if (!n || var1[i][n - 1] > t) return false; const c = st[i].pop(); var1[i].pop(); LOT[c].yol.push({ t, s, a: [i, n - 1], b: [j, st[j].length] }); st[j].push(c); var1[j].push(t + s); lotSon = t + s; return true; };
  let onc = -1, oz = false; for (let t = 6.5; t < 22; t += .115) {
    const fark = BUG.map((b, i) => b - st[i].length); if (t > 15.4 && fark.every(f => !f)) break;
    const kilit = t > KT - UC - .1 && t < KT + KS; if (!oz && t >= KT) { oz = git1(2, 1, t, KS); continue; } const al = [0, 1, 2, 3].sort((a, b) => fark[a] - fark[b]), ver = [...al].reverse(); let ok = false;
    if (t > 14.9) { for (const i of al) { if (fark[i] >= 0) break; if (git1(i, ver[0], t)) { ok = true; break; } } if (ok || fark.some(f => f)) continue; }
    for (let k = 0; k < 12 && !ok; k++) { const i = Math.floor(R3() * 4), j = Math.floor(R3() * 4); if (kilit && (i % 3 || j % 3)) continue; if (i === j || i === onc || st[i].length < 4 || st[j].length > 8) continue; ok = git1(i, j, t); if (ok) onc = j; }
  }
  st.forEach((l, i) => l.forEach((c, k) => { LOT[c].son = [i, k]; }));
}
const kz = t => t < FZ ? t : t < FZ + FD ? FZ : t - FD;   // şalter inince küpler bir an havada durur
const RNK = ['#e07a5a', '#9b7fc0', '#3fa39a', '#eec2ae'].map(Rk), SOLUK = Rk('#efe6d4'), SAR = Rk(SRI), MVI = Rk(MAV), HAY = Rk('#7d9be0'), KOY = Rk('#0f4fe0');
const kupG = new T.ExtrudeGeometry(sekil(.135, .135, .02), { depth: .135, bevelEnabled: true, bevelThickness: .01, bevelSize: .01, bevelSegments: 2, curveSegments: 3 }).translate(0, 0, -.0675), kupler = new T.InstancedMesh(kupG, new T.MeshStandardMaterial({ color: '#fff', roughness: .55 }), LOT.length); kupler.castShadow = kupler.receiveShadow = true; kupler.frustumCulled = false; SA.g.add(kupler);
const hayalet = new T.InstancedMesh(kupG, new T.MeshStandardMaterial({ color: '#fff', roughness: .6, emissive: '#22365f', emissiveIntensity: .35 }), LOT.length); hayalet.frustumCulled = false; SA.g.add(hayalet); const HLOT = DUN.flatMap((n, i) => Array.from({ length: n }, (_, k) => [i, k]));
const yuva = (o, [i, k], yan) => o.set(TX[i] + yan + ((k & 1) - .5) * KP, TH + .0775 + (k >> 1) * KP, TZ[i] - .03);
// ---- panel: d = çubukların büyümesi (0 kapalı, 1-30) + 100 * öne çıkma (0-10)
const panelCiz = dik => (x, w, h, d) => {
  const p = d % 100, e = Math.floor(d / 100) / 10; x.globalAlpha = 1; x.fillStyle = p ? '#111b36' : '#0c1120'; x.fillRect(0, 0, w, h); if (!p) return;
  const ust = dik ? 16 : 12, altB = dik ? 60 : 56, H = h - ust - altB, pay = [1 - .42 * e, 1 + .42 * e, 1 + .42 * e, 1 - .42 * e].map(a => a * H / 4), lx = dik ? 474 : 528, en = (w - lx - 96) / 10; let y = ust;
  AD.forEach((ad, i) => {
    const b = pay[i], one = i === 1 || i === 2, vr = i === 1 ? SRI : MAV, s = one ? 1 : 1 - .55 * e, by = b * .36, f = Math.min(b * .36, 52); if (one && e > 0) { x.globalAlpha = e * .22; x.fillStyle = vr; x.beginPath(); x.roundRect(10, y + 3, w - 20, b - 6, 14); x.fill(); x.globalAlpha = e; x.fillRect(10, y + 12, 10, b - 24); }
    x.globalAlpha = s; yz(x, ad, 34, y + b / 2 + (dik ? 17 : 18), `700 ${Math.min(dik ? 54 : 72, b * .62)}px Dm`, '#fff', 'left');
    [['Dün', DUN[i]], ['Bugün', BUG[i]]].forEach(([l, n], j) => {
      const yy = y + b * .1 + j * b * .42, g = kis(p / 12 - i * .22 - j * .5); x.globalAlpha = s; yz(x, l, lx - 14, yy + by * .5 + f * .36, `700 ${f}px Dm`, j ? '#fff' : '#a9b8dc', 'right'); const m = Math.round(n * g);
      for (let q = 0; q < m; q++) { const fa = one && e > .05 && (i === 1 ? j === 1 && q >= DUN[1] : j === 0 && q >= BUG[2]); x.globalAlpha = s * 1; x.fillStyle = fa ? vr : j ? '#f4ead6' : '#7d9be0'; x.beginPath(); x.roundRect(lx + q * en, yy, en - 5, by, 6); x.fill(); }
      x.globalAlpha = s; if (g >= 1) yz(x, String(n), lx + n * en + 12, yy + by * .5 + f * .4, `700 ${f * 1.12}px Dm`, '#fff', 'left');
    }); x.globalAlpha = 1; y += b; if (i < 3) { x.fillStyle = '#2a3a66'; x.fillRect(20, y - 1, w - 40, 2); }
  });
  yz(x, 'örnek veri', w - 24, h - 15, `600 ${dik ? 46 : 44}px Dm`, '#d3dcf4', 'right');
};
const paneller = [[1380, 600, 3.8, 1.652, 2.42], [1040, 650, 3.3, 2.0625, 2.25]].map(([w, h, en, boy, y], i) => { const g = ogrup(SA.g, 0, y, PANZ); kup(g, en + .14, boy + .14, .07, '#151b2c', 0, 0, -.045); const m = parlakDoku(w, h, panelCiz(i), g, 0, 0, 0, en, boy); m.isle = g; const k = m.stor = ogrup(g, 0, boy / 2 + .05, .05); kup(k, en + .16, boy + .12, .02, '#f3dfba', 0, -boy / 2 - .05, 0); [.16, .24].forEach(a => kup(k, en + .162, .035, .022, '#c9774c', 0, -boy + a, 0)); kup(k, en + .2, .06, .05, '#a86f42', 0, -boy - .1, 0); const b = sil(g, .05, .05, en + .24, '#a86f42', 0, 0, 0, 14); b.rotation.z = PI / 2; b.position.set(0, boy / 2 + .06, .05); return m; }); let PAN = paneller[0];
// şalter sağ duvarda; kablosu tavana yakın gidip panele iner, ışık onun içinden yürür
const SLZ = .15, salter = ogrup(SA.g), sKol = ogrup(salter, -.1, .9, SLZ); { blok(salter, .1, .56, .34, '#2b3148', -.05, .64, SLZ, .03); kup(salter, .02, .34, .05, '#0c1120', -.105, .9, SLZ); kup(sKol, .26, .05, .05, '#d9dde6', -.13, 0, 0); kure(sKol, .062, '#e9804f', -.27, 0, 0); birlestir(sKol); }
const sIsik = new T.MeshStandardMaterial({ color: '#6b7280', emissive: SRI, emissiveIntensity: 0 }); kure(salter, .035, sIsik, -.1, 1.13, SLZ);
const kabloM = std('#3d4a66'), kablolar = [0, 1].map(() => ogrup(SA.g)), kabYol = [0, 1].map(i => { const W = i ? 2.75 : 3.5, e = i ? 1.72 : 1.96, y = i ? 2.9 : 2.75, N = [[W - .03, 1.19, SLZ], [W - .03, y, SLZ], [W - .03, y, -2.36], [e, y, -2.36]]; for (let k = 0; k < 3; k++) { const a = V3(...N[k]), b = V3(...N[k + 1]), m = oekle(new T.BoxGeometry(.03, .03, a.distanceTo(b) + .03), kabloM, kablolar[i]); m.position.copy(a).lerp(b, .5); m.lookAt(b); m.castShadow = false; } birlestir(kablolar[i]); const c = new T.CurvePath(); for (let k = 0; k < 3; k++) c.add(new T.LineCurve3(V3(...N[k]), V3(...N[k + 1]))); return c; }); let KY = 0;
const kivilcim = Array.from({ length: 10 }, (_, i) => { const m = new T.Mesh(new T.SphereGeometry(.05 * (1 - i * .07), 10, 8), new T.MeshBasicMaterial({ color: '#ffc233', toneMapped: false })); SA.g.add(m); return m; });
// ---- sayan kişinin altlığı, kalemi ve uzayan listesi
const altlik = ogrup(SA.g); { blok(altlik, .3, .025, .38, '#8a5a34', 0, -.025, 0, .01); kup(altlik, .25, .006, .32, '#fffdf6', 0, .003, .01); kup(altlik, .1, .03, .04, '#2b3148', 0, .01, -.17); birlestir(altlik); }
const kalem = ogrup(SA.g); sil(kalem, .011, .011, .14, '#e2604a', 0, .02, 0, 8); sil(kalem, .011, .002, .022, '#2b3148', 0, 0, 0, 8); birlestir(kalem);
const SN = 70, serit = (() => {
  const t = doku(200, 600, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); const R4 = rastgele(8); for (let i = 0; i < 10; i++) { const y = 14 + i * 60; x.fillStyle = '#e3dcc9'; x.fillRect(0, y + 44, w, 3); yz(x, 'ABCD'[Math.floor(R4() * 4)], 16, y + 37, '700 42px Dm', '#1f3f8a', 'left'); x.strokeStyle = '#3a4256'; x.lineWidth = 6; const n = 2 + Math.floor(R4() * 5); for (let k = 0; k < Math.min(n, 4); k++) { x.beginPath(); x.moveTo(70 + k * 18, y + 6); x.lineTo(68 + k * 18, y + 36); x.stroke(); } if (n > 4) { x.beginPath(); x.moveTo(60, y + 32); x.lineTo(134, y + 10); x.stroke(); } if (i % 3 === 1) { x.strokeStyle = '#c9573c'; x.lineWidth = 7; x.beginPath(); x.moveTo(12, y + 24); x.lineTo(150, y + 18); x.stroke(); } } }); t.wrapT = T.RepeatWrapping;
  const g = new T.BufferGeometry(), I = []; g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array((SN + 1) * 6), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((SN + 1) * 4), 2)); g.setAttribute('normal', new T.Float32BufferAttribute(new Float32Array((SN + 1) * 6), 3)); for (let i = 0; i < SN; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(I);
  const m = oekle(g, new T.MeshStandardMaterial({ map: t, roughness: .85, side: T.DoubleSide }), SA.g); m.frustumCulled = false; return m;
})();
birlestir(SA.s);

// ================= İNSANLAR =================
const odaKisi = (o, oda, ...a) => { const g = kisi(o, ...a); oda.add(g); return g; }, DIS = ogrup(sc), zeminB = x => x < 11.85 ? .06 : 0;
const SYO = { ust: '#4f8f7a', alt: '#3a3f55', sac: '#2a1d18', yurur: 1 }, SX = .06, SZ = -.25, sayan = odaKisi(SYO, SA.g, SX, 0, SZ, 0), SU = sayan.userData;
// penceredeki: aynı kişi, akşamüstü küçük panelin önünde
const camdaki = odaKisi(SYO, DIS, 0, 0, 0, 0), miniP = parlakDoku(1040, 650, panelCiz(1), DIS, BX - 1.66, 1.2, BZ - 1.4, .88, .55); miniP.rotation.y = .42; miniP.ciz(1030); kup(miniP, .94, .61, .04, '#151b2c', 0, 0, -.025);
// CyfTech'ten arkadaş: açık mavi baret, göğsünde rozet
const ark = odaKisi({ ust: '#26365e', alt: '#4a4038', sac: '#6b3a22', yurur: 1 }, DIS, 0, 0, 0, 0), AK = ark.userData; {
  const t = doku(360, 170, (x, w, h) => { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(2, 2, w - 4, h - 4, 34); x.fill(); const f = '700 88px Dm'; x.font = f; const n = x.measureText('cyftech').width, a = (w - n) / 2; yz(x, 'cyf', a, 112, f, '#151b2c', 'left'); yz(x, 'tech', a + x.measureText('cyf').width, 112, f, '#1b9be0', 'left'); });
  const m = oekle(new T.PlaneGeometry(.36, .17), new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .7, emissive: '#fff', emissiveMap: t, emissiveIntensity: .25 }), AK.ic, 0, 1.22, .205); m.castShadow = false; m.rotation.x = -.05;
  const b = ogrup(AK.bas, 0, .06, -.01); oekle(new T.SphereGeometry(.225, 24, 12, 0, PI * 2, 0, PI / 2), std('#38bdf8'), b); sil(b, .25, .25, .03, '#38bdf8', 0, -.01, .035, 24); birlestir(b);
}
// yeni gelenler: köprüden geçer, binaya bakar
const NB = (nokta, t0, adim = .46, temposu = .4) => yolKur({ nokta, zemin: zeminB, t0, adim, temposu });
const gelen = [{ ust: '#c65d7b', alt: '#2f3550', sac: '#8a5a34', uzun: 1, yurur: 1 }, { ust: '#e9804f', alt: '#4a4038', sac: '#241a16', yurur: 1 }, { ust: '#8e6bb0', alt: '#3d5a80', sac: '#35241c', uzun: 1, yurur: 1 }].map(o => odaKisi(o, DIS, 0, 0, 0, 0));
const GYS = [[NB([[9.6, -3.55], [11.4, -3.3], [12.6, -2.95], [13.25, -2.8]], 33.0), NB([[8.6, -3.7], [11, -3.5], [12.1, -2.7], [12.75, -2.3]], 33.2), NB([[7.9, -3.5], [10.4, -3.65], [11.9, -3.5], [12.35, -3.45]], 34.2)],
  [NB([[10.6, -3.55], [12.4, -3.1], [13.75, -2.35]], 35.4), NB([[9.4, -3.7], [11.6, -3.4], [13.2, -2.0], [14.3, -1.5]], 35.2), NB([[9.0, -3.5], [11.2, -3.65], [13.25, -3.1]], 36.2)]];   // ikinci dizi dar ekran: basamağa daha yakın dururlar
let GY = GYS[0]; const GYON = [1.75, 1.95, 1.7];

// ================= FATİH =================
const kolInce = F => F.g.traverse(m => {   // tişört kolunun altında kalan ten incelir: kol öne uzanınca kumaştan taşmaz
  const a = m.isSkinnedMesh && m.geometry.attributes; if (!a?.color) return; const A = F.K.kolR.yer, B = F.K.onkolR.yer;
  for (let i = 0; i < a.position.count; i++) { if (a.color.getX(i) < .5) continue; const x = a.position.getX(i), y = a.position.getY(i), z = a.position.getZ(i), s = Math.sign(x); if (y < 1.15 || y > 1.3 || Math.abs(x) < .14) continue; const c = s * -mix(B.x, A.x, (y - B.y) / (A.y - B.y)), k = mix(1, .3, gec(y, 1.15, 1.2)); a.position.setXYZ(i, c + (x - c) * k, y, z * k); } a.position.needsUpdate = true;
});
// yürümeden duruş: fatih-yuru.js'in yol kalıbına uyar. k ile yon'dan yon2'ye döner, ayaklar sırayla kalkar; ayak verilirse oturur
const durus = ({ x, z, yon = 0, yon2 = yon, k = 0, kalca = (.7705 * .992 + .09) * BOY, ayak = null }) => {
  const a = yon + (yon2 - yon) * yum(k), n = Math.max(1, Math.round(Math.abs(yon2 - yon) / 1.1));
  return { N: 2, TT: [-1e9, 0, 1e9], t0: -1e9, L: 1, say: () => 0, yer: () => 0, p: () => ({ x, z }), yon: () => a, zemin: () => 0, egim: () => 0, kalca: () => kalca, ayak: (f, w) => {
    const s = w ? 1 : -1, ca = Math.cos(a), sa = Math.sin(a); if (ayak) return { x: x + ca * s * ayak[0] + sa * ayak[1], z: z - sa * s * ayak[0] + ca * ayak[1], y: .09 * BOY, aci: 0, yon: a + s * .12, yerde: true, yeri: 0, kalk: 0 };
    const q = kis(k) * n - (w ? 0 : .5), j = kis(Math.floor(q), 0, n - 1), h = kis((q - j) / .5), pay = i => i <= 0 ? 0 : i >= n ? 1 : (i - (w ? .25 : 0)) / n, ya = yon + (yon2 - yon) * mix(pay(j), pay(j + 1), yum(h));
    return { x: x + Math.cos(ya) * s * .08, z: z - Math.sin(ya) * s * .08, y: (.09 + (k > 0 && k < 1 ? .07 * Math.sin(h * PI) : 0)) * BOY, aci: 0, yon: ya, yerde: true, yeri: 0, kalk: 0 }; } };
};
let oyuncu = null;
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

// ================= SAHNE: her şey yalnız saniyeye bağlı =================
const eA = V3(), eB = V3(), eC = V3(), eD = V3(), CEK = [[0, 6.2, 0], [6.2, 32.2, SA], [32.2, 42, 0]];
const perdeM = new T.MeshBasicMaterial({ color: '#ffe0ac', transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false, fog: false }), perde = new T.Mesh(new T.PlaneGeometry(4, 4), perdeM); perde.position.z = -.3; perde.renderOrder = 99; cam.add(perde); sc.add(cam);
const cekim = t => { let i = 0; while (i < CEK.length - 1 && t >= CEK[i][1]) i++; return CEK[i]; };
const Z = { cek: 16.15, indi: 16.45, isik: 17.9, ayir: 18.0, hayal: 18.5, cubuk: 18.55, fark: 24.4, anla: 26.1, birak: 27.6, don: 28.3, goster: 28.9, kal: 36.4, it: 37.3, otur: 38.2, birak2: 38.6, don2: 38.9 };
const lotKare = (() => { const m = new T.Matrix4(), p = V3(), b = V3(), q = new T.Quaternion(), e = new T.Euler(), s = V3(), c = new T.Color(), bir = V3(1, 1, 1); return t => {
  const u = kz(t), ay = .22 * gec(t, Z.ayir, Z.ayir + .5), fk = gec(t, Z.fark, Z.fark + .7);
  LOT.forEach((l, n) => {
    let g = null; for (const y of l.yol) if (y.t <= u) g = y; q.identity(); s.copy(bir); const k = g ? kis((u - g.t) / g.s) : 1;
    if (g && k < 1) { const e1 = yum(k); yuva(p, g.a, ay); yuva(b, g.b, ay); const uz = Math.abs(b.x - p.x); p.lerp(b, e1); const oz = g.s > UC; p.y += Math.sin(k * PI) * (oz ? .16 : .38 + uz * .13); p.z += Math.sin(k * PI) * (oz ? 1.3 : .28); q.setFromEuler(e.set(0, e1 * PI * Math.sign(b.x - p.x || 1), 0)); s.setScalar(1 + .12 * tepe(k)); } else yuva(p, g ? g.b : l.ilk, ay);
    const buyuk = l.son[0] === 1 && l.son[1] >= DUN[1]; if (buyuk) { const z = tepe(ara(t, Z.fark + .1 + (l.son[1] - 5) * .1, Z.fark + .6 + (l.son[1] - 5) * .1)); s.multiplyScalar(1 + .1 * z); }
    m.compose(p, q, s); kupler.setMatrixAt(n, m); c.copy(RNK[l.ev]).lerp(SOLUK, gec(t, Z.hayal, Z.hayal + .9)); if (buyuk) c.lerp(SAR, fk); kupler.setColorAt(n, c);
  }); kupler.instanceMatrix.needsUpdate = kupler.instanceColor.needsUpdate = true;
  hayalet.visible = t > Z.hayal; if (hayalet.visible) { HLOT.forEach(([i, k], n) => { const o = zip(t, Z.hayal + (k >> 1) * .12 + i * .06, .4), gider = i === 2 && k >= BUG[2]; yuva(p, [i, k], -.22); s.setScalar(Math.max(.001, o) * (gider ? 1 + .1 * tepe(ara(t, Z.fark + .1 + (k - 4) * .1, Z.fark + .6 + (k - 4) * .1)) : 1)); m.compose(p, q.identity(), s); hayalet.setMatrixAt(n, m); hayalet.setColorAt(n, c.copy(HAY).lerp(gider ? KOY : HAY, fk)); }); hayalet.instanceMatrix.needsUpdate = hayalet.instanceColor.needsUpdate = true; }
}; })();
// liste: altlığın ucundan sarkar, yere değince kameraya doğru kıvrılır. L: boyu
const F1 = V3(SX - .33, .034, SZ + .3), seritKare = (L, E, dus, t) => {
  const P = serit.geometry.attributes.position, UV = serit.geometry.attributes.uv, N0 = serit.geometry.attributes.normal, F0 = eC.set(SX + .06, .034, SZ + .62).lerp(F1, gec(t, 17.35, 18.15)), h = Math.max(.02, E.y - .034);
  const nokta = (o, s) => { if (s <= h) { const k = s / h; o.lerpVectors(E, F0, k); if (dus < 1) { o.x += Math.sin(k * PI) * .03; o.z += Math.sin(k * PI) * .07; } } else { const u = s - h; o.set(F0.x + Math.sin(u * 2.1) * .3, .034 + .05 * Math.exp(-u * 9) * Math.sin(u * 26) ** 2 + .012 * Math.sin(u * 7) ** 2, F0.z + u * .68); } return o; }, a = eD, b = V3(), y = V3(), yn = V3(-Math.cos(sayan.rotation.y), 0, Math.sin(sayan.rotation.y));
  for (let i = 0; i <= SN; i++) { const s = L * i / SN; nokta(a, s); nokta(b, s + .02); const yere = gec(s, h * .4, h + .15); y.set(a.z - b.z, 0, b.x - a.x).normalize(); if (s < h) y.lerp(yn, 1 - yere).normalize(); y.multiplyScalar(.125);
    P.setXYZ(i * 2, a.x - y.x, a.y, a.z - y.z); P.setXYZ(i * 2 + 1, a.x + y.x, a.y, a.z + y.z); const v = (s - L) / .75; UV.setXY(i * 2, 1, -v); UV.setXY(i * 2 + 1, 0, -v); N0.setXYZ(i * 2, 0, .75, .66); N0.setXYZ(i * 2 + 1, 0, .75, .66); }
  P.needsUpdate = UV.needsUpdate = N0.needsUpdate = true;
};
const SYON = -2.72, sayanKare = t => {
  const dk = ara(t, 17.35, 18.15), dg = ara(t, Z.don, Z.don + .8), tel = 1 - gec(t, FZ - .1, FZ + .15), hz = Math.min(t, FZ);
  if (t < Z.don) donKisi(sayan, SX, SZ, 0, 0, SYON, dk); else donKisi(sayan, SX, SZ, 0, SYON, -.3, dg);
  const sal = Math.sin(hz * 3.6) * .85 + Math.sin(hz * 6.1 + 1) * .35, nd = tepe(ara(t, Z.anla, Z.anla + .45)) * .22 + tepe(ara(t, 30.2, 30.65)) * .2;
  const bakY = t < 17.35 ? sal : t < Z.don ? mix(0, t < Z.fark ? -.5 : mix(-.5, -.3 + .3 * Math.sin((t - Z.fark) * 1.7), gec(t, Z.fark, Z.fark + .5)), gec(t, 17.5, 18.2)) : mix(-.45, t < 30.4 ? -.55 : .1, gec(t, Z.don, Z.don + .7));
  SU.bas.rotation.set((t < 17.35 ? .16 * Math.cos(hz * 4.6) * tel + .06 : -.26 * (1 - gec(t, Z.don, Z.don + .6))) + nd, bakY, 0); if (t < 17.35) SU.ic.rotation.z = Math.sin(hz * 3.6) * .035 * tel; sayan.updateMatrixWorld(true);
  // altlık sol elinde; anlayınca bırakır, yere düşer
  const ds = ara(t, Z.birak, Z.birak + .42), el = 1 - gec(t, Z.birak - .02, Z.birak + .25); SU.ic.localToWorld(eA.set(.06, 1.12, .44)); altlik.position.copy(eA); altlik.rotation.set(.5, sayan.rotation.y + PI, 0, 'YXZ');
  if (ds > 0) { if (t > Z.don - .1) eA.set(SX - .32, .85, SZ + .02); altlik.position.set(mix(eA.x, SX - .38, ds), mix(.85, .03, ds * ds) + .05 * tepe(ara(t, Z.birak + .42, Z.birak + .62)), mix(eA.z, SZ + .3, ds)); altlik.rotation.x = mix(.5, 0, ds); altlik.rotation.y = SYON + PI + .5 * ds; }
  altlik.updateMatrixWorld(true);
  altlik.localToWorld(eB.set(.02 + Math.sin(hz * 23) * .05, .02, -.02 + Math.sin(hz * 9) * .06)); kalem.visible = t < Z.birak; kalem.position.copy(eB); kalem.rotation.set(-.5, sayan.rotation.y, -.5); eB.y += .06; altlik.localToWorld(eA.set(-.13, -.03, .06));
  const gs = gec(t, Z.goster, Z.goster + .4) * (1 - gec(t, 31, 31.5)); kolKoy(sayan, 1, -.06, .12, eA, el); if (gs > 0) { eC.set(TX[1] + .22, 1.12, TZ[1]); kolKoy(sayan, 0, -.06, -.12, eC, gs); } else kolKoy(sayan, 0, -.06, -.12, eB, el);
  altlik.localToWorld(eA.set(0, 0, -.19)); seritKare(mix(.22, 3.3, ara(t, 6.4, 15.6) ** 1.15), eA, ds, t);
};
const YFS = [[[2.55, 3.6], [2.6, 1.7], [2.72, .5], [2.76, .2], [2.98, SLZ]], [[1.75, 3.4], [1.8, 1.7], [1.96, .55], [2.03, .2], [2.25, SLZ]]].map(nokta => yolKur({ nokta, zemin: () => 0, t0: 12.2, adim: .45, temposu: .36 }));
const salonKare = t => {
  lotKare(t); sayanKare(t); const fk = gec(t, Z.fark, Z.fark + .7);
  // şalter ve panel
  const ci = gec(t, Z.cek, Z.indi); sKol.rotation.z = mix(-.75, .75, ci); sIsik.emissiveIntensity = 2 * gec(t, Z.indi - .05, Z.indi + .05); kivilcim.forEach((m, i) => { const k = ara(t - i * .025, Z.indi, Z.isik); m.visible = k > 0 && k < 1; if (m.visible) kabYol[KY].getPointAt(k, m.position); });
  const pa = t < Z.isik ? 0 : 1 + Math.round(29 * ara(t, Z.cubuk, Z.cubuk + 2.6)); PAN.stor.scale.y = mix(1, .03, gec(t, Z.isik, Z.isik + .65)); PAN.ciz(pa ? pa + 100 * Math.round(10 * fk) : 0);
  tabT.forEach((x, i) => x.ciz(t < Z.hayal ? 0 : t > Z.fark + .1 && (i === 1 || i === 2) ? 2 : 1)); lambaT.forEach((m, i) => { const on = (i === 1 || i === 2) ? gec(t, Z.fark, Z.fark + .12) : 0; m.emissive.set(i === 1 ? '#ffae00' : '#1f6df0'); m.emissiveIntensity = 2.6 * on; m.color.set('#d9d3c4').lerp(i === 1 ? SAR : MVI, on); });
  for (const i of [1, 2]) for (let k = 0; k < 4; k++) { const q = k * 1.57 + .5; parla((i - 1) * 4 + k, TX[i] + Math.cos(q) * .5, 1.05 + Math.sin(q) * .5, TZ[i] + .25, ara(t, Z.fark + k * .08, Z.fark + .8 + k * .08), .12); }
  // Fatih: gelir, şalteri indirir, döner
  if (!oyuncu) return; const Y = YFS[KY], G = Y.TT[Y.N] + .45, w = gec(t, Z.cek - .5, Z.cek) * (1 - gec(t, Z.indi + .15, Z.indi + .6)); oyuncu.g.visible = t > 12.1; if (!oyuncu.g.visible) return; salter.updateMatrixWorld(true); sKol.localToWorld(eA.set(-.25, .02, .05)); const dn = ara(t, 17.0, 17.9), q = Y.p(Y.L);
  const bakP = t < 17 ? 0 : -.95 * gec(t, 17.4, 18.2) * (1 - gec(t, 28.4, 29) * (1 - gec(t, 31.5, 32)));
  oyuncu.poz(t < Math.max(G, 15.95) ? Y : durus({ x: q.x, z: q.z, yon: Y.yon(Y.L), yon2: -1.15, k: dn }), t, { bak: bakP, egil: t > 17 ? -.16 * gec(t, 17.4, 18.2) * (1 - gec(t, 28.4, 29)) + tepe(ara(t, 30.3, 30.8)) * .2 : 0, el: [[eA, w, .9]] });
};
// ---- dışarısı
const vincKare = t => {
  const a = t < 20 ? mix(.95, -.232, gec(t, 0, 2.3)) : -.9 + Math.sin(t * .25) * .12, sl = Math.sin(t * 2.2) * .05 * (t < 20 ? 1 - gec(t, 3, 4.6) : 1); VKOL.rotation.y = a; const x = 12.75 + Math.cos(a) * HALX + sl, z = -5.9 - Math.sin(a) * HALX, y = t < 20 ? mix(5.7, U + 1.12, gec(t, 1.9, 4.3)) + 1.1 * gec(t, 4.9, 6) : 5.0; kanca.position.set(x, y, z); halat.position.set(x, (6.92 + y) / 2, z); halat.scale.y = 6.92 - y;
  if (t < 4.7) yuk.position.set(x, y - 1.12, z); else yuk.position.set(12.75 + Math.cos(.232) * HALX, U, -5.9 + Math.sin(.232) * HALX); yuk.rotation.y = t < 20 ? mix(.7, 0, gec(t, .6, 4)) : 0;
};
const FD1 = { x: BX + SAGX - .72, z: BZ + .33 }, AD1 = { x: BX + SAGX + .73, z: BZ + .33 };
const disKare = t => {
  vincKare(t); const son = t > 30; [camdaki, ark, ...gelen, miniP, parca, ...sehpa].forEach(g => g.visible = son); kapiM.map = kapiR[son ? 1 : 0].texture; if (!son) { if (oyuncu) oyuncu.g.visible = false; return; }
  const kl = gec(t, Z.kal, Z.it), it = gec(t, Z.it, Z.otur), hp = tepe(ara(t, Z.otur - .02, Z.otur + .25)); parca.position.set(BX + SAGX, mix(.37 + .61, SAGY + .02, kl) - .015 * it, BZ + mix(mix(.7, .62, kl), -.06, it) - .015 * hp); camP.emissiveIntensity = .55 * gec(t, Z.otur, Z.otur + .4);
  for (let i = 0; i < 6; i++) { const q = i * 1.05 + .5; parla(i, BX + SAGX + Math.cos(q) * .72, SAGY + Math.sin(q) * .78, BZ + .25, ara(t, Z.otur + i * .07, Z.otur + .9 + i * .07), .2); }
  // camdaki kişi panele bakar, arada başını sallar
  donKisi(camdaki, BX - 1.1, BZ - .6, .126, 0, -2.5, 1); camdaki.userData.bas.rotation.set(-.02 + .16 * (tepe(ara(t, 34.2, 34.6)) + tepe(ara(t, 35, 35.4))), .12 * Math.sin(t * .9), 0); [0, 1].forEach(i => kolKoy(camdaki, i, 0, i ? .12 : -.12));
  // Fatih ve arkadaşı parçayı iki yanından tutar, yuvasına iter, izleyene döner
  const w = 1 - gec(t, Z.birak2, Z.birak2 + .4), d = ara(t, Z.don2, Z.don2 + .8), P = parca.position, zz = P.z + .075, se = ara(t, 40.3, 41.1);
  if (oyuncu) { oyuncu.g.visible = true; eA.set(P.x - .5, P.y - .34, zz); eB.set(P.x - .5, P.y - .06, zz); oyuncu.poz(durus({ ...FD1, yon: 2.0, yon2: .02, k: d }), t, { bak: 0, egil: .1 * w - .04 * d + .14 * tepe(se), el: [[eA, w, .5], [eB, w, .5]] }); }
  donKisi(ark, AD1.x, AD1.z, 0, -2.0, -.3, d); AK.bas.rotation.set(.1 * w + .16 * tepe(ara(t, 40.3, 40.8)), -.25 * d * (1 - gec(t, 41, 41.5)), 0); ark.updateMatrixWorld(true); kolKoy(ark, 1, -.05, .12, eA.set(P.x + .5, P.y - .34, zz), w); kolKoy(ark, 0, -.05, -.12, eB.set(P.x + .5, P.y - .06, zz), w);
  gelen.forEach((g, i) => { const Y = GY[i], v = Y.TT[Y.N]; g.visible = t > Y.t0 - .1; if (t < v + .1) yuruKisi(g, Y, t); else { const q = Y.p(Y.L); donKisi(g, q.x, q.z, zeminB(q.x), Y.yon(Y.L), GYON[i], ara(t, v + .1, v + .5)); g.userData.bas.rotation.set(-.2 * gec(t, v + .3, v + .8), .25 * Math.sin(t * .8 + i), 0); [0, 1].forEach(k => kolKoy(g, k, 0, k ? .12 : -.12)); } });
};

// ================= KAMERA =================
// Her çekimin kendi yolu: [saniye, kameranın yeri, baktığı yer, dikey görüş açısı]; aradan yumuşak eğri geçer
const YATAY = [
  [[0, 2.5, 8.4, 15.5, 10.4, .8, -2.5, 46], [2.4, 11.8, 5.0, 8.0, 15.4, 2.0, -4, 46], [4.0, 15.5, 2.5, 3.2, 15.9, 1.9, -4, 46], [5.2, 16, 1.55, -.2, 16, 1.3, -4.5, 46], [6.2, 16, 1.25, -4, 16, 1.15, -8, 46]],
  [[6.2, .3, 1.3, 4.6, .25, 1.15, -1, 48], [7.5, 1.25, 1.08, 1.65, .85, .74, -1, 46], [8.3, .25, 1.08, 2.05, .02, .84, -.4, 46], [9.2, -.8, 1.1, 1.85, -.72, .72, -1, 46], [10, -.75, 1.12, 1.85, -.5, .75, -1, 45], [11.2, -.34, 1.22, 1.75, .04, .88, -.3, 44], [12.8, -.28, 1.3, 1.9, .04, .82, -.25, 44], [14.2, -.1, 1.55, 2.6, .05, .72, -.2, 45], [15, 2.1, 1.45, 3.0, 2.3, .95, -.2, 45], [15.8, 3.0, 1.38, 2.25, 2.98, 1.06, 0, 43], [16.6, 3.05, 1.38, 2.15, 3.0, 1.08, 0, 43], [17.15, 2.6, 1.45, 3.1, 2.75, 1.75, -.8, 47], [18.6, .1, 1.75, 4.7, .1, 1.35, -1.2, 46], [23.8, .1, 1.75, 4.4, .1, 1.33, -1.2, 46], [25.2, .22, 1.5, 3.0, .22, 1.12, -1.1, 48], [32.2, .25, 1.5, 2.8, .25, 1.12, -1.1, 48]],
  [[32.2, 14.85, 1.35, -1.6, 14.6, 1.15, -4.4, 46], [34.2, 14.95, 1.38, -1.4, 14.68, 1.13, -4.4, 46], [35, 15.5, 1.5, .3, 15.4, 1.05, -4.2, 46], [35.9, 16.15, 1.6, 1.3, 16.1, 1.0, -4, 46], [37.3, 16.3, 1.75, 2.2, 16.0, .75, -4, 46], [39.0, 16.0, 2.0, 3.6, 15.5, .42, -4, 46], [42, 15.8, 2.1, 4.3, 15.25, .12, -4, 46]]];
const DIKEY = [
  [[0, 3.5, 10, 18, 11, 0, -2.5, 58], [2.4, 12, 5.6, 9.5, 15.6, 1.6, -4, 58], [4.0, 15.5, 2.8, 4.4, 15.9, 1.7, -4, 58], [5.2, 16, 1.6, .2, 16, 1.2, -4.5, 56], [6.2, 16, 1.3, -4, 16, 1.1, -8, 56]],
  [[6.2, 0, 1.5, 6.2, 0, 1.1, -1, 62], [7.5, .55, 1.15, 2.4, .46, .85, -1, 58], [8.3, .1, 1.15, 2.6, .02, .95, -.4, 58], [9.2, -.3, 1.15, 2.45, -.38, .86, -1, 58], [10, -.28, 1.2, 2.45, -.32, .86, -1, 58], [11.2, -.22, 1.3, 2.2, 0, .8, -.25, 56], [12.8, -.2, 1.4, 2.35, 0, .72, -.2, 56], [14.5, 1.2, 1.65, 5.2, 1.2, .8, -.1, 61], [15.7, 2.3, 1.4, 2.7, 2.31, .85, 0, 54], [16.6, 2.32, 1.4, 2.6, 2.33, .88, 0, 54], [17.1, 1.9, 1.55, 3.7, 1.95, 1.5, -.8, 59], [17.8, 1.15, 1.65, 5.1, 1.15, 1.35, -1, 62], [18.7, 0, 1.75, 4.7, 0, 1.2, -1.2, 62], [23.8, 0, 1.75, 4.6, 0, 1.2, -1.2, 62], [25.2, 0, 1.6, 3.98, 0, 1.15, -1.1, 61], [32.2, 0, 1.6, 3.9, 0, 1.15, -1.1, 61]],
  [[32.2, 14.75, 1.4, -1.2, 14.6, 1.0, -4.4, 60], [34.6, 14.9, 1.45, -.8, 14.7, .97, -4.4, 60], [36, 17.4, 1.65, 1.5, 17.36, .75, -4, 60], [37.6, 17.5, 1.75, 1.5, 17.42, .7, -4, 60], [39.1, 17.4, 2.0, 2.8, 17.1, .45, -4, 60], [41.3, 16.1, 2.95, 6.9, 15.9, -.1, -4, 62], [42, 16.05, 3.0, 7.1, 15.86, -.15, -4, 62]]];
let KAMS = YATAY, KAM = YATAY[0];
const kapiCam = new T.PerspectiveCamera(), kapiCek = () => {   // resim ilk iç kareyle aynı yerden çekilir, son dış kare onu tam kaplar
  const A = W / H, son1 = KAMS[0].at(-1), f = KAMS[1][0][7], tf = Math.tan(f * PI / 360), yh = Math.min(KAPW / A, KAPH / 1.1), cy = .126 + KAPH / 2, dz = yh / 2 / Math.tan(son1[7] * PI / 360);
  son1[1] = son1[4] = BX - .01; son1[2] = son1[5] = cy; son1[3] = BZ - 1.59 + dz; son1[6] = -8;
  const t1 = t, gz = []; kameraKoy(6.2); cam.updateMatrixWorld(); kapiCam.position.copy(cam.position); kapiCam.quaternion.copy(cam.quaternion); kapiCam.fov = Math.atan(tf * KAPH / yh) * 360 / PI; kapiCam.aspect = KAPW / KAPH; kapiCam.near = cam.near; kapiCam.far = 60; kapiCam.updateProjectionMatrix();
  [6.2, 31].forEach((a, i) => { kare(a); perde.visible = false; if (i) [sayan, altlik, kalem, serit, PAN.isle, kablolar[KY], oyuncu?.g].forEach(g => { if (g?.visible) { g.visible = false; gz.push(g); } }); r.shadowMap.needsUpdate = true; r.setRenderTarget(kapiR[i]); r.render(sc, kapiCam); }); r.setRenderTarget(null); gz.forEach(g => g.visible = true); t = t1;
};
// dar ekranda tezgâhlar ve yan duvarlar yaklaşır, panel dikleşir
const yerles = dik => { KAMS = dik ? DIKEY : YATAY; KY = dik ? 1 : 0; TX = dik ? KXD : KXY; DW = dik ? 2.75 : 3.5; tezgah.forEach((g, i) => g.position.x = TX[i]); DUV.forEach((g, i) => g.position.x = (i ? 1 : -1) * DW); salter.position.x = DW; kablolar.forEach((g, i) => g.visible = i === KY); paneller.forEach((m, i) => m.isle.visible = i === KY); PAN = paneller[KY]; GY = GYS[KY]; };
const egim = (n, j) => {   // noktadaki hız: iki yandaki eğimlerin süreye göre ortalaması; dönüş noktalarında sıfır, ani hızlanma yok
  if (n <= 0 || n >= KAM.length - 1) return 0; const h0 = KAM[n][0] - KAM[n - 1][0], h1 = KAM[n + 1][0] - KAM[n][0], d0 = (KAM[n][j] - KAM[n - 1][j]) / h0, d1 = (KAM[n + 1][j] - KAM[n][j]) / h1; if (d0 * d1 <= 0) return 0;
  const m = (d0 * h1 + d1 * h0) / (h0 + h1); return Math.sign(m) * Math.min(Math.abs(m), 2.6 * Math.min(Math.abs(d0), Math.abs(d1)));
};
const egri = (t, j) => {
  let i = 0; while (i < KAM.length - 2 && t >= KAM[i + 1][0]) i++; const a = KAM[i], b = KAM[i + 1], h = b[0] - a[0], k = ara(t, a[0], b[0]), k2 = k * k, k3 = k2 * k;
  return a[j] * (2 * k3 - 3 * k2 + 1) + egim(i, j) * h * (k3 - 2 * k2 + k) + b[j] * (3 * k2 - 2 * k3) + egim(i + 1, j) * h * (k3 - k2);
};
// kamera, çeyrek saniye öncesiyle sonrasının ortalamasında durur; çekimin dışına taşmaz
const AG = Array.from({ length: 9 }, (_, i) => [(i - 4) * .06, Math.cos((i - 4) / 5 * PI / 2) ** 2]), kYer = V3(), kYon = V3(), kGec = V3();
const kameraKoy = s => {
  const C = cekim(s); KAM = KAMS[CEK.indexOf(C)]; let f = 0, top = 0; kYer.set(0, 0, 0); kYon.set(0, 0, 0);
  for (const [d, w] of AG) { const u = kis(s + d, C[0], C[1]), [x, y, z, a, b, c, g] = [1, 2, 3, 4, 5, 6, 7].map(j => egri(u, j)); kYer.addScaledVector(kGec.set(x, y, z), w); kYon.addScaledVector(kGec.set(a - x, b - y, c - z).normalize(), w); f += g * w; top += w; }
  cam.position.copy(kYer.divideScalar(top)); cam.lookAt(kGec.copy(cam.position).add(kYon)); cam.fov = f / top;
};

// ================= HER KARE =================
const SURE = 42, YAZI = [[1.2, 5.4, 'Borsa Panel’in yapımı sürüyor.'], [7.2, 10.7, 'Lotlar her gün el değiştiriyor.'], [11.3, 15.4, 'Elle takip edilmiyor.'], [18.9, 23.6, 'Panel iki günü yan yana koyuyor.'], [24.9, 31.6, 'Payı değişen kurum öne çıkıyor.'], [32.9, 36.1, 'Tek bir müşteri için başladı.'], [37.2, 99, 'CyfTech ile herkesin abone olabileceği bir ürüne dönüştürüyoruz.']];
let golgeKip = -1;
const kare = t => {
  const C = cekim(t), oda = C[2], l = isikKur(t); MAH.forEach(o => o.visible = !oda); SA.g.visible = !!oda; DIS.visible = !oda; for (const m of pir) m.visible = false; lm.emissiveIntensity = 5 * l;
  const kip = oda ? 1 : t > 30 ? 2 : 0; if (kip !== golgeKip) { golgeKip = kip; const s = [19, 5, 9][kip]; Object.assign(gunes.shadow.camera, { left: -s, right: s, top: s, bottom: -s }); gunes.shadow.camera.updateProjectionMatrix(); gunes.shadow.normalBias = [.05, .02, .03][kip]; gunes.target.position.set(...[[4, 0, 0], [0, .6, 0], [15.5, 0, -2.5]][kip]); gunes.target.updateMatrixWorld(); }
  if (oda) {   // odanın ışığı: yukarıdan, gölgeli; fark görünürken akşama döner
    const k = gec(t, 22, 31); gunes.position.set(-2.2, 7.6, 5.2); gunes.color.set('#fff0d6').lerp(Rk('#ffd9a0'), k); gunes.intensity = mix(2.3, 2.1, k); gok.color.set('#fff6e8'); gok.groundColor.set('#b98a66'); gok.intensity = 1.25; sc.environmentIntensity = .3; r.toneMappingExposure = .93; odaIsik.position.set(0, 2.9, .6); odaIsik.intensity = 2.2;
  } else { gunes.position.add(gunes.target.position); odaIsik.position.set(BX, 1.6, BZ + .5); odaIsik.intensity = 2.5 * l; }
  let p = 0; for (let i = 1; i < CEK.length; i++) { const c = CEK[i][0]; p = Math.max(p, gec(t, c - (i > 1 ? .35 : .12), c) * (1 - gec(t, c, c + (i > 1 ? .35 : .14)))); } perdeM.opacity = p; perde.visible = p > .003;
  if (oda) { salonKare(t); return; } disKare(t);
  surdur(taksi, TAKSI + t * .036); vapur.position.set(mix(26, 34, t / 14.3), Math.sin(t) * .05, -30); vapur.rotation.set(0, PI / 2, Math.sin(t * .8) * .015);
  marti.forEach(o => { const a = t * .2 + o.f; o.g.position.set(8 + Math.cos(a) * o.q, o.h * .8 + Math.sin(t + o.f) * .3, Math.sin(a) * o.q); o.g.rotation.y = PI - a; const k = Math.sin(t * 6 + o.f * 3) * .45; o.kn[0].rotation.z = k; o.kn[1].rotation.z = -k; });
  kopuk.forEach((o, i) => { const k = (t * .16 + i * .5) % 1; o.scale.setScalar(.97 + k * .09); o.material.opacity = Math.sin(k * PI) * .4; }); bulut.forEach((g, i) => g.position.z = [-70, 60, -150, -230, -250][i] + t * .5);
};

// ================= OYNATICI =================
// Yavaş cihazda kademe kademe iner, geri çıkmaz: [piksel oranı tavanı, gölge dokusu, kaç karede bir gölge]
const KADEME = [[1.75, 2048, 1], [1.4, 2048, 2], [1.15, 1024, 3], [.9, 1024, 6], [.7, 512, 20]], q = new URLSearchParams(location.search), sabit = q.get('kalite') === 'sabit';
const $ = s => document.querySelector(s), kutu = $('.film'), cubuk = $('#cubuk'), dugme = $('#oynat'), yazi = $('.altyazi'), az = matchMedia('(prefers-reduced-motion: reduce)').matches;
let t = 0, sonMs = 0, oynuyor = false, W = 1, H = 1, kd = 0, n = 0, top = 0, say = 0, onceki = 0, dur1 = false, gor = -1;
const adimlar = (Y, p, g) => Array.from({ length: Y.N }, (_, i) => [Y.an(Math.max(0, i + .54)), 'adim', p + (i & 1 ? .05 : -.05), g]);
const ses = sesli($('#ses'), [[.2, 'motor', .3, .2, 2.2], [2.4, 'motor', .2, .16, 1.8], [4.35, 'kutu', .1, .5], [5.9, 'tente', 0, .2], ...LOT.flatMap(l => l.yol).map(y => [y.t + y.s > FZ ? y.t + y.s + FD : y.t + y.s, 'pat', (y.b[0] - 1.5) * .35, .17]), ...[6.9, 8.1, 9.4, 10.6, 11.8, 13, 14.2].map(a => [a, 'yaz', 0, .14, .8]), ...[10.2, 12.6].map(a => [a, 'kagit', 0, .25]),
  ...adimlar(YFS[0], .4, .26), [Z.cek, 'dugme', .5, .4], [Z.indi, 'kilit', .5, .55], [Z.isik, 'pirilti', 0, .24], ...[0, 1, 2, 3].map(i => [Z.hayal + .1 + i * .13, 'dokun', -.4 + i * .27, .2]), [Z.fark, 'siparis', 0, .42], [Z.birak + .4, 'kutu', -.2, .45], [Z.birak + .5, 'kagit', -.2, .3],
  ...GY.flatMap((y, i) => adimlar(y, -.5 + i * .06, .16)), [Z.kal, 'dokun', .3, .2], [Z.otur, 'kutu', .3, .6], [Z.otur + .15, 'kilit', .3, .4], [Z.otur + .35, 'sevinc', .2, .32]], SURE);
const ciz = () => {
  kameraKoy(t); cam.aspect = W / H; cam.setViewOffset(W, H, 0, H * .05, W, H); kubbe.position.copy(cam.position);
  kare(t); ses.kare(t, oynuyor); if (!oynuyor || n++ % KADEME[kd][2] === 0) r.shadowMap.needsUpdate = true; r.render(sc, cam);
  const g = kutu.classList.contains('basladi') ? YAZI.findIndex(y => t >= y[0] && t < y[1]) : -1; if (g !== gor) { gor = g; kutu.classList.toggle('kaynakli', g === YAZI.length - 1); yazi.classList.remove('gor'); if (g >= 0) { void yazi.offsetWidth; yazi.textContent = YAZI[g][2]; yazi.classList.add('gor'); } }
  cubuk.value = t; cubuk.style.setProperty('--d', t / SURE * 100 + '%');
};
const boy = () => { W = kutu.clientWidth || 1; H = kutu.clientHeight || 1; yerles(W / H < 1); r.setPixelRatio(Math.min(devicePixelRatio || 1, W < 800 ? 1.6 : 1.75, KADEME[kd][0])); r.setSize(W, H, false); kapiCek(); ciz(); };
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
boy(); isit([2, 5, 8, 12, 17, 20, 26, 29, 34, 39]); new ResizeObserver(boy).observe(kutu); kutu.classList.add('hazir');
const modelHazir = modelSoz.then(F => { const o = F ? yeniOyna(F) : sadeOyna(); oyuncuKoy(o); isit([14, 17.4, 38.5]); });
window.FILM = { git, r, sc, cam, T, kademe: () => kd, hazir: modelHazir, oyuncu: () => oyuncu, SURE, CEK, LOT, lotSon, DUN, BUG, YFS, GYS, kisiler: { sayan, camdaki, ark, gelen0: gelen[0], gelen1: gelen[1], gelen2: gelen[2] } };
if (q.has('t')) modelHazir.then(() => git(+q.get('t') || 0)); else if (location.hash === '#oynat' && !az) Promise.race([modelHazir, new Promise(c => setTimeout(c, 4000))]).then(() => oynuyor || bas());
