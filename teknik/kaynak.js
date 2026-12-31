// Mahalle (sahne/mahalle-kaynak.js kopyası) + teknik taraf geçişi: kamera evin penceresindeki ekrana girer (projenin bölümünden girilirse o binanın kapısına: tkKameraBina),
// ekran büyüyüp görüntüyü kaplar, arayüz (ic.js: Genel panosu B) o ekranın içinde açılır. giris-kaynak.js'in kopyası, yalnız bu satırlar ve içe alınan modül farklı. Derleme: derle.sh
import * as T from 'three';
import { RoomEnvironment } from 'ortam';
import { fatihKoy } from '../sahne/fatih-ev.js';
import * as ic from './ic.js';
import { telTempo, onDerle } from '../sahne/tempo.js';
import { topla } from '../sahne/topla.js';

const kutu = document.querySelector('.sahne-kap'), tuval = document.querySelector('#sahne');
const azHareket = matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ara = (t, a, b) => kis((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
const yum = k => 1 - Math.pow(1 - k, 4), geri = k => k <= 0 ? 0 : 1 + 2.4 * Math.pow(k - 1, 3) + 1.4 * Math.pow(k - 1, 2);
let tohum = 5; const R = () => (tohum = (tohum * 1664525 + 1013904223) >>> 0) / 4294967296;

const IS = document.querySelector('main').dataset.is;   // iş sayfasındaysak binanın adı
let r; try { r = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' }); } catch (h) {   // 3D açılmıyorsa sabit resim
  const i = new Image(); i.className = 'yedek'; i.alt = ''; i.src = new URL(`../img/bina-${IS || 'ada'}.webp?v=4`, import.meta.url); kutu.append(i); throw h;
}
r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.ACESFilmicToneMapping;
const sc = new T.Scene(); sc.background = new T.Color();
sc.environment = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture;
const cam = new T.PerspectiveCamera(18, 1, 5, 400);

// ---- yardımcılar
const mlz = new Map();
const std = (c, o) => { const k = c + JSON.stringify(o || 0); if (!mlz.has(k)) { const m = new T.MeshStandardMaterial({ color: c, roughness: .82, ...o }); m.userData.tur = JSON.stringify(o || 0); mlz.set(k, m); } return mlz.get(k); };
const ekle = (g, m, p = sc, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
const grup = (p = sc, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
const sekil = (w, h, q, s = new T.Shape()) => {
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + q, y); s.lineTo(x + w - q, y); s.absarc(x + w - q, y + q, q, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - q); s.absarc(x + w - q, y + h - q, q, 0, Math.PI / 2);
  s.lineTo(x + q, y + h); s.absarc(x + q, y + h - q, q, Math.PI / 2, Math.PI);
  s.lineTo(x, y + q); s.absarc(x + q, y + q, q, Math.PI, Math.PI * 1.5); return s;
};
const cokgen = n => new T.Shape(n.map(a => new T.Vector2(a[0], a[1])));
// köşesi yuvarlak blok; y tabandır
const blok = (p, w, h, d, c, x = 0, y = 0, z = 0, q = .12, o) => {
  const b = Math.min(.05, h * .3, q * .9), g = new T.ExtrudeGeometry(sekil(w - 2 * b, d - 2 * b, Math.max(.01, q - b)), { depth: h - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: h < .2 || w < .3 ? 1 : 3, curveSegments: q < .1 ? 2 : 8 });
  g.rotateX(-Math.PI / 2); g.translate(0, b, 0); return ekle(g, typeof c === 'string' ? std(c, o) : c, p, x, y, z);
};
const kup = (p, w, h, d, c, x, y, z) => ekle(new T.BoxGeometry(w, h, d), typeof c === 'string' ? std(c) : c, p, x, y, z);
const sil = (p, a, b, h, c, x = 0, y = 0, z = 0, n = 20, o) => ekle(new T.CylinderGeometry(a, b, h, n).translate(0, h / 2, 0), typeof c === 'string' ? std(c, o) : c, p, x, y, z);
const kure = (p, q, c, x, y, z, o) => ekle(new T.SphereGeometry(q, 20, 14), std(c, o), p, x, y, z);
const torna = (p, n, c, o) => ekle(new T.LatheGeometry(n.map(a => new T.Vector2(a[0], a[1])), 32), std(c, o), p);
const duz = (s, c, y, o) => { const m = ekle(new T.ShapeGeometry(s, 24), new T.MeshStandardMaterial({ color: c, roughness: .82, ...o }), sc, 0, y, 0); m.rotation.x = -Math.PI / 2; m.castShadow = false; return m; };
const yenile = [];   // tabelalar yazı tipleri gelince yeniden çizilir
const doku = (w, h, f) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); f(x, w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  yenile.push(() => { x.clearRect(0, 0, w, h); f(x, w, h); t.needsUpdate = true; }); return t;
};
const isikli = [];   // [malzeme, gündüz, gece]
const pano = (p, w, h, f, x, y, z, ry = 0, gece = .9) => {
  const t = doku(Math.round(w * 200), Math.round(h * 200), f), m = new T.MeshStandardMaterial({ map: t, roughness: .7, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0 });
  isikli.push([m, .04, gece]); const o = ekle(new T.PlaneGeometry(w, h), m, p, x, y, z); o.rotation.y = ry; o.castShadow = false; return o;
};
const camM = (renk = '#ffcf87', g = 1.5, gunduz = '#5f8fa3') => { const m = new T.MeshStandardMaterial({ color: gunduz, roughness: .18, envMapIntensity: 1.6, emissive: renk, emissiveIntensity: 0 }); isikli.push([m, 0, g]); return m; };
const CAM = camM(), CAM2 = camM('#ffb96a', 1.1), CAM0 = camM('#7fa0ff', .12);
const herCam = () => R() < .33 ? CAM0 : R() < .5 ? CAM2 : CAM;
const pencere = (p, w, h, x, y, z, yan = 0, cerc = '#fff6e6', m) => {
  const g = grup(p, x, y, z); g.rotation.y = yan ? Math.PI / 2 : 0;
  kup(g, w + .16, h + .16, .1, cerc, 0, 0, 0); kup(g, w, h, .13, m || herCam(), 0, 0, 0).castShadow = false; kup(g, .05, h, .16, cerc, 0, 0, 0);
  blok(g, w + .3, .08, .22, cerc, 0, -h / 2 - .14, .06, .03); return g;
};
const tente = (p, w, d, a, b, x, y, z) => {
  const g = grup(p, x, y, z), n = Math.round(w / .42), s = w / n; g.rotation.x = .42;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? a : b, X = -w / 2 + s * (i + .5); kup(g, s, .07, d, c, X, 0, d / 2);
    const e = ekle(new T.CylinderGeometry(s / 2, s / 2, .06, 18), std(c), g, X, -.02, d - .02); e.rotation.x = Math.PI / 2 - .42;
  }
};
const yz = (x, s, a, b, f, c, al = 'center') => { x.font = f; x.fillStyle = c; x.textAlign = al; x.fillText(s, a, b); };

// ---- deniz ve ada
const deniz = duz(cokgen([[-400, -400], [400, -400], [400, 400], [-400, 400]]), '#12696f', -.95, { roughness: .55 });
const sig = duz(sekil(26, 26, 7), '#2a8f8e', -.93, { roughness: .6 });
const kopuk = [0, 1].map(i => {
  const s = sekil(22.2, 22.2, 5); s.holes.push(sekil(21.9, 21.9, 4.9, new T.Path()));
  const m = duz(s, '#fff', -.9 + i * .005); m.material = new T.MeshBasicMaterial({ transparent: true, opacity: .5, depthWrite: false }); m.receiveShadow = false; return m;
});
blok(sc, 20.6, .5, 20.6, '#c9a877', 0, -1.0, 0, 3.4); blok(sc, 20, .62, 20, '#eadfc9', 0, -.62, 0, 3.2);
{ const s = sekil(17.5, 17.5, 2.8); s.holes.push(sekil(14.1, 14.1, 1.5, new T.Path())); duz(s, '#565d70', .012); }
const YOL = sekil(15.8, 15.8, 2.2).getSpacedPoints(400).map(v => new T.Vector3(v.x, 0, -v.y));
{
  const n = 56, im = new T.InstancedMesh(new T.BoxGeometry(.1, .01, .5), std('#f4ead6'), n), m = new T.Object3D();
  for (let i = 0; i < n; i++) { const k = Math.floor(i / n * 400), a = YOL[k], b = YOL[k + 1]; m.position.set(a.x, .02, a.z); m.lookAt(b.x, .02, b.z); m.updateMatrix(); im.setMatrixAt(i, m.matrix); }
  im.receiveShadow = true; sc.add(im);
}
[[-3.6, 3.7, '#a9c983'], [3.6, 3.7, '#b5cb8e'], [3.6, -3.7, '#eec9b6'], [-3.6, -3.7, '#c9c0ae']].forEach(([x, z, c]) => blok(sc, 6.1, .1, 6, c, x, 0, z, .5));
blok(sc, 1.1, .03, 14, '#dccbab', 0, 0, 0, .2); blok(sc, 14, .034, 1.1, '#dccbab', 0, 0, 0, .2);

const bina = {}, lacivert = '#1b2238', sari = '#F2A900';
const yap = (ad, x, z) => { const g = grup(sc, x, .1, z); g.userData.ad = ad; return bina[ad] = g; };
// projeden teknik tarafa girişte kameranın daldığı kapı/vitrin/pencere camı: o: cam yüzeyinin ortası, hemen önünde (binayla birlikte ölçeklenir), w/h: camın ölçüsü,
// yaw/el: son yaklaşmanın yönü (önündeki ağaç, tente, komşu bina ve iskeleye çarpmayan açık bir doğru), renk: cephe (proje sayfasının başı da bu renkte)
const KAPI = {};
const kapi = (ad, g, x, y, z, w, h, yaw, el, renk) => { const o = new T.Object3D(); o.position.set(x, y, z); g.add(o); KAPI[ad] = { o, w, h, yaw, el, renk }; };

// ---- Dost: internet kafe ve yazılım
{
  const g = yap('dost', 3, -14.8), on = 1.16; g.position.y = 0;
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
  // çatıdaki amblem
  const rz = grup(g, 1.15, 4.06, -.5); rz.rotation.y = .75; sil(rz, .07, .07, .5, '#8d93a3', -.4); sil(rz, .07, .07, .5, '#8d93a3', .4);
  const ic = grup(rz, 0, 1.15, 0), b = { depth: .1, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2 };
  ekle(new T.ExtrudeGeometry(sekil(1.7, 1.7, .4), { ...b, depth: .22 }), std(lacivert), ic, 0, 0, -.14);
  const kr = new T.MeshStandardMaterial({ color: '#fff7e8', emissive: '#fff7e8', emissiveIntensity: 0 }), sr = new T.MeshStandardMaterial({ color: sari, emissive: sari, emissiveIntensity: 0 }); isikli.push([kr, .05, .9], [sr, .05, 1]);
  ekle(new T.ExtrudeGeometry(sekil(.34, .34, .04), b), kr, ic, -.42, -.3, .1); ekle(new T.ExtrudeGeometry(sekil(.34, .34, .04), b), kr, ic, -.42, .3, .1);
  ekle(new T.ExtrudeGeometry(cokgen([[-.14, -.6], [.14, -.6], [.68, 0], [.14, .6], [-.14, .6], [.4, 0]]), b), sr, ic, 0, 0, .1);
  blok(g, .9, .5, .7, '#b9bec9', -1.5, 4.06, -1.4, .08); sil(g, .34, .34, .7, '#e9e4d8', -.4, 4.06, -1.8);
}

// ---- Borsa Panel: sütunlu cephe, çatıda mum grafiği, yan cephede dev ekran (örnek veri)
let grafik; const mumlar = [];
{
  const g = grup(yap('borsa', 15.2, -3.6), 1.15, 0, -1.05), on = .95, gv = '#3565c4', ac = '#f1f4fb';
  bina.borsa.position.y = 0; g.scale.setScalar(.75);
  blok(g, 5.3, .14, 4.9, '#cdd5e6', 0, 0, -.3, .1); blok(g, 5, .14, 4.5, ac, 0, .14, -.35, .1);
  // sol tarafı bitti, sağ tarafı hâlâ tuğla ve kolon
  blok(g, 3.2, 3, 3, gv, -.7, .28, -.75, .1); [[2.12, .5], [2.12, -2], [1.1, -2]].forEach(([x, z]) => blok(g, .28, 2.9, .28, '#c9c6be', x, .28, z, .03));
  for (let j = 0; j < 10; j++) { const n = 5 - (j > 6 ? j - 6 : 0); for (let i = 0; i < n; i++) kup(g, .25, .19, .16, (i + j) % 2 ? '#d9694a' : '#c85c3f', 1 + i * .27, .4 + j * .21, on - .3); }
  kup(g, 1, 1.75, .08, herCam(), -1.45, 1.45, on - .18); kup(g, 1, 2, .08, camM('#bfe0ff', 1.6, '#9fc6d6'), 0, 1.3, on - .18);
  kapi('borsa', g, 0, 1.3, on - .13, 1, 2, .1, .3, gv);   // sütunların arasındaki uzun cam kapı
  [-2.05, -.8, .8, 2.05].forEach((x, i) => { const ac = i > 2 ? '#c9c6be' : '#f1f4fb'; blok(g, .5, .14, .5, ac, x, .28, on + .4, .04); sil(g, .17, .2, 2.5, ac, x, .42, on + .4, 20); blok(g, .5, .16, .5, ac, x, 2.9, on + .4, .04); });
  blok(g, 5, .82, 4.4, ac, 0, 3.06, -.35, .1);
  pano(g, 4.3, .6, (x, w, h) => { x.fillStyle = ac; x.fillRect(0, 0, w, h); yz(x, 'BORSA PANEL', w / 2, h * .76, `900 ${h * .72}px Archivo`, '#1f3f8a'); }, 0, 3.47, 1.87, 0, .8);
  const cz = (x, w, h, t = 0) => {
    x.fillStyle = '#111728'; x.fillRect(0, 0, w, h); x.strokeStyle = '#26304a'; x.lineWidth = 2; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, h * i / 5); x.lineTo(w, h * i / 5); x.stroke(); }
    [['#38bdf8', .42, 0], ['#34d399', .6, 2.1], ['#f59e0b', .72, 4.2]].forEach(([c, o, f]) => {
      x.strokeStyle = c; x.lineWidth = 7; x.lineJoin = 'round'; x.beginPath();
      for (let i = 0; i <= 40; i++) { const u = i / 40, v = o + Math.sin(u * 5 + f + t * .5) * .12 + Math.sin(u * 17 + f * 3 + t * .9) * .045 - u * (c === '#34d399' ? .28 : .04); i ? x.lineTo(u * w, v * h) : x.moveTo(0, v * h); } x.stroke();
    });
  };
  blok(g, .12, 2.2, 2.6, '#0c1120', 2.32, .6, -.75, .05); const ek = pano(g, 2.4, 2, cz, 2.4, 1.7, -.75, Math.PI / 2, 1); isikli.find(a => a[0] === ek.material)[1] = .55;
  grafik = t => {
    const c = ek.material.map.image; cz(c.getContext('2d'), c.width, c.height, t); ek.material.map.needsUpdate = true;
    mumlar.forEach((m, i) => { m.scale.y = 1 + Math.sin(t * .9 + i * 1.3) * .22; });
  };
  const yesil = camM('#2fd08f', .75, '#2fb583'), kirmizi = camM('#ff5d6c', .75, '#e2505f');
  [[.7, 0], [1.05, 0], [.8, 1], [1.3, 0], [1.1, 1], [1.65, 0], [2.1, 0]].forEach(([h, k], i) => {
    if (i > 4) { [-.1, .1].forEach(a => sil(g, .025, .025, .6, '#b5623a', -1.95 + i * .65 + a, 3.88, -.5 + a, 5)); return; }   // son iki mum daha takılmadı
    const m = grup(g, -1.95 + i * .65, 3.88, -.5), c = k ? kirmizi : yesil; blok(m, .4, h, .4, c, 0, .18, 0, .05); sil(m, .04, .04, h + .5, c, 0, 0, 0, 8); mumlar.push(m);
  });
}

