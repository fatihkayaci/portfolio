// "Neyle yapıldı?": dört bina sırayla açılır. Cephe arayüz, içerisi sunucu, yerin altı veritabanı; sonda Docker. ?bolum=sophram|leyla|borsa|sayda yalnız o bölümü oynatır.
// Mahalle, gökyüzü ve oynatıcı ilk Sophram denemesinden geldi; açılan binalar bu filme özel. Derleme: sh derle.sh
import { T, kis, ara, mix, yum, gec, rastgele, std, ekle as oekle, grup as ogrup, sekil, blok, kup, sil, kure, torna, doku, insan, birlestir, kur } from './ortak.js';
import { sesli } from './film-neyle-ses.js';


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
const isikli = []; let KIS = 0;   // [malzeme, gündüz, gece] · KIS: dükkânlar kapalı, camlar ve tabelalar kısık; yalnız Fatih'in evi yanar
const pano = (p, w, h, f, x, y, z, ry = 0, gece = .9) => {
  const t = doku(Math.round(w * 200), Math.round(h * 200), f), m = new T.MeshStandardMaterial({ map: t, roughness: .7, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0 });
  isikli.push([m, .04, gece * Math.max(KIS, .2)]); const o = ekle(new T.PlaneGeometry(w, h), m, p, x, y, z); o.rotation.y = ry; o.castShadow = false; return o;
};
const camM = (renk = '#ffcf87', g = 1.5, gunduz = '#27365c') => { const m = new T.MeshStandardMaterial({ color: gunduz, roughness: .18, envMapIntensity: 1.6, emissive: renk, emissiveIntensity: 0 }); isikli.push([m, 0, g * KIS]); return m; };
// ışık binaya varınca yanan camlar: koyu durur, sonra yanık kalır
const varM = () => new T.MeshStandardMaterial({ color: '#1d2747', roughness: .35, emissive: '#ff9c34', emissiveIntensity: 0 }), GIR = { borsa: varM(), sophram: varM(), leyla: varM(), kapi: varM() };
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
  pencere(g, 1.15, 1.1, -1.5, .92, on + .08, 0, sari, camM('#8fb4ff', 1.5, '#27365c')); pencere(g, 1.15, 1.1, 1.5, .92, on + .08, 0, sari, camM('#ff9c5c', 1.5));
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
// ---- Borsa Panel (şantiyede): ada, iskele, vinç; bina aşağıda kurulur. İskele yan duvarda durur, açılan cephenin önünü kapatmaz
{
  const g0 = yap(15.2, -3.6), ac = '#f1f4fb'; g0.position.y = 0;
  const X = 15.2, Z = -3.6, is2 = '#d9a441';
  const s2 = duz(sekil(10.2, 9.6, 3.4), '#2a8f8e', -.925); s2.position.x = X; s2.position.z = Z; s2.material = sig.material;
  blok(D, 7.6, .5, 7, '#c9a877', X, -1, Z, 2); blok(D, 7.2, .62, 6.6, '#d9b98a', X, -.62, Z, 1.9);
  for (let i = 0; i < 6; i++) blok(D, .3, .09, 1.2, i % 2 ? '#b98552' : '#a9794e', mix(9.8, 11.7, i / 5), -.03, Z, .03);
  const isk = grup(g0, -2, 0, 2); isk.rotation.y = PI / 2;
  for (const x of [1.75, 2.45, 3.15]) for (const z of [.72, 1.12]) sil(isk, .028, .028, 2.15, is2, x, 0, z, 6);
  for (const y of [.65, 1.35]) { blok(isk, 1.65, .06, .5, '#b98552', 2.45, y, .92, .02); kup(isk, 1.5, .035, .035, is2, 2.45, y + .5, 1.12); } kup(isk, .03, 1.15, .03, is2, 2.1, .42, 1.13).rotation.z = .85;
  const v = grup(g0, -1.75, 0, -2.2); blok(v, 1, .3, 1, '#a9a498', 0, 0, 0, .08); for (let i = 0; i < 4; i++) kup(v, .06, 6.6, .06, sari, i & 1 ? .2 : -.2, 3.5, i & 2 ? .2 : -.2);
  for (let i = 0; i < 12; i++) { const y = .55 + i * .53, a = i % 2 ? .65 : -.65; kup(v, .04, .66, .04, sari, 0, y, .2).rotation.z = a; kup(v, .04, .66, .04, sari, .2, y, 0).rotation.x = a; }
  const usta = grup(isk, 2.4, 1.41, .92); sil(usta, .12, .16, .46, '#e2604a', 0, .14, 0, 12); kure(usta, .13, '#e7b48e', 0, .74, 0); ekle(new T.SphereGeometry(.16, 16, 8, 0, PI * 2, 0, PI / 2), std(sari), usta, 0, .77, 0); sil(usta, .19, .19, .03, sari, 0, .76, .02, 16); [-.07, .07].forEach(x => sil(usta, .045, .045, .18, '#2b3148', x, 0, 0, 6));
  // danışma masası
  blok(D, .55, .62, 1.1, ac, 12.9, 0, -1.5, .08); blok(D, .68, .07, 1.24, '#1f3f8a', 12.9, .62, -1.5, .05); sil(D, .09, .11, .08, sari, 12.9, .69, -1.2, 14);
}
// ---- Sophram: yalnız teras; bina aşağıda, kımıldayan parça olarak kurulur
const terasZ = ogrup(sc, 3.6, .1, 3.7); blok(terasZ, 5.4, .06, 3.1, '#c98e5c', 0, .02, 1.25, .2);
const masalar = [], MUT = GIR.sophram;
const teras = ogrup(sc, 3.6, .1, 3.7); {
  const g = teras;
  for (let i = 0; i < 6; i++) {
    const x = -1.7 + (i % 3) * 1.7, z = .55 + (i > 2 ? 1.45 : 0), m = new T.MeshStandardMaterial({ color: '#f5ead6', roughness: .6 });
    masalar[i] = { x: x + 3.6, z: z + 3.7 }; if (i === 1) continue;   // ön ortası boş: mutfak görünsün, garson geçsin
    sil(g, .06, .06, .5, '#6b5a4a', x, .08, z); sil(g, .46, .46, .08, m, x, .56, z, 32);
    [-.62, .62].forEach(a => { blok(g, .34, .07, .34, '#f5ead6', x + a, .36, z, .08); blok(g, .07, .36, .34, '#f5ead6', x + a * 1.27, .42, z, .03); sil(g, .12, .15, .28, '#8a6f55', x + a, .08, z, 8); });
  }
  blok(g, .12, 1, .12, '#8a6f55', -.88, .06, -.14, .03);   // ampul direkleri, kasanın ayağı
  birlestir(teras);
}
// ---- Leyla Pektaş: gece dışarıdan görünür, vitrini ışık gelince yanar
const LCV = '#22315a', KRM = '#fff4ec', ALT = '#e4b765', PEM = '#e88fa0', altinO = { metalness: .5, roughness: .3 };
const K3 = (x0, x1, y0, y1, z0, z1, c, p = D) => kup(p, Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0), c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
// ---- saç bakım ürünleri (film-gun'daki tanım): arka odanın raflarında dururlar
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

// ---- Fatih'in evi: gecenin yanan tek ışığı
KIS = 1;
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
  pencere(g, 1.6, 1.05, -1.15, 1.18, on, 0, '#fff', Object.assign(camM('#ff9526', 1.25, '#3a2410'), { roughness: 1 })); kup(g, .74, .46, .05, camM('#6fb0ff', 1.1, '#24392f'), -.98, 1.02, on + .1);
  blok(g, 1.8, .2, .3, '#a9794e', -1.15, .42, on + .2, .04); blok(g, 1.66, .16, .2, '#3f7d55', -1.15, .6, on + .2, .08);
  pencere(g, .9, .8, 1.26, 1.25, -.8, 1, '#fff');
  sil(g, .05, .05, .75, '#7d5638', 1.95, 0, -1.2, 8); blok(g, .36, .32, .56, sari, 1.95, .72, -1.2, .12);   // posta kutusu köprünün öbür yanında: yürüyüşün önünü kapatmasın
  blok(g, 1.1, .08, .4, '#b98552', -1.5, .34, 1.75, .04); [-1.9, -1.1].forEach(x => blok(g, .08, .34, .34, '#2b3148', x, 0, 1.75, .02));
  const sn = grup(D, X + .3, -.62, Z + 3.75); sn.rotation.y = 1.2; ekle(new T.SphereGeometry(.62, 24, 12, 0, PI * 2, PI / 2, PI / 2), std('#e2604a', { side: T.DoubleSide }), sn, 0, .3, 0).scale.set(.75, .8, 1.7); [-.35, .25].forEach(z => kup(sn, .84, .05, .18, '#f6e9d0', 0, .2, z));
}
KIS = 0;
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
  kup(g, .78, 1.2, .08, camM('#bfe6ff', 1.6, '#2c3b62'), -.39, .72, 1.42); blok(g, 1.3, .08, .6, mv, -.39, 1.42, 1.65, .03);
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
// ---- uzakta yelkenliler ve iki şamandıra: kamera denizin üstünden dönerken kadraj boş kalmasın
[[-24, -16, .5, '#e2604a', 1], [24, -9, -.4, '#22315a', 1.15]].forEach(([x, z, a, c, o]) => {
  const g = grup(D, x, -.9, z); g.rotation.y = a; g.scale.setScalar(o); blok(g, .8, .42, 2.3, c, 0, 0, 0, .3); blok(g, .66, .06, 2.0, '#fff4e2', 0, .4, 0, .03); sil(g, .035, .035, 2.6, '#8a5a34', 0, .4, .15, 8);
  [[[[0, 0], [1.05, 0], [0, 2.1]], '#fffaf0', -.08], [[[0, 0], [.7, 0], [0, 1.6]], c === '#22315a' ? '#f2a79b' : '#dfe9ee', .34]].forEach(([p, r, dz], i) => { const e = new T.ExtrudeGeometry(cokgen(p), { depth: .02, bevelEnabled: false }); e.rotateY(i ? -PI / 2 : PI / 2); ekle(e, std(r, { side: T.DoubleSide }), g, 0, .72, dz); });
});
[[22.4, 3.4], [10.6, -10.2]].forEach(([x, z]) => { kure(D, .2, '#e2604a', x, -.82, z); sil(D, .03, .03, .4, '#fff', x, -.7, z, 8); });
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
[[-6.3, 6.3], [1.1, -6.4], [-6.4, -1.1]].forEach(([x, z]) => { sil(D, .04, .06, 1.7, '#2b3148', x, 0, z, 8); ekle(new T.SphereGeometry(.17, 14, 10), lm, D, x, 1.82, z); });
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
// ---- film-gun'da oynayan, burada duran parçalar: Fatih'in kapısı, Borsa'nın vinci
{ const k = grup(D, -13.53, .1, 1.99); blok(k, .91, 1.66, .07, '#2f6f78', -.455, 0, 0, .03); [.22, .92].forEach(y => blok(k, .6, .5, .03, '#3a828c', -.455, y, .035, .02)); kure(k, .045, sari, -.8, .8, .07); }
{
  const b = grup(D, 13.45, 6.8, -5.8); b.rotation.y = 2.5; blok(b, .6, .56, .6, sari, 0, -.1, 0, .08); kup(b, 5.2, .1, .1, sari, 1.6, .58, 0); kup(b, 4, .06, .06, sari, 1.4, .88, 0); for (let i = 0; i < 10; i++) kup(b, .04, .4, .04, sari, -.4 + i * .4, .73, 0).rotation.z = i % 2 ? .6 : -.6; blok(b, .6, .5, .5, '#8f8a80', -.85, .12, 0, .06); kup(b, .025, 1.8, .025, '#333', 3, -.3, 0); blok(b, .32, .8, .32, '#2fb583', 3, -2, 0, .04); }
