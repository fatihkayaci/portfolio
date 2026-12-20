// "Dört dert, bir mahalle": Fatih bina bina dolaşır, her binanın derdi gözümüzün önünde çözülür.
// Mahalle sahne/mahalle-kaynak.js'ten kopyalandı (ada, binalar); oyuncular ve olaylar burada. Derleme: dosyanın sonundaki not.
import { T, kis, ara, mix, gec, geri, rastgele, std, ekle as oekle, grup as ogrup, sekil, blok, kup, sil, kure, torna, yuvar, doku, balon, insan, yuruyus, yurut, birlestir, kur, oynat } from './ortak.js';
import { sesli } from './film-mahalle-ses.js';

await Promise.all(['900 40px Archivo', '700 40px Fr', 'italic 600 40px Fr', '700 40px Dm', '600 40px Dm'].map(f => document.fonts.load(f, 'Aaşğı1'))).catch(() => {});   // dokular ilk çizimde doğru yazı tipini bulsun
const S = kur(), { sc, r } = S, R = rastgele(5), PI = Math.PI;
S.cam.far = 900;   // dikey ekranda kamera uzaklaşınca deniz ufukta kesilmesin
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
// ---- Borsa Panel (şantiyede). Kepçe, temel ve tabela yok: avlu filmde kâğıt yığınlarına kalıyor
const BX = 16.35, BZ = -4.65;
{
  const g0 = yap(15.2, -3.6), g = grup(g0, 1.15, 0, -1.05), on = .95, gv = '#3565c4', ac = '#f1f4fb';
  g0.position.y = 0; g.scale.setScalar(.75);
  blok(g, 5.3, .14, 4.9, '#cdd5e6', 0, 0, -.3, .1); blok(g, 5, .14, 4.5, ac, 0, .14, -.35, .1);
  blok(g, 3.2, 3, 3, gv, -.7, .28, -.75, .1); [[2.12, .5], [2.12, -2], [1.1, -2]].forEach(([x, z]) => blok(g, .28, 2.9, .28, '#c9c6be', x, .28, z, .03));
  for (let j = 0; j < 10; j++) { const n = 5 - (j > 6 ? j - 6 : 0); for (let i = 0; i < n; i++) kup(g, .25, .19, .16, (i + j) % 2 ? '#d9694a' : '#c85c3f', 1 + i * .27, .4 + j * .21, on - .3); }
  kup(g, 1, 1.75, .08, herCam(), -1.45, 1.45, on - .18); kup(g, 1, 2, .08, camM('#bfe0ff', 1.6, '#9fc6d6'), 0, 1.3, on - .18);
  [-2.05, -.8, .8, 2.05].forEach((x, i) => { const ac = i > 2 ? '#c9c6be' : '#f1f4fb'; blok(g, .5, .14, .5, ac, x, .28, on + .4, .04); sil(g, .17, .2, 2.5, ac, x, .42, on + .4, 20); blok(g, .5, .16, .5, ac, x, 2.9, on + .4, .04); });
  blok(g, 5, .82, 4.4, ac, 0, 3.06, -.35, .1);
  pano(g, 4.3, .6, (x, w, h) => { x.fillStyle = ac; x.fillRect(0, 0, w, h); yz(x, 'BORSA PANEL', w / 2, h * .76, `900 ${h * .72}px Archivo`, '#1f3f8a'); }, 0, 3.47, 1.87, 0, .8);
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
  const v2 = grup(v, 0, 6.8, 0); v2.rotation.y = 2.5; blok(v2, .6, .56, .6, sari, 0, -.1, 0, .08); kup(v2, 5.2, .1, .1, sari, 1.6, .58, 0); kup(v2, 4, .06, .06, sari, 1.4, .88, 0); for (let i = 0; i < 10; i++) kup(v2, .04, .4, .04, sari, -.4 + i * .4, .73, 0).rotation.z = i % 2 ? .6 : -.6; blok(v2, .6, .5, .5, '#8f8a80', -.85, .12, 0, .06);
  const yk = grup(v2, 3, 0, 0); kup(yk, .025, 1.5, .025, '#333', 0, -.2, 0); { const c = camM('#2fd08f', .75, '#2fb583'); blok(yk, .32, .8, .32, c, 0, -1.75, 0, .04); }
  const usta = grup(g0, 2.4, 1.41, .92); sil(usta, .12, .16, .46, '#e2604a', 0, .14, 0, 12); kure(usta, .13, '#e7b48e', 0, .74, 0); ekle(new T.SphereGeometry(.16, 16, 8, 0, PI * 2, 0, PI / 2), std(sari), usta, 0, .77, 0); sil(usta, .19, .19, .03, sari, 0, .76, .02, 16); [-.07, .07].forEach(x => sil(usta, .045, .045, .18, '#2b3148', x, 0, 0, 6));
  // danışma masası
  blok(D, .55, .62, 1.1, ac, 16.3, 0, -2, .08); blok(D, .68, .07, 1.24, '#1f3f8a', 16.3, .62, -2, .05); sil(D, .09, .11, .08, sari, 16.3, .69, -1.7, 14);
}
// ---- Sophram: teras. Arka orta masa yok (garsonlara yer), müşteriler filmde oyuncu
const masalar = [];
{
  const g = yap(3.6, 3.7), on = -.5, altin = { metalness: .55, roughness: .3 };
  blok(g, 5.2, 2.5, 2.2, '#2c5a47', 0, 0, -1.6, .14); blok(g, 5.4, .2, 2.4, '#fbf3e4', 0, 2.5, -1.6, .14);
  blok(g, .85, 1.5, .12, '#b4532a', -1.75, .04, on, .05); kup(g, .5, .7, .06, CAM, -1.75, 1, on + .06);
  pencere(g, 2.5, .95, .75, 1, on, 0, '#fbf3e4', camM('#ffcf87', 1.7, '#ffe0a8')); pencere(g, 1, .9, 2.6, 1.1, -1.6, 1);
  tente(g, 5, .95, '#fbf3e4', '#b4532a', 0, 2.1, on);
  const tab = (x, w, h) => { const f = `700 ${h * .8}px Fr`; x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); x.font = f; const n = x.measureText('Sophram.').width, X = (w - n) / 2; yz(x, 'Sophram', X, h * .7, f, '#24392f', 'left'); yz(x, '.', X + x.measureText('Sophram').width, h * .7, f, '#b4532a', 'left'); };
  blok(g, 3.6, 1, .14, '#fbf3e4', 0, 2.62, on - .05, .08); pano(g, 3.4, .86, tab, 0, 3.12, on + .035, 0, 1);
  blok(g, 5.4, .06, 3.1, '#c98e5c', 0, .02, 1.25, .2);
  for (let i = 0; i < 6; i++) {
    if (i === 1) continue; const x = -1.7 + (i % 3) * 1.7, z = .55 + (i > 2 ? 1.45 : 0), m = new T.MeshStandardMaterial({ color: '#f5ead6', roughness: .6 });
    sil(g, .06, .06, .5, '#6b5a4a', x, .08, z); sil(g, .46, .46, .08, m, x, .56, z, 32); masalar[i] = { m, x: x + 3.6, z: z + 3.7 };
    [-.62, .62].forEach(a => { blok(g, .34, .07, .34, '#f5ead6', x + a, .36, z, .08); blok(g, .07, .36, .34, '#f5ead6', x + a * 1.27, .42, z, .03); sil(g, .12, .15, .28, '#8a6f55', x + a, .08, z, 8); });
  }
  const k = grup(g, 1.9, 2.7, -2.1); k.scale.setScalar(.8); torna(k, [[.75, .08], [.72, .3], [.55, .68], [.2, .92], [0, .95]], '#d9a441', altin); sil(k, .95, .95, .08, '#d9a441', 0, 0, 0, 32, altin); kure(k, .12, '#d9a441', 0, 1.05, 0, altin);
}
// ---- Leyla Pektaş: vitrindeki şişeler ve çatıdaki dev şişe filmde oyuncu
{
  const g = yap(3.6, -3.7), on = 1.7, kr = '#fff4ec', lc = '#22315a';
  blok(g, 4.6, 4.2, 4, '#edc9bd', 0, 0, -.3, .14); blok(g, 4.8, .2, 4.2, kr, 0, 4.2, -.3, .14); blok(g, 4.7, .12, 4.1, kr, 0, 2.2, -.3, .14);
  kup(g, 2.5, 1.35, .1, camM('#ffd9b0', 1.3, '#f9e9df'), -.75, .98, on + .02); kup(g, 2.66, .12, .34, kr, -.75, .28, on + .1);
  blok(g, .85, 1.6, .12, lc, 1.45, .04, on + .03, .05); kup(g, .55, 1, .06, CAM, 1.45, 1, on + .1);
  tente(g, 4.3, .8, kr, lc, 0, 2.2, on);
  pano(g, 3.6, .84, (x, w, h) => { x.fillStyle = '#edc9bd'; x.fillRect(0, 0, w, h); yz(x, 'Leyla Pektaş', w / 2, h * .7, `italic 600 ${h * .68}px Fr`, lc); }, 0, 2.76, on + .03, 0, .5);
  [-1.4, 0, 1.4].forEach(x => pencere(g, .75, .6, x, 3.66, on - .02, 0, kr));
  [.8, -.6, -1.8].forEach(z => { pencere(g, .7, .8, 2.3, 3.3, z, 1, kr); pencere(g, .7, .9, 2.3, 1.15, z, 1, kr); });
}
// ---- Sayda
{
  const g = yap(-3.6, -3.7), s = '#f6b417'; blok(g, 3.6, 7.62, 3.6, '#454a86', .5, 0, .3, .12);
  for (let k = 0; k < 7; k++) { const y = .95 + k * 1.02; blok(g, 3.72, .1, 3.72, '#e8e6f2', .5, y + .42, .3, .12); for (let i = 0; i < 4; i++) { if (k || i !== 1 && i !== 2) kup(g, .6, .66, .08, herCam(), -.78 + i * .85, y, 2.1); kup(g, .08, .66, .6, herCam(), 2.3, y, -.98 + i * .85); } }
  blok(g, 1.3, 1.15, .1, '#e8e6f2', .5, 0, 2.1, .05); kup(g, 1.05, .95, .06, camM('#fff0c0', 1.8, '#cfe3ea'), .5, .55, 2.14);   // giriş kapısı
  pano(g, 1.3, .3, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); yz(x, 'SAYDA', w / 2, h * .82, `900 ${h * .8}px Archivo`, '#2f3192'); }, .5, 1.32, 2.17, 0, .8);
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
  blok(g, 3.5, 2.3, 2.5, kr, -.5, 0, -.8, .1); blok(g, 3.62, .2, 2.62, '#2f6f78', -.5, 0, -.8, .1);
  const ct = new T.ExtrudeGeometry(cokgen([[-1.68, 0], [1.68, 0], [0, 1.45]]), { depth: 3.9, bevelEnabled: true, bevelThickness: .04, bevelSize: .05, bevelSegments: 2 }); ct.rotateY(PI / 2); ct.translate(-1.95, 0, 0);
  ekle(ct, std(kir), g, -.5, 2.3, -.8); for (let i = 0; i < 4; i++) { const k = (i + .6) / 4.4, b = kup(g, 3.96, .05, .07, '#a93a24', -.5, 2.34 + (1 - k) * 1.45 + .05, -.8 + k * 1.68 + .02); b.rotation.x = .71; }
  blok(g, .42, 1.3, .42, '#e9d6bb', -1.5, 2.9, -1.3, .05); blok(g, .54, .14, .54, kir, -1.5, 4.16, -1.3, .05);
  const on = .45; blok(g, .8, 1.45, .12, '#2f6f78', .62, .04, on, .06); ekle(new T.SphereGeometry(.05, 10, 8), std(sari), g, .88, .72, on + .1); blok(g, 1.1, .1, .6, '#e9d6bb', .62, 0, on + .3, .05);
  pencere(g, 1.6, 1.05, -1.15, 1.18, on, 0, '#fff', camM('#ffcf87', 1.5, '#7fb0bb')); kup(g, .74, .46, .05, camM('#9fd0ff', 2, '#24392f'), -.98, 1.02, on + .1);
  blok(g, 1.8, .2, .3, '#a9794e', -1.15, .42, on + .2, .04); blok(g, 1.66, .16, .2, '#3f7d55', -1.15, .6, on + .2, .08);
  pencere(g, .9, .8, 1.26, 1.25, -.8, 1, '#fff');
  sil(g, .05, .05, .75, '#7d5638', 2.15, 0, 1.35, 8); blok(g, .36, .32, .56, sari, 2.15, .72, 1.35, .12);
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
[[-9.1, 4.4, .95], [-16.9, 0, .95, yesil2], [-16.6, 3.3, .7, pembe], [-9.1, -4.6, 1], [-4.5, 9.15, 1, yesil2], [9.15, 5, .95, yesil2], [9.1, -.6, 1.1], [9.1, -5.6, .95], [4.5, -9.1, 1, yesil2], [-2.6, -9.1, 1.1], [-5.7, 1.7, .9], [-1.9, 5.8, .75, yesil2], [-5.6, 5.5, .8, pembe]].forEach(a => agac(...a));
const lm = camM('#ffcf87', 5, '#fff3d6');
[[-1.1, 6.4], [1.1, -6.4], [6.4, -1.1], [-6.4, -1.1]].forEach(([x, z]) => { sil(D, .04, .06, 1.7, '#2b3148', x, 0, z, 8); ekle(new T.SphereGeometry(.17, 14, 10), lm, D, x, 1.82, z); });
const gIsik = [[16, 1, -3.1], [3.6, 1.7, 6], [3.8, 1.6, -.6], [-2.6, 2, -.4], [-14.4, 1.5, 3.4], [2.2, 1.5, -12.2], [-3, 1.5, -12.2]].map(p => { const l = new T.PointLight('#ffb566', 0, 8, 1.4); l.position.set(...p); sc.add(l); return l; });
const kedi = (x, z, c, ry) => { const g = grup(D, x, .03, z); g.rotation.y = ry; kure(g, .2, c, 0, .15, 0).scale.set(.8, .75, 1.35); kure(g, .13, c, 0, .28, .28); [-.07, .07].forEach(a => ekle(new T.ConeGeometry(.05, .1, 6), std(c), g, a, .41, .28)); ekle(new T.TorusGeometry(.2, .035, 8, 16, 2.6), std(c), g, .08, .06, -.22).rotation.x = PI / 2; };
kedi(-5.8, 6.55, '#f3eadb', .4); kedi(-12.6, 3.9, '#e59a4c', 2.2);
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