// ---- Sophram: salonda sipariş, mutfakta fiş
const masalar = []; let fis;
{
  const g = yap('sophram', 3.6, 3.7), on = -.5, altin = { metalness: .55, roughness: .3 };
  blok(g, 5.2, 2.5, 2.2, '#2c5a47', 0, 0, -1.6, .14); blok(g, 5.4, .2, 2.4, '#fbf3e4', 0, 2.5, -1.6, .14);
  blok(g, .85, 1.5, .12, '#b4532a', -1.75, .04, on, .05); kup(g, .5, .7, .06, CAM, -1.75, 1, on + .06);
  kapi('sophram', g, -1.75, 1, on + .1, .5, .7, .3, .32, '#2c5a47');   // terasın solundaki turuncu kapı; ışık zincirinin üstünden, tentenin altından
  pencere(g, 2.5, .95, .75, 1, on, 0, '#fbf3e4', camM('#ffcf87', 1.7, '#ffe0a8')); pencere(g, 1, .9, 2.6, 1.1, -1.6, 1);
  tente(g, 5, .95, '#fbf3e4', '#b4532a', 0, 2.1, on);
  const tab = (x, w, h) => { const f = `700 ${h * .8}px Fr`; x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); x.font = f; const n = x.measureText('Sophram.').width, X = (w - n) / 2; yz(x, 'Sophram', X, h * .7, f, '#24392f', 'left'); yz(x, '.', X + x.measureText('Sophram').width, h * .7, f, '#b4532a', 'left'); };
  blok(g, 3.6, 1, .14, '#fbf3e4', 0, 2.62, on - .05, .08); pano(g, 3.4, .86, tab, 0, 3.12, on + .035, 0, 1);
  blok(g, 5.4, .06, 3.1, '#c98e5c', 0, .02, 1.25, .2);
  for (let i = 0; i < 6; i++) {
    const x = -1.7 + (i % 3) * 1.7, z = .55 + (i > 2 ? 1.45 : 0), m = new T.MeshStandardMaterial({ color: '#f5ead6', roughness: .6 });
    sil(g, .06, .06, .5, '#6b5a4a', x, .08, z); sil(g, .46, .46, .08, m, x, .56, z, 32); masalar.push({ m, x, z });
    [-.62, .62].forEach(a => { blok(g, .34, .07, .34, '#f5ead6', x + a, .36, z, .08); blok(g, .07, .36, .34, '#f5ead6', x + a * 1.27, .42, z, .03); sil(g, .12, .15, .28, '#8a6f55', x + a, .08, z, 8); });
  }
  [[-1.7, .55, '#e2604a', -.62], [0, 2, '#3f78b5', .62], [1.7, .55, '#f0b23c', .62], [1.7, 2, '#7a5aa8', -.62]].forEach(([x, z, c, a]) => { sil(g, .13, .17, .42, c, x + a, .42, z, 14); kure(g, .13, '#e7b48e', x + a, .95, z); kure(g, .135, '#3a2a22', x + a, 1, z - .02).scale.set(1, .7, 1); });
  const k = grup(g, 1.4, 2.7, -1.9); torna(k, [[.75, .08], [.72, .3], [.55, .68], [.2, .92], [0, .95]], '#d9a441', altin); sil(k, .95, .95, .08, '#d9a441', 0, 0, 0, 32, altin); kure(k, .12, '#d9a441', 0, 1.05, 0, altin);
  [-2.6, 2.6].forEach(x => sil(g, .035, .035, 1.9, '#6b5a4a', x, .05, 2.7, 8));
  const ip = new T.QuadraticBezierCurve3(new T.Vector3(-2.6, 1.95, 2.7), new T.Vector3(0, 1.1, 2.8), new T.Vector3(2.6, 1.95, 2.7)); ekle(new T.TubeGeometry(ip, 24, .012, 5), std('#4a3f36'), g);
  const am = camM('#ffcf87', 4, '#ffe9bd'); ip.getPoints(11).slice(1, -1).forEach(v => ekle(new T.SphereGeometry(.07, 10, 8), am, g, v.x, v.y - .07, v.z));
  fis = grup(g); const ft = doku(300, 360, (x, w, h) => { x.fillStyle = '#fffdf8'; x.fillRect(0, 0, w, h); yz(x, 'Masa 5', 28, 84, '700 62px Fr', '#24392f', 'left'); ['2 Pide', '1 Mercimek', '1 Künefe'].forEach((s, i) => yz(x, s, 28, 160 + i * 60, '600 40px Dm', '#4a3f36', 'left')); });
  ekle(new T.PlaneGeometry(.95, 1.14), new T.MeshStandardMaterial({ map: ft, side: T.DoubleSide, emissive: '#fff', emissiveMap: ft, emissiveIntensity: .25 }), fis).rotation.y = .75;
}

// ---- Leyla Pektaş: mağaza
{
  const g = yap('leyla', 3.6, -3.7), on = 1.7, kr = '#fff4ec', lc = '#22315a';
  blok(g, 4.6, 4.2, 4, '#edc9bd', 0, 0, -.3, .14); blok(g, 4.8, .2, 4.2, kr, 0, 4.2, -.3, .14); blok(g, 4.7, .12, 4.1, kr, 0, 2.2, -.3, .14);
  kup(g, 2.5, 1.35, .1, camM('#ffd9b0', 1.3, '#f9e9df'), -.75, .98, on + .02); kup(g, 2.66, .12, .34, kr, -.75, .28, on + .1);
  [[lc, .7], ['#d88f86', .9], ['#f5e2c0', .6], ['#8c4b55', .8], [lc, .55]].forEach(([c, h], i) => { const x = -1.72 + i * .48; sil(g, .14, .15, h, c, x, .34, on + .2, 16); sil(g, .06, .06, .12, '#e4b765', x, .34 + h, on + .2, 10); });
  blok(g, .85, 1.6, .12, lc, 1.45, .04, on + .03, .05); kup(g, .55, 1, .06, CAM, 1.45, 1, on + .1);
  kapi('leyla', g, 1.45, 1, on + .14, .55, 1, .55, .3, '#edc9bd');   // mağazanın kapısı; köşedeki lambayla Sophram'ın arasından
  tente(g, 4.3, .8, kr, lc, 0, 2.2, on);
  pano(g, 3.6, .84, (x, w, h) => { x.fillStyle = '#edc9bd'; x.fillRect(0, 0, w, h); yz(x, 'Leyla Pektaş', w / 2, h * .7, `italic 600 ${h * .68}px Fr`, lc); }, 0, 2.76, on + .03, 0, .5);
  [-1.4, 0, 1.4].forEach(x => pencere(g, .75, .6, x, 3.66, on - .02, 0, kr));
  [.8, -.6, -1.8].forEach(z => { pencere(g, .7, .8, 2.3, 3.3, z, 1, kr); pencere(g, .7, .9, 2.3, 1.15, z, 1, kr); });
  const s = grup(g, .2, 4.4, -.4); torna(s, [[0, 0], [.62, 0], [.68, .08], [.68, 1.25], [.55, 1.5], [.22, 1.62], [.22, 1.75], [0, 1.75]], kr, { roughness: .4 });
  sil(s, .3, .3, .26, '#e4b765', 0, 1.72, 0, 24, { metalness: .5, roughness: .3 }); sil(s, .07, .07, .3, '#e4b765', 0, 1.95, 0); blok(s, .22, .12, .62, '#e4b765', 0, 2.2, .16, .05); sil(s, .69, .69, .62, lc, 0, .37, 0, 32);
}