birlestir(D); [taksi, vapur].forEach(g => birlestir(g));

// ================= GÖKYÜZÜ VE IŞIK =================
// GD: ışığın geldiği yön (cepheler aydınlansın), GG: gökte görünen güneş (kadraja girsin). Bilerek biraz ayrı.
// Her satır günün bir anı. Renkler aradaki anlarda karışır; güneş doğudan (mahallenin arkasından) yükselir.
const Rk = c => new T.Color(c);
// her satır günün bir anı; aradaki anlarda renkler karışır. az: ışığın geldiği yön, gz: gökte görünen güneş (bilerek biraz ayrı)
const GUN = [
  { t: 0,    ust: '#152350', orta: '#2c4480', ufuk: '#5a6aa6', deniz: '#0f3450', sig: '#194c69', gunes: '#93a9ff', gi: .62, el: .72, gok: '#6d86e0', yer: '#252d5c', hi: .72, ort: .1, poz: 1.16, lamba: 1, az: 1.1, gz: 4.5 },
  { t: 50,   ust: '#152350', orta: '#2c4480', ufuk: '#5a6aa6', deniz: '#0f3450', sig: '#194c69', gunes: '#93a9ff', gi: .62, el: .72, gok: '#6d86e0', yer: '#252d5c', hi: .72, ort: .1, poz: 1.16, lamba: 1, az: 1.1, gz: 4.5 },
  { t: 54.2, ust: '#2c4684', orta: '#7a6c9e', ufuk: '#e09a7c', deniz: '#1f5068', sig: '#2a6a7c', gunes: '#ffc6a0', gi: 1.4, el: .6, gok: '#a5aee2', yer: '#5a5068', hi: 1.15, ort: .22, poz: 1.1, lamba: 1, az: 1.3, gz: 2.0 },
  { t: 59.5, ust: '#6aa6dc', orta: '#f2cfae', ufuk: '#ffd493', deniz: '#2a7484', sig: '#36929a', gunes: '#ffc98a', gi: 2.6, el: .4, gok: '#cdd6f0', yer: '#a07a60', hi: 1.1, ort: .28, poz: 1, lamba: .6, az: 1.3, gz: 2.0 },
  { t: 60,   ust: '#6aa6dc', orta: '#f2cfae', ufuk: '#ffd493', deniz: '#2a7484', sig: '#36929a', gunes: '#ffc98a', gi: 2.6, el: .4, gok: '#cdd6f0', yer: '#a07a60', hi: 1.1, ort: .28, poz: 1, lamba: .6, az: 1.3, gz: 2.0 }];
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
const pirM = new T.MeshBasicMaterial({ color: '#fff6d8', side: T.DoubleSide, toneMapped: false, fog: false }), pirS = cokgen(Array.from({ length: 8 }, (_, i) => { const q = i % 2 ? .2 : 1, a = i * PI / 4; return [Math.cos(a) * q, Math.sin(a) * q]; }));
const pir = Array.from({ length: 12 }, () => { const m = new T.Mesh(new T.ShapeGeometry(pirS), pirM); m.visible = false; sc.add(m); return m; });
const parla = (i, x, y, z, k, b = .1) => { const m = pir[i], s = tepe(k) * b; m.visible = s > .002; if (!m.visible) return; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.rotateZ(k * 1.2); m.scale.setScalar(s); };
const parlakDoku = (w, h, f, p, x, y, z, en, boy) => { const t = doku(w, h, f), m = oekle(new T.PlaneGeometry(en, boy), new T.MeshBasicMaterial({ map: t, toneMapped: false, fog: false }), p, x, y, z); m.castShadow = false; m.ciz = t.ciz; return m; };
// ================= BİNALARIN ORTAK PARÇALARI =================
// Kalıp her binada aynı: cephe (on) yukarı kalkar, içeride (ic) makineler çalışır, bina yükselince altından depo çıkar.
// Z: o binanın saatleri (film saniyesi). kap: kadraj dışındayken kapanıp eski hâline döner.
const Z = {
  sophram: { tab: .95, kalk: 1.55, yuk: 5.9, kap: 10.4, d: .3 },
  leyla: { tab: 11.5, kalk: 12.2, yuk: 15.7, kap: 20.1, d: .5 },
  borsa: { tab: 20.5, kalk: 22, yuk: 25.3, kap: 29.1, d: .5 },
  sayda: { tab: 29.6, kalk: 30.4, yuk: 32.9, kap: 35.8, d: 1.1 } };