// ---- ışık: gündüz ve gece
const gunes = new T.DirectionalLight('#fff', 1); gunes.castShadow = true; gunes.shadow.mapSize.set(2048, 2048); Object.assign(gunes.shadow.camera, { left: -19, right: 20, top: 22, bottom: -16, near: 1, far: 75 }); gunes.shadow.normalBias = .04; gunes.shadow.radius = 3; gunes.position.set(-9, 21, 17);
const gok = new T.HemisphereLight('#fff', '#fff', 1); sc.add(gunes, gunes.target, gok); const Rk = c => new T.Color(c);
const GUN = { d: Rk('#0c4f58'), s: Rk('#1d7c7e'), g: Rk('#fff0d8'), gi: 2.9, h: Rk('#d9f0ff'), hz: Rk('#c79a6a'), hi: .85, o: .28, e: .92 };
const GEC = { d: Rk('#15304c'), s: Rk('#23546f'), g: Rk('#ffb58a'), gi: 1.15, h: Rk('#7f93dc'), hz: Rk('#3a2f4a'), hi: .95, o: .16, e: 1.08 };
let sonGece = -1;
const ortam = k => {
  if (Math.abs(k - sonGece) < .002) return; sonGece = k; const m = (a, b) => mix(a, b, k); deniz.material.color.lerpColors(GUN.d, GEC.d, k); sig.material.color.lerpColors(GUN.s, GEC.s, k); sc.background.copy(deniz.material.color);
  gunes.color.lerpColors(GUN.g, GEC.g, k); gunes.intensity = m(GUN.gi, GEC.gi); gok.color.lerpColors(GUN.h, GEC.h, k); gok.groundColor.lerpColors(GUN.hz, GEC.hz, k); gok.intensity = m(GUN.hi, GEC.hi);
  sc.environmentIntensity = m(GUN.o, GEC.o); r.toneMappingExposure = m(GUN.e, GEC.e); isikli.forEach(([x, a, b]) => x.emissiveIntensity = m(a, b)); gIsik.forEach(l => l.intensity = 16 * k); kopuk.forEach(x => x.material.color.set('#d9f5ea').multiplyScalar(m(1, .45)));
};
birlestir(D); [taksi, vapur].forEach(g => birlestir(g));

// ================= FİLM =================
const B0 = 6, Y0 = 21, L0 = 31.5, S0 = 39.5, F0 = 58, SURE = 69;   // Borsa, Sayda, Leyla, Sophram, final
const KR = '#fffdf8', KIR = '#d8452f', YES = '#2f9e6a';
// kameraya bakan rozet: sayılar, ünlemler, sipariş kartı
const rozet = (w, h, f, en, x = 0, y = 0, z = 0) => {
  const t = doku(w, h, f), s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, toneMapped: false })); s.center.set(.5, 0); s.renderOrder = 9; s.position.set(x, y, z); sc.add(s);
  s.ciz = t.ciz; s.goster = (k, e = en) => { s.visible = k > .01; s.scale.set(e * k, e * h / w * k, 1); }; s.goster(0); return s;
};
const hap = (x, w, h, c, q = h / 2) => { x.fillStyle = c; yuvar(x, 4, 4, w - 8, h - 8, q); };
const say = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
const topla = (g, ek = []) => { const u = g.userData, o = [...u.bac, ...u.kol, u.bas]; birlestir(u.ic, o); o.forEach(p => birlestir(p, ek)); return g; };
const kisi = (o, s = .7, x = 0, z = 0, yon = 0, y = 0) => { const g = insan(sc, o); g.scale.setScalar(s); g.position.set(x, y, z); g.rotation.y = yon; return g; };
const bl = (o, t, a, b, e) => o.goster(geri(ara(t, a, a + .35)) * (1 - gec(t, b - .25, b)), e);
const pop = (t, a, s = .45) => geri(ara(t, a, a + s));
const arasi = (t, a, b, y = .25) => gec(t, a, a + y) * (1 - gec(t, b - y, b));