// ---- Sayda: bitmiş bina, çatısında dev baret
{
  const g = yap('sayda', -3.6, -3.7), s = '#f6b417'; blok(g, 3.6, 7.62, 3.6, '#454a86', .5, 0, .3, .12);
  for (let k = 0; k < 7; k++) { const y = .95 + k * 1.02; blok(g, 3.72, .1, 3.72, '#e8e6f2', .5, y + .42, .3, .12); for (let i = 0; i < 4; i++) { kup(g, .6, .66, .08, herCam(), -.78 + i * .85, y, 2.1); kup(g, .08, .66, .6, herCam(), 2.3, y, -.98 + i * .85); } }
  kapi('sayda', g, .07, .95, 2.15, .6, .66, .5, .38, '#454a86');   // kapısı yok: ön cephenin zemin kat penceresi, parkın üstünden
  const ta = (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .76, `900 ${h * .74}px Archivo`, '#2f3192'); };
  blok(g, 3.76, .16, 3.76, '#e8e6f2', .5, 7.56, .3, .12); blok(g, 3.7, .34, .12, '#e8e6f2', .5, 7.7, -1.5, .05); blok(g, .12, .34, 3.7, '#e8e6f2', -1.3, 7.7, .3, .05);
  blok(g, 3, .74, .12, '#fff', .5, 7.74, 2.12, .05); pano(g, 2.8, .62, ta, .5, 8.11, 2.2, 0, .8); blok(g, .12, .74, 3, '#fff', 2.32, 7.74, .3, .05); pano(g, 2.8, .62, ta, 2.4, 8.11, .3, Math.PI / 2, .8);
  // baret: kubbe, üç kabartma, çepeçevre kenar, önde siperlik
  sil(g, .95, 1.05, 1.02, '#cfcabd', .5, 7.7, .3, 32); const b = grup(g, .5, 8.8, .3), sr = std(s, { roughness: .32 }); b.rotation.y = .42; b.scale.setScalar(1.12);
  const kub = ekle(new T.SphereGeometry(1.14, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2), sr, b); kub.scale.set(1, .98, 1.16);
  [[0, .1, 1], [-.42, .065, .925], [.42, .065, .925]].forEach(([x, q, k]) => { const o = ekle(new T.TorusGeometry(1.14 * k, q, 10, 40, Math.PI), sr, b, x, 0, 0); o.rotation.y = Math.PI / 2; o.scale.set(1.16, .98, 1); });
  const kn = sil(b, 1.3, 1.34, .1, sr, 0, -.08, 0, 56); kn.scale.z = 1.16; const sp = sil(b, 1.02, 1.1, .09, sr, 0, -.09, .86, 48); sp.scale.z = .98;
}
// ---- Fatih'in evi: köprüyle bağlı adacık
let ben, bayrak, ekran;
// penceredeki ekran ve üstündeki kod satırları (tuvale çizilir, geçişte satırlar arayüzün satırlarına kayar)
const EW = .74, EH = .46, EC = document.createElement('canvas'); EC.width = 1280; EC.height = 800;
const ex = EC.getContext('2d'), ekranDoku = new T.CanvasTexture(EC); ekranDoku.colorSpace = T.SRGBColorSpace; ekranDoku.anisotropy = 8;
const KOD = [[0, .34, '#F2A900'], [.06, .5, '#fff6e4'], [.06, .3, '#48d6a0'], [.12, .42, '#fff6e4'], [.12, .24, '#F2A900'], [.06, .36, '#fff6e4'], [0, .16, '#48d6a0'], [0, .44, '#fff6e4']];
let ekranSon = '';
const ekranCiz = (sx = 1, sy = 1, k = 0, H = null) => {
  const anah = [sx, sy, k].map(v => v.toFixed(4)).join(); if (anah === ekranSon) return; ekranSon = anah;
  const w = EC.width, h = EC.height, X = u => (.5 + (u - .5) / sx) * w, Y = v => (.5 + (v - .5) / sy) * h, hap = (x, y, a, b) => { ex.beginPath(); ex.roundRect(x, y, Math.max(1, a), Math.max(1, b), Math.min(a, b) / 2); ex.fill(); };
  ex.globalAlpha = 1; ex.fillStyle = '#101a33'; ex.fillRect(0, 0, w, h);
  if (k > 0 && H) { const a = H.alan; ex.globalAlpha = k; ex.fillStyle = '#16223f'; ex.beginPath(); ex.roundRect(a.x * w, a.y * h, a.w * w, a.h * h, [Math.min(a.r * w, a.rh * h)]); ex.fill(); }
  KOD.forEach(([g, l, c], i) => {
    const y = .15 + i * .095, b = { x: X(.1 + g), y: Y(y), w: l / sx * w, h: .05 / sy * h }, t = H?.sat[i];
    if (t && k > 0) { const d = { x: t.x * w, w: t.w * w, h: t.h * h * (t.k ? .5 : .4) }; d.y = (t.y + t.h / 2) * h - d.h / 2; for (const n in b) b[n] = b[n] + (d[n] - b[n]) * k; }
    else if (k > 0) { ex.globalAlpha = 1 - k; ex.fillStyle = c; hap(b.x, b.y, b.w, b.h); return; }
    ex.globalAlpha = 1 - k; ex.fillStyle = c; hap(b.x, b.y, b.w, b.h);
    if (k > 0) { ex.globalAlpha = k * .14; ex.fillStyle = '#fff6e4'; hap(b.x, b.y, b.w, b.h); }
  });
  ex.globalAlpha = 1; ekranDoku.needsUpdate = true;
};
ekranCiz();
{
  const X = -14.6, Z = 1.6, kr = '#fff4e2', kir = '#c4492f';
  const s2 = duz(sekil(9.4, 8.6, 3.4), '#2a8f8e', -.925, { roughness: .6 }); s2.position.x = X; s2.position.z = Z; s2.material = sig.material;
  blok(sc, 6.5, .5, 5.9, '#c9a877', X, -1, Z, 2.1); blok(sc, 6.1, .62, 5.5, '#a9c983', X, -.62, Z, 2);
  // köprü
  for (let i = 0; i < 9; i++) { const k = i / 8, y = Math.sin(k * Math.PI) * .38; blok(sc, .3, .1, 1.1, i % 2 ? '#b98552' : '#a9794e', mix(-11.9, -9.6, k), -.02 + y, Z, .03); if (i % 2 === 0) [-.52, .52].forEach(z => sil(sc, .035, .035, .5, '#f6e9d0', mix(-11.9, -9.6, k), y, Z + z, 8)); }
  [-.52, .52].forEach(z => ekle(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(-11.95, .5, Z + z), new T.Vector3(-10.75, 1.28, Z + z), new T.Vector3(-9.55, .5, Z + z)), 16, .035, 6), std('#f6e9d0')));
  const g = yap('fatih', X, Z); g.position.y = 0;
  blok(g, 3.5, 2.3, 2.5, kr, -.5, 0, -.8, .1); blok(g, 3.62, .2, 2.62, '#2f6f78', -.5, 0, -.8, .1);
  // çatı
  const ct = new T.ExtrudeGeometry(cokgen([[-1.68, 0], [1.68, 0], [0, 1.45]]), { depth: 3.9, bevelEnabled: true, bevelThickness: .04, bevelSize: .05, bevelSegments: 2 }); ct.rotateY(Math.PI / 2); ct.translate(-1.95, 0, 0);
  ekle(ct, std(kir), g, -.5, 2.3, -.8); for (let i = 0; i < 4; i++) { const k = (i + .6) / 4.4, b = kup(g, 3.96, .05, .07, '#a93a24', -.5, 2.34 + (1 - k) * 1.45 + .05, -.8 + k * 1.68 + .02); b.rotation.x = .71; }
  blok(g, .42, 1.3, .42, '#e9d6bb', -1.5, 2.9, -1.3, .05); blok(g, .54, .14, .54, kir, -1.5, 4.16, -1.3, .05);
  // ön cephe: kapı, büyük pencere ve içerideki ekran
  const on = .45; blok(g, .8, 1.45, .12, '#2f6f78', .62, .04, on, .06); ekle(new T.SphereGeometry(.05, 10, 8), std(sari), g, .88, .72, on + .1); blok(g, 1.1, .1, .6, '#e9d6bb', .62, 0, on + .3, .05);
  pencere(g, 1.6, 1.05, -1.15, 1.18, on, 0, '#fff', camM('#ffcf87', 1.5, '#7fb0bb')); kup(g, EW + .08, EH + .08, .05, lacivert, -.98, 1.02, on + .1);
  // ekran: ışıktan etkilenmeyen düz yüzey; son karede rengi arayüzün zeminiyle birebir aynı
  ekran = ekle(new T.PlaneGeometry(EW, EH), new T.MeshBasicMaterial({ map: ekranDoku, toneMapped: false }), g, -.98, 1.02, on + .128); ekran.castShadow = ekran.receiveShadow = false;
  blok(g, 1.8, .2, .3, '#a9794e', -1.15, .42, on + .2, .04); blok(g, 1.66, .16, .2, '#3f7d55', -1.15, .6, on + .2, .08);
  pencere(g, .9, .8, 1.26, 1.25, -.8, 1, '#fff');
  // posta kutusu, bank, sandal
  sil(g, .05, .05, .75, '#7d5638', 2.15, 0, 1.35, 8); blok(g, .36, .32, .56, sari, 2.15, .72, 1.35, .12); bayrak = grup(g, 2.36, .9, 1.2); kup(bayrak, .04, .34, .05, kir, 0, .17, 0); kup(bayrak, .04, .12, .16, kir, 0, .3, .07);
  blok(g, 1.1, .08, .4, '#b98552', -1.5, .34, 1.75, .04); [-1.9, -1.1].forEach(x => blok(g, .08, .34, .34, '#2b3148', x, 0, 1.75, .02));
  const sn = grup(sc, X + .3, -.62, Z + 3.75); sn.rotation.y = 1.2; ekle(new T.SphereGeometry(.62, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std('#e2604a', { side: T.DoubleSide }), sn, 0, .3, 0).scale.set(.75, .8, 1.7); [-.35, .25].forEach(z => kup(sn, .84, .05, .18, '#f6e9d0', 0, .2, z));
  // Fatih: asıl model fatih-ev.js'ten gelir; buradaki sade hâli yalnız model inemezse görünür
  ben = grup(g, 1.45, .02, 1.75); ben.rotation.y = .75; ben.scale.setScalar(1.2);
  [-.07, .07].forEach(x => { sil(ben, .05, .045, .5, '#2b3148', x, .04, 0, 10); blok(ben, .1, .06, .17, '#f3efe6', x, 0, .03, .03); });
  sil(ben, .15, .125, .5, '#54585f', 0, .52, 0, 18).scale.z = .72; kure(ben, .15, '#54585f', 0, 1.01, 0).scale.set(1, .35, .72); sil(ben, .045, .05, .12, '#e9b795', 0, 1.02, 0, 10);
  const bs = grup(ben, 0, 1.21, 0); kure(bs, .105, '#e9b795', 0, 0, 0).scale.y = 1.15; kure(bs, .1, '#8a4b2a', 0, -.05, .018).scale.set(1, .75, .95);
  [[0, .1, -.015, .09], [.065, .08, -.02, .062], [-.065, .08, -.02, .062], [0, .04, -.07, .085], [.088, .02, -.035, .045], [-.088, .02, -.035, .045], [.035, .115, .04, .052], [-.045, .115, .04, .05]].forEach(([x, y, z, q]) => kure(bs, q, '#35241c', x, y, z));
  [-.036, .036].forEach(x => kure(bs, .012, '#1c1c22', x, .02, .1));
  const kl = grup(ben, .165, .98, 0); sil(kl, .04, .045, .24, '#54585f', 0, 0, 0, 10); sil(kl, .034, .036, .24, '#e9b795', 0, .22, 0, 10); kure(kl, .045, '#e9b795', 0, .48, 0); ben.userData.kol = kl;
  const k2 = grup(ben, -.175, .98, 0); k2.rotation.z = -.07; sil(k2, .036, .034, .24, '#e9b795', 0, -.48, 0, 10); sil(k2, .045, .04, .26, '#54585f', 0, -.26, 0, 10); kure(k2, .045, '#e9b795', 0, -.5, 0); ben.userData.kol2 = k2;
}
// ---- Şirketler adası: CyfTech (cam ofis) ve Dost yan yana
{
  const X = .45, Z = -14.8, KX = -.1, ko = '#151b2c', mv = '#38bdf8';
  const s2 = duz(sekil(14.4, 9.4, 3.4), '#2a8f8e', -.925); s2.position.x = X; s2.position.z = Z; s2.material = sig.material;
  blok(sc, 12, .5, 6.3, '#c9a877', X, -1, Z, 2.1); blok(sc, 11.6, .62, 5.9, '#d8d3c6', X, -.62, Z, 2);
  for (let i = 0; i < 9; i++) blok(sc, 1.2, .09, .28, i % 2 ? '#cfd3da' : '#bfc4cd', KX, -.04, mix(-11.95, -9.6, i / 8), .03);
  [-.58, .58].forEach(x => { kup(sc, .04, .04, 2.6, '#2b3148', KX + x, .5, -10.8); [-11.9, -11.15, -10.4, -9.7].forEach(z => sil(sc, .03, .03, .5, '#2b3148', KX + x, 0, z, 8)); });
  const g = yap('cyf', -2.65, Z); g.position.y = 0;
  blok(g, 3.9, .16, 3.9, '#e9e6dc', 0, 0, -.3, .1); blok(g, 3.4, 5, 3.4, ko, 0, .12, -.3, .1); blok(g, 3.6, .16, 3.6, '#e9e6dc', 0, 5.1, -.3, .1);
  // cam cephe
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) { if (k === 0 && i === 1) continue; kup(g, .72, .95, .06, herCam(), -1.17 + i * .78, .78 + k * 1.16, 1.41).castShadow = false; }
  kup(g, .78, 1.2, .08, camM('#bfe6ff', 1.6, '#9fc6d6'), -.39, .72, 1.42); blok(g, 1.3, .08, .6, mv, -.39, 1.42, 1.65, .03);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) kup(g, .06, .95, .72, herCam(), 1.71, .78 + k * 1.16, -1.47 + i * .78).castShadow = false;
  // çatı tabelası
  const tb = (x, w, h) => { x.fillStyle = ko; x.fillRect(0, 0, w, h); const f = `700 ${h * .74}px Dm`; x.font = f; const n = x.measureText('cyftech').width, a = (w - n) / 2; yz(x, 'cyf', a, h * .7, f, '#fff', 'left'); yz(x, 'tech', a + x.measureText('cyf').width, h * .7, f, mv, 'left'); };
  [-1, 1].forEach(x => sil(g, .05, .05, .5, '#8d93a3', x, 5.2, 1.1)); blok(g, 3.2, .95, .16, ko, 0, 5.55, 1.1, .06); pano(g, 3, .78, tb, 0, 6.02, 1.2, 0, 1);
  blok(g, .9, .5, .9, '#b9bec9', -.8, 5.26, -1.2, .06);
}
// ---- Yapım aşaması: yeni başlayan işler (yarım bina + kule vinç, yanında kazılan temel)
let vinc2, yuk2, kepce, usta;
{
  const X = 15.2, Z = -3.6, bt = '#c9c6be', dm = '#b5623a', is2 = '#d9a441', kr = '#fff4e2';
  const s2 = duz(sekil(10.2, 9.6, 3.4), '#2a8f8e', -.925); s2.position.x = X; s2.position.z = Z; s2.material = sig.material;
  blok(sc, 7.6, .5, 7, '#c9a877', X, -1, Z, 2); blok(sc, 7.2, .62, 6.6, '#d9b98a', X, -.62, Z, 1.9);
  for (let i = 0; i < 6; i++) blok(sc, .3, .09, 1.2, i % 2 ? '#b98552' : '#a9794e', mix(9.8, 11.7, i / 5), -.03, Z, .03);
  const g = bina.borsa;
  // iskele
  for (const x of [1.75, 2.45, 3.15]) for (const z of [.72, 1.12]) sil(g, .028, .028, 2.15, is2, x, 0, z, 6);
  for (const y of [.65, 1.35]) { blok(g, 1.65, .06, .5, '#b98552', 2.45, y, .92, .02); kup(g, 1.5, .035, .035, is2, 2.45, y + .5, 1.12); } kup(g, .03, 1.15, .03, is2, 2.1, .42, 1.13).rotation.z = .85;
  // kule vinç
  const v = grup(g, -1.75, 0, -2.2); blok(v, 1, .3, 1, '#a9a498', 0, 0, 0, .08); for (let i = 0; i < 4; i++) kup(v, .06, 6.6, .06, sari, i & 1 ? .2 : -.2, 3.5, i & 2 ? .2 : -.2);
  for (let i = 0; i < 12; i++) { const y = .55 + i * .53, a = i % 2 ? .65 : -.65; kup(v, .04, .66, .04, sari, 0, y, .2).rotation.z = a; kup(v, .04, .66, .04, sari, .2, y, 0).rotation.x = a; }
  vinc2 = grup(v, 0, 6.8, 0); blok(vinc2, .6, .56, .6, sari, 0, -.1, 0, .08); kup(vinc2, 5.2, .1, .1, sari, 1.6, .58, 0); kup(vinc2, 4, .06, .06, sari, 1.4, .88, 0); for (let i = 0; i < 10; i++) kup(vinc2, .04, .4, .04, sari, -.4 + i * .4, .73, 0).rotation.z = i % 2 ? .6 : -.6; blok(vinc2, .6, .5, .5, '#8f8a80', -.85, .12, 0, .06);
  yuk2 = grup(vinc2, 3, 0, 0); kup(yuk2, .025, 1.5, .025, '#333', 0, -.2, 0); { const c = camM('#2fd08f', .75, '#2fb583'); blok(yuk2, .32, .8, .32, c, 0, -1.75, 0, .04); sil(yuk2, .03, .03, 1.1, c, 0, -1.9, 0, 8); }
  // yeni açılan temel ve kepçe
  blok(g, 2.3, .05, 2, '#8a6038', -2, 0, 1.6, .25); blok(g, 1.8, .03, 1.5, '#6d4a2a', -2, .04, 1.6, .2); ekle(new T.ConeGeometry(.62, .6, 14), std('#a0713f', { flatShading: true }), g, -2.9, .3, -.2); ekle(new T.ConeGeometry(.4, .4, 12), std('#8a6038', { flatShading: true }), g, -2.3, .2, -.5);
  const kp = grup(g, -.25, 0, 2.25); kp.rotation.y = -2.5; [-.3, .3].forEach(x => blok(kp, .2, .26, 1.1, '#2b3148', x, 0, 0, .1)); kepce = grup(kp, 0, .28, 0); blok(kepce, .74, .42, .8, sari, 0, 0, -.1, .1); blok(kepce, .36, .42, .42, '#26304a', -.16, .4, .04, .06); blok(kepce, .4, .06, .46, sari, -.16, .82, .04, .03);
  const k1 = kup(kepce, .13, .13, 1, sari, .2, .68, .62); k1.rotation.x = -.6; const k2 = kup(kepce, .1, .75, .1, sari, .2, .66, 1.12); k2.rotation.x = -.25; blok(kepce, .36, .24, .28, '#2b3148', .2, .16, 1.2, .05);
  // tabela, dubalar, usta
  [-.75, .75].forEach(x => sil(g, .035, .035, 1.15, '#7d5638', 1.9 + x, 0, 2.6, 6)); blok(g, 2, .72, .08, sari, 1.9, .62, 2.6, .03);
  pano(g, 1.9, .64, (x, w, h) => { x.fillStyle = sari; x.fillRect(0, 0, w, h); yz(x, 'Yeni sürüm', w / 2, h * .44, `900 ${h * .29}px Archivo`, lacivert); yz(x, 'hazırlanıyor', w / 2, h * .8, `900 ${h * .29}px Archivo`, lacivert); }, 1.9, .98, 2.65, 0, .75);
  [[.5, 2.9], [3.1, 2.1], [-.9, 2.95]].forEach(([x, z]) => { blok(g, .26, .04, .26, '#e2604a', x, 0, z, .03); ekle(new T.ConeGeometry(.1, .36, 12), std('#e2604a'), g, x, .2, z); sil(g, .062, .076, .08, kr, x, .18, z, 12); });
  usta = grup(g, 2.4, 1.41, .92); sil(usta, .12, .16, .46, '#e2604a', 0, .14, 0, 12); kure(usta, .13, '#e7b48e', 0, .74, 0); ekle(new T.SphereGeometry(.16, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), std(sari), usta, 0, .77, 0); sil(usta, .19, .19, .03, sari, 0, .76, .02, 16); [-.07, .07].forEach(x => sil(usta, .045, .045, .18, '#2b3148', x, 0, 0, 6));
}
// ---- Postane adası: form gönderilince mektup buradan eve yola çıkar
const PX = -3.2, PZ = 14.7, YX = -1.5;   // YX: yolun ve köprünün x'i
const zarf = (p, w, h, d, c = '#fffaf0') => {   // ön yüzü +z
  const g = grup(p); blok(g, w, h, d, c, 0, -h / 2, 0, .04); const L = Math.hypot(w / 2, h * .52), a = Math.atan2(h * .52, w / 2), q = h * .045;
  [-1, 1].forEach(s => { const b = kup(g, L, q, d * .2, '#cdbf9f', s * w / 4, h * .46 - h * .26, d / 2 + .004); b.rotation.z = s * a; }); const m = sil(g, h * .13, h * .13, d * .3, '#c4492f', 0, -h * .06, d / 2 - d * .05, 20); m.rotation.x = Math.PI / 2; return g;
};
const teker = (g, x, z, q) => { ekle(new T.CylinderGeometry(q, q, .11, 16), std('#1c2030'), g, x, q, z).rotation.z = Math.PI / 2; };
const pAraba = grup(), mektup = grup(), postaci = grup();
{
  const s2 = duz(sekil(10, 8.6, 3.2), '#2a8f8e', -.925); s2.position.x = PX; s2.position.z = PZ; s2.material = sig.material;
  blok(sc, 7.2, .5, 5.9, '#c9a877', PX, -1, PZ, 2); blok(sc, 6.8, .62, 5.5, '#e6d8bd', PX, -.62, PZ, 1.9); blok(sc, 1.25, .022, 4.4, '#565d70', YX, 0, PZ - .5, .2);
  for (let i = 0; i < 9; i++) { const k = i / 8, y = Math.sin(k * Math.PI) * .3; blok(sc, 1.3, .1, .32, i % 2 ? '#b98552' : '#a9794e', YX, -.02 + y, mix(12.1, 9.75, k), .03); if (i % 2 === 0) [-.62, .62].forEach(x => sil(sc, .035, .035, .42, '#f6e9d0', YX + x, y, mix(12.1, 9.75, k), 8)); }
  [-.62, .62].forEach(x => ekle(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(YX + x, .42, 12.15), new T.Vector3(YX + x, 1.04, 10.92), new T.Vector3(YX + x, .42, 9.7)), 16, .035, 6), std('#f6e9d0')));
  const g = yap('iletisim', PX - 1.1, PZ - .35), on = 1.2; g.position.y = 0;
  blok(g, 3.5, 2.5, 2.4, '#f7ecd6', 0, 0, 0, .12); blok(g, 3.62, .3, 2.52, '#2f4a86', 0, 0, 0, .1); blok(g, 3.74, .24, 2.64, sari, 0, 2.46, 0, .1);
  blok(g, .86, 1.5, .12, '#2f4a86', 0, .04, on, .06); kup(g, .56, .72, .05, CAM, 0, 1.08, on + .09); blok(g, 1.2, .09, .55, '#e0d2b4', 0, 0, on + .3, .04); blok(g, 1.2, .08, .5, sari, 0, 1.66, on + .22, .03);
  [-1.12, 1.12].forEach(x => pencere(g, .78, .86, x, 1.08, on, 0, '#fff', CAM)); pencere(g, .9, .86, 1.75, 1.2, -.45, 1, '#fff', CAM);
  blok(g, .1, .5, .8, sari, 1.78, .75, .62, .04); kup(g, .04, .07, .5, lacivert, 1.85, 1.08, .62);   // mektup atılan ağız
  blok(g, 2.9, .56, .12, '#2f4a86', 0, 1.84, on + .02, .05); pano(g, 2.78, .46, (x, w, h) => { x.fillStyle = '#2f4a86'; x.fillRect(0, 0, w, h); yz(x, 'POSTANE', w / 2, h * .77, `900 ${h * .72}px Archivo`, '#fff6e4'); }, 0, 2.12, on + .1, 0, 1);
  sil(g, .5, .6, .3, '#cfcabd', 0, 2.68, -.1, 24); const z = zarf(g, 2.3, 1.45, .3); z.position.set(0, 3.72, -.1); z.rotation.set(-.12, .62, 0);
  sil(g, .05, .05, .6, '#2b3148', -1.35, 0, 2, 8); blok(g, .44, .56, .4, sari, -1.35, .5, 2, .12); kup(g, .28, .05, .02, lacivert, -1.35, .88, 2.2);
  // posta arabası
  const a = pAraba, kr = '#fffaf0'; blok(a, .74, .16, 1.62, lacivert, 0, .14, 0, .1); blok(a, .76, .74, 1.02, kr, 0, .28, -.28, .1); blok(a, .77, .14, 1.03, sari, 0, .44, -.28, .05); blok(a, .72, .34, .56, sari, 0, .28, .52, .12); blok(a, .64, .3, .38, '#26304a', 0, .58, .42, .1); blok(a, .68, .06, .44, sari, 0, .86, .4, .05);
  [[-.35, .52], [.35, .52], [-.35, -.5], [.35, -.5]].forEach(([x, q]) => teker(a, x, q, .18)); const f = camM('#fff0c0', 4, '#fff7e8'); [-.23, .23].forEach(x => kup(a, .14, .09, .04, f, x, .42, .81));
  [-1, 1].forEach(q => { const e = zarf(a, .52, .33, .04); e.position.set(q * .39, .78, -.28); e.rotation.y = q * Math.PI / 2; });
  zarf(mektup, .8, .52, .07); mektup.visible = false; a.scale.setScalar(1.2);
  const p = postaci, mv = '#2f4a86', tn = '#e7b48e', u = p.userData; p.scale.setScalar(1.06); p.visible = false;
  u.bacak = [-.075, .075].map(x => { const b = grup(p, x, .55, 0); sil(b, .055, .048, .5, '#26304a', 0, -.5, 0, 10); blok(b, .1, .07, .18, '#1c2030', 0, -.55, .03, .03); return b; });
  sil(p, .16, .135, .48, mv, 0, .53, 0, 18).scale.z = .74; kure(p, .155, mv, 0, 1, 0).scale.set(1, .35, .74); sil(p, .141, .138, .05, sari, 0, .56, 0, 18).scale.z = .78; sil(p, .045, .05, .12, tn, 0, 1.01, 0, 10);
  kure(p, .108, tn, 0, 1.2, 0).scale.y = 1.12; [-.037, .037].forEach(x => kure(p, .012, '#1c1c22', x, 1.21, .102)); blok(p, .1, .022, .03, '#4a3325', 0, 1.15, .095, .01);
  sil(p, .122, .112, .08, mv, 0, 1.25, 0, 20); sil(p, .124, .122, .03, sari, 0, 1.25, 0, 20); blok(p, .17, .02, .12, '#1c2030', 0, 1.245, .12, .01);
  blok(p, .1, .26, .32, '#a5673c', .2, .42, -.02, .04); const ask = kup(p, .035, .62, .02, '#7d4a28', 0, .8, .118); ask.rotation.z = .55;
  u.kol = [-.19, .19].map(x => { const k = grup(p, x, .98, 0); sil(k, .042, .048, .26, mv, 0, -.26, 0, 10); sil(k, .034, .036, .2, tn, 0, -.45, 0, 10); kure(k, .045, tn, 0, -.47, 0); return k; });
}
Object.values(bina).forEach(g => g.traverse(o => { if (o.isMesh) o.userData.bina = g.userData.ad; }));