const Z5 = 35.7, KUTU = 1.85, SARI = '#F2A900', KR = '#fbf3e4', altin = { metalness: .55, roughness: .3 };
const SX = 3.6, SZ = 3.7, YS = '#2c5a47';
const tabela = (p, yazi, c, en, boy, x, y, z) => {
  const g = ogrup(p, x, y, z); blok(g, en + .12, boy + .12, .1, '#fff6e4', 0, -boy / 2 - .06, -.06, .04);
  parlakDoku(Math.round(en * 260), Math.round(boy * 260), (k, w, h) => {
    k.fillStyle = c; k.fillRect(0, 0, w, h); k.textBaseline = 'middle'; k.fontStretch = 'expanded'; let f = h * .66; k.font = `900 ${f}px Archivo`; f *= Math.min(1, w * .9 / k.measureText(yazi).width);
    yz(k, yazi, w / 2, h / 2 + f * .06, `900 ${Math.round(f)}px Archivo`, '#fff'); k.textBaseline = 'alphabetic';
  }, g, 0, 0, .005, en, boy); return g;
};
const duvarM = c => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .12, roughness: .9 }), lambaM = () => new T.MeshStandardMaterial({ color: '#fff3dc', emissive: '#ffdf9e', emissiveIntensity: .3 });
const depoM = () => new T.MeshStandardMaterial({ color: '#27406b', emissive: '#3f74b8', emissiveIntensity: .05, roughness: .9 });
// yerin altındaki depo: dışı toprak, içi boş bir oda. a..b: derinliği (arka, ön)
const bodrum = (s, en, a, b, m, ust = '#8fae6a', yer = '#1c2f52') => {
  const d = b - a, o = (a + b) / 2; kup(s, en + .3, .16, d, ust, 0, -.08, o); kup(s, en + .3, .14, d, '#8a5a34', 0, -.23, o); kup(s, en + .3, .16, d, '#8a5a34', 0, -KUTU + .08, o);
  [-1, 1].forEach(k => { kup(s, .22, KUTU - .3, d, '#a9744a', k * (en / 2 + .04), -(KUTU + .3) / 2, o); [[-.6, .3], [-1.2, -.5], [-1.5, .6]].forEach(([y, q]) => blok(s, .06, .16, .3, '#c9a07a', k * (en / 2 + .14), y, o + q, .03)); });
  oekle(new T.BoxGeometry(en - .1, KUTU - .4, .06), m, s, 0, -KUTU / 2 - .06, a + .22).castShadow = false; kup(s, en - .1, .04, d - .14, yer, 0, -KUTU + .18, o);
};
const fici = (s, xs, z) => xs.map(x => { const g = ogrup(s, x, -KUTU + .2, z); return [0, 1, 2].map(i => { sil(g, .6, .6, .3, '#5f8cc4', 0, i * .36, 0, 32); return sil(g, .575, .575, .06, new T.MeshStandardMaterial({ color: '#cfe4fb', emissive: '#8cc4ff', emissiveIntensity: 0 }), 0, .3 + i * .36, 0, 32); }); });
// içi görünen gövde: ön yüzü z=0. h: açılan yükseklik, ky: ikinci katın yeri, bol: her katta ara duvarın yeri
const govde = (s, { en, der, h, y0 = 0, ky, bol = [], renk, sag = renk, kat = KR, dv }) => {
  const O = -der / 2, L = -en / 2 + .14, lm2 = lambaM(), D2 = [], yler = ky ? [0, ky] : [0];
  kup(s, .14, h, der - .18, renk, L - .07, y0 + h / 2, O - .09); kup(s, .14, h, der - .18, sag, -L + .07, y0 + h / 2, O - .09); kup(s, en, h, .12, renk, 0, y0 + h / 2, -der + .06);
  yler.forEach((y, i) => {
    kup(s, en - .2, .1, der - .2, kat, 0, y0 + y + .05, O - .1); const H = (yler[i + 1] ?? h) - y, b = bol[i]; if (b !== undefined) kup(s, .1, H, der - .2, kat, b, y0 + y + H / 2, O - .1);
    (b === undefined ? [[L, -L]] : [[L, b], [b, -L]]).forEach(([x0, x1]) => { const m = duvarM(dv[D2.length % dv.length]); D2.push(m); oekle(new T.BoxGeometry(x1 - x0, H - .1, .04), m, s, (x0 + x1) / 2, y0 + y + H / 2 + .05, -der + .15).castShadow = false; oekle(new T.SphereGeometry(.09, 14, 10), lm2, s, (x0 + x1) / 2, y0 + y + H - .07, -.6).castShadow = false; });
  });
  return { dv: D2, lm2 };
};
// ---- makineler; her biri saniyeye bağlı bir fonksiyon döndürür
const disliS = (q, n) => { const s = new T.Shape(), N = n * 4; for (let i = 0; i <= N; i++) { const a = (i - .5) / N * PI * 2, e = [1, 1, .84, .84][i % 4] * q; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * e, Math.sin(a) * e); } const d = new T.Path(); d.absarc(0, 0, q * .24, 0, PI * 2, true); s.holes.push(d); return s; };
const dislik = (p, q, n, c, x, y, z) => oekle(new T.ExtrudeGeometry(disliS(q, n), { depth: .2, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 1 }), std(c), p, x, y, z);
const netYap = (p, x, y, z, s) => {   // .NET: dört pistonlu motor
  const g = ogrup(p, x, y, z); g.scale.setScalar(s); const nS = ogrup(g); blok(nS, 2.6, .5, 1, '#3b4a6b', -.45, .2, .2, .08); const P = [-1.4, -.77, -.14, .49]; P.forEach(x => sil(nS, .23, .23, .16, '#8fa3c0', x, .7, .2, 20)); sil(nS, .07, .07, 1.1, '#8fa3c0', .8, .72, .2, 12).rotation.z = -PI / 2; birlestir(nS);
  const ps = P.map((x, i) => { const a = ogrup(g, x, .8, .2); sil(a, .06, .06, .5, '#dfe6f2', 0, -.3, 0, 12); sil(a, .2, .2, .2, ['#6a45e8', '#e2604a', SARI, '#2a8f8e'][i], 0, .16, 0, 20); birlestir(a); return a; });
  const v0 = ogrup(g, 1.55, .82, .2), v = ogrup(v0); v0.rotation.y = -.4; oekle(new T.TorusGeometry(.48, .085, 12, 36), std('#512bd4'), v); for (let i = 0; i < 5; i++) kup(v, .07, .9, .07, '#b9a8f5', 0, 0, 0).rotation.z = i * PI / 5; sil(v, .13, .13, .2, SARI, 0, 0, -.1, 16).rotation.x = PI / 2; birlestir(v);
  return u => { ps.forEach((a, i) => a.position.y = .84 + Math.sin(u * 9 + i * PI / 2) * .11); v.rotation.z = -u * 4.5; };
};
const medYap = (p, x, y, z, s) => {   // MediatR: istekler banttan girer, kendi gözüne gider
  const g = ogrup(p, x, y, z); g.scale.setScalar(s); const mS = ogrup(g), GOZ = [['#e2604a', 1.16], ['#F2A900', .72], ['#2a6f9e', .28]]; blok(mS, 2.2, .1, .5, '#2b3148', -1, .5, .3, .04); [-1.95, -1.3, -.65, -.05].forEach(x => kup(mS, .07, .34, .4, '#8f8a80', x, .35, .3)); blok(mS, .62, .9, .62, '#1d7d74', .38, .2, .3, .1); kup(mS, .05, .34, .42, '#123f3b', .06, .78, .3);
  GOZ.forEach(([c, y]) => { kup(mS, .74, .05, .6, c, 1.68, y - .04, .3); kup(mS, .05, .4, .6, c, 2.04, y + .14, .3); kup(mS, .74, .4, .05, c, 1.68, y + .14, .02); }); birlestir(mS); const don = kure(g, .12, SARI, .38, 1.2, .3);
  const ist = Array.from({ length: 6 }, (_, i) => { const c = GOZ[(i * 2) % 3], a = ogrup(g); blok(a, .3, .2, .3, '#fffaf0', 0, 0, 0, .03); kup(a, .31, .06, .31, c[0], 0, .1, 0); birlestir(a); return { a, y: c[1] }; });
  return u => { don.scale.setScalar(1 + .25 * Math.max(0, Math.sin(u * 10))); ist.forEach((o, i) => { const k = (u / 1.9 + i / 6) % 1; let x, y; if (k < .55) { x = mix(-2, .2, k / .55); y = .62; } else { const q = yum(ara(k, .6, .85)); x = mix(.45, 1.62, q); y = mix(.72, o.y, q) + tepe(q) * .12; } o.a.position.set(x, y, .3); o.a.visible = k < .52 || k > .62; o.a.scale.setScalar(Math.max(.01, Math.min(1, k * 12, (1 - k) * 12))); }); };
};
// ================= SOPHRAM (film-ic'teki bina) =================
const S1 = {}; {
  const EN = 5.2, ON = -.5, ARKA = -2.7, DER = ON - ARKA, OZ = (ON + ARKA) / 2, AC = 2.95, KY = 1.28, BOL = .62;
  const kok = ogrup(sc, SX, .1, SZ), on = ogrup(kok), ic1 = ogrup(kok), z = ON - .09;
  { // cephe: tek parça, kılavuz direkleriyle yukarı kayar
    const c = ogrup(on); kup(c, 2.2, 2.5, .18, YS, -1.5, 1.25, z); kup(c, .5, 2.5, .18, YS, 2.35, 1.25, z); kup(c, 2.5, .62, .18, YS, .85, .31, z); kup(c, 2.5, .42, .18, YS, .85, 2.29, z);
    kup(c, 2.5, 1.5, .03, MUT, .85, 1.35, z).castShadow = false; blok(c, 2.66, .07, .5, KR, .85, .63, -.42, .03); [-.4, 2.1, .85].forEach(x => kup(c, .08, 1.48, .1, KR, x, 1.36, ON + .02)); blok(c, .85, 1.5, .12, '#b4532a', -1.75, .04, ON, .05); kup(c, .5, .7, .06, GIR.kapi, -1.75, 1, ON + .06);
    tente(c, 5, .95, KR, '#b4532a', 0, 2.1, ON); blok(c, 3.6, 1, .14, KR, 0, 2.62, ON - .05, .08); kup(c, 5.3, .16, .22, KR, 0, 2.58, z);
    const tab = (x, w, h) => { const f = `700 ${h * .8}px Fr`; x.fillStyle = KR; x.fillRect(0, 0, w, h); x.font = f; const n = x.measureText('Sophram.').width, X = (w - n) / 2; yz(x, 'Sophram', X, h * .7, f, '#24392f', 'left'); yz(x, '.', X + x.measureText('Sophram').width, h * .7, f, '#b4532a', 'left'); };
    const t = doku(816, 206, tab), m = oekle(new T.PlaneGeometry(3.4, .86), new T.MeshStandardMaterial({ map: t, roughness: .7, emissive: '#fff', emissiveMap: t, emissiveIntensity: .55 }), c, 0, 3.12, ON + .035); m.castShadow = false;
    [-2.48, 2.48].forEach(x => kup(c, .1, AC + .3, .1, SARI, x, -AC / 2 + .1, z)); birlestir(c);
  }
  S1.tab = [tabela(on, 'React', '#1b7fa8', 1.75, .56, -1.5, 1.35, .42), tabela(on, 'Tailwind', '#0e7490', 2.1, .56, .95, 1.35, .42)];
  const s = ic1; S1.dv = ['#f2dcc0', '#d9e4f2', '#f4e3b4', '#dcefe4'].map(duvarM); S1.lm2 = lambaM(); S1.db = depoM();
  [-1, 1].forEach(a => kup(s, .14, 2.5, DER - .18, YS, a * (EN / 2 - .07), 1.25, OZ - .09)); kup(s, EN, 2.5, .12, YS, 0, 1.25, ARKA + .06); blok(s, 5.4, .2, 2.4, KR, 0, 2.5, OZ, .14); [0, KY].forEach(y => kup(s, EN - .2, .1, DER - .2, KR, 0, y + .05, OZ - .1)); kup(s, .1, 2.5, DER - .2, KR, BOL, 1.25, OZ - .1);
  const L = -EN / 2 + .14, Rr = EN / 2 - .14; [[L, BOL, 0], [BOL, Rr, 0], [L, BOL, 1], [BOL, Rr, 1]].forEach(([a, b, k], i) => { oekle(new T.BoxGeometry(b - a, KY - .1, .04), S1.dv[i], s, (a + b) / 2, k * KY + KY / 2 + .05, ARKA + .15).castShadow = false; oekle(new T.SphereGeometry(.09, 14, 10), S1.lm2, s, (a + b) / 2, k * KY + KY - .07, -1.1).castShadow = false; });
  pencere(s, 1, .9, 2.6, 1.1, -1.6, 1); const k = ogrup(s, 1.9, 2.7, -1.9); k.scale.setScalar(.8); torna(k, [[.75, .08], [.72, .3], [.55, .68], [.2, .92], [0, .95]], '#d9a441', altin); sil(k, .95, .95, .08, '#d9a441', 0, 0, 0, 32, altin); kure(k, .12, '#d9a441', 0, 1.05, 0, altin);
  bodrum(s, EN, OZ - DER / 2 - .12, OZ + DER / 2 + .12, S1.db); S1.fici = fici(ic1, [-1.7, 0, 1.7], -1.5); tabela(ic1, 'PostgreSQL', '#2f5c8f', 2.3, .42, 0, -KUTU + .28, ON + .16);
  [['C#', '#7a43b6', .8, 1.62, 0], ['.NET 9', '#512bd4', 1.35, -1.55, 0], ['MediatR', '#1d7d74', 1.45, -1.5, 1], ['SignalR', '#b4532a', 1.4, 1.62, 1]].forEach(([a, c, en, x, k]) => tabela(ic1, a, c, en, .32, x, k * KY + .14, ON - .19));
  const dis = [[1.25, .72, .42, 14, '#7a43b6', 1], [1.93, .8, .31, 10, SARI, -1.4]].map(([x, y, q, n, c, h]) => { const m = dislik(kok, q, n, c, x, y, -1.15); sil(ic1, .07, .07, 1.2, '#2b3148', x, y, -2.2, 12).rotation.x = PI / 2; return { m, h, f: h < 0 ? PI / n : 0 }; });
  const net = netYap(kok, -1.0, .06, -1.35, .72), med = medYap(kok, -1.0, KY - .02, -1.35, .7);
  // SignalR: ortadaki direk haber yayar, üç ekran aynı anda yanar
  const SIG = ogrup(kok, 1.6, KY + .1, -1.35); { const s = ogrup(SIG); sil(s, .16, .2, .1, '#2b3148', 0, 0, 0, 18); sil(s, .03, .03, .62, '#8f8a80', 0, .08, 0, 10); [[-.66, .1], [.66, .1], [0, -.36]].forEach(([x, z], i) => { kup(s, .05, .3, .05, '#2b3148', x, i === 2 ? .7 : .17, z); blok(s, .46, .34, .06, '#151b2c', x, i === 2 ? .66 : .3, z, .03); }); birlestir(s); } const tepeK = kure(SIG, .08, '#e2604a', 0, .74, 0);
  const ekranM = new T.MeshBasicMaterial({ color: '#3a4668', toneMapped: false }), ekrC = [Rk('#3a4668'), Rk('#ffc233')]; [[-.66, .47, .15], [.66, .47, .15], [0, .83, -.31]].forEach(([x, y, z]) => { oekle(new T.PlaneGeometry(.38, .26), ekranM, SIG, x, y, z).castShadow = false; });
  const dalga = [0, 1].map(() => { const m = oekle(new T.TorusGeometry(1, .03, 8, 40), new T.MeshBasicMaterial({ color: '#ff9a6b', transparent: true, depthWrite: false, toneMapped: false }), SIG, 0, .74, .06); m.castShadow = false; return m; });
  birlestir(ic1);
  Object.assign(S1, { kok, on, ac: AC, x: SX, y: .1, z: SZ, olc: 1, en: 2.8, orta: OZ, yari: 1.3, isik: [[-1, .9, .5], [1.3, 2.1, .5], [0, -KUTU + 1.1, .5]], calis: u => {
    dis.forEach(d => d.m.rotation.z = d.f + u * 1.8 * d.h); net(u); med(u);
    const s = (u / 1.2) % 1; dalga.forEach((m, i) => { const q = kis(s * 1.6 - i * .22); m.scale.setScalar(.08 + q * .62); m.material.opacity = q > 0 && q < 1 ? .9 * (1 - q) : 0; }); ekranM.color.lerpColors(ekrC[0], ekrC[1], u > .1 ? gec(s, .3, .42) * (1 - gec(s, .8, .98)) : 0); tepeK.scale.setScalar(1 + .5 * tepe(s * 3)); } });
}
// ================= LEYLA PEKTAŞ =================
const S2 = {}; {
  const EN = 5.15, DER = 3.5, AC = 3, KY = 1.5, pe = '#edc9bd', kok = ogrup(sc, 3.625, .1, -2.6), on = ogrup(kok), ic = ogrup(kok);
  {
    const c = ogrup(on), K = (x0, x1, y0, y1, z0, z1, m) => K3(x0 - 3.625, x1 - 3.625, y0 - .1, y1 - .1, z0, z1, m, c);
    kup(c, EN, 4.28, .16, pe, 0, 2.14, -.1); kup(c, 5.35, .18, .36, KRM, 0, 4.37, .0); kup(c, 5.27, .12, .24, KRM, 0, 2.38, -.04);
    pano(c, 3.7, .8, (x, w, h) => { x.fillStyle = pe; x.fillRect(0, 0, w, h); yz(x, 'Leyla Pektaş', w / 2, h * .7, `italic 600 ${h * .74}px Fr`, LCV); }, -.125, 2.98, -.005, 0, .9); isikli.at(-1)[2] = .42;
    [-1.725, -.025, 1.675].forEach(x => pencere(c, .75, .56, x, 3.8, -.02, 0, KRM, CAM2));
    K(1.32, 4.28, .36, 2.08, -.05, .07, LCV); K(1.4, 4.2, .44, 2, .05, .09, GIR.leyla); K(1.28, 4.32, .32, .42, -.05, .2, KRM);
    K(4.53, 5.82, .1, 2.08, -.05, .07, LCV); K(4.62, 5.73, .16, 2, .05, .08, '#3a4c82'); K(5.5, 5.56, .9, 1.25, .08, .13, ALT); blok(c, 1.3, .07, .34, KRM, 1.55, -.02, .14, .03);
    tente(c, 4.9, .62, KRM, LCV, -.025, 2.34, 0); [-2.49, 2.49].forEach(x => kup(c, .1, AC + .3, .1, SARI, x, -AC / 2 + .1, -.1)); birlestir(c);
  }
  S2.tab = [tabela(on, 'Next.js', '#16181f', 2, .58, -1.12, 1.2, .68), tabela(on, 'Tailwind', '#0e7490', 2.1, .58, 1.28, 1.2, .68)];
  Object.assign(S2, govde(ic, { en: EN, der: DER, h: AC, ky: KY, bol: [0, .62], renk: pe, dv: ['#dfe4f4', '#dcefe4', '#f4e3cf', '#f7dfe2'] }));
  kup(ic, EN, 1.28, DER - .2, pe, 0, 3.64, -DER / 2 - .1); blok(ic, 5.35, .18, 3.5, KRM, 0, 4.28, -1.94, .12); [-.7, -2.6].forEach(z => pencere(ic, .75, .62, EN / 2, 3.5, z, 1, KRM, CAM2)); [.9, 2.3].forEach(y => pencere(ic, 1.1, .8, EN / 2, y, -1.2, 1, LCV, CAM2));
  S2.db = depoM(); bodrum(ic, EN, -DER - .05, .12, S2.db); S2.fici = fici(ic, [-1.7, 0, 1.7], -1.1); tabela(ic, 'PostgreSQL', '#2f5c8f', 2.3, .42, 0, -KUTU + .28, .16);
  tabela(ic, '.NET 10', '#512bd4', 1.5, .34, -1.25, .15, -.19); tabela(ic, 'Garanti BBVA', '#0b6b4f', 1.95, .34, 1.25, .15, -.19); tabela(ic, 'MediatR', '#1d7d74', 1.5, .34, -1.0, KY + .15, -.19);
  // üst katın sağı: ürün rafı
  [.36, .9].forEach(y => blok(ic, 1.6, .05, .42, '#b98552', 1.53, KY + y - .05, -1.25, .02)); [[0, .9], [1, 1.3], [2, 1.72], [3, 2.14], [4, .9], [3, 1.32], [0, 1.74], [2, 2.12]].forEach(([n, x], i) => { const g = siseYap(ic, n, 18); g.position.set(x, KY + (i < 4 ? .36 : .9), -1.22); g.scale.setScalar(i < 4 ? .18 : .17); });
  const net = netYap(kok, -1.28, .1, -1.15, .63), med = medYap(kok, -1.0, KY + .04, -1.3, .74);
  // ödeme: kart makineye girer, ışık yeşile döner, kasanın çarkı döner
  const G = ogrup(kok, 1.25, .1, -1.15), yes = '#0b6b4f'; { const s = ogrup(G); blok(s, 2.1, .3, .85, '#2b3148', 0, 0, 0, .06); blok(s, .98, .88, .74, yes, -.5, .3, 0, .07); blok(s, .78, .7, .06, '#118264', -.5, .39, .37, .04); blok(s, .7, .66, .3, '#e9eef5', .56, .3, .12, .07); kup(s, .46, .05, .1, '#2b3148', .56, .955, .12); for (let i = 0; i < 6; i++) kup(s, .12, .07, .04, i === 5 ? '#48b883' : '#8fa3c0', .4 + (i % 3) * .16, .5 - (i / 3 | 0) * .1, .28); sil(s, .025, .025, .3, '#8f8a80', .04, .3, .2, 8); birlestir(s); }
  const ek = parlakDoku(220, 124, (x, w, h, d) => { x.fillStyle = d ? '#0f8a5f' : '#1b2a4a'; x.fillRect(0, 0, w, h); if (!d) return yz(x, '₺', w / 2, h * .78, '700 92px Dm', '#cfe0ff'); x.strokeStyle = '#fff'; x.lineWidth = 17; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(72, 64); x.lineTo(100, 92); x.lineTo(150, 34); x.stroke(); }, G, .56, .75, .276, .52, .29);
  const cark = ogrup(G, -.5, .74, .45); oekle(new T.TorusGeometry(.2, .03, 10, 28), std('#e4b765', altinO), cark); for (let i = 0; i < 3; i++) kup(cark, .04, .46, .04, std('#e4b765', altinO), 0, 0, 0).rotation.z = i * PI / 3; birlestir(cark);
  const kart = ogrup(G); blok(kart, .4, .3, .03, SARI, 0, 0, 0, .012); kup(kart, .4, .06, .036, '#2b3148', 0, .21, 0); kup(kart, .09, .07, .036, '#fff3d6', -.1, .08, 0); birlestir(kart);
  const onayM = new T.MeshStandardMaterial({ color: '#6a7385', emissive: '#37ff9c', emissiveIntensity: 0, roughness: .4 }); oekle(new T.SphereGeometry(.085, 16, 12), onayM, G, .04, .64, .2);
  birlestir(ic);
  Object.assign(S2, { kok, on, ac: AC, x: 3.625, y: .08, z: -2.6, olc: 1, en: 2.75, orta: -1.75, yari: 1.9, isik: [[-1.2, 1.1, 1], [1.3, 2.4, 1], [0, -KUTU + 1.1, 1]], calis: u => {
    net(u); med(u); const q = u < .35 ? 0 : ((u - .35) / 1.9) % 1, gir = gec(q, .1, .34) * (1 - gec(q, .84, .97)), ok = q > .4 && q < .88;
    kart.position.set(.56, 1.0 - .16 * gir, .12); ek.ciz(ok ? 1 : 0); onayM.emissiveIntensity = ok ? 2.2 : 0; onayM.color.set(ok ? '#48d690' : '#6a7385'); cark.rotation.z = -PI * 1.5 * gec(q, .42, .8); } });
}
// ================= BORSA PANEL (şantiyede) =================
const S3 = {}; {
  const EN = 4.88, DER = 3, Y0 = .28, AC = 2.78, KY = 1.39, gv = '#3565c4', ac = '#f1f4fb', kok = ogrup(sc, 16.35, 0, -4.065), on = ogrup(kok), ic = ogrup(kok); kok.scale.setScalar(.75);
  {
    const c = ogrup(on); kup(c, 1.9, AC, .14, gv, -1.45, Y0 + AC / 2, -.1); kup(c, 1, .68, .14, gv, 0, 2.72, -.1); kup(c, 1, 2.1, .1, GIR.borsa, 0, Y0 + 1.05, -.1); kup(c, .9, 1.5, .08, CAM, -1.45, 1.5, -.02);
    kup(c, 1.94, AC, .06, '#b9ab9a', 1.47, Y0 + AC / 2, -.1); for (let j = 0; j < 13; j++) for (let i = 0; i < 7; i++) { const x = .63 + i * .27 + (j % 2 ? .13 : 0); if (x < 2.4) kup(c, .25, .195, .14, (i + j) % 3 ? '#d9694a' : '#c85c3f', x, Y0 + .11 + j * .213, -.1); }   // sağ yanı daha örülüyor: tuğla açıkta
    [-2.05, -.72, .72, 2.05].forEach((x, i) => { const a = i > 2 ? '#c9c6be' : ac; blok(c, .5, .14, .5, a, x, Y0, .57, .04); sil(c, .17, .2, 2.5, a, x, .42, .57, 20); blok(c, .5, .16, .5, a, x, 2.9, .57, .04); });
    blok(c, 4.98, .82, 1.28, ac, 0, 3.06, .46, .1); pano(c, 3.7, .6, (x, w, h) => { x.fillStyle = ac; x.fillRect(0, 0, w, h); yz(x, 'BORSA PANEL', w / 2, h * .71, `900 ${h * .6}px Archivo`, '#1f3f8a'); }, 0, 3.47, 1.112, 0, .8); isikli.at(-1)[2] = .45;
    [-2.36, 2.36].forEach(x => kup(c, .1, AC + .3, .1, SARI, x, Y0 - AC / 2 + .1, -.1)); birlestir(c);
  }
  const cer = ogrup(on, 1.16, 2.12, 1.02); blok(cer, 2.36, 1.3, .1, '#fff6e4', 0, -.65, -.06, .05);
  const cizgi = parlakDoku(560, 300, (x, w, h, d) => {   // üç çizgi yatay dalgalanır; bir yön göstermez
    x.fillStyle = '#111728'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2b3654'; x.lineWidth = 2; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, h * i / 5); x.lineTo(w, h * i / 5); x.stroke(); }
    const n = Math.round(d * 90); [['#8fa3ff', .3, 0], ['#F2A900', .52, 2.1], ['#4cc3e6', .74, 4.2]].forEach(([c, o, f]) => { x.strokeStyle = c; x.lineWidth = 8; x.lineJoin = x.lineCap = 'round'; x.beginPath(); let X = 0, Y = 0; for (let i = 0; i <= n; i++) { const u = i / 90; X = 12 + u * (w - 36); Y = (o + Math.sin(u * 13 + f) * .07 + Math.sin(u * 31 + f * 3) * .035) * h; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(X, Y, 9, 0, 7); x.fill(); });
  }, cer, 0, 0, .006, 2.24, 1.18);
  S3.tab = [tabela(on, 'Next.js', '#16181f', 2.1, .64, -1.26, 1.75, 1.02), cer, tabela(on, 'Chart.js', '#c2456a', 2.1, .6, 1.16, 1.0, 1.06)];
  Object.assign(S3, govde(ic, { en: EN, der: DER, h: AC, y0: Y0, ky: KY, renk: gv, sag: '#c85c3f', kat: ac, dv: ['#dfe4f4', '#d6ecec'] }));
  blok(ic, 4.98, .8, DER - .1, ac, 0, 3.06, -DER / 2 - .16, .1); blok(ic, 5.07, .14, 4.9, '#cdd5e6', 0, 0, -1.08, .1); blok(ic, 4.88, .14, 4.5, ac, 0, .14, -1.13, .1); blok(ic, .1, 2.1, 2.4, '#0c1120', EN / 2 + .04, .6, -1.5, .05);
  S3.db = depoM(); bodrum(ic, EN, -3.3, 1.25, S3.db, '#d9b98a'); S3.fici = fici(ic, [-1.6, 0, 1.6], .1); tabela(ic, 'PostgreSQL', '#2f5c8f', 2.5, .5, 0, -KUTU + .3, 1.32);
  tabela(ic, '.NET 10', '#512bd4', 1.8, .42, -1.2, Y0 + .16, -.17); tabela(ic, 'Veri toplayıcı', '#b4631a', 2.7, .42, -.2, Y0 + KY + .16, -.17);
  const net = netYap(kok, -.95, Y0 + .08, -1.2, .82);
  // sunucu dolabı: ışıkları sırayla yanar
  const led = ['#48d6a0', '#8fa3ff', '#F2A900'].map(c => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .3 })); blok(ic, 1.15, 1.1, .75, '#26304a', 1.62, Y0 + .1, -1.2, .05); for (let j = 0; j < 4; j++) { blok(ic, 1, .2, .05, '#3b4a6b', 1.62, Y0 + .2 + j * .24, -.82, .02); for (let i = 0; i < 4; i++) oekle(new T.BoxGeometry(.1, .07, .03), led[(i + j) % 3], ic, 1.3 + i * .17, Y0 + .3 + j * .24, -.78).castShadow = false; }
  // toplayıcı: dışarıdan gelen kayıtları ağzına çeker, dizip banttan verir
  const C = ogrup(kok, 0, Y0 + KY + .1, -1.15), tu = '#d9822b'; {
    const s = ogrup(C), b = torna(s, [[.1, 0], [.14, .2], [.3, .5], [.46, .66], [.5, .68], [.42, .66], [.26, .46], [.06, .2]], std(tu, { side: T.DoubleSide })); b.rotation.z = PI / 2; b.position.set(-.35, .72, 0);
    blok(s, 1.15, .95, .72, tu, .2, .14, 0, .08); blok(s, 1, .6, .05, '#fbe3c4', .2, .36, .36, .04); blok(s, 1.3, .16, .8, '#2b3148', .2, 0, 0, .04); blok(s, 1.45, .08, .42, '#2b3148', 1.5, .52, 0, .03); [.95, 1.5, 2.1].forEach(x => kup(s, .07, .5, .34, '#8f8a80', x, .27, 0)); birlestir(s);
  }
  const makara = [-.06, .46].map(x => { const g = ogrup(C, x, .68, .43); sil(g, .21, .21, .05, '#3b4a6b', 0, 0, 0, 28).rotation.x = PI / 2; for (let i = 0; i < 3; i++) kup(g, .07, .3, .02, '#fbe3c4', 0, 0, .06).rotation.z = i * PI / 3; birlestir(g); return g; });
  const RR = rastgele(11), kay = Array.from({ length: 16 }, (_, i) => { const g = ogrup(C); blok(g, .24, .15, .03, ['#fffaf0', '#cfe0ff', '#ffe2a8'][i % 3], 0, -.075, 0, .012); kup(g, .16, .03, .034, '#3b4a6b', 0, .02, .01); birlestir(g); return { g, f: i / 16, y: RR() - .5, z: RR() * .7 - .3, a: RR() * 6 }; });
  const cikan = Array.from({ length: 5 }, (_, i) => blok(C, .2, .18, .24, ['#8fa3ff', '#F2A900', '#48b8a0'][i % 3], 0, .6, 0, .03));
  birlestir(ic);
  Object.assign(S3, { kok, on, ac: AC, x: 16.35, y: 0, z: -4.065, olc: .75, en: 2.6, orta: -1, yari: 2.4, cizgi, isik: [[-1.2, 1.3, 1], [1.2, 2.5, 1], [0, -KUTU + 1.1, 1.9]], calis: u => {
    net(u); led.forEach((m, i) => m.emissiveIntensity = .2 + 2 * Math.max(0, Math.sin(u * 8 - i * 2.1))); makara.forEach((g, i) => g.rotation.z = -u * (5 + i));
    kay.forEach(o => { const k = (u * .85 + o.f) % 1, e = k * k, c = 1 - yum(ara(k, .35, 1)), d = o.a + k * 5; o.g.position.set(mix(-2.22, -.62, e), .72 + (o.y * .62 + Math.sin(d) * .06) * c, o.z * c + .1); o.g.rotation.set(Math.sin(d) * .5, Math.cos(d) * .5, Math.sin(d * .7) * .5); o.g.scale.setScalar(Math.max(.01, Math.min(1, k * 8, (1 - k) * 4))); });
    cikan.forEach((m, i) => { const k = (u * .42 + i / 5) % 1; m.position.x = mix(.75, 2.2, k); m.scale.setScalar(Math.max(.01, Math.min(1, k * 10, (1 - k) * 10))); }); } });
}
// ================= SAYDA =================
const S4 = {}; {
  const EN = 3.6, DER = 3.6, AC = 2.5, mv = '#454a86', bz = '#e8e6f2', kok = ogrup(sc, -3.1, .1, -1.6), on = ogrup(kok), ic = ogrup(kok), kt = k => .95 + k * 1.02;
  const ta = (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .76, `900 ${h * .74}px Archivo`, '#2f3192'); };
  {
    const c = ogrup(on); kup(c, EN, 7.6, .16, mv, 0, 3.8, -.1); for (let k = 0; k < 7; k++) { const y = kt(k); kup(c, 3.72, .1, .24, bz, 0, y + .47, -.06); for (let i = 0; i < 4; i++) if (k > 1 || i !== 1 && i !== 2) kup(c, .6, .66, .08, herCam(), -1.28 + i * .85, y, 0); }
    blok(c, 1.46, 1.66, .16, bz, 0, 0, 0, .05); blok(c, 1.3, .05, .3, '#cfcabd', 0, 0, .14, .02); blok(c, 1.62, .07, .42, '#f6b417', 0, 1.64, .1, .03); const k = Object.assign(camM('#ffcf87', .9, '#2c3b62'), { roughness: .8 }); [-1, 1].forEach(s => { kup(c, .55, 1.42, .03, k, s * .275, .76, .13); kup(c, .03, .5, .05, '#f7f2e6', s * .075, .77, .155); });
    pano(c, 1.46, .34, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .82, `900 ${h * .8}px Archivo`, '#2f3192'); }, 0, 1.96, .07, 0, .8); isikli.at(-1)[2] = .45;
    kup(c, 3.76, .16, .3, bz, 0, 7.64, -.05); blok(c, 3, .74, .12, '#fff', 0, 7.74, .02, .05); pano(c, 2.8, .62, ta, 0, 8.11, .1, 0, .8); isikli.at(-1)[2] = .45; [-1.72, 1.72].forEach(x => kup(c, .1, AC + .3, .1, SARI, x, -AC / 2 + .1, -.1)); birlestir(c);
  }
  S4.tab = [tabela(on, 'Astro', '#b8431f', 2.5, .78, 0, 3.02, .3)];
  Object.assign(S4, govde(ic, { en: EN, der: DER, h: AC, renk: mv, kat: bz, dv: ['#e9e4f6'] }));
  kup(ic, EN, 7.6 - AC, DER - .2, mv, 0, AC + (7.6 - AC) / 2, -DER / 2 - .1); kup(ic, EN - .1, .1, DER - .2, bz, 0, AC + .04, -DER / 2 - .1);
  for (let k = 0; k < 7; k++) { const y = kt(k); if (k > 1) blok(ic, 3.72, .1, 3.5, bz, 0, y + .42, -1.94, .12); else [-1, 1].forEach(a => kup(ic, .06, .1, 3.4, bz, a * 1.83, y + .47, -1.95)); for (let i = 0; i < 4; i++) kup(ic, .08, .66, .6, herCam(), 1.8, y, -3.02 + i * .8); }
  blok(ic, 3.76, .16, 3.5, bz, 0, 7.56, -1.95, .12); blok(ic, 3.7, .34, .12, bz, 0, 7.7, -3.6, .05); blok(ic, .12, .34, 3.5, bz, -1.8, 7.7, -1.9, .05); blok(ic, .12, .74, 3, '#fff', 1.82, 7.74, -1.8, .05); pano(ic, 2.8, .62, ta, 1.9, 8.11, -1.8, PI / 2, .8); isikli.at(-1)[2] = .45;
  { sil(ic, .95, 1.05, 1.02, '#cfcabd', 0, 7.7, -1.8, 32); const b = grup(ic, 0, 8.8, -1.8), sr = std('#f6b417', { roughness: .32 }); b.rotation.y = .42; b.scale.setScalar(1.12); ekle(new T.SphereGeometry(1.14, 48, 20, 0, PI * 2, 0, PI / 2), sr, b).scale.set(1, .98, 1.16);
    [[0, .1, 1], [-.42, .065, .925], [.42, .065, .925]].forEach(([x, q, k]) => { const o = ekle(new T.TorusGeometry(1.14 * k, q, 10, 40, PI), sr, b, x, 0, 0); o.rotation.y = PI / 2; o.scale.set(1.16, .98, 1); }); const kn = sil(b, 1.3, 1.34, .1, sr, 0, -.08, 0, 56); kn.scale.z = 1.16; const sp = sil(b, 1.02, 1.1, .09, sr, 0, -.09, .86, 48); sp.scale.z = .98; }
  S4.db = new T.MeshStandardMaterial({ color: '#c8ab86', emissive: '#e0b070', emissiveIntensity: .05, roughness: .9 }); bodrum(ic, EN, -DER - .05, .12, S4.db, '#8fae6a', '#8f6c48'); S4.fici = []; tabela(ic, 'Boş', '#7d6a55', 1.2, .42, 0, -KUTU + .28, .16);
  tabela(ic, 'PHP form', '#5a64a8', 1.95, .42, 0, .18, -.19);
  // form makinesi: doldurulan form üstten girer, mektup olup yandan çıkar
  const P = ogrup(kok, -.1, .1, -1.15), ph = '#777bb3'; { const s = ogrup(P); blok(s, 2.0, .42, .9, '#2b3148', .1, 0, 0, .06); blok(s, 1.25, .95, .8, ph, -.25, .42, 0, .1); blok(s, .74, .1, .42, '#2f3560', -.25, 1.35, 0, .04); blok(s, .62, .1, .28, '#151b2c', -.25, 1.38, 0, .03); blok(s, .95, .08, .5, '#8f8a80', .85, .56, 0, .03); kup(s, .07, .18, .4, '#8f8a80', 1.18, .48, 0); birlestir(s); }
  const cd = dislik(P, .27, 12, SARI, -.25, .9, .36), formM = new T.MeshStandardMaterial({ map: doku(160, 200, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = ph; x.fillRect(18, 18, 80, 16); x.fillStyle = '#b9c0dc'; [56, 88, 120].forEach(y => x.fillRect(18, y, 124, 14)); x.fillStyle = SARI; x.fillRect(18, 154, 62, 26); }), roughness: .8, side: T.DoubleSide, emissive: '#fff', emissiveIntensity: .06 });
  const form = [0, 1, 2].map(() => oekle(new T.PlaneGeometry(.44, .55), formM, P)), mek = [0, 1].map(() => { const g = ogrup(P); blok(g, .42, .28, .05, '#fffaf0', 0, 0, 0, .02); [-1, 1].forEach(s => { kup(g, .25, .022, .06, '#b9a67f', s * .1, .19, 0).rotation.z = s * .6; }); sil(g, .035, .035, .07, '#c4492f', 0, .13, -.03, 12).rotation.x = PI / 2; birlestir(g); return g; });
  birlestir(ic);
  Object.assign(S4, { kok, on, ac: AC, x: -3.1, y: .08, z: -1.6, olc: 1, en: 2, orta: -1.8, yari: 1.95, isik: [[-.6, 2, 1], [.9, 1.2, 1], [0, -KUTU + 1.1, 1]], calis: u => {
    cd.rotation.z = -u * 2.4; form.forEach((m, i) => { const k = (u / 2.1 + i / 3) % 1, a = yum(ara(k, 0, .55)), d = yum(ara(k, .55, .92)); m.position.set(mix(-1.45, -.25, a), mix(1.75, 1.92, a) + tepe(a) * .12 - d * .62, .0); m.rotation.set(0, (1 - a) * .7, (1 - a) * .35); m.scale.setScalar(Math.max(.01, Math.min(1, k * 9))); m.visible = k < .93; });
    mek.forEach((g, i) => { const k = (u / 2.1 + i / 2) % 1; g.position.set(mix(.3, 1.12, yum(ara(k, 0, .7))), .64, .06); g.scale.setScalar(Math.max(.01, Math.min(1, (1 - k) * 8, .2 + k * 8))); g.visible = k > .02; }); } });
}
// ================= DOCKER GEMİSİ =================
const GEMI = ogrup(sc); {
  const c = ogrup(GEMI), dk = '#1d63c8', gv = (s, h, r, y) => ekle(new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-PI / 2), std(r), c, 0, y, 0);
  const g = cokgen([[-4.9, 0], [-3.9, -1.05], [4.1, -1.05], [4.4, -.75], [4.4, .75], [4.1, 1.05], [-3.9, 1.05]]); gv(g, 1.5, dk, -1.2); gv(g, .12, '#fff6e4', .3);
  blok(c, 1.5, 1.6, 1.6, '#f7f2e6', 3.2, .42, 0, .1); blok(c, 1.6, .16, 1.75, dk, 3.2, 2.0, 0, .06); [-.45, .05, .5].forEach(x => kup(c, .34, .4, .06, CAM, 3.2 + x, 1.5, .8)); sil(c, .2, .24, .7, SARI, 3.5, 2.1, -.3, 20); sil(c, .205, .205, .14, lacivert, 3.5, 2.6, -.3, 20); sil(c, .04, .04, .9, '#f7f2e6', -4.2, .4, 0, 8); birlestir(c);
  tabela(GEMI, 'Docker', '#16509f', 4.2, .92, -.8, -.28, 1.16);
}
const KONT = [['Sophram', '#2c5a47', [3.6, 4, 1.4], [-2.35, .42]], ['Leyla Pektaş', '#a94a66', [3.6, 5, -4.4], [.75, .42]], ['Borsa Panel', '#3565c4', [16.4, 3.6, -4.6], [-.8, 1.72]]].map(([ad, c, ev, yer]) => {
  const g = ogrup(sc), s = ogrup(g); kup(s, 2.9, 1.24, 1.3, c, 0, .62, 0); for (let i = 0; i < 13; i++) kup(s, .09, 1.04, 1.36, c, -1.32 + i * .22, .62, 0); [0, 1.18].forEach(y => kup(s, 2.98, .1, 1.4, '#fff6e4', 0, y + .03, 0)); birlestir(s);
  parlakDoku(640, 170, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); x.textBaseline = 'middle'; x.fontStretch = 'expanded'; let f = 112; x.font = `900 ${f}px Archivo`; f *= Math.min(1, w * .94 / x.measureText(ad).width); yz(x, ad, w / 2, h * .54, `900 ${f}px Archivo`, '#fff'); x.textBaseline = 'alphabetic'; }, g, 0, .64, .69, 2.7, .717); return { g, ev, yer };
});
const toz = Array.from({ length: 16 }, (_, i) => { const m = new T.Mesh(new T.SphereGeometry(.2, 10, 8), new T.MeshStandardMaterial({ color: '#e8d2ac', transparent: true, depthWrite: false, roughness: 1 })); sc.add(m); m.a = i / 16 * PI * 2; return m; });
// üç ışık bütün binalara yeter: sıradaki binaya taşınır (ışık sayısı değişmez, malzeme yeniden derlenmez)
const LAMBA = ['#ffd9a0', '#ffd9a0', '#a8ceff'].map((c, i) => { const l = new T.PointLight(c, 0, i > 1 ? 5 : 6, 1.1); sc.add(l); return l; });