// ---- Fatih: kıvırcık saç, sakal, gri tişört, elinde alet çantası
const fatih = kisi({ ust: '#54585f', alt: '#2b3148', sac: '#35241c' }, .8);
{ const b = fatih.userData.bas; kure(b, .185, '#8a4b2a', 0, -.085, .03).scale.set(1, .72, .95); [[0, .2, 0, .13], [.12, .16, -.02, .1], [-.12, .16, -.02, .1], [0, .1, -.13, .13], [.07, .22, .08, .08], [-.08, .22, .08, .08], [.16, .06, -.06, .08], [-.16, .06, -.06, .08]].forEach(([x, y, z, q]) => kure(b, q, '#35241c', x, y, z)); }
const canta = grup(fatih.userData.kol[1], 0, -.82, .02); { blok(canta, .3, .3, .62, KIR, 0, -.3, 0, .06); blok(canta, .32, .06, .64, '#b93a26', 0, -.06, 0, .04); ekle(new T.TorusGeometry(.13, .025, 8, 16, PI), std('#2b3148'), canta, 0, 0, 0).rotation.y = PI / 2; kup(canta, .04, .1, .12, sari, .16, -.12, 0); }
topla(fatih, [canta]); birlestir(canta);
const FY = yuruyus([[0, -13.98, 2.3, 0], [2.7, -13.98, 2.3, 0], [3.5, -13.5, 3.2], [4.5, -12.3, 1.8], [4.9, -11.9, 1.6], [5.9, -9.6, 1.6], [6.4, -8.5, 1.9],
  [B0 + 5.4, 9.8, -3.6], [B0 + 5.5, 9.8, -3.6], [B0 + 6.1, 11.7, -3.6], [B0 + 6.7, 12.15, -2.5, 1.57], [B0 + 13.2, 12.15, -2.5, 1.57], [B0 + 14.2, 9.8, -3.6],
  [Y0 + 2.5, 3.6, .1], [Y0 + 2.6, 3.6, .1], [Y0 + 3.8, -.05, .9, -1.57], [Y0 + 10.3, -.05, .9, -1.57],
  [L0 + .5, 2.2, -2.7, 1.2], [L0 + 7.9, 2.2, -2.7, 1.2],
  [S0 + 5.5, .1, 7.6], [S0 + 5.6, .1, 7.6], [S0 + 6.7, 1.1, 6.75, 1.05], [SURE + 1, 1.1, 6.75, 1.05]]);
const FV = [[2.5, 6.4], [B0 + 5.5, B0 + 14.2], [Y0 + 2.6, Y0 + 10.3], [L0 + .6, L0 + 7.9], [S0 + 5.6, SURE + 1]];   // sahnede olduğu aralıklar
const FI = [[B0 + 7.2, B0 + 10.2], [Y0 + 3.9, Y0 + 4.7], [L0 + 2, L0 + 6], [S0 + 7.2, S0 + 9.3]];                     // çalıştığı aralıklar

// ---- açılış: dört binanın üstünde ünlem
const DERT = [[16.3, 4.6, -4.6], [-3.1, 10.6, -3.4], [3.6, 7, -4], [3.6, 3.6, 2.6]].map(p => rozet(200, 240, (x, w, h) => { x.fillStyle = KIR; x.beginPath(); x.arc(w / 2, 100, 94, 0, 7); x.fill(); x.beginPath(); x.moveTo(w / 2 - 34, 180); x.lineTo(w / 2, 236); x.lineTo(w / 2 + 34, 180); x.fill(); yz(x, '!', w / 2, 152, '900 150px Archivo', '#fff'); }, 3.7, ...p));

// ---- halka: bir şey olduğunda parlayıp açılır. [saniye, x, y, z, renk, boy]
const HALKA = [[B0 + 6, 16.35, 5.1, -4.6, KIR, 2.6], [B0 + 12, 16.35, 5.1, -4.6, '#3ddc84', 3.2], [Y0 + 4.6, -.9, 1.6, .9, sari, 1.6], [L0 + 3.9, 5.35, 5.2, -2.75, sari, 1.5], [L0 + 4.9, 3.8, 5.7, -4.1, '#ffd27a', 3], [S0 + 3.7, 3.6, 1.65, 4.95, KIR, 1.4], [S0 + 9.45, 3.6, 1.3, 4.95, '#3ddc84', 2], [S0 + 12.1, 3.6, .9, 5.7, '#3ddc84', 1.2]];
const halka = oekle(new T.TorusGeometry(1, .06, 10, 60), new T.MeshBasicMaterial({ transparent: true, toneMapped: false, depthTest: false }), sc); halka.castShadow = false; halka.renderOrder = 8;
const pufG = [...Array(8)].map((_, i) => { const o = oekle(new T.SphereGeometry(.2, 12, 10), new T.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false }), sc); o.castShadow = false; o.userData.d = new T.Vector3(Math.cos(i * 2.4), Math.sin(i * 1.7) * .7, Math.sin(i * 2.4) * .5); return o; });
const puf = (t, t0, x, y, z, b = 1) => { const k = ara(t, t0, t0 + .8); pufG.forEach(o => { o.visible = k > 0 && k < 1; o.position.set(x, y, z).addScaledVector(o.userData.d, k * .75 * b); o.scale.setScalar((.5 + k * 1.6) * b); o.material.opacity = (1 - k) * .85; }); };

// ================= BORSA: 38 saniye -> 1,4 saniye =================
// çatıdaki dev kronometre
const saat = grup(sc, BX, 5.1, BZ - .1); saat.rotation.set(-.1, .5, 0, 'YXZ');
const saatY = doku(512, 512, (x, w, h, d) => {
  const mod = Math.floor(d / 10000), v = (d % 10000) / 10, c = mod === 1 ? KIR : mod === 2 ? YES : '#1f3f8a', oran = mod >= 2 ? v / 1.4 * .08 : v / 38 * .9;   // 0 sayıyor · 1 durdu, kırmızı · 2 durdu, yeşil · 3 ikinci sayım
  x.fillStyle = mod === 1 ? '#ffe3dd' : mod === 2 ? '#dff8e9' : '#fffaf0'; x.beginPath(); x.arc(256, 256, 256, 0, 7); x.fill();
  for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2, q = i % 5 ? 228 : 214; x.strokeStyle = '#b9b3a4'; x.lineWidth = i % 5 ? 4 : 8; x.beginPath(); x.moveTo(256 + Math.sin(a) * q, 256 - Math.cos(a) * q); x.lineTo(256 + Math.sin(a) * 242, 256 - Math.cos(a) * 242); x.stroke(); }
  x.strokeStyle = c; x.lineWidth = 30; x.lineCap = 'round'; x.beginPath(); x.arc(256, 256, 190, -PI / 2, -PI / 2 + Math.max(.001, oran) * PI * 2); x.stroke();
  const s = mod >= 2 ? v.toFixed(1).replace('.', ',') : String(Math.floor(v)); yz(x, s, 256, 318, `900 ${s.length > 2 ? 170 : 210}px Archivo`, c); yz(x, 'saniye', 256, 392, '700 52px Dm', c);
});
{ const m = '#1f3f8a'; ekle(new T.CylinderGeometry(1.62, 1.62, .4, 56).rotateX(PI / 2), std(m), saat); ekle(new T.TorusGeometry(1.6, .12, 12, 56), std(sari), saat, 0, 0, .2);
  const y = ekle(new T.CircleGeometry(1.46, 56), new T.MeshBasicMaterial({ map: saatY, toneMapped: false }), saat, 0, 0, .215); y.castShadow = false;
  sil(saat, .2, .2, .34, sari, 0, 1.62, 0, 20); sil(saat, .3, .3, .16, m, 0, 1.94, 0, 20); [-.75, .75].forEach(a => { const d = sil(saat, .13, .13, .3, sari, Math.sin(a) * 1.62, Math.cos(a) * 1.62, 0, 14); d.rotation.z = -a; });
  [-.7, .7].forEach(x => sil(saat, .07, .07, .6, '#8d93a3', x, -2.05, 0, 10)); }