// ---- park: Borsa bitince binası buraya taşınacak
{
  const g = grup(sc, -3.6, .1, 3.7), ts = '#e9e2d2', su = new T.MeshStandardMaterial({ color: '#4fb3c4', roughness: .2 });
  blok(g, .9, .02, 5.6, '#e3d2a8', 0, 0, 0, .2); blok(g, 5.7, .024, .9, '#e3d2a8', 0, 0, 0, .2); sil(g, 1.75, 1.75, .03, '#e3d2a8', 0, 0, 0, 40);
  sil(g, 1.15, 1.2, .3, ts, 0, .02, 0, 36); sil(g, 1, 1, .02, su, 0, .315, 0, 32); sil(g, .12, .18, .8, ts, 0, .3, 0, 14); sil(g, .5, .2, .16, ts, 0, 1, 0, 24); sil(g, .42, .42, .02, su, 0, 1.15, 0, 24); kure(g, .12, ts, 0, 1.26, 0);
  [[0, -2.15, 0], [-2.15, 0, Math.PI / 2], [2.15, 0, -Math.PI / 2]].forEach(([x, z, y]) => { const b = grup(g, x, 0, z); b.rotation.y = y; blok(b, 1.2, .07, .4, '#b98552', 0, .32, 0, .03); blok(b, 1.2, .36, .06, '#b98552', 0, .42, -.2, .03); [-.45, .45].forEach(a => blok(b, .07, .32, .34, '#2b3148', a, 0, 0, .02)); });
  [[-2, 2.1, '#e88fa0'], [2, 2.2, '#f0b23c'], [2.1, -1.7, '#e2604a']].forEach(([x, z, c]) => { for (let i = 0; i < 7; i++) kure(g, .1, i % 3 ? c : '#fff4e2', x + Math.cos(i * 2.4) * .32, .1, z + Math.sin(i * 2.4) * .32); });
}
// ---- meydan: ağaçlar, lambalar, insanlar, kediler
const agac = (x, z, s = 1, c = '#4f9a63') => {
  const g = grup(sc, x, .02, z); g.scale.setScalar(s); g.rotation.y = R() * 6; sil(g, .09, .13, .8, '#7d5638', 0, 0, 0, 8);
  [[0, 1.25, 0, .62], [.34, 1, .16, .42], [-.3, 1.02, -.2, .44]].forEach(([a, b, d, q]) => ekle(new T.IcosahedronGeometry(q, 2), std(c, { flatShading: true }), g, a, b, d));
};
const yesil2 = '#6fae5e', pembe = '#e88fa0';
[[-9.1, 4.4, .95], [-16.9, 0, .95, yesil2], [-16.6, 3.3, .7, pembe], [-9.1, -4.6, 1], [-4.5, 9.15, 1, yesil2], [.4, 9.2, .85], [6, 9.1, 1], [9.15, 5, .95, yesil2], [9.1, -.6, 1.1], [9.1, -5.6, .95], [4.5, -9.1, 1, yesil2], [-2.6, -9.1, 1.1], [-1.15, 1.2, .8, pembe], [-5.7, 1.7, .9], [-1.9, 5.8, .75, yesil2], [-5.6, 5.5, .8, pembe], [1.15, -1.2, .85, pembe]].forEach(a => agac(...a));
const lm = camM('#ffcf87', 5, '#fff3d6');
[[-1.1, 6.4], [1.1, -6.4], [6.4, -1.1], [-6.4, -1.1], [1.15, 1.2], [-1.15, -1.2]].forEach(([x, z]) => { sil(sc, .04, .06, 1.7, '#2b3148', x, 0, z, 8); ekle(new T.SphereGeometry(.17, 14, 10), lm, sc, x, 1.82, z); });
const gIsik = [[16, 1, -3.1], [3.6, 1.7, 6], [3.8, 1.6, -.6], [-2.6, 2, -.4], [-14.4, 1.5, 3.4], [2.2, 1.5, -12.2], [-3, 1.5, -12.2]].map(p => { const l = new T.PointLight('#ffb566', 0, 8, 1.4); l.position.set(...p); sc.add(l); return l; });
const insan = (c, s = '#3a2a22') => { const g = grup(); sil(g, .12, .17, .5, c, 0, .12, 0, 12); kure(g, .14, '#e7b48e', 0, .76, 0); kure(g, .145, s, 0, .81, -.02).scale.set(1, .7, 1); [-.07, .07].forEach(x => sil(g, .045, .045, .16, '#2b3148', x, 0, 0, 6)); return g; };
const YURUR = [[insan('#e2604a'), 0, .3, [0, -6], [0, 6]], [insan('#f5ead6', '#7a4a2c'), .45, .22, [-6, 0], [6, 0]], [insan('#3f78b5'), .7, .26, [.3, 6.2], [.3, -6.2]]];
const kedi = (x, z, c, ry) => {
  const g = grup(sc, x, .03, z); g.rotation.y = ry; kure(g, .2, c, 0, .15, 0).scale.set(.8, .75, 1.35); kure(g, .13, c, 0, .28, .28);
  [-.07, .07].forEach(a => ekle(new T.ConeGeometry(.05, .1, 6), std(c), g, a, .41, .28)); ekle(new T.TorusGeometry(.2, .035, 8, 16, 2.6), std(c), g, .08, .06, -.22).rotation.x = Math.PI / 2;
};
kedi(.75, .75, '#e59a4c', .8); kedi(-.8, -.6, '#4a4550', 2.6); kedi(-5.8, 6.55, '#f3eadb', .4);