let YK, DIK = false;
const BINA = [['sophram', S1], ['leyla', S2], ['borsa', S3], ['sayda', S4]];
const acilis = (b, z, t) => {
  const kap = 1 - gec(t, z.kap, z.kap + z.d), yu = yum(ara(t, z.yuk, z.yuk + .95)) * kap, sars = t > z.yuk - .2 && t < z.yuk + .9 ? Math.sin(t * 60) * .012 : 0, a = gec(t, z.kalk, z.kalk + .6) * kap, d = gec(t, z.yuk + .4, z.yuk + .95) * kap;
  b.kok.position.set(b.x + sars, b.y + yu * (KUTU + .02) * b.olc, b.z); b.on.position.y = b.ac * yum(ara(t, z.kalk, z.kalk + .95)) * kap;
  b.tab.forEach((g, i) => { const k = zip(t, z.tab + i * .16, .4) * kap; g.visible = k > .01; g.scale.setScalar(Math.max(.001, k)); });
  b.dv.forEach(m => m.emissiveIntensity = mix(.12, .32, a)); b.lm2.emissiveIntensity = mix(.3, 2.4, a); b.db.emissiveIntensity = mix(.05, .5, d);
  b.fici.forEach((f, j) => f.forEach((m, i) => m.material.emissiveIntensity = d * (.35 + 1.5 * Math.max(0, Math.sin(t * 7 - i * 1.1 - j * .8)))));
  if (t > z.kalk - .1 && t < z.kap + z.d) b.calis(Math.max(0, t - z.kalk - .2));
  return { a, d };
};
const sahne = t => {
  const i = t < Z.leyla.tab - .4 ? 0 : t < Z.borsa.tab + .15 ? 1 : t < Z.sayda.tab + .05 ? 2 : 3; let O; BINA.forEach(([ad, b], n) => { const o = acilis(b, Z[ad], t); if (n === i) O = o; });
  const b = BINA[i][1], z = Z[BINA[i][0]]; LAMBA.forEach((l, n) => { const [x, y, q] = b.isik[n]; l.position.set(b.x + x * b.olc, b.kok.position.y + y * b.olc, b.z + q * b.olc); l.intensity = n > 1 ? (i === 3 ? 3 : 5) * O.d * b.olc : 4.5 * O.a * b.olc; }); LAMBA[2].color.set(i === 3 ? '#ffdfae' : '#a8ceff');
  // Leyla Pektaş'ın önü açılsın: kamera çoktan geçmişken Sophram yere iner, Borsa'ya bakarken geri gelir
  const geldi = gec(t, 20.1, 20.5), yok = gec(t, 10.35, 10.6) * (1 - geldi), gor = yok < .99; S1.kok.visible = terasZ.visible = gor; S1.kok.position.y -= yok * 9; terasZ.position.y = .1 - yok * 1.5;
  const ms = 1 - gec(t, Z.sophram.kalk - .1, Z.sophram.kalk + .55) * (1 - geldi); teras.visible = ms > .01; teras.position.y = .1 - (1 - ms) * 1.15;   // masalar yere iner, içerisi açıkta kalır
  S3.cizgi.ciz(Math.round(kis((t - Z.borsa.tab - .3) / 1.5) * 60) / 60);
  const tk = ara(t, z.yuk, z.yuk + 1.3); toz.forEach(m => { m.visible = tk > 0 && tk < 1; const e = 1 - (1 - tk) ** 2; m.position.set(b.x + Math.cos(m.a) * (b.en * b.olc + e * .8), b.y + .1 + e * .25, b.z + b.orta * b.olc + Math.sin(m.a) * (b.yari * b.olc + e * .6)); m.scale.setScalar((.5 + e) * b.olc); m.material.opacity = .5 * (1 - tk); });
  // gemi gelir, üç binanın konteyneri damdan güverteye uçar
  const gk = t - Z5, [vx, vz, b0] = DIK ? [5.95, 14.2, .9] : [17.1, 6.6, 1.15], gel = 1 - yum(ara(gk, -.2, 1.9)), X = vx + gel * 13, Y = Math.sin(t * 1.4) * .05; GEMI.visible = gk > -.6; GEMI.position.set(X, Y, vz); GEMI.scale.setScalar(b0);
  KONT.forEach((o, n) => { const a = 1.75 + n * .55, k = yum(ara(gk, a + .25, a + 1.35)), q = zip(gk, a, .35); o.g.visible = q > .01; if (!o.g.visible) return; o.g.scale.setScalar(Math.max(.01, q) * b0); o.g.position.set(mix(o.ev[0], X + o.yer[0] * b0, k), mix(o.ev[1], Y + o.yer[1] * b0, k) + tepe(k) * 2.6, mix(o.ev[2], vz, k)); o.g.rotation.y = tepe(k) * .25; });
};