// kâğıtlar: önce avluda üç dağınık yığın, sonra rafta renk renk dosya
const KN = 150, RAF = [13.05, -4.35], RENK = ['#e2604a', '#F2A900', '#3f8f68', '#38bdf8', '#7a5aa8'].map(Rk), BEYAZ = Rk('#fffdf6');
const kagit = new T.InstancedMesh(new T.BoxGeometry(.36, .014, .46), new T.MeshStandardMaterial({ roughness: .7 }), KN); kagit.castShadow = kagit.receiveShadow = true; kagit.frustumCulled = false; sc.add(kagit);
const KG = [...Array(KN)].map((_, i) => {
  const h = i % 3, [cx, cz] = [[12.95, -2.8], [13.95, -1.95], [13.05, -1.4]][h], q = Math.sqrt(R()) * .68, a = R() * 6.28, c = i % 5, row = Math.floor(i / 5) % 4, s = Math.floor(i / 20);
  return { a: new T.Vector3(cx + Math.cos(a) * q, .03 + (1 - q / .68) * (.15 + R() * .5) + R() * .05, cz + Math.sin(a) * q), ar: new T.Euler((R() - .5) * .7, R() * 6.28, (R() - .5) * .7),
    b: new T.Vector3(RAF[0] + (c - 2) * .47 + (s - 3.5) * .052, .16 + row * .6 + .2, RAF[1] + .03), c, ts: B0 + 7.7 + R() * 2, uc: i % 4 === 1 && h === 1, f: R() };
});
const raf = grup(sc, RAF[0], 0, RAF[1]); { const a = '#b98552', k = '#8a6038'; blok(raf, 2.5, 2.62, .06, k, 0, 0, -.28, .02); for (let i = 0; i < 5; i++) blok(raf, 2.5, .07, .6, a, 0, .09 + i * .6, 0, .02); for (let i = 0; i < 6; i++) blok(raf, .05, 2.5, .6, a, -1.175 + i * .47, .09, 0, .02); RENK.forEach((c, i) => kup(raf, .36, .09, .03, '#' + c.getHexString(), (i - 2) * .47, 2.58, .31)); birlestir(raf); }
const belge = grup(sc); { const t = doku(150, 190, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = '#38bdf8'; x.fillRect(0, 0, w, 26); x.fillStyle = '#8b94a5'; [56, 82, 108, 134].forEach((y, i) => x.fillRect(14, y, [110, 84, 100, 60][i], 9)); }); ekle(new T.PlaneGeometry(.62, .78), new T.MeshStandardMaterial({ map: t, side: T.DoubleSide, emissive: '#fff', emissiveMap: t, emissiveIntensity: .35 }), belge); }
const memur = topla(kisi({ ust: '#3565c4', alt: '#26304a', sac: '#2a1d18' }, .8)), musB = topla(kisi({ ust: '#e2604a', sac: '#7a4a2c', uzun: 1 }, .8, 17.15, -2, -PI / 2));
const MY = yuruyus([[0, 15.55, -2, 1.57], [B0 + .9, 15.55, -2, 1.57], [B0 + 1.8, 14.6, -2.05, -1.57], [B0 + 7, 14.6, -2.05, -1.57], [B0 + 7.9, 15, -3.35, -2.1], [B0 + 11, 15, -3.35, -2.1], [B0 + 11.3, 15, -3.35, 1.1], [SURE + 1, 15, -3.35, 1.1]]);
const BB = { sor: balon(sc, 'Dünkü rakamlar?', 17.15, 1.72, -2), hala: balon(sc, 'Hâlâ mı?', 17.15, 1.72, -2, KR, KIR), buldum: balon(sc, 'Buldum!', 14.6, 1.72, -2.05), sor2: balon(sc, 'Dünkü rakamlar?', 17.15, 1.72, -2), iste: balon(sc, 'Buyurun!', 15, 1.72, -3.35, KR, YES), oh: balon(sc, 'Bu kadar mı?', 17.15, 1.72, -2, KR, YES) };

// ================= SAYDA: günde 33 -> 453 =================
const CN = 453, ROTA = [[[9.3, 0], [-3.1, 0], [-3.1, -1.75]], [[-9.3, 0], [-3.1, 0], [-3.1, -1.75]], [[0, 9.3], [0, 0], [-3.1, 0], [-3.1, -1.75]], [[0, -9.3], [0, 0], [-3.1, 0], [-3.1, -1.75]]].map(n => { const u = [0]; for (let i = 1; i < n.length; i++) u.push(u[i - 1] + Math.hypot(n[i][0] - n[i - 1][0], n[i][1] - n[i - 1][1])); return { n, u, L: u[u.length - 1] }; });
const cGov = new T.InstancedMesh(new T.CylinderGeometry(.09, .15, .52, 10).translate(0, .34, 0), new T.MeshStandardMaterial({ roughness: .8 }), CN), cBas = new T.InstancedMesh(new T.SphereGeometry(.13, 10, 8).translate(0, .74, 0), new T.MeshStandardMaterial({ roughness: .8 }), CN);
[cGov, cBas].forEach(o => { o.castShadow = true; o.frustumCulled = false; sc.add(o); });
const CK = [...Array(CN)].map((_, i) => { const c = Rk(['#e2604a', '#3f78b5', '#f0b23c', '#7a5aa8', '#3f8f68', '#f5ead6', '#c96f8d', '#4d6a8f'][i % 8]); cGov.setColorAt(i, c); cBas.setColorAt(i, Rk(['#e9b795', '#d9a27c', '#f0c6a6'][i % 3])); return { r: ROTA[i % 4], f: R(), ox: (R() - .5) * .84, oz: (R() - .5) * .84, h: .9 + R() * .5, gir: Y0 + 4.9 + (i < 33 ? -99 : Math.pow((i - 33) / 420, .7) * 3.6) }; });
const sayac = rozet(560, 300, (x, w, h, d) => { hap(x, w, h, d >= 453 ? YES : '#2f3192', 70); yz(x, say(d), w / 2, 178, '900 180px Archivo', '#fff'); yz(x, 'günde görünme', w / 2, 250, '700 50px Dm', '#ffffffd0'); }, 4.2, -3.1, 2.25, -1.5);
const ok = (x, z, sol) => { const g = grup(sc, x, 0, z), s = sol ? -1 : 1; g.rotation.y = -.15; sil(g, .06, .07, 1.5, '#7d5638', 0, 0, 0, 8);
  ekle(new T.ExtrudeGeometry(cokgen([[-1.25, -.32], [.35, -.32], [.35, -.56], [1.15, 0], [.35, .56], [.35, .32], [-1.25, .32]].map(([a, b]) => [a * s, b])), { depth: .1, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 1 }), std(sari), g, 0, 1.75, -.05);
  const p = pano(g, 1.5, .5, (c, w, h) => { c.fillStyle = sari; c.fillRect(0, 0, w, h); yz(c, 'SAYDA', w / 2, h * .8, `900 ${h * .78}px Archivo`, '#2f3192'); }, -.45 * s, 1.75, .08, 0, .6); isikli.find(a => a[0] === p.material)[1] = .25; return g; };
const OKLAR = [[ok(-.9, .9, 1), Y0 + 4.6], [ok(7.6, .95, 1), Y0 + 5.1], [ok(-7.6, .95, 0), Y0 + 5.5], [ok(.95, 7.6, 1), Y0 + 5.9], [ok(.95, -7.4, 1), Y0 + 6.3]];

// ================= LEYLA PEKTAŞ: dükkân açıkken vitrin yenilenir =================
const VX = i => 3.6 - 1.72 + i * .48, VZ = -3.7 + 1.9;
const sise = (c, h, yeni) => { const g = grup(sc); if (yeni) { kure(g, .19, c, 0, .2, 0, { roughness: .35 }); sil(g, .07, .07, .14, '#e4b765', 0, .36, 0, 10); kure(g, .07, '#e4b765', 0, .54, 0); } else { sil(g, .14, .15, h, c, 0, 0, 0, 16); sil(g, .06, .06, .12, '#e4b765', 0, h, 0, 10); } birlestir(g); return g; };
const ESKI = [['#22315a', .7], ['#d88f86', .9], ['#f5e2c0', .6], ['#8c4b55', .8], ['#22315a', .55]].map(a => sise(...a)), YENI = ['#3f8f68', '#F2A900', '#38bdf8', '#e2604a', '#7a5aa8'].map(c => sise(c, 0, 1));
// çatıdaki dev şişe: eskisi, sandığa giden kopyası, yenisi
const CS = [3.8, 4.5, -4.1], altin2 = { metalness: .5, roughness: .3 };
const devSise = yeni => { const s = grup(sc, ...CS), g = '#e4b765', lc = '#22315a', kr = '#fff4ec';
  if (yeni) { torna(s, [[0, 0], [.66, 0], [.8, .14], [.8, 1.05], [.5, 1.5], [.24, 1.6], [.24, 1.78], [0, 1.78]], '#e88fa0', { roughness: .35 }); sil(s, .81, .81, .42, g, 0, .4, 0, 32, altin2); sil(s, .3, .3, .2, g, 0, 1.74, 0, 24, altin2); kure(s, .36, g, 0, 2.2, 0, altin2); }
  else { torna(s, [[0, 0], [.62, 0], [.68, .08], [.68, 1.25], [.55, 1.5], [.22, 1.62], [.22, 1.75], [0, 1.75]], kr, { roughness: .4 }); sil(s, .3, .3, .26, g, 0, 1.72, 0, 24, altin2); sil(s, .07, .07, .3, g, 0, 1.95, 0); blok(s, .22, .12, .62, g, 0, 2.2, .16, .05); sil(s, .69, .69, .62, lc, 0, .37, 0, 32); }
  birlestir(s); return s; };
const sE = devSise(0), sK = devSise(0), sY = devSise(1);
const SAN = [5.35, 4.5, -2.75], sandik = grup(sc, ...SAN), kapak = grup(sandik, 0, .5, -.3); { const a = '#a9794e', k = '#7d5638'; blok(sandik, 1, .5, .62, a, 0, 0, 0, .06); [-.36, .36].forEach(x => kup(sandik, .09, .52, .66, k, x, .26, 0)); kup(sandik, .16, .16, .04, sari, 0, .38, .32);
  blok(kapak, 1.04, .16, .66, a, 0, 0, .3, .06); [-.36, .36].forEach(x => kup(kapak, .09, .18, .7, k, x, .08, .3));
  pano(sandik, .56, .2, (x, w, h) => { x.fillStyle = '#fff4e2'; x.fillRect(0, 0, w, h); yz(x, 'YEDEK', w / 2, h * .8, `900 ${h * .78}px Archivo`, '#22315a'); }, 0, .17, .325, 0, .5); sandik.rotation.y = .5; }