// ---- taksi, kurye, vapur, martılar
const taksi = grup(); {
  blok(taksi, .78, .34, 1.6, '#f2b705', 0, .16, 0, .16); blok(taksi, .68, .32, .85, '#26304a', 0, .46, -.05, .14); blok(taksi, .7, .06, .8, '#f2b705', 0, .76, -.05, .12); blok(taksi, .3, .12, .14, '#fff7e8', 0, .82, -.05, .03);
  [[-.36, .5], [.36, .5], [-.36, -.5], [.36, -.5]].forEach(([x, z]) => teker(taksi, x, z, .17)); const f = camM('#fff0c0', 4, '#fff7e8'); [-.25, .25].forEach(x => kup(taksi, .14, .08, .04, f, x, .36, .8));
}
const kurye = grup(); {
  blok(kurye, .2, .2, .8, '#b4532a', 0, .2, 0, .08); [-.42, .42].forEach(z => teker(kurye, 0, z, .16)); blok(kurye, .46, .42, .42, '#24392f', 0, .46, -.32, .06);
  sil(kurye, .12, .15, .4, '#b4532a', 0, .44, .04, 12); kure(kurye, .16, '#fbf3e4', 0, .98, .06); sil(kurye, .03, .03, .5, '#2b3148', 0, .3, .36, 6); kup(kurye, .4, .04, .04, '#2b3148', 0, .78, .34);
}
// yon: 1 ya da -1 (yolda dönüş yönü); araç gittiği yöne bakar ve sağ şeritte kalır
const surdur = (g, u, yon) => {
  const i = ((u * yon % 1) + 1) % 1 * 400, n = i | 0, k = i - n, a = YOL[n], c = YOL[(n + 1) % 400], b = YOL[(n + 3) % 400], dx = (b.x - a.x) * yon, dz = (b.z - a.z) * yon, l = Math.hypot(dx, dz) || 1;
  g.position.set(mix(a.x, c.x, k) - dz / l * .42, .02, mix(a.z, c.z, k) + dx / l * .42); const f = Math.atan2(dx, dz) - g.rotation.y; g.rotation.y += Math.atan2(Math.sin(f), Math.cos(f)) * (azHareket ? 1 : .18);
};
// posta arabasının yolu: postane, köprü, ana yolun sağ şeridi, evin köprüsünün önü; sonra yolu dolanıp postaneye döner
const kopru = (a, b, f, h) => { for (let i = 0; i <= 10; i++) f(mix(a, b, i / 10), .08 + Math.sin(i / 10 * Math.PI) * h); };
const egri = kur => { const n = []; kur((x, z, y = .02) => n.push(new T.Vector3(x, y, z))); const c = new T.CatmullRomCurve3(n, false, 'centripetal'); c.arcLengthDivisions = 600; c.updateArcLengths(); return c; };
const enYakin = (x, z) => { let e = 0, m = 1e9; YOL.forEach((a, i) => { const d = (a.x - x) ** 2 + (a.z - z) ** 2; if (d < m) { m = d; e = i; } }); return e; };
const mod = n => ((n % 400) + 400) % 400, VY = YOL[mod(enYakin(-3, 8) + 2)].x < YOL[enYakin(-3, 8)].x ? 1 : -1;   // VY: arabanın YOL üstündeki yönü
const DURZ = 3;   // arabanın evin önünde durduğu z
const GIDIS = egri(d => {
  [15.2, 14.4, 13.6, 12.8].forEach(z => d(YX, z, .04)); kopru(12.15, 9.7, (z, y) => d(YX, z, y), .3); d(YX, 9.1); [.25, .5, .75, 1].forEach(k => d(YX - 1.2 * (1 - Math.cos(k * Math.PI / 2)), 8.68 - 1.2 * Math.sin(k * Math.PI / 2)));
  [-3.5, -4.3, -5.1].forEach(x => d(x, 7.48)); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; d(-5.7 - 1.78 * Math.sin(a), 5.7 + 1.78 * Math.cos(a)); } [4.8, 3.9, DURZ].forEach(z => d(-7.48, z));
});
const DONUS = egri(d => {
  d(-7.48, DURZ); d(-7.48, DURZ - .7); const b = enYakin(-7.9, DURZ - 1.6), n = mod((enYakin(YX + 1.9, 7.9) - b) * VY);
  for (let i = 0; i <= n; i += 5) { const a = YOL[mod(b + i * VY)], c = YOL[mod(b + (i + 3) * VY)], x = c.x - a.x, z = c.z - a.z, l = Math.hypot(x, z) || 1; d(a.x - z / l * .42, a.z + x / l * .42); }
  [.25, .5, .75, 1].forEach(k => d(YX + 1.2 * (1 - Math.sin(k * Math.PI / 2)), 8.68 - 1.2 * Math.cos(k * Math.PI / 2))); d(YX, 9.1); kopru(9.7, 12.15, (z, y) => d(YX, z, y), .3); [12.8, 13.6, 14.4, 15.2].forEach(z => d(YX, z, .04));
});
const YURUYUS = egri(d => { d(-8.08, DURZ - .5); d(-8.5, DURZ - .95); d(-9.2, 1.66); kopru(-9.6, -11.9, (x, y) => d(x, 1.6, y), .38); d(-12.3, 1.75); d(-13, 2.3); d(-13.6, 2.95); d(-13.84, 3.72); });
const pv = new T.Vector3(), pw = new T.Vector3(), pe = new T.Vector3(), AGIZ = new T.Vector3(PX + .75, 1.1, PZ + .27);
// s: gönderildikten sonraki saniye. dur: araba evin önünde · v: s - dur
const PS = { yukle: 1.1, dur: 7.9, in: .5, yuru: 4.2, ver: .9, bekle: .9 }; PS.don = PS.in + PS.yuru + PS.ver + PS.bekle; PS.kalk = PS.don + PS.yuru + .5; PS.tur = 15;
const posta = { t0: 0, bitti: null }, gecen = () => posta.t0 ? (performance.now() - posta.t0) / 1000 : -1, yumus = k => k * k * (3 - 2 * k);
const arabaKoy = (c, k) => { c.getPointAt(k, pv); c.getTangentAt(k, pw); pAraba.position.copy(pv); pAraba.lookAt(pw.add(pv)); };
const postaSifir = () => { posta.t0 = 0; arabaKoy(GIDIS, 0); mektup.visible = postaci.visible = false; mektup.scale.setScalar(1); }; postaSifir();
addEventListener('mektup', e => { if (azHareket || !yer.length) return; postaSifir(); e.detail.alindi = true; posta.t0 = performance.now(); posta.bitti = e.detail.bitti; });
addEventListener('mektup-bastan', postaSifir);
let fatih = null;   // yeni model, inince dolar
const el = (kol, g) => { g.updateWorldMatrix(true, true); return kol.localToWorld(pe.set(0, -.5, .09)); };
const postaciKare = v => {
  const u = postaci.userData, git = ara(v, PS.in, PS.in + PS.yuru), gel = ara(v, PS.don, PS.don + PS.yuru), k = yumus(git) * .5 + git * .5, q = yumus(gel) * .5 + gel * .5, donuyor = gel > 0, yuruyor = (git > 0 && git < 1) || (gel > 0 && gel < 1);
  postaci.visible = v > .15 && v < PS.don + PS.yuru + .25; if (!postaci.visible) return;
  const n = donuyor ? 1 - q : k; YURUYUS.getPointAt(n, pv); YURUYUS.getTangentAt(n, pw); if (donuyor) pw.negate(); const a = v * 11, sal = yuruyor ? Math.sin(a) * .62 : 0;
  postaci.position.copy(pv); postaci.position.y += yuruyor ? Math.abs(Math.cos(a)) * .035 : 0; postaci.scale.setScalar(1.06 * Math.max(.001, Math.min(ara(v, .15, .45), 1 - ara(v, PS.don + PS.yuru, PS.don + PS.yuru + .25))));
  const hedef = git === 1 && !donuyor ? Math.atan2(-13.15 - pv.x, 3.35 - pv.z) : Math.atan2(pw.x, pw.z), f = hedef - postaci.rotation.y; postaci.rotation.y += Math.atan2(Math.sin(f), Math.cos(f)) * (v < PS.in ? 1 : .16);
  u.bacak[0].rotation.x = sal; u.bacak[1].rotation.x = -sal; u.kol[1].rotation.x = sal * .8;
  const uzat = ara(v, PS.in + PS.yuru, PS.in + PS.yuru + .3) * (1 - ara(v, PS.don - .5, PS.don)); u.kol[0].rotation.x = donuyor ? -sal * .8 : -.85 - uzat * .25;
};
const postaKare = () => {
  const s = gecen(), v = s - PS.dur, kol2 = ben.userData.kol2; bayrak.rotation.x = 1.5; if (s < 0) { ben.rotation.y = .75; kol2.rotation.x = ben.userData.don = 0; return null; }
  if (v < PS.kalk) { const a = ara(s, PS.yukle, PS.dur); arabaKoy(GIDIS, a * a * a * (a * (a * 6 - 15) + 10) * .45 + yumus(a) * .55); }
  else { const a = ara(v, PS.kalk, PS.kalk + PS.tur); arabaKoy(DONUS, yumus(a) * .4 + a * .6); if (a === 1) pAraba.rotation.set(0, yumus(ara(v, PS.kalk + PS.tur + .3, PS.kalk + PS.tur + 2)) * Math.PI, 0); }
  const verildi = PS.in + PS.yuru, al = yumus(ara(v, verildi + .3, verildi + PS.ver)), don = yumus(ara(v, verildi - .7, verildi)) * (1 - yumus(ara(v, PS.don + .5, PS.don + 1.2)));
  ben.rotation.y = .75 - 1.75 * don; ben.userData.don = don; kol2.rotation.x = -.95 * yumus(ara(v, verildi, verildi + .4)) - .1 * yumus(ara(v, PS.don + .5, PS.don + 1.2)); postaciKare(v);
  if (v > PS.don && v < PS.don + 2) ben.position.y = .02 + Math.abs(Math.sin((v - PS.don) * 5.7)) * .25 * (1 - (v - PS.don) / 2);
  if (s < PS.yukle) {   // mektup duvardaki ağızdan arabaya uçar
    const k = ara(s, .1, PS.yukle - .1), q = yumus(k); mektup.visible = k > 0 && k < 1; mektup.position.lerpVectors(AGIZ, pw.copy(pAraba.position).setY(1), q); mektup.position.y += Math.sin(q * Math.PI) * .9; mektup.rotation.set(0, .7 + q * 6.28, Math.sin(q * 9) * .2); mektup.scale.setScalar(Math.max(.001, Math.min(1, k * 6, (1 - k) * 5)));
  } else if (v > .3) {   // sonra postacının elinde, en son Fatih'in elinde
    mektup.visible = true; mektup.scale.setScalar(.46); if (al < 1) mektup.position.copy(el(postaci.userData.kol[0], postaci)); if (al > 0) mektup.position.lerp(fatih ? fatih.el(pe) : el(kol2, ben), al); mektup.position.y += .07; mektup.rotation.set(-.15, al < .5 && v < verildi ? postaci.rotation.y : mix(.66, ben.rotation.y, al === 1 ? .5 : 0), 0);
  } else mektup.visible = false;
  if (v > verildi + PS.ver && posta.bitti) { posta.bitti(); posta.bitti = null; }
  const y = yumus(ara(v, .2, PS.in + PS.yuru * .9)), ax = v < PS.kalk ? pAraba.position.x : -7.48, az = v < PS.kalk ? pAraba.position.z : DURZ;
  return { x: mix(ax, dar ? -13.2 : -13.8, y), y: mix(1, 1.3, y), z: mix(az, dar ? 2.8 : 3.3, y), k: mix(ara(s, 0, 1.6), 1, y), u: mix(27, 19, y) };
};
// ana yoldaki araçlar posta arabasına ve yürüyen postacıya yol verir: yaklaşan durur, çoktan geçmekte olan hızlanır
const trafik = { taksi: { u: .1, h: .021 }, kurye: { u: .38, h: .034 } }, GIRIS = enYakin(YX - .6, 7.9), CIKIS = enYakin(YX + .6, 7.9), YAYA = enYakin(-7.9, 1.8);
const sur = (ad, g, yon, dt) => {
  const o = trafik[ad], s = gecen(), v = s - PS.dur, i = mod(o.u * yon * 400); let h = o.h;
  if (s >= 0 && v < PS.kalk + PS.tur) {
    const a = pAraba.position, halkada = Math.max(Math.abs(a.x), Math.abs(a.z)) < 8.2;
    if (yon === VY) { const on = mod(((halkada ? enYakin(a.x, a.z) : v < 0 ? GIRIS : CIKIS) - i) * yon); if (halkada || v < 0) h = on < (halkada ? 28 : 34) && on > (halkada ? 0 : 12) ? 0 : on > 330 || on <= 12 ? .12 : h; }
    else { const bak = n => { const on = mod((n - i) * yon); if (on > 13 && on < 32) h = 0; else if ((on <= 13 || on > 385) && h) h = .12; }; if (s > .4 && Math.hypot(a.x - YX, a.z - 8.3) < 6) bak(v < 0 ? GIRIS : CIKIS); if (v > -1.5 && v < PS.kalk - .3) bak(YAYA); }
  }
  o.hiz = mix(o.hiz ?? o.h, h, 1 - Math.exp(-dt * 7)); o.u += o.hiz * dt; surdur(g, o.u, yon);
};
const vapur = grup(); {
  const govde = (s, h, c, y) => ekle(new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2), std(c), vapur, 0, y, 0);
  govde(sekil(1.9, 6.4, .9), .7, '#f7f2e6', -1); govde(sekil(1.96, 6.46, .93), .14, lacivert, -.62); blok(vapur, 1.5, .62, 4.4, '#f7f2e6', 0, -.3, 0, .3); blok(vapur, 1.2, .5, 2.8, '#f7f2e6', 0, .32, .2, .25);
  sil(vapur, .28, .32, .8, sari, 0, .8, -.3); sil(vapur, .285, .285, .16, lacivert, 0, 1.5, -.3); for (let i = 0; i < 7; i++) [-.76, .76].forEach(x => kup(vapur, .04, .26, .36, CAM, x, .04, -1.7 + i * .56));
}
blok(sc, 4, .16, 1.3, '#a9794e', 11, -.4, 2.4, .05); [9.9, 11.4, 12.8].forEach(x => [1.9, 2.9].forEach(z => sil(sc, .09, .09, .9, '#7d5638', x, -1, z, 8)));
const marti = [0, 1, 2, 3].map(i => {
  const g = grup(), m = std('#fffaf0', { side: T.DoubleSide }); kure(g, .09, '#fffaf0', 0, 0, 0).scale.z = 2.4;
  const kn = [1, -1].map(s => { const k = new T.BufferGeometry(); k.setAttribute('position', new T.Float32BufferAttribute([0, 0, .12, 0, 0, -.14, s * .62, 0, -.1], 3)); k.computeVertexNormals(); return ekle(k, m, g); });
  return { g, kn, q: 6 + i * 1.8, h: 7.6 + i * .7, f: i * 1.7 };
});

// ---- ışık: gündüz ve gece
const gunes = new T.DirectionalLight('#fff', 1); gunes.castShadow = true; gunes.shadow.mapSize.set(2048, 2048); Object.assign(gunes.shadow.camera, { left: -19, right: 20, top: 22, bottom: -16, near: 1, far: 75 }); gunes.shadow.normalBias = .04; gunes.shadow.radius = 3; gunes.position.set(-9, 21, 17);
const gok = new T.HemisphereLight('#fff', '#fff', 1); sc.add(gunes, gunes.target, gok); const Rk = c => new T.Color(c);
const GUN = { d: Rk('#0c4f58'), s: Rk('#1d7c7e'), g: Rk('#fff0d8'), gi: 2.9, h: Rk('#d9f0ff'), hz: Rk('#c79a6a'), hi: .85, o: .28, e: .92 };
const GEC = { d: Rk('#15304c'), s: Rk('#23546f'), g: Rk('#ffb58a'), gi: 1.15, h: Rk('#7f93dc'), hz: Rk('#3a2f4a'), hi: .95, o: .16, e: 1.08 };
let gece = 1;
const ortam = () => {
  const k = gece, m = (a, b) => mix(a, b, k); deniz.material.color.lerpColors(GUN.d, GEC.d, k); sig.material.color.lerpColors(GUN.s, GEC.s, k); sc.background.copy(deniz.material.color);
  gunes.color.lerpColors(GUN.g, GEC.g, k); gunes.intensity = m(GUN.gi, GEC.gi); gok.color.lerpColors(GUN.h, GEC.h, k); gok.groundColor.lerpColors(GUN.hz, GEC.hz, k); gok.intensity = m(GUN.hi, GEC.hi);
  sc.environmentIntensity = m(GUN.o, GEC.o); r.toneMappingExposure = m(GUN.e, GEC.e); isikli.forEach(([x, a, b]) => x.emissiveIntensity = m(a, b)); gIsik.forEach(l => l.intensity = 16 * k); kopuk.forEach(x => x.material.color.set('#d9f5ea').multiplyScalar(m(1, .45)));
};