// ================= KAMERA =================
// [saniye, göz x y z, baktığı yer x y z, açı]
const YATAY = [[0, 7.6, 2.5, 15.5, 2.6, 1.05, 2.8, 36], [1.1, 7.0, 2.5, 14.6, 2.7, 1.15, 2.8, 36], [2.4, 6.2, 3.2, 14.6, 2.8, 2.0, 2.6, 36], [3.4, 5.0, 2.1, 10.9, 3.0, .8, 2.4, 36], [5.7, 4.6, 2.1, 10.6, 3.1, .8, 2.4, 36], [6.8, 5.4, 2.3, 12.6, 2.9, 1.25, 2.4, 36], [7.7, 7.6, 4.8, 21.6, 2.1, 3.1, 2.4, 36], [8.7, 7.9, 5.0, 22.2, 2.1, 3.2, 2.4, 36],
  [9.6, 10, 4.9, 11, 5.2, 2.5, -1.4, 40], [10.35, 7.9, 3.9, 1.7, 5.7, 2.1, -2.6, 44], [10.6, 7.7, 3.8, 1.8, 5.5, 2.1, -2.6, 44], [11.3, 5.7, 3.3, 6.0, 3.6, 2.2, -2.6, 46], [12.2, 5.3, 3.2, 5.8, 3.6, 2.25, -2.6, 46], [13.1, 4.7, 2.4, 4.4, 3.7, 1.5, -2.6, 44], [15.4, 4.4, 2.4, 4.2, 3.7, 1.5, -2.6, 44], [16.6, 4.7, 3, 7, 3.5, 2.2, -2.6, 50], [17.5, 5.3, 4.6, 10.6, 3.2, 3.85, -2.6, 54], [18.4, 5.4, 4.7, 10.9, 3.2, 3.9, -2.6, 54],
  [19.4, 10.4, 5, 9, 10.6, 2.8, -4, 46], [20.3, 14.2, 3.1, 5.8, 16, 1.6, -3.6, 40], [21.8, 14.4, 3, 5.4, 16.1, 1.7, -3.6, 39], [23, 15.1, 2.2, 3.2, 16.25, 1.25, -3.9, 36], [25.1, 15.3, 2.2, 3, 16.25, 1.25, -3.9, 36], [26.2, 14.9, 2.8, 5, 16.1, 1.9, -3.9, 44], [27, 14.2, 3.8, 7.6, 16.0, 2.7, -3.9, 50], [27.6, 14.1, 3.9, 7.9, 16.0, 2.7, -3.9, 50],
  [28.6, 9, 6.2, 15.5, 4.5, 3.6, -1.6, 46], [29.4, 3.4, 4.9, 15, -2.4, 4.6, -1.6, 46], [30.3, 2.8, 4.7, 14.4, -2.5, 4.5, -1.6, 46], [31.4, -.1, 2.8, 5.8, -3, 1.2, -1.6, 44], [32.8, -.2, 2.8, 5.6, -3, 1.2, -1.6, 44], [33.8, 1.2, 3.5, 9.2, -2.8, 2.1, -1.6, 46], [34.2, 1.4, 3.6, 9.6, -2.8, 2.2, -1.6, 46], [35, 5, 6.6, 19, -2.2, 5.6, -1.6, 46], [35.7, 5.2, 6.7, 19.4, -2.1, 5.6, -1.6, 46],
  [37.2, 11, 10, 30.8, 9, 2.4, 2, 35.5], [39.6, 11.2, 11.2, 31.2, 9.2, 2.1, 2, 36.5], [42.4, 11.4, 11.5, 31.4, 9.2, 2.05, 2, 36.5]];