const acik = rozet(300, 130, (x, w, h) => { hap(x, w, h, YES); yz(x, 'AÇIK', w / 2, 92, '900 78px Archivo', '#fff'); }, 1.9, 5.05, 1.95, -1.8);
const musL = [topla(kisi({ ust: '#c96f8d', sac: '#2b2020', uzun: 1 }, .7, 3.9, -1.15, PI, .1)), topla(kisi({ ust: '#f0b23c', sac: '#4b2f22' }, .7)), topla(kisi({ ust: '#3f78b5', sac: '#7a4a2c', uzun: 1 }, .7))];
const torba = blok(musL[1].userData.kol[0], .3, .34, .12, '#fff4ec', 0, -.98, 0, .03);
const LY = [yuruyus([[0, 7.2, -.1], [L0 + .2, 7.2, -.1], [L0 + 1.5, 5.05, -.9], [L0 + 2.1, 5.05, -1.9], [L0 + 5.5, 5.05, -1.9], [L0 + 5.51, 5.05, -1.9, 0], [L0 + 6.3, 5.2, -.7], [L0 + 8, 7.6, -.1], [SURE, 7.6, -.1]]),
  yuruyus([[0, 7.4, .1], [L0 + 2.6, 7.4, .1], [L0 + 3.9, 5.05, -.9], [L0 + 4.5, 5.05, -1.9], [SURE, 5.05, -1.9]])];

// ================= SOPHRAM: iki garson, tek masa =================
const YS = '#2c5a47', M5 = masalar[4], OT = .27;   // M5: ön orta masa
const musS = [[M5.x - .62, M5.z, 1, '#3f78b5', '#7a4a2c', 0], [M5.x + .62, M5.z, -1, '#e2604a', '#2b2020', 1], [masalar[0].x + .62, masalar[0].z, -1, '#f0b23c', '#4b2f22', 0], [masalar[2].x - .62, masalar[2].z, 1, '#7a5aa8', '#1f1a1a', 1], [masalar[5].x + .62, masalar[5].z, -1, '#3f8f68', '#8a5a35', 0], [masalar[3].x - .62, masalar[3].z, 1, '#c96f8d', '#2b2020', 1]].map(([x, z, y, c, s, u]) => { const g = kisi({ ust: c, sac: s, uzun: u }, .6, x, z, y * PI / 2, OT); g.userData.otur(); return topla(g); });
const garson = [0, 1].map(i => { const g = kisi({ ust: '#fffaf0', alt: '#1b2238', sac: i ? '#35241c' : '#7a4a2c', onluk: YS, uzun: !i }, .64, 0, 0, 0, .16), t = grup(g.userData.kol[1], 0, -.66, .1); blok(t, .3, .05, .4, '#1b2238', 0, 0, 0, .04); kup(t, .24, .02, .32, new T.MeshBasicMaterial({ color: '#ffe9bd' }), 0, .055, 0); g.userData.tablet = t; return topla(g, [t]); });
const GY = [yuruyus([[0, 2.2, 3.75, .6], [S0 + .7, 2.2, 3.75, .6], [S0 + 1.9, 3.02, 4.95, 0], [SURE + 1, 3.02, 4.95, 0]]),
  yuruyus([[0, 6, 4.95, -1.57], [S0 + .7, 6, 4.95, -1.57], [S0 + 1.9, 4.18, 4.95, 0], [S0 + 9.8, 4.18, 4.95, 0], [S0 + 10.6, 2.3, 3.8, -2.2], [S0 + 10.8, 2.3, 3.8, -2.2], [S0 + 11.8, 4.18, 4.95, 0], [SURE + 1, 4.18, 4.95, 0]])];
// masanın üstünde asılı sipariş kartı. 0 boş · 1 set menü kayıp · 2 tamam
const kart = rozet(520, 430, (x, w, h, d) => {
  hap(x, w, h, KR, 44); x.fillStyle = d === 2 ? YES : d === 1 ? KIR : '#24392f'; yuvar(x, 4, 4, w - 8, 118, 44); x.fillRect(4, 70, w - 8, 52); yz(x, 'Masa 5', 40, 90, '700 72px Fr', '#fff', 'left'); if (d) yz(x, d === 2 ? 'Tamam' : 'Eksik', w - 40, 86, '700 46px Dm', '#fff', 'right');
  const satir = (y, s, v) => { if (v === 0) { x.fillStyle = '#e4dccb'; yuvar(x, 40, y - 44, 300, 40, 12); return; } yz(x, s, 40, y, '700 60px Dm', v === 2 ? '#c8bfae' : '#24392f', 'left'); if (v === 2) { x.fillStyle = KIR; x.fillRect(30, y - 24, 330, 8); yz(x, '?', w - 50, y + 4, '900 80px Archivo', KIR, 'right'); } else { x.strokeStyle = YES; x.lineWidth = 14; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(w - 100, y - 22); x.lineTo(w - 78, y); x.lineTo(w - 42, y - 44); x.stroke(); } };
  satir(222, '1 Çorba', d ? 1 : 0); satir(338, '1 Set menü', d === 2 ? 1 : d === 1 ? 2 : 0);
}, 2.1, M5.x, 2.02, M5.z - .9);
const FA = .6, fisYap = (ad, c) => { const g = grup(sc); g.rotation.y = FA; const t = doku(260, 300, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = c; x.fillRect(0, 0, w, 54); yz(x, 'Masa 5', w / 2, 40, '700 34px Dm', '#fff'); const s = ad.split(' '); yz(x, s[0], w / 2, 150, '700 66px Dm', '#24392f'); if (s[1]) yz(x, s[1], w / 2, 226, '700 66px Dm', '#24392f'); }); const o = ekle(new T.PlaneGeometry(.6, .7), new T.MeshBasicMaterial({ map: t, side: T.DoubleSide, toneMapped: false, depthTest: false }), g); o.castShadow = false; o.renderOrder = 11; return g; };
const fis = [fisYap('Çorba', '#3f78b5'), fisYap('Set menü', '#b4532a')];
const tepsi = grup(sc); tepsi.rotation.y = FA; blok(tepsi, 1.7, .1, .5, new T.MeshStandardMaterial({ color: '#a47c52', roughness: .7, depthTest: false }), 0, 0, 0, .1).renderOrder = 10;
const tabak = (p, corba) => { const g = grup(p); sil(g, .2, .14, .04, KR, 0, 0, 0, 24); if (corba) { sil(g, .15, .1, .09, '#fff', 0, .03, 0, 20); sil(g, .13, .13, .02, '#e59a3c', 0, .11, 0, 20); } else { sil(g, .12, .12, .06, '#7a4426', -.03, .04, 0, 14); kure(g, .06, '#5fa04e', .11, .07, .06); kure(g, .05, '#d8452f', .1, .07, -.07); kure(g, .06, '#f2d27a', -.02, .08, .11); } birlestir(g); return g; };
const servis = grup(sc); sil(servis, .42, .4, .04, '#8a6f55', 0, 0, 0, 28); const SV = [tabak(servis, 1), tabak(servis, 0)]; SV[0].position.set(-.19, .04, 0); SV[1].position.set(.19, .04, 0);
const MT = [tabak(sc, 1), tabak(sc, 0)]; MT[0].position.set(M5.x - .2, .74, M5.z); MT[1].position.set(M5.x + .2, .74, M5.z);
const SB = { nerede: balon(sc, 'Set menüm nerede?', M5.x + .62, 1.45, M5.z, KR, KIR, 2.5), afiyet: balon(sc, 'Afiyet olsun!', 4.18, 1.55, 4.95, KR, '#24392f', 2) };
// çatıdaki kontrol panosu: 1.500 küçük ışık
const TN = 1500, TK = 50, pan2 = grup(sc, 3.6, 2.9, 2.1); pan2.rotation.y = .42;
{ blok(pan2, 5.5, 3.5, .16, '#151b2c', 0, 0, 0, .12); [-2.2, 2.2].forEach(x => sil(pan2, .06, .06, .3, '#8d93a3', x, -.25, 0, 8)); }
const nokta = new T.InstancedMesh(new T.CircleGeometry(.036, 10), new T.MeshBasicMaterial({ toneMapped: false }), TN); nokta.frustumCulled = false; pan2.add(nokta);
const NS = [...Array(TN)].map((_, i) => { const m = new T.Object3D(); m.position.set((i % TK - (TK - 1) / 2) * .104, 3.24 - Math.floor(i / TK) * .104, .09); m.updateMatrix(); nokta.setMatrixAt(i, m.matrix); return (i + R() * 150) / (TN + 150); });
const GRI = Rk('#34405e'), YSL = Rk('#3ddc84'), AK = Rk('#eafff2'), rg = new T.Color();
const kontrol = rozet(640, 250, (x, w, h, d) => { hap(x, w, h, d >= TN ? YES : '#151b2c', 60); yz(x, say(d), w / 2, 146, '900 150px Archivo', '#fff'); yz(x, d >= TN ? 'kontrol, hepsi yeşil' : 'kontrol', w / 2, 212, '700 46px Dm', '#ffffffd0'); }, 3.6, 3.6, 6.15, 2.1);

// ================= FİNAL: dört sayı çatılarda =================
const SONUC = [[16.6, 3.6, -4.6, '38 sn → 1,4 sn', 'Borsa Panel: sayfa açılışı'], [-4.2, 10.4, -3.4, '33 → 453', 'Sayda: günde görünme'], [5.4, 6.9, -5.2, 'tek düğme', 'Leyla Pektaş: yayına alma'], [3.2, 3, 5.6, '1.500 kontrol', 'Sophram: her yayından önce']].map(([a, b, c, s, alt]) =>
  rozet(760, 300, (x, w, h) => { hap(x, w, h, '#101a33', 80); x.lineWidth = 8; x.strokeStyle = sari; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 76); x.stroke(); x.font = '900 130px Archivo'; const n = x.measureText(s).width; yz(x, s, w / 2, 160, `900 ${Math.min(130, 130 * 660 / n)}px Archivo`, sari); yz(x, alt, w / 2, 236, '600 46px Dm', '#fff6e4'); }, 8.2, a, b, c));