// ---- kamera: sayfa kaydıkça duraktan durağa uçar
// x, y, z: bakılan nokta · u: uzaklık · yaw/el: bakış açısı · g: gece (1) / sabah (0) · p: yazının arkasındaki perde
const DURAK = {
  giris: { g: 1, p: 0 },
  dost: { x: 2.8, y: 2.5, z: -14.8, u: 31, yaw: .74, el: .34, g: 1, p: 1 },
  cyf: { x: -1.5, y: 3.2, z: -14.8, u: 34, yaw: .98, el: .38, g: 1, p: 1 },
  sophram: { x: 3.5, y: 1.3, z: 4.1, u: 25, yaw: .62, el: .42, g: 1, p: 1 },
  leyla: { x: 3.6, y: 2.9, z: -3.4, u: 29, yaw: .86, el: .36, g: .55, p: 1 },
  sayda: { x: -3, y: 5.4, z: -3.5, u: 43, yaw: .72, el: .3, g: .25, p: 1 },
  borsa: { x: 15.7, y: 2.3, z: -3.8, u: 28, yaw: .5, el: .36, g: IS ? .85 : .12, p: 1 },
  fatih: { x: -14.4, y: 1.5, z: 1.9, u: 23, yaw: .42, el: .32, g: 0, p: 1 },
  nasil: { x: .5, y: 2.6, z: 0, u: 58, yaw: .7, el: .48, g: 0, p: 1 },
  iletisim: { x: -3.4, y: 1.7, z: 14.6, u: 25, yaw: .66, el: .4, g: 0, p: 1, oyDar: .29 },
};
// iş sayfalarında okudukça binanın başka yanına bakılır
const YAN = {
  sophram: [{ x: 3.6, y: .9, z: 5.1, u: 18, yaw: .95, el: .5 }, { x: 3.6, y: 2.1, z: 2.8, u: 20, yaw: .35, el: .34 }],
  borsa: [{ x: 17.8, y: 1.6, z: -4.6, u: 17, yaw: 1.05, el: .3 }, { x: 16.2, y: 3.3, z: -4.6, u: 18, yaw: .3, el: .45 }],
  leyla: [{ x: 3.4, y: 3.2, z: -2.2, u: 17.5, yaw: .05, el: .58 }, { x: 3.8, y: 4.9, z: -4, u: 22, yaw: 1.15, el: .36 }],
  sayda: [{ x: -3.2, y: 8.2, z: -3.6, u: 32, yaw: .6, el: .24 }, { x: -3, y: 4.4, z: -3.2, u: 34, yaw: 1.05, el: .34 }],
};
for (const ad in YAN) YAN[ad].forEach((d, i) => DURAK[`${ad}-${i + 2}`] = { ...DURAK[ad], ...d });
const bolum = [...document.querySelectorAll('[data-durak]')], perde = document.querySelector('.perde'), kus = document.querySelector('.kus');
const hd = { x: 0, y: 2.6, z: 0, u: 71, ox: -.2, oy: 0, yaw: Math.PI / 4, el: .56, g: 1, p: 0 }, gz = { ...hd }; let W = 1, H = 1, dar = false, ust = null, genel = true;
const durak = ad => {
  const d = DURAK[ad], a = W / H, tn = Math.tan(T.MathUtils.degToRad(9)), o = { yaw: Math.PI / 4, el: .56, ...d };
  if (d.u) Object.assign(o, { u: dar ? Math.max(d.u * 1.3, d.u * .9 / a) : Math.max(d.u, d.u * 1.75 / a), ox: dar ? 0 : -.21, oy: dar ? d.oyDar || .22 : 0 });
  else if (dar) Object.assign(o, { x: 1.2, y: 3, z: -1.2, u: Math.max(158, 19 / (tn * a)), ox: 0, oy: .255 });
  else Object.assign(o, { x: 2.6, y: 3, z: -1.2, u: Math.max(94, 27 / (tn * a)), ox: -.2, oy: 0 });
  return o;
};
let yer = [];
function yerles() {
  W = kutu.clientWidth; H = kutu.clientHeight; dar = W / H < 1.15; if (dar) tempo.golgeBoy(); r.setPixelRatio(Math.min(devicePixelRatio || 1, dar ? tempo.oran() : Math.min(1.75, oran))); r.setSize(W, H, false);
  yer = bolum.map(e => { const t = e.getBoundingClientRect().top + scrollY; return { e, ic: e.firstElementChild, d: durak(e.dataset.durak), a: t, b: Math.max(t, t + e.offsetHeight - H) }; }); kaydi();
}
function kaydi() {
  if (!yer.length) return;   // yerleşmeden gelen kaydırma olayı (adres #hakkimda ile açılınca)
  const y = scrollY; let i = 0; while (i < yer.length - 1 && y >= yer[i + 1].a) i++;
  const A = yer[i], B = yer[i + 1] || A, h = B === A ? 0 : ara(y, A.b, B.a), k = h * h * (3 - 2 * h);
  for (const n in hd) hd[n] = mix(A.d[n], B.d[n], k);
  hd.u += Math.sin(k * Math.PI) * 9 * (A.d.p && B.d.p ? 1 : 0);   // iki bina arasında hafifçe yükselir
  genel = A.d.p === 0 && h < .1; kus?.classList.toggle('yok', A === yer[0] && h < .5);
  if (!IS) yer.forEach(o => { const v = o === A ? 1 - (dar ? o === yer[0] ? ara(h, .03, .2) : ara(h, .3, .55) : ara(h, .12, .5)) : o === B ? dar ? 1 : ara(h, .5, .88) : 0;   /* telefonda yazı parmakla kayar: giden yukarıda silinir, gelen alttan girer */ o.ic.style.opacity = v; o.ic.style.visibility = v < .02 ? 'hidden' : ''; });
}
addEventListener('scroll', () => { kaydi(); if (azHareket) { Object.assign(gz, hd); kare(0); } }, { passive: true });
// tıklayınca aradaki binalara uğramadan doğrudan uçar; sırayla gezme yalnızca elle kaydırınca
const ana = document.querySelector('main'); let ucus = null, sira = 0;
const ADRES = { dost: 'dost', cyf: 'cyftech', sophram: 'isler', borsa: 'borsa', leyla: 'leyla-pektas', sayda: 'sayda', fatih: 'hakkimda', iletisim: 'iletisim' };
const git = async ad => {
  if (IS) { if (ad !== IS) location.href = `../#${ADRES[ad]}`; return; }
  const no = ++sira, o = yer.find(a => a.e.dataset.durak === ad); if (!o) return; const uzak = Math.abs(scrollY - o.a) > 4;
  if (!azHareket && uzak) { await ana.animate({ opacity: 0 }, { duration: 160, fill: 'forwards' }).finished; if (no !== sira) return; }
  const b = { ...gz }, m = Math.hypot(o.d.x - b.x, o.d.y - b.y, o.d.z - b.z);
  if (!azHareket && uzak) ucus = { b, t: performance.now(), s: Math.min(1900, 1100 + m * 35), m };
  scrollTo({ top: Math.ceil(o.a) + 1, behavior: 'instant' }); kaydi(); history.replaceState(null, '', o.e.id && ad !== 'giris' ? '#' + o.e.id : location.pathname);
  o.e.tabIndex = -1; o.e.focus({ preventScroll: true });
  if (!azHareket && uzak) ana.animate({ opacity: [0, 1] }, { duration: 450, delay: ucus.s * .6, fill: 'both' });
};
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const o = document.getElementById(a.hash.slice(1)); if (o?.dataset.durak && yer.length) { e.preventDefault(); git(o.dataset.durak); } }));
const fare = { x: 0, y: 0, sx: 0, sy: 0 };
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { fare.x = e.clientX / innerWidth * 2 - 1; fare.y = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
const isin = new T.Raycaster(), p2 = new T.Vector2();
const vur = e => { const b = tuval.getBoundingClientRect(); p2.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); isin.setFromCamera(p2, cam); const h = isin.intersectObjects(Object.values(bina), true)[0]; return h && h.object.userData.bina || null; };
tuval.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || TK.p > 0) return; ust = vur(e); tuval.style.cursor = ust && ust !== IS ? 'pointer' : ''; });
tuval.addEventListener('pointerleave', () => ust = null);
// farenin geldiği binanın adı, çatısının üstünde
const adE = Object.assign(document.createElement('p'), { className: 'bina-ad' }), adY = {}, adV = new T.Vector3(); adE.setAttribute('aria-hidden', 'true'); kutu.append(adE);
const ADI = Object.fromEntries([...document.querySelectorAll('.git a')].map(a => [Object.keys(ADRES).find(k => '#' + ADRES[k] === a.hash), a.textContent])); ADI.iletisim = 'Postane';
const adKoy = () => { const v = ust && genel && ADI[ust] && !IS && TK.p === 0; adE.classList.toggle('gor', !!v); if (!v) return; const b = bina[ust]; if (adE.textContent !== ADI[ust]) adE.textContent = ADI[ust];
  const m = adY[ust] ??= new T.Box3().setFromObject(b).getCenter(new T.Vector3()).setY(new T.Box3().setFromObject(b).max.y).sub(b.position); adV.copy(m).add(b.position).project(cam); adE.style.transform = `translate(-50%,-100%) translate(${(adV.x + 1) / 2 * W}px,${Math.max(110, (1 - adV.y) / 2 * H - 10)}px)`; }; tuval.addEventListener('click', e => { if (TK.p > 0) return; const a = vur(e); if (a) git(a); });

// ---- teknik taraf: pencereden giriş ve çıkış
// TK.p: 0 mahalle, 1 arayüz. 0–.84 arası kamera ekrana uçar ve ekran büyüyüp görüntüyü kaplar, .84–1 arası arayüz belirir.
// TK.b: projenin bölümündeki bağlantıdan girildiyse o binanın adı (sophram, leyla, sayda, borsa). O zaman kamera eve gitmez:
// binanın kapısına dalar (tkKameraBina), cephe rengi görüntüyü kaplar ve o renk proje sayfasının başına oturur (zarCiz); çıkış aynı binanın önüne iner.
// "Binaya gir": kamera binanın önüne, iş sayfasının açılacağı açıya yaklaşır, görüntü kararır, sayfa aynı açıdan açılır (ic-ortak.js 'giris').
// x, y, z, yaw, el: iş sayfasının ilk karesindeki bakış; u: oradaki açılış uzaklığının mahalledeki karşılığı
const YAKLAS = { sophram: { x: 3.42, y: 2.35, z: 2.4, yaw: .618, el: .27, u: 20 }, borsa: { x: 16.35, y: 2.3, z: -4.6, yaw: .56, el: .2, u: 18 }, leyla: { x: 3.8, y: 2.6, z: -3.6, yaw: 1.12, el: .32, u: 18 }, sayda: { x: -3.2, y: 4.4, z: -3.6, yaw: .5, el: .16, u: 22 } }; let giren = null;
const kararma = Object.assign(document.createElement('div'), { className: 'kararma' }); document.body.append(kararma);
// İçerisi önceden hazırlanır: binanın bölümüne gelince sayfası ve sahnesi iner (indir); düğmenin üstüne gelince ya da basınca,
// destekleyen tarayıcı sayfayı arkada kurar (kur), kamera yaklaşırken bina hazır olur. Yalnız son istenen bina kurulur.
const indir = async a => { if (a.indi || navigator.connection?.saveData) return; a.indi = 1; try { const h = await (await fetch(a.href, { priority: 'low' })).text(), s = h.match(/src="([^"]*\/ic-[^"]+)"/); if (s) await (await fetch(new URL(s[1], a.href), { priority: 'low' })).arrayBuffer(); } catch { a.indi = 0; } };
let kurE = null; const kur = a => { if (!HTMLScriptElement.supports?.('speculationrules') || navigator.connection?.saveData || kurE?.ad === a.href) return; kurE?.remove(); kurE = Object.assign(document.createElement('script'), { type: 'speculationrules', textContent: JSON.stringify({ prerender: [{ urls: [a.href], eagerness: 'immediate' }] }) }); kurE.ad = a.href; document.head.append(kurE); };
const yakin = new IntersectionObserver(l => l.forEach(o => { if (o.isIntersecting) { yakin.unobserve(o.target); indir(o.target.dugme); } }), { rootMargin: '-20% 0px' });
document.querySelectorAll('[data-durak] a.btn[href^="is/"]').forEach(a => { const ad = a.closest('[data-durak]').dataset.durak; if (!YAKLAS[ad]) return;
  const e = a.closest('[data-durak]'); e.dugme = a; yakin.observe(e); ['pointerenter', 'focus'].forEach(n => a.addEventListener(n, () => { indir(a); kur(a); }));
  a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || azHareket || !yer.length) return; e.preventDefault(); if (giren) return; const o = durak(ad); kur(a); giren = { b: anlik(), h: { ...YAKLAS[ad], ox: o.ox, oy: o.oy, u: YAKLAS[ad].u * (dar ? o.u / 25 : Math.max(1, .92 / (.53 * W / H))) }, t: performance.now() }; kok.classList.add('giriyor'); try { sessionStorage.setItem('giris', ad); } catch {} setTimeout(() => location.href = a.href, dar ? 430 : 1080); }); });
addEventListener('pageshow', e => { if (e.persisted) { giren = null; kurE?.remove(); kurE = null; kok.classList.remove('giriyor'); } });