const DIKEY = [[0, 5.2, 2.8, 20.4, 3.6, 1.2, 2.8, 44], [1.1, 5.0, 2.8, 20, 3.6, 1.3, 2.8, 44], [2.4, 4.8, 3.2, 19.6, 3.6, 2.3, 2.6, 44], [3.4, 4.3, 2.7, 18.2, 3.6, 1.7, 2.4, 44], [5.7, 4.2, 2.7, 18, 3.6, 1.7, 2.4, 44], [6.8, 4.3, 3, 18.6, 3.6, 2.3, 2.4, 44], [7.7, 4.9, 4.2, 21, 3.6, 3.2, 2.4, 44], [8.7, 5, 4.3, 21.4, 3.6, 3.25, 2.4, 44],
  [9.6, 9.8, 5.2, 11.5, 5.2, 2.6, -1.4, 48], [10.3, 8.6, 4.1, 4.2, 6.3, 2.2, -2.6, 52], [10.6, 8.5, 4, 4.2, 6.2, 2.2, -2.6, 52], [11.4, 5, 3.4, 10.8, 3.65, 2.4, -2.6, 52], [12.2, 4.9, 3.4, 10.6, 3.65, 2.5, -2.6, 52], [13.1, 4.5, 2.8, 9.8, 3.65, 2.3, -2.6, 52], [15.4, 4.4, 2.8, 9.6, 3.65, 2.3, -2.6, 52], [16.6, 4.5, 3.4, 10.6, 3.65, 3.1, -2.6, 54], [17.5, 4.9, 4.4, 12.4, 3.6, 3.7, -2.6, 54], [18.4, 5, 4.5, 12.6, 3.6, 3.7, -2.6, 54],
  [19.4, 11, 5, 10.6, 11.4, 2.8, -4, 50], [20.3, 15.4, 3.2, 7.4, 16.3, 1.7, -3.6, 48], [21.8, 15.5, 3.1, 7.2, 16.3, 1.75, -3.6, 48], [23, 15.8, 2.6, 6.2, 16.35, 1.7, -3.9, 49], [25.1, 15.9, 2.6, 6, 16.35, 1.7, -3.9, 49], [26.2, 15.6, 3, 7, 16.3, 2.2, -3.9, 48], [27, 15.2, 3.8, 9, 16.3, 2.7, -3.9, 48], [27.6, 15.1, 3.9, 9.2, 16.3, 2.7, -3.9, 48],
  [28.6, 9, 6.4, 16, 4, 3.8, -1.6, 50], [29.4, 2.4, 5, 15.6, -2.8, 4, -1.6, 50], [30.3, 2.2, 4.9, 15.2, -2.8, 4, -1.6, 50], [31.4, 0, 3.6, 8.8, -3.05, 2.4, -1.6, 53], [32.8, -.1, 3.6, 8.6, -3.05, 2.4, -1.6, 53], [33.8, 1.4, 4, 11.5, -2.95, 2.8, -1.6, 53], [34.2, 1.6, 4.1, 12, -2.95, 2.9, -1.6, 53], [35, 4.4, 6.8, 20.4, -2.8, 5.4, -1.6, 52], [35.7, 4.5, 6.9, 20.8, -2.8, 5.4, -1.6, 52],
  [37.2, 8.8, 11, 37, 3.4, 2, 6, 47], [39.6, 9.4, 13.4, 39.4, 3.2, 2, 5, 48], [42.4, 9.6, 14.2, 40.4, 3.2, 2, 5, 48]];