// ---- kamera: saniye, bakılan nokta x y z, uzaklık, yaw, yükseklik açısı, (dikey ekranda uzaklık çarpanı)
const KAM = [[0, 1, 4.5, -1, 88, .785, .6, 1], [2.3, 1, 4.5, -1, 82, .76, .59, 1], [3.9, -12.6, 1.1, 2.5, 21, .55, .36], [5.8, -10.6, 1.1, 2, 21, .5, .36],
  [B0 + 1.2, 15.3, 3.1, -3.3, 28, .52, .33], [B0 + 6.2, 15.1, 3, -3.2, 27, .5, .34], [B0 + 7.6, 13.8, 1.5, -3, 17, .42, .36, .8], [B0 + 9.8, 13.7, 1.6, -3.1, 16.5, .38, .36, .8], [B0 + 10.7, 15.3, 3.1, -3.3, 27, .5, .33], [B0 + 13.6, 15.3, 3.1, -3.3, 28, .56, .33],
  [Y0 + 1, -3.1, 3.2, -1, 30, -.18, .3], [Y0 + 3.5, -1.8, 1.9, .2, 21, -.1, .34], [Y0 + 4.9, -1.8, 1.9, .2, 22, -.1, .36], [Y0 + 6.8, -1.6, 2.6, -.3, 44, -.28, .6, .85], [Y0 + 9.4, -1.5, 2.6, -.3, 48, -.36, .62, .85],
  [L0 + 1, 3.9, 3.5, -3.2, 25, .86, .36], [L0 + 4, 3.9, 3.9, -3.3, 22, .84, .36], [L0 + 7, 3.9, 3.5, -3.2, 25, .9, .36],
  [S0 + 1.3, 3.6, 2, 5, 17, .6, .4], [S0 + 6.4, 3.4, 2, 5.1, 17.5, .66, .42], [S0 + 9.6, 3.6, 2, 5, 16.5, .56, .4], [S0 + 12.6, 3.6, 1.6, 5.2, 15.5, .6, .42], [S0 + 14, 3.6, 4.2, 3, 27, .48, .26], [S0 + 17.4, 3.6, 4.3, 3, 28.5, .42, .25],
  [F0 + 3, 1.6, 5, -.6, 71, .785, .6, 1.12], [SURE, 1.6, 5, -.6, 77, .88, .58, 1.12]];
const KU = KAM.map(k => k[4]);
const YAZI = [[.4, 5.6, 'Bu mahallede her binanın bir derdi vardı.'],
  [B0 + .5, B0 + 3.3, 'Borsa Panel’de bir sayfa 38 saniyede açılıyordu.'], [B0 + 3.5, B0 + 6.2, 'Aranan kâğıt hep yığının dibindeydi.'], [B0 + 6.6, B0 + 10, 'Fatih her kâğıdı kendi rafına dizdi.'], [B0 + 10.4, B0 + 13.8, 'Aynı sayfa artık 1,4 saniyede geliyor.'],
  [Y0 + .5, Y0 + 3.3, 'Sayda, Google’da günde 33 kez görünüyordu.'], [Y0 + 3.6, Y0 + 6.2, 'Fatih yollara tabela dikti.'], [Y0 + 6.5, Y0 + 9.8, 'Şimdi günde 453 kez görünüyor.'],
  [L0 + .4, L0 + 2.6, 'Leyla Pektaş’ta dükkân hiç kapanmaz.'], [L0 + 2.8, L0 + 5.2, 'Önce yedek alınır, dükkân açıkken yenilenir.'], [L0 + 5.4, L0 + 7.7, 'Müşteri fark etmez bile.'],
  [S0 + .4, S0 + 3.4, 'Sophram’da iki garson aynı masaya sipariş girdi.'], [S0 + 3.8, S0 + 6.5, 'Aynı anda gelince set menü kayboluyordu.'], [S0 + 6.9, S0 + 9.5, 'Fatih iki siparişi tek tepside birleştirdi.'], [S0 + 9.8, S0 + 12.7, 'Artık hiçbir tabak yolda kalmıyor.'], [S0 + 13.2, S0 + 18, 'Her yayından önce 1.500 kontrol yeşile döner.'],
  [F0 + 1.4, F0 + 5, 'Dört bina, dört dert, tek kişi.'], [F0 + 5.4, SURE + 1, 'Sıradaki binayı birlikte yapalım mı?']];
const BOLUM = [[0, 'Mahalle'], [B0, 'Borsa Panel'], [Y0, 'Sayda'], [L0, 'Leyla Pektaş'], [S0, 'Sophram'], [F0, 'Son']];

// ---- ses: [saniye, ses, sağ-sol, yükseklik]
const OLAY = [[.2, 'ruzgar', 0, .18, 2.4, 300, 900], [.35, 'pop', .3, .1, 392], [.65, 'pop', -.1, .1, 440], [.95, 'pop', .1, .1, 494], [1.25, 'pop', 0, .1, 523], [2.5, 'pop', -.5, .12, 330],
  [B0 + .9, 'pop', .3, .16], [B0 + 4, 'olmadi', .3, .1], [B0 + 6, 'olmadi', 0, .2], [B0 + 6.1, 'pop', -.1, .14], [B0 + 7.25, 'parilti', -.2, .14], [B0 + 9.9, 'ruzgar', 0, .2, .6, 900, 300], [B0 + 10.3, 'pop', .3, .16], [B0 + 10.6, 'kagit', -.1, .3], [B0 + 12, 'tamam', 0, .24],
  [Y0 + .3, 'ruzgar', 0, .2, 1.6, 400, 1200], [Y0 + 3.95, 'cekic', -.1, .3], [Y0 + 4.2, 'cekic', -.1, .3], [Y0 + 4.45, 'cekic', -.1, .34], [Y0 + 4.6, 'pop', -.1, .2, 523], [Y0 + 5.1, 'pop', .4, .16, 587], [Y0 + 5.5, 'pop', -.5, .16, 659], [Y0 + 5.9, 'pop', .2, .16, 698], [Y0 + 6.3, 'pop', -.2, .16, 784], [Y0 + 8.5, 'tamam', 0, .22],
  [L0 + .2, 'ruzgar', 0, .2, 1.4, 1200, 400], [L0 + 2, 'pop', -.4, .2, 330], [L0 + 3.75, 'cekic', -.4, .22], [L0 + 3.9, 'tik', -.4, .3], [L0 + 6, 'ding', 0, .2], [L0 + 6.1, 'pop', -.1, .14],
  [S0 + .2, 'ruzgar', 0, .2, 1.4, 400, 1200], [S0 + 2.2, 'tik', -.15, .3], [S0 + 2.24, 'tik', .15, .3], [S0 + 3.7, 'puf', 0, .4], [S0 + 3.8, 'olmadi', 0, .2], [S0 + 4.3, 'pop', .2, .14], [S0 + 7.25, 'parilti', -.3, .14], [S0 + 7.4, 'tik', -.15, .3], [S0 + 7.44, 'tik', .15, .3], [S0 + 8.4, 'tabak', 0, .16], [S0 + 8.5, 'tabak', .05, .14], [S0 + 9.5, 'gonder', 0, .26], [S0 + 12, 'tabak', -.05, .2], [S0 + 12.12, 'tabak', .1, .2], [S0 + 12.2, 'ding', 0, .22], [S0 + 16.4, 'tamam', 0, .26],
  [F0 + .2, 'ruzgar', 0, .22, 2.4, 900, 260], [F0 + 3, 'kapanis', 0, .28], ...[0, 1, 2, 3].map(i => [F0 + 2.2 + i * .45, 'pop', [.5, -.2, .1, 0][i], .16, [523, 659, 784, 1047][i]])];
for (let i = 0; i < 22; i++) OLAY.push([B0 + 1.5 + i * .205, 'tak', .2, .05 + i * .004]); for (let i = 0; i < 7; i++) OLAY.push([B0 + 10.6 + i * .2, 'tak', .2, .1]);
for (let i = 0; i < 9; i++) OLAY.push([B0 + 2.1 + i * .45, 'kagit', -.3, .12]); for (let i = 0; i < 16; i++) OLAY.push([B0 + 7.8 + i * .14, 'kagit', -.4 + i * .02, .1]); for (let i = 0; i < 5; i++) OLAY.push([L0 + 4.3 + i * .3, 'pop', -.2 + i * .1, .14, 660 + i * 80]);
for (let i = 0; i < 20; i++) OLAY.push([S0 + 14 + i * .12, 'tik', -.4 + i * .035, .05 + i * .003]);
const ugultu = t => Math.max(arasi(t, Y0 + 5, Y0 + 10.6, 1.2), arasi(t, S0 + .2, S0 + 13.4, 1) * .7);