const TK = { p: 0, hedef: 0, p0: 0, t0: 0, sure: 2000, S: null, F: null, w: 0, sabit: null, itti: false, b: null };
const katman = document.querySelector('.tk'), kok = document.documentElement, EP = new T.Vector3(), TN = Math.tan(T.MathUtils.degToRad(9));
const ss = k => k * k * k * (k * (k * 6 - 15) + 10);
const anlik = () => ({ x: gz.x, y: gz.y, z: gz.z, yaw: gz.yaw, el: gz.el, u: gz.u, ox: gz.ox, oy: gz.oy });
const durakKal = ad => { const o = yer.find(a => a.e.dataset.durak === ad); if (!o) return; scrollTo({ top: Math.ceil(o.a) + 1, behavior: 'instant' }); kaydi(); Object.assign(gz, hd); };
const evdeKal = () => durakKal('fatih'), kal = () => durakKal(TK.b || 'fatih');
const bolumu = ad => document.querySelector(`[data-durak="${ad}"]`);
// projenin mahallede binası ve bölümünde "Teknik taraf" bağlantısı varsa o binanın adı (trend, learn: yok)
const binasi = pid => { const d = pid && document.querySelector(`[data-durak] .tk-ac[data-proje="${pid}"]`)?.closest('[data-durak]')?.dataset.durak; return d && KAPI[d] ? d : null; };
const donusYeri = () => '#' + (bolumu(TK.b || 'fatih')?.id || 'hakkimda'), donusAdresi = () => location.pathname + donusYeri();
// "Mahalleye dön" penceresinde dönülecek binanın resmi
const penCam = document.querySelector('.tk-cam'), penImg = penCam?.querySelector('img');
const penAyarla = () => { if (!penImg) return; const a = 'fatih'; penCam.dataset.bina = a; if (!penImg.src.includes(`bina-${a}.`)) penImg.src = `img/bina-${a}.webp`; };
const kam = (A, B, k, kE = k, kU = k) => ({ x: mix(A.x, B.x, k), y: mix(A.y, B.y, k), z: mix(A.z, B.z, k), yaw: mix(A.yaw, B.yaw, k), el: mix(A.el, B.el, kE), u: Math.exp(mix(Math.log(A.u), Math.log(B.u), kU)), ox: mix(A.ox, B.ox, k), oy: mix(A.oy, B.oy, k) });
const cerceve = ({ x, y, z, u, yaw, el, ox, oy }) => ({ x, y, z, u, yaw, el, ox, oy });
// uzaktan (girişten) basılınca kamera önce yüksekten evin durağına süzülür, oradan pencereye dalar; iki hareket üst üste biner, arada durmaz
const tkBasla = S => { TK.S = S; TK.F = cerceve(durak('fatih')); const F = TK.F, w = Math.hypot(S.x - F.x, S.y - F.y, S.z - F.z) / 10 + Math.abs(Math.log(S.u / F.u)) / 1.2; TK.w = w < .15 ? 0 : kis(w); TK.sure = 1800 + 400 * TK.w; };
const tkKamera = () => {
  const q = ara(TK.p, 0, .84), w = TK.w, a = W / H;
  ekran.getWorldPosition(EP); const d1 = Math.max(EH / (2 * TN), EW / (2 * TN * a));   // son karede ekranın kenarları görüntünün kenarlarına oturur
  const E = { x: EP.x, y: EP.y, z: EP.z, yaw: 0, el: 0, u: d1, ox: 0, oy: 0 }, P = w ? kam(TK.S, TK.F, ss(ara(q, 0, .6 * w))) : TK.S;
  const r = ara(q, .36 * w, 1), kA = ss(ara(r, 0, .8)), kM = ss(ara(r, .58, 1));
  const c = kam(P, E, kA, ss(ara(r, .06, .86)), ss(ara(r, .02, .88)));
  const sx = mix(1, 2 * d1 * TN * a / EW * 1.004, kM), sy = mix(1, 2 * d1 * TN / EH * 1.004, kM); ekran.scale.set(sx, sy, 1);
  const on = q > .45; ekran.material.depthTest = !on; ekran.renderOrder = on ? 9 : 0;
  ekranCiz(sx, sy, kM, kM > 0 ? ic.hedefler(W, H) : null);
  return { c, kA: Math.max(kA, w ? ss(ara(q, 0, .45)) : 0) };
};
// binadan giriş, TK.p: 0–.74 kamera önce kapıya döner (yön ve hedef, ilk yarıda), sonra kapının önündeki açık doğrudan cama yaklaşır;
// .46–.74 camın yeri cephe rengine boyanır ve büyüyüp görüntüyü kaplar, ortasında projenin adı belirir;
// .74–.95 renk, sayfanın başına (.pj-bas) küçülür, ad yerine iner; .95–1 örtü kalkar, sayfanın başı görünür. Çıkış aynı yolun tersi.
const BG = { kamera: .74, zarA: .46, zarB: .74, kucul: .95 }, KS = new T.Vector3(), KV = new T.Vector3();
const tkKameraBina = () => {
  const K = KAPI[TK.b], q = ara(TK.p, 0, BG.kamera); K.o.getWorldPosition(EP); K.o.getWorldScale(KS);
  // son karede cam görüntünün yüksekliğinin %90'ını kaplar; örtü oradan büyür
  const E = { x: EP.x, y: EP.y, z: EP.z, yaw: K.yaw, el: K.el, u: K.h * KS.y / (2 * TN * .9), ox: 0, oy: 0 }, kH = ss(ara(q, 0, .5));
  return { c: kam(TK.S, E, kH, kH, ss(ara(q, .08, 1))), kA: kH };
};
// camın ekrandaki yeri (dört köşesinin kapladığı dikdörtgen)
const camYeri = K => {
  cam.updateMatrixWorld(); const t = tuval.getBoundingClientRect(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    K.o.localToWorld(KV.set(a * K.w / 2, c * K.h / 2, 0)).project(cam); const x = t.left + (KV.x + 1) / 2 * t.width, y = t.top + (1 - KV.y) / 2 * t.height;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return { left: x0, top: y0, width: x1 - x0, height: y1 - y0 };
};
// cephe rengindeki örtü (zar) ve üstündeki ad (zad): mahalle sayfasının dışında, katmanın üstünde
const zar = document.createElement('div'), zad = document.createElement('div');
Object.assign(zar.style, { position: 'fixed', left: 0, top: 0, zIndex: 6, pointerEvents: 'none', display: 'none' });
Object.assign(zad.style, { position: 'fixed', left: 0, top: 0, zIndex: 7, pointerEvents: 'none', display: 'none', transformOrigin: '0 0', margin: 0, padding: 0 });
zar.setAttribute('aria-hidden', 'true'); zad.setAttribute('aria-hidden', 'true'); document.body.append(zar, zad);
const RA = new T.Color(), RB = new T.Color(), YAZI = ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'fontStretch', 'fontVariationSettings', 'fontFeatureSettings', 'letterSpacing', 'lineHeight', 'color', 'textTransform', 'textShadow'];
let zarH = null;   // geçişin başında: açık görünümdeki sayfanın başı ve adı (yoksa pano)
const zarKur = () => {
  const bas = katman.querySelector('.gorunum:not([hidden]) .pj-bas'), h = bas?.querySelector('.pj-ad'), s = bas && getComputedStyle(bas);
  zarH = { bas, h, renk: s ? s.backgroundColor : '#16223f', kose: s ? parseFloat(s.borderTopLeftRadius) || 0 : 28 }; zad.replaceChildren();
  if (!h) return;
  const k = h.cloneNode(true), es = [h, ...h.querySelectorAll('*')], ks = [k, ...k.querySelectorAll('*')];
  ks.forEach((e, i) => { e.removeAttribute('id'); e.removeAttribute('class'); const c = getComputedStyle(es[i]); YAZI.forEach(n => e.style[n] = c[n]); });
  k.removeAttribute('tabindex'); Object.assign(k.style, { margin: 0, padding: 0, whiteSpace: 'nowrap', display: 'block' }); zad.append(k);
  const r = document.createRange(); r.selectNodeContents(h); zarH.yw = r.getBoundingClientRect().width || h.getBoundingClientRect().width;
};
const ara4 = (A, B, k) => ({ left: mix(A.left, B.left, k), top: mix(A.top, B.top, k), width: mix(A.width, B.width, k), height: mix(A.height, B.height, k) });
const zarCiz = () => {
  const p = TK.p, K = KAPI[TK.b], son = 1 - ara(p, BG.kucul, 1), op = azHareket || !K || !zarH ? 0 : ss(ara(p, BG.zarA, BG.zarA + .12)) * son;
  if (op <= 0) { zar.style.display = zad.style.display = 'none'; return; }
  const e = ss(ara(p, BG.zarA + .06, BG.zarB)), m = ss(ara(p, BG.zarB, BG.kucul)), w = kok.clientWidth, h = innerHeight, A = katman.querySelector('.tk-alan'), al = A.getBoundingClientRect();
  let b = zarH.bas?.getBoundingClientRect(), renk = zarH.renk, kose = zarH.kose;
  if (!b || b.bottom < al.top + 40 || b.top > h - 40) { b = al; renk = '#16223f'; kose = parseFloat(getComputedStyle(A).borderTopLeftRadius) || 28; }   // başı görünmüyorsa (aşağı kaydırılmış, Genel) pano
  const R = ara4(e < 1 ? ara4(camYeri(K), { left: 0, top: 0, width: w, height: h }, e) : { left: 0, top: 0, width: w, height: h }, b, m);
  RA.set(K.renk).lerp(RB.setStyle(renk), m);
  Object.assign(zar.style, { display: 'block', opacity: op, left: R.left + 'px', top: R.top + 'px', width: R.width + 'px', height: R.height + 'px',
    borderRadius: (e < 1 ? 4 * (1 - e) : mix(0, kose, m)) + 'px', background: `linear-gradient(160deg,#ffffff1c,transparent 45%),#${RA.getHexString()}` });
  const hr = zarH.bas && b !== al ? zarH.h.getBoundingClientRect() : null, yo = ss(ara(p, .6, BG.zarB)) * son;
  if (!hr || yo <= 0) { zad.style.display = 'none'; return; }
  const s0 = Math.min(1.9, w * .5 / zarH.yw), x0 = (w - zarH.yw * s0) / 2, y0 = (h - hr.height * s0) / 2, s = mix(s0, 1, m);
  Object.assign(zad.style, { display: 'block', opacity: yo, width: hr.width + 'px', transform: `translate(${mix(x0, hr.left, m)}px,${mix(y0, hr.top, m)}px) scale(${s})` });
};
const katmanAyarla = () => {
  if (!azHareket) katman.style.opacity = TK.b ? (TK.p >= BG.zarB ? 1 : 0) : ss(ara(TK.p, .84, 1));
  katman.style.visibility = TK.p > 0 ? 'visible' : 'hidden'; katman.inert = !(TK.p === 1 && TK.hedef === 1);
};
const tkBitti = () => {
  if (TK.hedef === 1) { kal(); katmanAyarla(); zarCiz(); kok.classList.add('tk-ic'); location.href = tkAdres(TK.pid); return; }   // geçiş bitti: asıl sayfa /teknik açılır
  if (TK.b) ic.sifirla();   // binadan girişte sayfa, örtü küçülürken görünsün diye çıkışın başında değil burada Genel'e döner
  kok.classList.remove('tk-acik', 'tk-kilit'); ekran.scale.set(1, 1, 1); ekran.material.depthTest = true; ekran.renderOrder = 0; ekranCiz(); katmanAyarla(); zarCiz();
  const b = bolumu(TK.b || 'fatih')?.querySelector('.tk-ac'); b?.focus({ preventScroll: true });
};
function tkIlerle() {
  if (TK.sabit != null || TK.p === TK.hedef || azHareket) return;
  const v = (performance.now() - TK.t0) / TK.sure; TK.p = TK.hedef ? Math.min(1, TK.p0 + v) : Math.max(0, TK.p0 - v); katmanAyarla();
  if (TK.p === TK.hedef) tkBitti();
}
// pid: mahalledeki bir projenin "Teknik taraf" bağlantısından gelindiyse içeride o projenin sayfası açılır (yoksa Genel)
// b: girilen binanın adı (proje bölümündeki bağlantı); yoksa evin penceresinden girilir. Geçiş yarıdayken yön değişirse yolu değişmez.
const tkBinaBasla = (S, b) => { TK.S = S; TK.b = b; TK.w = 0; TK.sure = 2200; };
const tkAdres = pid => new URL('teknik/' + (pid ? '#' + (pid === 'filmler' ? pid : 'proje-' + pid) : ''), document.baseURI).href;
function tkAc(it = true, pid = null, b = null) {
  if (TK.hedef === 1 || !yer.length) return;
  if (!ic.projeMi(pid)) pid = null;
  if (!KAPI[b]) b = null;
  TK.pid = pid; kur({ href: tkAdres(pid) });
  ust = null; ic.sifirla(pid); kok.classList.add('tk-acik', 'tk-kilit');
  if (TK.p === 0) { if (b) tkBinaBasla(anlik(), b); else { TK.b = null; tkBasla(anlik()); } }
  if (it) history.replaceState(null, '', donusAdresi());   // geri tuşu evin (ya da binanın) önüne getirsin
  penAyarla(); if (TK.b) zarKur();
  TK.hedef = 1; TK.p0 = TK.p; TK.t0 = performance.now();
  if (azHareket) { TK.p = 1; katmanAyarla(); katman.style.opacity = 1; katman.animate({ opacity: [0, 1] }, { duration: 260 }); tkBitti(); }
}
function tkKapat(geri = true) {
  if (TK.hedef === 0) return;
  if (geri && TK.itti && history.state?.tk) { history.back(); return; }   // geri tuşuyla aynı yoldan kapanır
  if (history.state?.tk) history.replaceState(null, '', donusAdresi());
  TK.itti = false; kok.classList.remove('tk-ic');
  if (TK.b) zarKur(); else ic.sifirla();   // binadan girildiyse örtü açık sayfanın başından (içeride başka projeye geçildiyse onunkinden) büyür
  if (TK.p === 1) { kal(); if (TK.b) TK.S = anlik(); else tkBasla(anlik()); }
  TK.hedef = 0; TK.p0 = TK.p; TK.t0 = performance.now();
  if (azHareket) { katman.animate({ opacity: [1, 0] }, { duration: 220 }).finished.then(() => { TK.p = 0; katman.style.opacity = 0; tkBitti(); Object.assign(gz, hd); kare(0); }); }
}
// .tk-ac: ilk ekrandaki ve evdeki düğme (Genel) ile proje bölümlerindeki "Teknik taraf" bağlantısı (data-proje: o projenin sayfası; kamera o binaya girer).
// Bağlantının adresi (teknik/) betik yokken, sahne hazır değilken ve yeni sekmede de aynı yere götürür; yoksa önce kamera geçişi oynar.
document.querySelectorAll('.tk-ac').forEach(b => { const p = b.dataset.proje || null;
  ['pointerenter', 'focus'].forEach(n => b.addEventListener(n, () => kur({ href: tkAdres(p) })));
  b.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || !yer.length) return; e.preventDefault(); tkAc(true, p, p && binasi(p) === b.closest('[data-durak]')?.dataset.durak ? binasi(p) : null); }); });
// /teknik'ten geri gelince tarayıcı sayfayı kaldığı gibi (içeride) gösterir; kamera geçişi tersine oynayıp dışarı çıkar
addEventListener('pageshow', e => { if (e.persisted && TK.hedef === 1) tkKapat(false); });
document.querySelector('.tk-pencere').addEventListener('click', () => tkKapat());
addEventListener('keydown', e => { if (e.key === 'Escape' && TK.hedef === 1) { e.preventDefault(); tkKapat(); } });
history.scrollRestoration = 'manual';
// kaydırma kilidi: taşmayı gizlemek kaydırma çubuğunu kaldırıp sahneyi kaydırırdı; onun yerine olaylar durdurulur.
// Katmanın içinde kaydıran, panodaki açık görünüm (.kay; proje sayfasında .pj). Olay onun içinden geliyorsa ve o yönde
// kayabiliyorsa bırakılır; ucuna gelmişse durdurulur ki kaydırma arkadaki sayfaya geçmesin.
const kaydiran = e => { const k = e.target.closest?.('.tk'); if (!k) return null;
  for (let el = e.target; el; el = el === k ? null : el.parentElement)   // telefonda kayan, katmanın kendisi
    if (/(auto|scroll)/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight + 1) return el;
  return null; };
const acikKay = () => [...katman.querySelectorAll('.kay')].find(k => k.getClientRects().length && k.scrollHeight > k.clientHeight + 1) || (katman.scrollHeight > katman.clientHeight + 1 ? katman : null);
const kayabilir = (el, dy) => dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : dy < 0 ? el.scrollTop > 0 : false;
const kilitli = () => kok.classList.contains('tk-kilit');
addEventListener('wheel', e => { if (!kilitli()) return; const el = kaydiran(e);
  if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || !kayabilir(el, e.deltaY)) e.preventDefault(); }, { passive: false });