YK = YATAY; const yerles = d => { DIK = d; YK = d ? DIKEY : YATAY; };
// hedefi aşmayan yumuşak eğri
const egri = (s, j) => {
  let i = 0; while (i < YK.length - 2 && s >= YK[i + 1][0]) i++; const P = n => YK[kis(n, 0, YK.length - 1)], a = P(i), b = P(i + 1), h = b[0] - a[0], k = kis((s - a[0]) / h), k2 = k * k, k3 = k2 * k;
  const e = n => { const o = P(n - 1), m = P(n), c = P(n + 1); if (o === m || c === m) return 0; const u = (m[j] - o[j]) / (m[0] - o[0]), v = (c[j] - m[j]) / (c[0] - m[0]); return u * v <= 0 ? 0 : 2 * u * v / (u + v); };
  return (2 * k3 - 3 * k2 + 1) * a[j] + (k3 - 2 * k2 + k) * h * e(i) + (3 * k2 - 2 * k3) * b[j] + (k3 - k2) * h * e(i + 1);
};
const kameraKoy = s => { const [x, y, z, a, b, c, f] = [1, 2, 3, 4, 5, 6, 7].map(j => egri(s, j)); cam.position.set(x, y, z); cam.lookAt(a, b, c); cam.fov = f; };

// ================= HER KARE =================
const q = new URLSearchParams(location.search), sabit = q.get('kalite') === 'sabit';
// bölümler: [başlangıç, bitiş, ad]
const BOLUM = { sophram: [0, 8.7, 'Sophram'], leyla: [11.2, 18.4, 'Leyla Pektaş'], borsa: [20.3, 27.6, 'Borsa Panel'], sayda: [29.35, 35.7, 'Sayda'] }, BL = BOLUM[q.get('bolum')];
const BAS = BL ? BL[0] : 0, SON = BL ? BL[1] : 42.4, SURE = +(SON - BAS).toFixed(2);
const YAZI = [[.1, 1.15, BL ? 'Sophram neyle yapıldı?' : 'Önce Sophram.'], [1.15, 2.95, 'Gördüğün yüzü React ve Tailwind.'], [2.95, 6, 'İçeride .NET çalışıyor.'], [6, 9.1, 'Altında PostgreSQL var.'],
  [10.7, 11.75, BL ? 'Leyla Pektaş neyle yapıldı?' : 'Leyla Pektaş’ın mağazası.'], [11.75, 13.1, 'Vitrini Next.js ve Tailwind.'], [13.1, 15.8, 'Ödemeyi Garanti BBVA alıyor.'], [15.8, 18.8, 'Siparişler PostgreSQL’de.'],
  [20, 21, BL ? 'Borsa Panel neyle yapıldı?' : 'Borsa Panel hâlâ yapılıyor.'], [21, 23, 'Ekranı Next.js, grafikleri Chart.js.'], [23, 25.4, 'Toplayıcı durmadan veri çekiyor.'], [25.4, 28, 'Hepsi burada birikiyor.'],
  [29, 29.9, BL ? 'Sayda neyle yapıldı?' : 'Sırada Sayda’nın sitesi.'], [29.9, 31.3, 'Bütün sayfaları Astro ile yazıldı.'], [31.3, 33, 'İçeride tek makine var: form.'], [33, 35.9, 'Veritabanı yok, gerek de yok.'],
  [36.2, 38.7, 'Peki yayına nasıl çıkıyorlar?'], [38.7, 99, 'Üçünü Docker yayına taşıyor.']];