// ---- her kare
const kutu = document.querySelector('.film'); let dikey = false;
const v = new T.Vector3(), M = new T.Object3D(), eu = new T.Euler(), bolumD = [...document.querySelectorAll('.bolumler button')]; let sonBolum = -1;
function kare(t) {
  // gün: sabah başlar, Sophram'da akşam, finalde gece
  ortam(gec(t, L0 - 1, L0 + 1.5) * .22 + gec(t, S0 - 1, S0 + 1.5) * .4 + gec(t, F0 - .5, F0 + 3) * .38);
  surdur(taksi, .1 + t * .012); vapur.position.set(mix(-34, 40, (t * .008 + .5) % 1), Math.sin(t) * .05, -24); vapur.rotation.set(0, PI / 2, Math.sin(t * .8) * .015);
  marti.forEach(o => { const a = t * .22 + o.f; o.g.position.set(Math.cos(a) * o.q, o.h + Math.sin(t + o.f) * .3, Math.sin(a) * o.q); o.g.rotation.y = PI - a; const k = Math.sin(t * 6 + o.f * 3) * .45; o.kn[0].rotation.z = k; o.kn[1].rotation.z = -k; });
  kopuk.forEach((o, i) => { const k = (t * .16 + i * .5) % 1; o.scale.setScalar(.97 + k * .09); o.material.opacity = Math.sin(k * PI) * .55; });

  // Fatih
  { const y = FY(t), u = fatih.userData; yurut(fatih, y); fatih.visible = FV.some(([a, b]) => t >= a && t < b); fatih.position.y = Math.abs(y.z - 1.6) < .7 && y.x > -11.95 && y.x < -9.55 ? Math.sin((y.x + 11.9) / 2.3 * PI) * .38 : fatih.position.x > .5 && fatih.position.z > 3 ? .1 : 0;
    const cati = t > L0 && t < L0 + 7.9; if (cati) fatih.position.y = 4.5; fatih.scale.setScalar(.8 * Math.max(.001, t < 4 ? pop(t, 2.5) : cati ? pop(t, L0 + .6) * (1 - gec(t, L0 + 7.5, L0 + 7.9)) : 1)); u.kol[1].rotation.x *= .4;
    const is = Math.max(...FI.map(([a, b]) => arasi(t, a, b, .3))); if (is > 0) { u.kol[0].rotation.x = mix(u.kol[0].rotation.x, -1.45 + Math.sin(t * 7) * .55, is); u.kol[0].rotation.z = -.12 - is * .25; u.bas.rotation.x = -.12 * is; } else { u.kol[0].rotation.z = -.12; u.bas.rotation.x = 0; }
    if (t > Y0 + 3.85 && t < Y0 + 4.6) u.kol[0].rotation.x = -1.3 - Math.abs(Math.sin((t - Y0 - 3.85) * 12.5)) * 1.2;
    if (t > F0 + 3) { fatih.rotation.y = .8; u.kol[0].rotation.x = -2.7 + Math.sin(t * 6) * .3; } }
  DERT.forEach((o, i) => { o.goster(pop(t, .35 + i * .3) * (1 - gec(t, 2.5, 2.9))); o.position.y = [4.6, 10.6, 7, 3.6][i] + Math.sin(t * 3 + i) * .18; });
  { const h = HALKA.find(a => t >= a[0] && t < a[0] + .8); halka.visible = !!h; if (h) { const k = ara(t, h[0], h[0] + .8); halka.position.set(h[1], h[2], h[3]); halka.scale.setScalar(h[5] * (.25 + k)); halka.material.color.set(h[4]); halka.material.opacity = 1 - k; halka.lookAt(S.cam.position); } }

  // ---------- Borsa
  { const b = t - B0, s1 = ara(b, 1.4, 6) * 38, s2 = kis(b - 10.6, 0, 1.4), mod = b < 6 ? 0 : b < 9.7 ? 1 : b < 10.6 ? 3 : b < 12 ? 3 : 2;
    saatY.ciz(mod * 10000 + Math.round((mod >= 2 ? (b < 10.6 ? 0 : s2) : s1) * 10)); const sp = pop(b, .8), zp = 1 + Math.sin(ara(b, 6, 6.5) * PI) * .12 + Math.sin(ara(b, 12, 12.6) * PI) * .16 - Math.sin(ara(b, 9.6, 10) * PI) * .1; saat.visible = sp > 0; saat.scale.setScalar(Math.max(.001, sp * zp)); saat.rotation.z = mod === 1 && b < 6.6 ? Math.sin(b * 40) * .04 : 0;
    const ar = arasi(b, 1.9, 6, .4), rp = pop(b, 7.3, .5); raf.visible = rp > 0; raf.scale.set(1, Math.max(.001, rp), 1);
    KG.forEach((p, i) => { const k = gec(t, p.ts, p.ts + .75); v.lerpVectors(p.a, p.b, k); v.y += Math.sin(k * PI) * (1.3 + p.f); eu.set(p.ar.x * (1 - k) + Math.sin(k * PI) * 3, p.ar.y * (1 - k), mix(p.ar.z, PI / 2, k));
      if (p.uc && ar > 0) { const f = (b * .85 + p.f * 3) % 1; v.y += Math.sin(f * PI) * (1.1 + p.f * 1.2) * ar; v.x += Math.sin(f * PI) * (p.f - .5) * 1.6 * ar; v.z += Math.sin(f * PI) * .5 * ar; eu.x += f * 6.28 * ar; eu.z += f * 3 * ar; }
      M.position.copy(v); M.rotation.copy(eu); M.scale.set(1, mix(1, 3.4, k), mix(1, .82, k)); M.updateMatrix(); kagit.setMatrixAt(i, M.matrix); kagit.setColorAt(i, rg.lerpColors(BEYAZ, RENK[p.c], gec(k, .5, 1))); });
    kagit.instanceMatrix.needsUpdate = true; kagit.instanceColor.needsUpdate = true;
    const my = MY(t), mu = memur.userData; yurut(memur, my); if (ar > 0) { mu.kol.forEach((k, i) => k.rotation.x = mix(k.rotation.x, -1.5 + Math.sin(b * 9 + i * 2) * .7, ar)); mu.ic.rotation.x = .35 * ar; } else mu.ic.rotation.x = 0;
    if (b > 6 && b < 7) mu.kol[1].rotation.x = -2.8; if (b > 10.5 && b < 11.2) mu.kol[1].rotation.x = -2.2;
    const bu = musB.userData, sab = arasi(b, 2.6, 6.4, .4), sev = arasi(b, 12, 14.5, .3); musB.position.y = Math.abs(Math.sin(b * 8)) * .14 * sev; bu.bac[0].rotation.x = sab * Math.max(0, Math.sin(b * 9)) * -.35; bu.kol[1].rotation.x = -sab * 1.3; bu.kol[1].rotation.z = .12 - sab * .5; bu.bas.rotation.x = sab * .3; bu.kol[0].rotation.x = -sev * 2.6; if (sev > 0) bu.kol[1].rotation.x = -sev * 2.6;
    // dosya: raftan müşteriye 1,4 saniyede
    const u = gec(b, 10.6, 12), bg = b > 10.45 && b < 14.6; belge.visible = bg; if (bg) { belge.position.set(mix(13.52, 16.75, u), mix(1.6, 1.05, u) + Math.sin(u * PI) * 1.5, mix(-4.2, -2, u)); belge.rotation.set(Math.sin(u * PI) * .6, .5 + (1 - u) * 5, 0); belge.scale.setScalar(Math.max(.001, pop(b, 10.45, .3) * (1 - gec(b, 14.2, 14.6)))); if (u >= 1) { belge.position.y += musB.position.y + .35 * sev; } }
    bl(BB.sor, b, .8, 2.7, 2.6); bl(BB.hala, b, 3.9, 5.8, 1.9); bl(BB.buldum, b, 6, 7.1, 2.3); bl(BB.sor2, b, 10.1, 11.2, 2.6); bl(BB.iste, b, 10.9, 12, 1.8); bl(BB.oh, b, 12.2, 14, 2.3); }

  // ---------- Sayda
  { const y = t - Y0, gor = (y > -1 ? 1 : 0) * (1 - gec(t, L0 - .7, L0 + .1) + gec(t, F0 + .8, F0 + 1.8)); let n = 0;
    CK.forEach((p, i) => { const k = pop(t, p.gir, .4); let s = ((p.f + t * p.h / p.r.L) % 1) * p.r.L, j = 1; if (k > 0) n++; while (s > p.r.u[j]) j++; const a = p.r.n[j - 1], c = p.r.n[j], q = (s - p.r.u[j - 1]) / (p.r.u[j] - p.r.u[j - 1]), uc = Math.min(1, s * 2, (p.r.L - s) * 2.5);
      M.position.set(mix(a[0], c[0], q) + p.ox * uc, .04 + Math.abs(Math.sin(t * 8 + i)) * .05, mix(a[1], c[1], q) + p.oz * uc); M.rotation.set(0, 0, 0); M.scale.setScalar(Math.max(.0001, k * Math.min(1, uc * 1.5) * gor)); M.updateMatrix(); cGov.setMatrixAt(i, M.matrix); cBas.setMatrixAt(i, M.matrix); });
    cGov.instanceMatrix.needsUpdate = cBas.instanceMatrix.needsUpdate = true;
    sayac.ciz(y < 4.9 ? 33 : Math.min(453, n)); sayac.goster(pop(y, .9) * (1 - gec(t, L0 - .6, L0 - .1)) * (1 + Math.sin(ara(y, 8.5, 9.1) * PI) * .15), mix(4.2, 6.4, gec(y, 5.4, 7)));
    OKLAR.forEach(([g, a]) => { const k = pop(t, a, .5) * Math.min(1, gor); g.visible = k > .01; g.scale.setScalar(Math.max(.001, k)); }); }

  // ---------- Leyla Pektaş
  { const l = t - L0, sp = pop(l, 2, .5); sandik.visible = sp > 0; sandik.scale.setScalar(Math.max(.001, sp * 1.5)); kapak.rotation.x = mix(-1.9, 0, gec(l, 3.6, 3.9));
    ESKI.forEach((o, i) => { const a = 4.5 + i * .25, k = gec(l, a, a + .25); o.position.set(VX(i), .44, VZ); o.scale.setScalar(Math.max(.001, 1 - k)); o.rotation.y = k * 6; o.visible = k < 1;
      const n = YENI[i], q = pop(l, a + .15, .45); n.visible = q > 0; n.position.set(VX(i), .44, VZ); n.scale.setScalar(Math.max(.001, q)); n.rotation.y = (1 - Math.min(1, q)) * 4; });
    // önce kopyası sandığa, sonra eskisi iner yenisi çıkar
    const u = gec(l, 2.6, 3.5); sK.visible = u > 0 && u < 1; sK.position.set(mix(CS[0], SAN[0], u), mix(CS[1], SAN[1] + .5, u) + Math.sin(u * PI) * 2.4, mix(CS[2], SAN[2], u)); sK.scale.setScalar(mix(1, .3, u)); sK.rotation.z = -u * 6.28;
    const in2 = gec(l, 4.4, 4.9), ck = pop(l, 4.8, .6); sE.visible = in2 < 1; sE.scale.set(1 - in2 * .2, Math.max(.001, 1 - in2), 1 - in2 * .2); sE.rotation.y = in2 * 5; sY.visible = ck > 0; sY.scale.setScalar(Math.max(.001, ck)); sY.rotation.y = (1 - Math.min(1, ck)) * 5 + Math.sin(t * .8) * .1;
    acik.goster(pop(l, .6) * (1 - gec(l, 7.6, 8.2)) * (1 + Math.sin(t * 4) * .04));
    LY.forEach((f, i) => { const g = musL[i + 1], y = f(t); yurut(g, y); g.position.y = .1; const ic = i ? l > 4.4 : l > 2.05 && l < 5.55; g.visible = l > -1 && l < 9 && !ic; }); torba.visible = l > 5; if (torba.visible) musL[1].userData.kol[0].rotation.x *= .3;
    musL[0].visible = l > -1.5 && l < 9; musL[0].userData.bas.rotation.y = Math.sin(t * 1.3) * .35; }

  // ---------- Sophram
  { const s = t - S0, ilk = s < 6.9, a0 = ilk ? 2.2 : 7.4, hy = 1.6;   // a0: garsonların ekrana bastığı an
    garson.forEach((g, i) => { yurut(g, GY[i](t)); const u = g.userData, bas = arasi(s, a0 - .5, a0 + 1.2, .25), tas = i === 1 && s > 10.7 && s < 12; u.kol[1].rotation.x = mix(u.kol[1].rotation.x, -1.15, Math.max(bas, arasi(s, 1.6, 3.2, .3))); u.kol[0].rotation.x = mix(u.kol[0].rotation.x, -1.5 + Math.max(0, Math.sin((s - a0) * 16)) * .3, bas); u.tablet.visible = !tas && s > -2 && s < 9.9; if (tas) u.kol.forEach(k => k.rotation.x = -1.2); if (i === 0 && s > 9.3) u.bas.rotation.y = .5; });
    // kart yalnız sonucu gösterir: önce "Eksik", tepsi yoldayken kaybolur, sonra "Tamam"
    kart.ciz(s < 9 ? 1 : 2); kart.goster(Math.max(pop(s, 4.15) * (1 - gec(s, 6.7, 7)), pop(s, 9.5)) * (1 - gec(s, 12.9, 13.3)) * (1 + Math.sin(ara(s, 9.5, 10) * PI) * .14)); kart.position.x = M5.x + (s > 4.2 && s < 4.8 ? Math.sin(s * 50) * .05 : 0);
    const hedef = [M5.x, hy, M5.z - .75], orta = [M5.x, 1.5, 5.25];
    fis.forEach((f, i) => { const gx = garson[i].position.x, b0 = [gx, 1.72, 5.05]; let k, p, sc2 = pop(s, a0, .35), don = 0;
      if (ilk) { k = gec(s, 2.8, 3.7); p = [mix(b0[0], hedef[0] + (i ? .12 : -.12), k), mix(b0[1], hedef[1], k) + Math.sin(k * PI) * .5, mix(b0[2], hedef[2], k)]; if (s > 3.7) { if (i) { const q = ara(s, 3.7, 4.5); p = [hedef[0] + q * 1.6, hedef[1] + Math.sin(q * PI) * .7 - q * .6, hedef[2] + q * .6]; don = q * 9; sc2 = 1 - gec(s, 3.9, 4.4); } else sc2 = 1 - gec(s, 3.7, 3.9); } if (s > 5) sc2 = 0; }
      else { const tx = (i ? .52 : -.52), k1 = gec(s, 7.9, 8.4), k2 = gec(s, 8.9, 9.5); p = [mix(mix(b0[0], orta[0] + tx, k1), hedef[0] + tx * .4, k2), mix(mix(b0[1], orta[1] + .6, k1) + Math.sin(k1 * PI) * .35, hedef[1], k2), mix(mix(b0[2], orta[2], k1), hedef[2], k2)]; sc2 *= 1 - gec(s, 9.3, 9.55); }
      f.visible = sc2 > .01 && s < 10; f.position.set(...p); f.rotation.set(0, FA, don); f.scale.setScalar(Math.max(.001, sc2 * 1.4)); });
    { const k = pop(s, 7.75, .4) * (1 - gec(s, 9.3, 9.55)), k2 = gec(s, 8.9, 9.5); tepsi.visible = k > .01; tepsi.position.set(mix(orta[0], hedef[0], k2), mix(orta[1], hedef[1] - .44, k2), mix(orta[2], hedef[2], k2)); tepsi.scale.setScalar(Math.max(.001, k * mix(1.4, .45, k2))); }
    puf(t, S0 + 3.72, hedef[0] + .9, hedef[1] + .1, hedef[2] + .3);
    const g1 = garson[1], ta = s > 10.7 && s < 12.05; servis.visible = ta; if (ta) { servis.position.set(g1.position.x + Math.sin(g1.rotation.y) * .32, .98, g1.position.z + Math.cos(g1.rotation.y) * .32); servis.rotation.y = g1.rotation.y; }
    MT.forEach((o, i) => { const k = pop(s, 12 + i * .12, .4); o.visible = k > 0; o.scale.setScalar(Math.max(.001, k)); });
    M5.m.color.set('#f5ead6').lerp(Rk(sari), arasi(s, 3.7, 12, .4) * .8).lerp(Rk('#6cc295'), gec(s, 12, 12.5));
    const bek = arasi(s, 4, 6.9, .4), key = gec(s, 12.2, 12.8);
    musS.forEach((m, i) => { const u = m.userData; u.bas.rotation.y = Math.sin(t * .9 + i * 2) * .3; u.kol[1].rotation.x = -.75 - (i === 1 ? bek * (1.5 + Math.sin(t * 10) * .35) : 0) - (i > 1 || key ? (i > 1 ? 1 : key) * (.3 + Math.max(0, Math.sin(t * 2.6 + i * 2)) * .7) : 0); if (i === 0) u.bas.rotation.y = mix(u.bas.rotation.y, 0, bek); });
    bl(SB.nerede, s, 4.2, 6.7, 2.7); bl(SB.afiyet, s, 12.1, 13.3, 2.1);
    // kontrol panosu
    const pp = pop(s, 13.4, .6) * (1 - gec(t, F0 + .5, F0 + 1.5)), ilerle = ara(s, 14, 16.4); pan2.visible = pp > .01; pan2.scale.set(1, Math.max(.001, pp), 1); let n = 0;
    if (pan2.visible) { NS.forEach((e, i) => { const k = ara(ilerle, e, e + .03); if (k >= 1) n++; nokta.setColorAt(i, k <= 0 ? GRI : k < 1 ? AK : YSL); }); nokta.instanceColor.needsUpdate = true; }
    kontrol.ciz(ilerle >= 1 ? TN : n); kontrol.goster(pop(s, 13.8) * (1 - gec(t, F0, F0 + .8)) * (1 + Math.sin(ara(s, 16.4, 17) * PI) * .14)); }

  // ---------- final
  SONUC.forEach((o, i) => o.goster(pop(t, F0 + 2.2 + i * .45, .5), dikey ? 13 : 9));
  kutu.classList.toggle('cagri', t > F0 + 5.4);   // "Bana yaz" son yazıyla birlikte görünür
  if (t > F0 - 1) saat.visible = false;
  const bi = BOLUM.findLastIndex(b => t >= b[0]); if (bi !== sonBolum) { sonBolum = bi; bolumD.forEach((d, i) => d.setAttribute('aria-current', i === bi)); }
}

// ---- bölüm düğmeleri, dikey ekran, ?t=
{ const k = document.querySelector('.bolumler'); BOLUM.forEach(([t, ad]) => { const d = document.createElement('button'); d.type = 'button'; d.textContent = ad; d.style.setProperty('--x', t / SURE * 100 + '%'); d.onclick = () => { document.querySelector('.film').classList.remove('bitti'); window.FILM?.git(t + .01); }; k.append(d); }); bolumD.push(...k.children); }
const dar = () => { const d = dikey = kutu.clientWidth / kutu.clientHeight < 1; KAM.forEach((k, i) => k[4] = KU[i] * (d ? k[7] ?? .6 : 1)); }; dar(); new ResizeObserver(dar).observe(kutu);
oynat(S, { sure: SURE, kamera: KAM, yazilar: YAZI, kare, ses: sesli(document.querySelector('#ses'), OLAY, ugultu, SURE) }).then(() => { const q = new URLSearchParams(location.search).get('t'); if (q !== null) window.FILM.git(Math.min(SURE, Math.max(0, +q || 0))); });