// dokunmatikte uçta taşmayı .kay'daki overscroll-behavior: contain durdurur
addEventListener('touchmove', e => { if (kilitli() && !kaydiran(e)) e.preventDefault(); }, { passive: false });
addEventListener('keydown', e => { if (!kilitli()) return; const t = e.key, d = document.activeElement;
  if (!(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(t) || (t === ' ' && !d?.closest?.('button, a, input, textarea')))) return;
  e.preventDefault();
  // tuşla yalnız katmanın açık görünümü kayar (odak nerede olursa olsun); sonuna gelince sayfaya taşmaz
  const k = kaydiran(e) || acikKay(); if (!k) return;
  const s = k.clientHeight * .85, y = { ArrowUp: -60, ArrowDown: 60, PageUp: -s, PageDown: s, ' ': e.shiftKey ? -s : s, Home: -1e6, End: 1e6 }[t];
  k.scrollBy({ top: y, behavior: azHareket ? 'auto' : 'smooth' }); });   // geri tuşu sayfayı girişe kaydırmasın; kamera evin önünde kalır
addEventListener('popstate', e => { if (e.state?.tk) { TK.itti = true; tkAc(false, e.state.p, e.state.b); } else if (TK.hedef === 1) { tkKapat(false); history.replaceState(null, '', location.pathname + location.search + donusYeri()); } });   // geri dönülen kayıt başka bir bölümü gösterse de kamera girilen yerin (evin ya da binanın) önüne iner; adres de oraya

// ---- hafifletme: kımıldamayan parçalar tek parçada birleşir (aynı tür malzemeler renkleri köşelere yazılarak)
const turM = new Map();
const birlestir = (kok, haric = []) => {
  const ayri = new Set(haric), kume = new Map(), ters = new T.Matrix4(), M = new T.Matrix4(), v = new T.Vector3(), N = new T.Matrix3(); kok.updateMatrixWorld(true); ters.copy(kok.matrixWorld).invert();
  const gez = o => { for (const c of [...o.children]) { if (ayri.has(c)) continue; if (c.isMesh && !c.isInstancedMesh) { const t = c.material.userData.tur, k = (t ?? c.material.uuid) + c.castShadow + c.receiveShadow; kume.has(k) || kume.set(k, []); kume.get(k).push(c); } gez(c); } };
  gez(kok);
  for (const l of kume.values()) {
    const ilk = l[0], tur = ilk.material.userData.tur; if (l.length < 2 && tur === undefined) continue;
    const g = topla(l, ters, tur !== undefined); l.forEach(o => { o.removeFromParent(); o.geometry.dispose(); }); let m = ilk.material;
    if (tur !== undefined) { if (!turM.has(tur)) { const y = m.clone(); y.color.set('#fff'); y.vertexColors = true; turM.set(tur, y); } m = turM.get(tur); }
    const o = new T.Mesh(g, m); o.castShadow = ilk.castShadow; o.receiveShadow = ilk.receiveShadow; o.userData.bina = ilk.userData.bina; kok.add(o);
  }
};
const kisi = YURUR.map(a => a[0]), oynar = [ekran, vinc2, yuk2, kepce, usta, fis, bayrak, ben, ben.userData.kol, ben.userData.kol2, ...postaci.userData.bacak, ...postaci.userData.kol, ...mumlar];
birlestir(sc, [...Object.values(bina), ...kisi, taksi, kurye, pAraba, mektup, postaci, vapur, ...marti.map(a => a.g), deniz, ...kopuk]);
Object.values(bina).forEach(g => birlestir(g, oynar)); [...oynar, ...kisi, taksi, kurye, pAraba, mektup, postaci, vapur].forEach(g => birlestir(g, oynar));
r.shadowMap.autoUpdate = false; let oran = 9, kareNo = 0, sure = 0, say = 0;   // cihaz zorlanırsa çözünürlük bir kademe iner
const tempo = telTempo(() => gunes, () => { r.setPixelRatio(Math.min(devicePixelRatio || 1, tempo.oran())); r.setSize(W, H, false); }); let kaySon = 0; addEventListener('scroll', () => { kaySon = performance.now(); }, { passive: true });
// kamera yolda mı: kaydırma, uçuş, binaya ya da teknik tarafa giriş, mektup, açılış
const hareketli = ms => !bas || ms - bas < 3000 || performance.now() - kaySon < 400 || !!ucus || !!giren || TK.p > 0 || (gecen() >= 0 && gecen() < 30) || Math.abs(gz.u - hd.u) + Math.abs(gz.x - hd.x) + Math.abs(gz.z - hd.z) > .05;

fatihKoy(ben).then(f => { fatih = f; if (azHareket && kutu.classList.contains('hazir')) kare(0); });

// ---- döngü
const RENK = { bos: Rk('#f5ead6'), yeni: Rk('#F2A900'), dolu: Rk('#b4532a'), hazir: Rk('#3f8f68') }; let sayac = 0, bas = 0, son = 0, gun = -1;
function kare(ms) {
  const har = dar && !azHareket && hareketli(ms); if (dar && !azHareket && !tempo.sira(ms, har)) return;
  if (!bas) bas = ms - (IS || location.hash || TK.p || dar ? 4000 : 0); const t = azHareket ? 3.6 : (ms - bas) / 1000, dt = Math.min(.05, (ms - son) / 1000), e = k => azHareket ? 1 : 1 - Math.exp(-dt * k);
  if (!dar && t > 3 && ms - son < 200) { sure += ms - son; if (++say === 60) { if (sure / say > 22 && oran > 1.2) { oran = Math.max(1.2, r.getPixelRatio() - .2); if (r.getPixelRatio() > oran) { r.setPixelRatio(oran); r.setSize(W, H, false); } } sure = say = 0; } } son = ms;
  
  ben.position.y = .02 + Math.abs(Math.sin(t * 2.5)) * .02; const pk = postaKare(), sonYer = yer[yer.length - 1]; let hh = hd;
  if (pk && !IS && scrollY > sonYer.a - H * .25) hh = { ...hd, x: mix(hd.x, pk.x, pk.k), y: mix(hd.y, pk.y, pk.k), z: mix(hd.z, pk.z, pk.k), u: hd.u * mix(1, pk.u / DURAK.iletisim.u, pk.k), el: mix(hd.el, .46, pk.k), oy: dar ? mix(hd.oy, .15, pk.k) : hd.oy };
  if (ucus) { const h = kis((performance.now() - ucus.t) / ucus.s), k = h * h * h * (h * (h * 6 - 15) + 10); for (const n in hd) gz[n] = mix(ucus.b[n], hd[n], k); gz.u += Math.sin(k * Math.PI) * ucus.m * .6; if (h === 1) ucus = null; } else for (const k in hd) gz[k] += (hh[k] - gz[k]) * e(5); gece = gz.g < .002 ? 0 : gz.g; if (Math.abs(gun - gece) > .001) { gun = gece; ortam(); perde.style.setProperty('--r', `rgb(${[[16, 12], [26, 82], [51, 92]].map(([n, d]) => Math.round(mix(d, n, gece)))})`); } perde.style.opacity = gz.p; fare.sx += (fare.x - fare.sx) * e(3); fare.sy += (fare.y - fare.sy) * e(3);
  const g = azHareket ? 1 : yum(ara(t, 0, 2.4)); tkIlerle();
  let c = { x: gz.x, y: gz.y, z: gz.z, yaw: gz.yaw - (1 - g) * .7, el: gz.el, u: gz.u * (1 + (1 - g) * .35), ox: gz.ox, oy: gz.oy }, fk = 1;
  if (giren) { const v = kis((performance.now() - giren.t) / (dar ? 480 : 1150)); c = kam(giren.b, giren.h, ss(v)); fk = 1 - ss(v); }
  if (TK.p > 0) { const q = TK.b ? tkKameraBina() : tkKamera(); c = q.c; fk = 1 - q.kA; perde.style.opacity = gz.p * fk; }
  const yaw = c.yaw + fare.sx * .1 * fk, el = c.el + fare.sy * .035 * fk, u = c.u;
  cam.near = Math.min(5, u * .3); cam.position.set(c.x + Math.sin(yaw) * Math.cos(el) * u, c.y + Math.sin(el) * u, c.z + Math.cos(yaw) * Math.cos(el) * u); cam.lookAt(c.x, c.y, c.z); cam.aspect = W / H; cam.setViewOffset(W, H, c.ox * W, c.oy * H, W, H);
  if (TK.b) zarCiz();   // camın ekrandaki yeri bu karenin kamerasıyla
  Object.values(bina).forEach((b, i) => { const d = b.userData, k = azHareket ? 1 : geri(ara(t, .35 + i * .16, 1.15 + i * .16)), h = ust === d.ad && genel ? 1 : 0; d.h = (d.h || 0) + (h - (d.h || 0)) * e(10); b.scale.set(1 + d.h * .03, Math.max(.001, k) * (1 + d.h * .03), 1 + d.h * .03); d.y0 ??= b.position.y; b.position.y = d.y0 + d.h * .45; }); adKoy();
  // sipariş döngüsü: masa 5 sipariş verir, fiş mutfağa uçar, masa hazır olur
  const d = t % 9, m = masalar[4];
  masalar.forEach((o, i) => { const v = i === 4 ? (d < 1.2 || d > 8.4 ? 'bos' : d < 5.4 ? 'yeni' : 'hazir') : (i === 0 || i === 2 || i === 5) ? 'dolu' : 'bos'; o.m.color.lerp(RENK[v], e(7)); o.m.emissive.copy(o.m.color); o.m.emissiveIntensity = .12 + gece * .35; });
  const uc = ara(d, 2.6, 4), q = uc * uc * (3 - 2 * uc); fis.visible = d > 1.2 && d < 4.1; fis.position.set(mix(m.x, .75, q), mix(1.75, 1.35, q) + Math.sin(q * Math.PI) * 1.9 + Math.sin(t * 3) * .05, mix(m.z, -.3, q)); fis.scale.setScalar(Math.max(.001, geri(ara(d, 1.2, 1.8)) * (1 - ara(d, 3.75, 4.1)) * (genel ? 1.5 : 1)));
  if (fatih) { ben.position.y = .02; fatih.poz(t, ben.userData.don || 0); }
  else ben.userData.kol.rotation.z = mix(-.55 + Math.sin(t * 5) * .28 * (Math.sin(t * .9) > -.3 ? 1 : 0), -2.95, ben.userData.don || 0);
  if ((sayac = (sayac + 1) % (dar ? 10 : 5)) === 0) grafik(t);
  vinc2.rotation.y = Math.sin(t * .27 + 2) * .8 - .7; yuk2.position.x = 2.7 + Math.sin(t * .37) * .8; kepce.rotation.y = Math.sin(t * .55) * .55; usta.position.x = 2.45 + Math.sin(t * .4) * .5; usta.rotation.y = Math.cos(t * .4) > 0 ? 1.2 : -1.2;
  sur('taksi', taksi, 1, azHareket ? 0 : dt); sur('kurye', kurye, -1, azHareket ? 0 : dt);
  YURUR.forEach(([o, f, h, a, b]) => { const k = (t * h * .16 + f) % 2, i = k < 1 ? k : 2 - k; o.position.set(mix(a[0], b[0], i), .04 + Math.abs(Math.sin(t * 7 + f * 9)) * .05, mix(a[1], b[1], i)); o.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]) + (k < 1 ? 0 : Math.PI); });
  vapur.position.set(mix(-34, 40, (t * .014 + .56) % 1), Math.sin(t) * .05, -24); vapur.rotation.set(0, Math.PI / 2, Math.sin(t * .8) * .015);
  marti.forEach(o => { const a = t * .22 + o.f; o.g.position.set(Math.cos(a) * o.q, o.h + Math.sin(t + o.f) * .3, Math.sin(a) * o.q); o.g.rotation.y = Math.PI - a; const k = Math.sin(t * 6 + o.f * 3) * .45 * (Math.sin(t * .7 + o.f) > -.2 ? 1 : .15); o.kn[0].rotation.z = k; o.kn[1].rotation.z = -k; });
  kopuk.forEach((o, i) => { const k = (t * .16 + i * .5) % 1; o.scale.setScalar(.97 + k * .09); o.material.opacity = Math.sin(k * Math.PI) * .55; });
  if (TK.p === 1 && TK.hedef === 1) return;   // arayüz ekranı tamamen kapladı, sahne beklesin
  if (azHareket || (dar ? tempo.golge(ms, har && t > 3) : kareNo++ % 2 === 0)) r.shadowMap.needsUpdate = true;
  r.render(sc, cam);
}
Promise.all([['900 100px Archivo', 'DOST'], ['700 60px Fr', 'Sophram'], ['italic 600 60px Fr', 'Leyla Pektaş'], ['600 40px Dm', 'Künefe']].map(a => document.fonts.load(...a))).catch(() => {}).then(async () => {
  yenile.forEach(f => f()); await onDerle(r, sc, cam); yerles(); if (!IS && performance.getEntriesByType('navigation')[0]?.type === 'back_forward') { const o = yer.find(a => a.e.id && '#' + a.e.id === location.hash); if (o) { scrollTo({ top: Math.ceil(o.a) + 1, behavior: 'instant' }); kaydi(); } } Object.assign(gz, hd); kutu.classList.add('hazir');
  const Q = new URLSearchParams(location.search);
  if (Q.has('teknik')) {   // ?teknik: doğrudan içeride (Genel) · ?teknik=sophram: o projenin sayfası, çıkış o binanın önüne · &gecis=0.5: geçişin o anında donmuş kare · &kaynak=giris / fatih: girişten / evden uçuş (binadan değil)
    const gc = parseFloat(Q.get('gecis')), kq = Q.get('kaynak'), kay = kq === 'giris' ? 'giris' : 'fatih', pid = ic.projeMi(Q.get('teknik')) ? Q.get('teknik') : null, b = kq ? null : binasi(pid);
    ic.sifirla(pid);
    if (b) { durakKal(b); tkBinaBasla(cerceve(durak(b)), b); } else { TK.b = null; if (kay === 'fatih') evdeKal(); tkBasla(cerceve(durak(kay))); }
    kok.classList.add('tk-acik', 'tk-kilit'); history.replaceState({ tk: 1, p: pid, b }, '', location.href); penAyarla(); if (b) zarKur();
    if (isFinite(gc)) TK.sabit = kis(gc); TK.p = TK.hedef = TK.sabit ?? 1; if (TK.p === 1) { kal(); kok.classList.add('tk-ic'); } katmanAyarla(); if (azHareket) katman.style.opacity = TK.p === 1 ? 1 : 0;
  }
  const ol = new ResizeObserver(() => { yerles(); if (azHareket) { Object.assign(gz, hd); kare(0); } }); ol.observe(kutu); ol.observe(document.querySelector('main')); if (azHareket) return kare(0);
  const dongu = () => r.setAnimationLoop(document.hidden ? null : kare); dongu(); document.addEventListener('visibilitychange', dongu);
});