const kare = t => {
  const l = isikKur(51.5 + t * .04); lm.emissiveIntensity = .3 * l; for (const m of pir) m.visible = false;
  surdur(taksi, .42 + t * .012); vapur.visible = false; marti.forEach(o => o.g.visible = false); kopuk.forEach((o, i) => { const k = (t * .16 + i * .5) % 1; o.scale.setScalar(.97 + k * .09); o.material.opacity = Math.sin(k * PI) * .3; });
  MUT.emissiveIntensity = 1.1; GIR.kapi.emissiveIntensity = .9; GIR.leyla.emissiveIntensity = .75; GIR.borsa.emissiveIntensity = .5;
  sahne(t); [[S1, 7.2], [S2, 17], [S3, 26.6]].forEach(([b, s], n) => [[-2.6, 1.5], [2.8, 3.6], [-2.4, 6.2]].forEach(([x, y], i) => parla(n * 3 + i, b.x + x * b.olc, y * b.olc, b.z + .4, ara(t, s + i * .14, s + .7 + i * .14), .34)));
};

// ================= OYNATICI =================
// Yavaş cihazda kademe kademe iner, geri çıkmaz: [piksel oranı tavanı, gölge dokusu, kaç karede bir gölge]
const KADEME = [[1.75, 2048, 1], [1.4, 2048, 2], [1.15, 1024, 3], [.9, 1024, 6], [.7, 512, 20]];
const $ = s => document.querySelector(s), kutu = $('.film'), cubuk = $('#cubuk'), dugme = $('#oynat'), yazi = $('.altyazi'), az = matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#basla').textContent = `Filmi izle (${Math.round(SURE)} saniye)`; if (BL) { $('.kapak h1').textContent = BL[2] + ' neyle yapıldı?'; document.title = BL[2] + ' neyle yapıldı? | Fatih Kayacı'; $('#tamami').hidden = false; const a = $('#teknige'); a.classList.add('iki'); a.href = '../?teknik=filmler'; a.textContent = 'Öbür filmler'; }
let t = BAS, sonMs = 0, oynuyor = false, W = 1, H = 1, kd = 0, n = 0, top = 0, say = 0, onceki = 0, dur1 = false, gor = -1;   // t: bütün filmdeki saniye; çubuk, ?t= ve FILM.git bölümün kendi saniyesini kullanır
const ses = sesli($('#ses'), [...Object.values(Z).flatMap(z => [[z.tab, 'dokun', -.2, .3], [z.tab + .16, 'dokun', .2, .3], [z.kalk, 'tente', 0, .5], [z.kalk + .95, 'kilit', 0, .45], ...Array.from({ length: Math.floor((z.yuk - z.kalk - 1.3) / .42) }, (_, i) => [z.kalk + 1.15 + i * .42, i % 2 ? 'dugme' : 'kutu', i % 2 ? .3 : -.3, .16]), [z.yuk - .1, 'motor', 0, .4, 1.1], [z.yuk + .95, 'kilit', 0, .6]]),
  [7.2, 'pirilti', 0, .3], [13.4, 'siparis', .3, .3], [15.3, 'siparis', .3, .3], [17, 'pirilti', 0, .3], [26.6, 'pirilti', 0, .3], [Z5, 'motor', .4, .3, 2], ...[0, 1, 2].flatMap(i => [[Z5 + 1.75 + i * .55, 'pat', 0, .3], [Z5 + 3.1 + i * .55, 'kilit', .2, .4]]), [40.5, 'sevinc', 0, .3]], SON);
const ciz = () => {
  kameraKoy(t); cam.aspect = W / H; cam.setViewOffset(W, H, 0, H * .05, W, H); kubbe.position.copy(cam.position);
  kare(t); ses.kare(t, oynuyor); if (!oynuyor || n++ % KADEME[kd][2] === 0) r.shadowMap.needsUpdate = true; r.render(sc, cam);
  const g = kutu.classList.contains('basladi') ? YAZI.findIndex(y => t >= y[0] && t < y[1]) : -1; if (g !== gor) { gor = g; yazi.classList.remove('gor'); if (g >= 0) { void yazi.offsetWidth; yazi.textContent = YAZI[g][2]; yazi.classList.add('gor'); } }
  cubuk.value = t - BAS; cubuk.style.setProperty('--d', (t - BAS) / SURE * 100 + '%');
};
const boy = () => { W = kutu.clientWidth || 1; H = kutu.clientHeight || 1; yerles(W / H < 1); r.setPixelRatio(Math.min(devicePixelRatio || 1, W < 800 ? 1.6 : 1.75, KADEME[kd][0])); r.setSize(W, H, false); ciz(); };
const in1 = () => { kd++; const g = KADEME[kd][1]; if (gunes.shadow.mapSize.x !== g) { gunes.shadow.mapSize.set(g, g); gunes.shadow.map?.dispose(); gunes.shadow.map = null; n = 0; } boy(); };
const olc = d => {   // 30 karelik ortalama; inmek işe yaramıyorsa (ekran zaten 30 karede kilitliyse) daha fazla inme
  if (sabit || dur1 || kd >= KADEME.length - 1) return; if (d > 900) { top = say = 0; return; }   // pencere arkada kalmış, cihaz yavaş değil
  top += Math.min(d, 250); if (++say < 30 && top < 1500) return; const o = top / say; top = say = 0;
  if (o < 21) { onceki = 0; return; } if (onceki && o > onceki * .93 && o < 36) { dur1 = true; return; } onceki = o; in1(); say = -3; top = 0;
};
const don = ms => { if (!oynuyor) return; const d = ms - sonMs; sonMs = ms; t = Math.min(SON, t + Math.min(.1, d / 1000)); ciz(); if (say < 0) say++; else olc(d); if (t >= SON) { dur(); kutu.classList.add('bitti'); } else requestAnimationFrame(don); };
const bas = () => { if (t >= SON) t = BAS; oynuyor = true; kutu.classList.add('basladi', 'oynuyor'); kutu.classList.remove('bitti'); dugme.setAttribute('aria-label', 'Durdur'); sonMs = performance.now(); say = -3; top = 0; requestAnimationFrame(don); };
const dur = () => { oynuyor = false; ses.kare(t, false); kutu.classList.remove('oynuyor'); dugme.setAttribute('aria-label', 'Oynat'); };
const degis = () => oynuyor ? dur() : bas();
dugme.onclick = degis; $('#sahne').onclick = degis; $('#basla').onclick = () => { bas(); dugme.focus({ preventScroll: true }); }; $('#bastan').onclick = () => { t = BAS; bas(); };
addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('button,a')) { e.preventDefault(); degis(); } });
cubuk.max = SURE; const git = s => { t = kis(BAS + s, BAS, SON); kutu.classList.add('basladi'); kutu.classList.toggle('bitti', t >= SON); ciz(); }; cubuk.oninput = () => git(+cubuk.value);
document.addEventListener('visibilitychange', () => document.hidden && dur());
// film başlamadan her sahne bir kez perde arkasında çizilir: malzemeler derlenir, dokular yüklenir, oynarken ilk kullanım takılmaz
const isit = l => { if (oynuyor) return; const s = t; for (const a of l) { t = a; ciz(); } t = s; ciz(); };
sc.traverse(o => { const m = o.material; m && [m.map, m.emissiveMap].forEach(x => x && r.initTexture(x)); });   // bütün tabelalar baştan ekran kartına
boy(); isit(BL ? [0, .15, .3, .45, .6, .75, .9, .99].map(k => BAS + SURE * k) : [.5, 1.5, 3, 5.4, 6.3, 7.5, 11.5, 12.6, 14, 17.8, 21.5, 24, 25.8, 27, 29.8, 32, 33.4, 35, 38, 39, 41]); new ResizeObserver(boy).observe(kutu); kutu.classList.add('hazir');
window.FILM = { git, r, sc, cam, T, kademe: () => kd, SURE };
if (q.has('t')) git(+q.get('t') || 0); else if (location.hash === '#oynat' && !az) bas();
