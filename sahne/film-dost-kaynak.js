// "Işığı hiç sönmeyen dükkân": Dost'un filmi, 100 sn, kesmesiz. 2003 akşamı eski tabela yanar, boş dükkâna tek bilgisayar kurulur, salon elden ele büyür; 2017 turnuvası, boş dükkânda bir gece, 2026'da yeni tabela, üst katta yazılım, sonunda bütün mahalle.
// Kişiler ve pozları film-dost-kisiler.js'te, mahalle film-dost-mahalle.js'te.
// Dost ve CyfTech binaları sahne/mahalle-kaynak.js'ten, gökyüzü ve oynatıcı sahne/film-leyla-kaynak.js'ten uyarlandı. Derleme: sh sahne/derle.sh
import { T, rastgele, kis, ara, mix, yum, gec, geri, std, ekle as oekle, grup as ogrup, sekil, blok, kup, sil, kure, doku, birlestir, kur, yz } from './ortak.js';
import { sesli } from './film-dost-ses.js';
import { roller, kisi, otur, bak, uzat, sal, kavra, yuzu, basi, kulaklik, adimla, AILE, SAP } from './film-dost-kisiler.js';
import { mahalleKur } from './film-dost-mahalle.js';

await Promise.all(['900 40px Archivo', '700 40px Dm', '700 40px Fr', 'italic 600 40px Fr'].map(f => document.fonts.load(f, 'DOST2003ğş'))).catch(() => {});   // dokular ilk çizimde doğru yazı tipini bulsun
const S = kur(), { sc, r, cam } = S, R = rastgele(11), PI = Math.PI, V3 = (x, y, z) => new T.Vector3(x, y, z), Rk = c => new T.Color(c);
cam.near = .08; cam.far = 900; sc.background = null;
const D = ogrup(sc);   // kımıldamayan her şey; sonunda tek parçada birleşir
const ekle = (g, m, p = D, x = 0, y = 0, z = 0) => oekle(g, m, p, x, y, z), grup = (p = D, x = 0, y = 0, z = 0) => ogrup(p, x, y, z);
const cokgen = n => new T.Shape(n.map(a => new T.Vector2(a[0], a[1])));
const duz = (s, c, y, o, p = D) => { const m = ekle(new T.ShapeGeometry(s, 24), new T.MeshStandardMaterial({ color: c, roughness: .82, ...o }), p, 0, y, 0); m.rotation.x = -PI / 2; m.castShadow = false; return m; };
const K3 = (p, x0, x1, y0, y1, z0, z1, c) => kup(p, Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0), c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
const golgesiz = o => { o.traverse(m => m.castShadow = false); return o; };
const lacivert = '#1b2238', sari = '#F2A900', krem = '#f6e9d0', turuncu = '#d8652c';

// ================= SAATLER =================
const Z = { yan: 2.1, zipla: 4.2, yuru: 6.3, kapi: 6.9, tirman: 13.9, ac: 16.9, oyna: 23, kazan: 25.2, kol: 25.9, son: 52.7, kupa: 54.8, yan2: 74.7, oda: 81.2, tus: 86.4, sop: 90.4 }, DN = [29, 34.7, 40.6, 48.2, 57.7, 67.55, 72.2], donem = t => { let i = 0; while (i < DN.length && t >= DN[i]) i++; return i; };   // DN: dönemlerin değiştiği anlar
const saatAk = t => t < DN[0] ? 22 + .02 * t : t < DN[1] ? 17.4 : t < DN[2] ? 21.6 : t < DN[3] ? 11 : t < DN[4] ? 19.5 : t < DN[5] ? (t < 64.6 ? 25 : mix(28.4, 31.4, ara(t, 64.6, DN[5]))) : t < 86.3 ? mix(mix(31.4, 32.6, ara(t, DN[5], 70.6)), 46, gec(t, 70.6, 74.2)) : mix(46, 46.7, gec(t, 86.3, 90.3));   // 24'ten büyükse ertesi gün: gece sabaha, tabela takılırken gün akşama döner
// İki saat var. Sahne saati: aşağıdaki bütün hareketler. Film saati: izleyicinin gördüğü süre (çubuk, ses, altyazı). UZAT'taki aralıklarda film saati yumuşakça ağırlaşır: [sahnede baş, son, eklenen saniye]
const UZAT = [[0, 2.05, 2.8], [71.1, 73.5, 1.9]], filmde = s => UZAT.reduce((t, [a, b, e]) => t + e * gec(s, a, b), s), sahnede = t => { let a = Math.max(0, t - 5), b = t; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (filmde(m) < t) a = m; else b = m; } return (a + b) / 2; };
const SON = 95.2, SURE = +filmde(SON).toFixed(2);
// Anlatım: [filmdeki saniye, bölüm, cümle]. Tabela yanarken (4,9-5,7 ve 79,4-80,2) ve kupa sevincinde (55,5-60) konuşma yok.
const ANLATIM = [
  [1.9, 'kapı', 'Ben üç yaşındaydım.'], [3.5, 'kapı', 'Babamın elini tutuyordum.'], [5.95, 'kapı', 'O akşam bir tabela yandı.'],
  [17, 'tek bilgisayar', 'Koca dükkânda tek bir bilgisayar vardı.'], [20.8, 'tek bilgisayar', 'Bize yetiyordu.'],
  [34.1, 'çoğalma', 'Sonra bir tane daha geldi.'], [36.9, 'çoğalma', 'Sonra bir tane daha.'], [39.6, 'çoğalma', 'Her yeni masayla dükkân biraz daha büyüdü.'],
  [43.8, 'masalar', 'Masalar değişti, ekranlar değişti.'], [47.4, 'masalar', 'Ben de o masaların arasında büyüdüm.'],
  [53.1, 'turnuva', 'Bir gün baktık, salona sığmıyoruz.'],
  [63.2, 'gece', 'Üniversiteye hazırlanıyordum.'], [65.2, 'gece', 'Kod yazmaya o günlerde merak saldım.'], [67.9, 'gece', 'Bir daha da bırakmadım.'],
  [71, 'yeni tabela', 'Yıllar sonra yine aynı kapının önündeydik.'], [74.2, 'yeni tabela', 'Bu kez tabelayı birlikte astık.'],
  [83.8, 'kapanış', 'Aşağıda hâlâ oyun oynanıyor.'], [88, 'kapanış', 'Yukarıda ben kod yazıyorum.'], [97.7, 'kapanış', 'Ve o ışık, hâlâ yanıyor.']];
// cümlelerin ses dosyasındaki yerleri: [baş, son]. İki okunuş var; ?okunus=2 ikincisini çalar
const OKUNUS = {
  1: [[0, 1.14], [1.57, 2.71], [3.2, 4.49], [4.96, 7.1], [7.42, 8.11], [8.56, 9.79], [10.11, 11.13], [11.58, 14.07], [14.47, 16.7], [17.1, 18.74], [19.21, 21.07], [21.47, 22.62], [23.02, 24.84], [25.17, 26.12], [26.58, 28.81], [29.19, 30.7], [31.12, 32.69], [33.02, 34.31], [34.68, 36.48]],
  2: [[0, 1.16], [1.54, 2.81], [3.26, 4.58], [5, 7.11], [7.38, 8.17], [8.58, 10.03], [10.37, 11.53], [11.94, 14.46], [14.83, 17.29], [17.6, 19.44], [19.85, 21.78], [22.19, 23.51], [23.85, 25.8], [26.1, 27.05], [27.45, 29.96], [30.27, 31.97], [32.35, 34.06], [34.32, 35.83], [36.23, 38.21]] };
const yanar = (t, a) => t < a ? 0 : t < a + .64 ? [.45, .06, .7, .2][(t - a) / .16 | 0] : mix(.2, 1, gec(t, a + .64, a + .78)), guc = t => t < DN[4] ? yanar(t, Z.yan) * mix(1, .12, gec(t, 56.7, 57.6)) : t < DN[5] ? .12 * (1 - gec(t, 64.75, 64.9)) : t < DN[6] ? .5 * (1 - gec(t, 70.9, 71.9)) : yanar(t, Z.yan2);   // dükkânın ışığı: iki kısa titreme, sonra tam. 2026'da aynısı bir daha
const tepe = k => Math.sin(kis(k) * PI), aciya = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

// ================= ADA VE KOMŞU =================
const DX = 3, DZ = -14.8, isikli = [];   // isikli: [malzeme, gündüz, gece]
const deniz = duz(cokgen([[-400, -400], [400, -400], [400, 400], [-400, 400]]), '#12696f', -.95, { roughness: .5 }, sc), sig = duz(sekil(14.4, 9.4, 3.4), '#2a8f8e', -.925, { roughness: .6 }, sc); sig.position.set(.45, -.925, DZ);
const KIYI = ogrup(sc); blok(KIYI, 20.6, .5, 8, '#c9a877', 0, -1, -6.3, 2); blok(KIYI, 20, .62, 7.4, '#eadfc9', 0, -.62, -6.3, 1.8);   // karşı kıyı; mahalle görününce onunki gelir
blok(D, 12, .5, 6.3, '#c9a877', .45, -1, DZ, 2.1); blok(D, 11.6, .62, 5.9, '#d8d3c6', .45, -.62, DZ, 2);
for (let i = 0; i < 6; i++) blok(D, 10.4 - (i > 3 ? 1 : 0), .012, .03, '#c4beae', .45, -.004, -12.2 - i * .32, .012);   // kaldırım çizgileri
for (let i = 0; i < 9; i++) blok(D, 1.2, .09, .28, i % 2 ? '#cfd3da' : '#bfc4cd', -.1, -.04, mix(-11.95, -9.6, i / 8), .03);
[-.58, .58].forEach(x => { kup(D, .04, .04, 2.6, '#2b3148', -.1 + x, .5, -10.8); [-11.9, -11.15, -10.4, -9.7].forEach(z => sil(D, .03, .03, .5, '#2b3148', -.1 + x, 0, z, 8)); });
// komşu: CyfTech'in binası, bu yıllarda tabelasız. Pencereleri altı küme; her küme ayrı saatte söner
const komsuCam = Array.from({ length: 6 }, (_, i) => { const m = new T.MeshStandardMaterial({ color: '#5f8fa3', roughness: .18, envMapIntensity: 1.3, emissive: ['#ffb757', '#ffc873', '#f7a94a'][i % 3], emissiveIntensity: 0 }); return { m, on: 18.6 + i * .25, off: 21.5 + [0, 1.2, .5, 2, 1.6, 2.4][i] }; });
{
  const g = grup(D, -2.65, 0, DZ), ko = '#262f47', c = () => komsuCam[R() * 6 | 0].m;
  blok(g, 3.9, .16, 3.9, '#e9e6dc', 0, 0, -.3, .1); blok(g, 3.4, 5, 3.4, ko, 0, .12, -.3, .1); blok(g, 3.6, .16, 3.6, '#e9e6dc', 0, 5.1, -.3, .1);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) { if (k === 0 && i === 1) continue; kup(g, .72, .95, .06, c(), -1.17 + i * .78, .78 + k * 1.16, 1.41).castShadow = false; }
  kup(g, .78, 1.2, .08, komsuCam[3].m, -.39, .72, 1.42); blok(g, 1.3, .08, .6, '#38bdf8', -.39, 1.42, 1.65, .03);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) kup(g, .06, .95, .72, c(), 1.71, .78 + k * 1.16, -1.47 + i * .78).castShadow = false;
  blok(g, .9, .5, .9, '#b9bec9', -.8, 5.26, -1.2, .06);
}

const CYFT = ogrup(sc, -2.65, 0, DZ); { const ko = '#151b2c', mv = '#38bdf8', tb = doku(600, 156, (x, w, h) => { x.fillStyle = ko; x.fillRect(0, 0, w, h); const f = `700 ${h * .74}px Dm`; x.font = f; const n = x.measureText('cyftech').width, a = (w - n) / 2; yz(x, 'cyf', a, h * .7, f, '#fff', 'left'); yz(x, 'tech', a + x.measureText('cyf').width, h * .7, f, mv, 'left'); }), m = new T.MeshStandardMaterial({ map: tb, emissive: '#fff', emissiveMap: tb, roughness: .7 }); isikli.push([m, .04, 1]); [-1, 1].forEach(x => sil(CYFT, .05, .05, .5, '#8d93a3', x, 5.2, 1.1)); blok(CYFT, 3.2, .95, .16, ko, 0, 5.55, 1.1, .06); oekle(new T.PlaneGeometry(3, .78), m, CYFT, 0, 6.02, 1.2).castShadow = false; birlestir(CYFT); }   // yalnız 2026'da

// ---- karşı yaka: yeşil tepeye dizili evler. Pencereleri akşam yanar, gece tek tek söner
const TEPE = [[-13, -44, 25, 13.5, 17], [13, -47, 24, 11, 18], [-36, -52, 26, 17, 18], [40, -54, 28, 15, 20], [0, -66, 60, 17, 14]];
const tepeY = (x, z) => TEPE.reduce((m, [a, c, w, h, d]) => { const k = 1 - ((x - a) / w) ** 2 - ((z - c) / d) ** 2; return k > 0 ? Math.max(m, -1 + h * Math.sqrt(k)) : m; }, -1);
TEPE.forEach(([x, z, w, h, d], i) => { const m = ekle(new T.SphereGeometry(1, 40, 16, 0, PI * 2, 0, PI / 2), std(['#7fae6d', '#8ab674', '#6f9f68', '#77a56c', '#6b9a6d'][i]), sc, x, -1, z); m.scale.set(w, h, d); m.castShadow = false; });
const yaka = []; {
  const govde = [], cati = [], agac = [], o = new T.Object3D(), ren = ['#f4dcc0', '#f2c6b0', '#e9e2d2', '#f0d08a', '#c9dbe0', '#e8b9a0', '#d9e0c4', '#f7efe0'], cr = ['#c4553a', '#b5623a', '#a94c3c'];
  for (let n = 0; n < 1500 && govde.length < 64; n++) {
    const x = mix(-46, 46, R()), z = mix(-56, -28, R()), y = tepeY(x, z); if (y < -.4 || y > 13.5) continue; const w = mix(2, 3, R()), h = mix(1.9, 3.4, R()); if (govde.some(e => Math.abs(e.x - x) < 2.9 && Math.abs(e.y - y) < 2.6)) continue;
    const e = { x, y, z, w, h, ry: mix(-.12, .12, R()) - x * .008, c: ren[R() * ren.length | 0], cc: cr[R() * 3 | 0] }; govde.push(e);
    const kat = h > 2.7 ? 2 : 1, off = (y > 7 ? 22.4 : 21.2) + R() * (y > 7 ? 1.4 : 2.4); for (let k = 0; k < kat; k++) for (const s of [-1, 1]) { const px = s * w * .23, pz = 1.02, py = y + (kat > 1 ? .85 + k * 1.15 : h * .55); yaka.push({ x: x + Math.cos(e.ry) * px + Math.sin(e.ry) * pz, y: py, z: z - Math.sin(e.ry) * px + Math.cos(e.ry) * pz, ry: e.ry, on: 18.2 + R() * 1.4, off: Math.min(23.9, off + R() * .5) }); }
  }
  for (let n = 0; n < 900 && agac.length < 150; n++) { const x = mix(-50, 50, R()), z = mix(-58, -27.5, R()), y = tepeY(x, z); if (y < -.6 || govde.some(e => Math.abs(e.x - x) < 1.9 && z > e.z - 1.2 && z < e.z + 5 && Math.abs(e.y - y) < 2.4)) continue; agac.push([x, y, z, mix(.7, 1.35, R())]); }
  const ins = (g, m, l, f) => { const i = new T.InstancedMesh(g, m, l.length), c = new T.Color(); l.forEach((e, n) => { o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); const k = f(e, n); o.updateMatrix(); i.setMatrixAt(n, o.matrix); if (k) i.setColorAt(n, c.set(k)); }); i.frustumCulled = false; sc.add(i); return i; };
  const duvarM = new T.MeshStandardMaterial({ roughness: .85 }), catiG = new T.ConeGeometry(.74, 1, 4).rotateY(PI / 4).translate(0, .5, 0);
  ins(new T.BoxGeometry(1, 1, 1).translate(0, -.5, 0), duvarM, govde, e => { o.position.set(e.x, e.y + e.h, e.z); o.rotation.y = e.ry; o.scale.set(e.w, e.h + 7, 2); return e.c; });
  ins(catiG, new T.MeshStandardMaterial({ roughness: .85, flatShading: true }), govde, e => { o.position.set(e.x, e.y + e.h, e.z); o.rotation.y = e.ry; o.scale.set(e.w * 1.12, .95, 2.3); return e.cc; });
  ins(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ roughness: .9, flatShading: true }), agac, ([x, y, z, s], n) => { o.position.set(x, y + s * .7, z); o.rotation.y = n; o.scale.set(s, s * 1.25, s); return ['#4f9a63', '#5fa35e', '#3f8658', '#79ad5c'][n % 4]; });
  yaka.mesh = ins(new T.PlaneGeometry(.62, .72), new T.MeshBasicMaterial({ fog: false }), yaka, e => { o.position.set(e.x, e.y, e.z); o.rotation.y = e.ry; return '#5f7f8f'; });
}

const dostM = [], duvarM = new T.MeshStandardMaterial({ color: '#cfd3ea', emissive: '#ffc58a', emissiveIntensity: 0, roughness: .92 }), tavanM = new T.MeshStandardMaterial({ color: '#f6efe6', emissive: '#ffd09a', emissiveIntensity: 0, roughness: .92 }), [lambaM, lambaA] = [0, 1].map(() => new T.MeshBasicMaterial({ color: '#fff3d2', toneMapped: false }));   // dostM: [malzeme, tabela sönükken, yanarken]
// ================= DOST =================
// Dış ölçüler mahalledekiyle aynı, alt katı biraz yüksek; içi aşağıdaki SALON. Ön yüz yerelde z = 1.15; vitrinler x ±(.62..2.2), kapı ortada
const CEPHE26 = ogrup(sc, DX, 0, DZ), TB26 = ogrup(CEPHE26, 0, 2.72, ON + .03), YAN26 = ogrup(CEPHE26), LOGO26 = ogrup(CEPHE26, 1.15, 4.5, -.4), ARKA = new T.MeshBasicMaterial({ color: '#efe6de', toneMapped: false }), ESKI = ogrup(sc, DX, 2.72, DZ + ON + .05), ESKIC = ogrup(sc, DX, 0, DZ), G = grup(D, DX, 0, DZ), ON = 1.15, KAT = 2.6, ZE = .08;
{
  const g = G, hardal = '#e0963a';
  [-1, 1].forEach(s => { K3(g, s * 2.45, s * 2.33, 0, KAT, -2.55, ON, turuncu); K3(g, s * 2.45, s * 2.2, 0, KAT, ON - .16, ON + .001, turuncu); });
  K3(g, -2.4, 2.4, 0, ZE, -2.5, ON - .02, '#b98a62');
  // ön yüz: eski, sade cephe; krem doğrama, hardal sıva
  K3(g, -2.2, 2.2, 2.3, KAT, ON - .14, ON + .04, hardal);
  [-1, 1].forEach(s => {
    K3(g, s * .5, s * 2.2, 0, .32, ON - .14, ON + .04, hardal); K3(g, s * .5, s * .62, .3, 2.3, ON - .14, ON + .04, hardal);
    K3(g, s * .62, s * .68, .32, 2.3, ON - .1, ON + .09, krem); K3(g, s * 2.14, s * 2.2, .32, 2.3, ON - .1, ON + .09, krem); K3(g, s * .62, s * 2.2, 2.24, 2.301, ON - .1, ON + .091, krem); K3(g, s * .58, s * 2.24, .28, .36, ON - .1, ON + .15, krem);
    K3(g, s * .42, s * .5, 0, 1.76, ON - .12, ON + .1, krem);
  });
  K3(g, -.5, .5, 1.7, 1.78, ON - .12, ON + .101, krem); blok(g, 1.1, .07, .4, '#e9e0cc', 0, 0, ON + .22, .03);
  // üst kat ve çatı: mahalledeki bina. Üst katın camları karanlık; 6. sahnede ortadaki yanar, kamera içinden geçer
  [-1, 1].forEach(s => K3(g, s * 2.45, s * 2.33, KAT, 4.35, -2.55, ON, turuncu)); K3(g, -2.45, 2.45, KAT, 4.35, -2.55, -2.43, turuncu); K3(g, -2.34, 2.34, 4.3, 4.35, -2.5, ON - .01, turuncu); { const k = cokgen([[-2.45, KAT], [2.45, KAT], [2.45, 4.35], [-2.45, 4.35]]), d = new T.Path(); d.moveTo(-.4, 3.69); d.lineTo(-.4, 4.19); d.lineTo(.4, 4.19); d.lineTo(.4, 3.69); k.holes.push(d); ekle(new T.ExtrudeGeometry(k, { depth: .14, bevelEnabled: false }), std(turuncu), g, 0, 0, ON - .139); } blok(g, 5.1, .18, 3.9, krem, 0, 4.35, -.7, .14); blok(g, 5, .14, 3.8, krem, 0, KAT - .04, -.7, .14);
  const camU = new T.MeshStandardMaterial({ color: '#4d6b7d', roughness: .16, envMapIntensity: 1.5 }), pen = (w, h, x, y, z, yan) => { const p = grup(g, x, y, z); p.rotation.y = yan ? PI / 2 : 0; kup(p, w + .16, h + .16, .1, '#fff6e6'); kup(p, w, h, .13, camU).castShadow = false; kup(p, .05, h, .16, '#fff6e6'); blok(p, w + .3, .08, .22, '#fff6e6', 0, -h / 2 - .14, .06, .03); };
  [-1.6, 1.6].forEach(x => pen(.8, .5, x, 3.94, ON - .02)); [-1, 1].forEach(s => { K3(g, s * .4, s * .48, 3.61, 4.27, ON - .15, ON + .05, '#fff6e6'); K3(g, -.48, .48, 3.94 + s * .25, 3.94 + s * .33, ON - .15, ON + .05, '#fff6e6'); }); blok(g, 1.1, .08, .22, '#fff6e6', 0, 3.55, ON + .04, .03); pen(1, .56, 2.45, 3.6, 0, 1); pen(1, .56, 2.45, 3.6, -1.7, 1);
  const tabela = (x, w, h) => {
    x.fillStyle = lacivert; x.fillRect(0, 0, w, h); x.strokeStyle = sari; x.lineWidth = 8; x.strokeRect(8, 8, w - 16, h - 16);
    const s = h * .52, X = w * .5 - h * 1.75, Y = h * .24; x.fillStyle = '#fff'; x.fillRect(X, Y, s * .36, s * .36); x.fillRect(X, Y + s * .64, s * .36, s * .36);
    x.lineWidth = s * .28; x.beginPath(); x.moveTo(X + s * .6, Y); x.lineTo(X + s * 1.08, Y + s / 2); x.lineTo(X + s * .6, Y + s); x.stroke();
    yz(x, 'DOST', w * .5 + h * .45, h * .74, `900 ${h * .66}px Archivo`, '#fff', 'center');
  };
  // bugünkü lacivert tabela, yan ışıklar ve çatıdaki amblem 2026'da geldi: ayrı grupta, 5. sahneye kadar kapalı
  { blok(TB26, 4.5, .78, .16, lacivert, 0, 0, 0, .05); const tk = doku(1308, 198, tabela), tm = new T.MeshStandardMaterial({ map: tk, roughness: .7, emissive: '#fff', emissiveMap: tk }); dostM.push([tm, .03, 1.2]);
  ekle(new T.PlaneGeometry(4.36, .66), tm, TB26, 0, .39, .085).castShadow = false;
  const yan = new T.MeshStandardMaterial({ color: '#2c3350', roughness: .3, emissive: '#7d7bff', emissiveIntensity: 0 }); dostM.push([yan, .02, .9]); kup(YAN26, .1, 1.15, 3, yan, 2.45, 1.35, -.7);
  ['#ff5d6c', '#F2A900', '#48d6a0', '#58a6ff'].forEach((k, i) => { const m = new T.MeshStandardMaterial({ color: k, emissive: k }); dostM.push([m, .03, 1.8]); kup(YAN26, .06, .4, .55, m, 2.52, 1.4, .4 - i * .72); });
  const rz = grup(LOGO26); rz.rotation.y = .42; rz.scale.setScalar(.96); [-.4, .4].forEach(x => sil(rz, .07, .07, .5, '#8d93a3', x));
  const ic = grup(rz, 0, 1.05, 0), b = { depth: .1, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2 }; ekle(new T.ExtrudeGeometry(sekil(1.7, 1.7, .4), { ...b, depth: .22 }), std(lacivert), ic, 0, 0, -.14);
  const kr = new T.MeshStandardMaterial({ color: '#fff7e8', emissive: '#fff7e8' }), sr = new T.MeshStandardMaterial({ color: sari, emissive: sari }); dostM.push([kr, .04, .95], [sr, .04, 1.05]);
  [-.3, .3].forEach(y => ekle(new T.ExtrudeGeometry(sekil(.34, .34, .04), b), kr, ic, -.42, y, .1)); ekle(new T.ExtrudeGeometry(cokgen([[-.14, -.6], [.14, -.6], [.68, 0], [.14, .6], [-.14, .6], [.4, 0]]), b), sr, ic, 0, 0, .1);
  [TB26, YAN26, LOGO26].forEach(g => birlestir(g)); }
  // eski tabela: içten ışıklı beyaz kutu; kapının üstünde koyu küçük saçak, sağ pencerenin altında elle boyanmış yazı (sol alt köşe altyazının yeri)
  const et = doku(1200, 256, (x, w, h) => { x.fillStyle = '#f7f3e8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d9d2c0'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); yz(x, 'DOST', w / 2, 150, '900 142px Archivo', '#d96400', 'center'); yz(x, 'İNTERNET CAFE', w / 2, 222, '700 60px Dm', '#27408f', 'center'); }), em = new T.MeshStandardMaterial({ map: et, roughness: .6, emissive: '#fff', emissiveMap: et }); dostM.push([em, .02, .34]);
  blok(ESKI, 3.1, .7, .16, '#8f949e', 0, 0, 0, .03); ekle(new T.PlaneGeometry(3, .64), em, ESKI, 0, .35, .085).castShadow = false; { const m = ekle(new T.PlaneGeometry(3.08, .69), ARKA, ESKI, 0, .35, -.082); m.rotation.y = PI; m.castShadow = false; } birlestir(ESKI);
  { const c = grup(ESKIC, 0, 2.6, ON); c.rotation.x = .42; K3(c, -.82, .82, -.03, 0, 0, .52, '#3b2620'); K3(c, -.82, .82, -.075, .005, .5, .53, '#2b1b17'); [-.6, .6].forEach(x => { const m = kup(ESKIC, .025, .025, .5, '#4a4d57', x, 2.33, ON + .2); m.rotation.x = -.5; }); }
  [['DOST', 1.35]].forEach(([y, x0]) => { const m = new T.MeshStandardMaterial({ roughness: .95, transparent: true, map: doku(700, 132, (x, w, h) => { [...y].forEach((c, i, l) => { x.save(); x.translate(w / 2 + (i - (l.length - 1) / 2) * (y.length > 5 ? 82 : 150), h * .82 + (i * 37 % 11) - 5); x.rotate(((i * 53) % 9 - 4) * .018); yz(x, c, 0, 0, `900 ${y.length > 5 ? 88 : 104}px Archivo`, '#fff1cf', 'center'); x.restore(); }); }) }); ekle(new T.PlaneGeometry(1.45, .27), m, ESKIC, x0, .145, ON + .046).castShadow = false; }); birlestir(ESKIC);
  blok(g, .9, .5, .7, '#b9bec9', -1.5, 4.5, -1.4, .08); sil(g, .34, .34, .7, '#e9e4d8', -.4, 4.5, -1.8);
}
// vitrin camı ve kapı
const camO = new T.MeshStandardMaterial({ color: '#4d6b7d', roughness: .16, envMapIntensity: 1.2, transparent: true, depthWrite: false }); { const m = kup(sc, .8, .5, .012, camO, DX, 3.94, DZ + ON - .05); m.castShadow = false; m.renderOrder = 3; }
const camS = new T.MeshStandardMaterial({ color: '#dff0f4', roughness: .06, envMapIntensity: 1.2, transparent: true, opacity: .09, depthWrite: false });
[-1.41, 1.41].forEach(x => { const m = kup(sc, 1.46, 1.92, .015, camS, DX + x, 1.29, DZ + ON); m.castShadow = m.receiveShadow = false; m.renderOrder = 3; });
const kahve = '#9c5a30', kapi = ogrup(sc, DX - .42, .06, DZ + ON); { K3(kapi, 0, .07, 0, 1.64, -.03, .03, kahve); K3(kapi, .77, .84, 0, 1.64, -.03, .03, kahve); K3(kapi, 0, .84, 0, .2, -.031, .031, kahve); K3(kapi, 0, .84, 1.57, 1.641, -.031, .031, kahve); K3(kapi, .725, .745, .74, .94, .03, .06, '#fff7e8'); birlestir(kapi); const m = kup(kapi, .72, 1.4, .012, camS, .42, .88, 0); m.castShadow = m.receiveShadow = false; m.renderOrder = 3; }

// ---- yıl levhası: kapının üstünde dört hane; küçük, sade; ilk akşam 2003, tabela değişince 2026
const HW = .285, HH = .43, LV = ogrup(sc, DX, 1.98, DZ + ON + .1); { blok(LV, 1.42, .6, .14, '#b9a07a', 0, -.3, -.08, .05); blok(LV, 1.34, .52, .14, '#efe6d2', 0, -.26, -.065, .04); birlestir(LV); LV.scale.setScalar(.52); }
const haneM = new T.MeshBasicMaterial({ toneMapped: false, map: doku(1280, 430, (x, w, h, d) => { x.fillStyle = '#efe6d2'; x.fillRect(0, 0, w, h); [...(d ? '2026' : '2003')].forEach((c, i) => { const a = i * 320 + 17; x.fillStyle = '#fffaf0'; x.fillRect(a, 0, 286, h / 2 - 5); x.fillStyle = '#f7efdd'; x.fillRect(a, h / 2 + 5, 286, h / 2 - 5); yz(x, c, i * 320 + 160, h * .775, `900 ${h * .74}px Archivo`, '#3b2620', 'center'); x.fillStyle = '#efe6d2'; x.fillRect(a, h / 2 - 5, 286, 10); }); }) });
{ const m = new T.Mesh(new T.PlaneGeometry(HW * 4 + .14, HH), haneM); m.position.z = .083; LV.add(m); }

// ================= SALON =================
// Kapının arkasındaki oda binadan derindir; dışarıdan bakınca fazlası binanın arkasında kalır. Yerelde x ±2.3, z 1.05 .. -5.4; arkada kemerli geçit ve küçük oda.
const S0 = ogrup(sc, DX, 0, DZ), AR = -5.4, AR2 = -7.6, ahsap = '#c9743a', ahsap2 = '#a9552b', KAPLAMA = ogrup(S0), RES = ogrup(S0), SERIT = ogrup(S0); {
  const g = grup(KAPLAMA), ta = KAT - .1; [-1, 1].forEach(s => { K3(g, s * 2.3, s * 2.4, ZE, ta, AR2, ON - .1, duvarM); K3(RES, s * 2.27, s * 2.31, .66, .84, AR, ON - .15, ahsap2); K3(g, s * 2.28, s * 2.31, ZE, .15, AR, ON - .15, '#e9e2d2'); K3(SERIT, s * 2.285, s * 2.31, ZE, .95, AR, ON - .15, '#46557f'); K3(SERIT, s * 2.28, s * 2.31, .95, 1.0, AR, ON - .15, sari); });
  K3(g, -2.4, 2.4, 0, ZE, AR2, -2.45, '#b98a62'); K3(g, -2.33, 2.33, ta, ta + .1, AR2, ON - .1, tavanM); K3(g, -2.3, 2.3, ZE, ta, AR2 - .1, AR2, duvarM);
  for (let i = 0; i < 19; i++) { K3(g, -2.3, 2.3, ZE, ZE + .003, .98 - i * .45, .99 - i * .45, '#9a6b42'); for (let k = 0; k < 4; k++) K3(g, -2 + k * 1.15 + (i % 3) * .3, -1.99 + k * 1.15 + (i % 3) * .3, ZE, ZE + .003, .98 - i * .45, .54 - i * .45, '#a5744a'); }
  // kemerli duvar
  const k = cokgen([[-2.3, ZE], [2.3, ZE], [2.3, ta], [-2.3, ta]]), d = new T.Path(); d.moveTo(-.55, ZE + .001); d.lineTo(.55, ZE + .001); d.lineTo(.55, 1.5); d.absarc(0, 1.5, .55, 0, PI, false); d.lineTo(-.55, ZE + .001); k.holes.push(d); ekle(new T.ExtrudeGeometry(k, { depth: .12, bevelEnabled: false, curveSegments: 20 }), duvarM, g, 0, 0, AR - .12);
  [-1, 1].forEach(s => { K3(RES, s * .58, s * 2.3, .66, .84, AR, AR + .03, ahsap2); K3(g, s * .58, s * 2.3, ZE, .15, AR, AR + .02, '#e9e2d2'); K3(SERIT, s * .58, s * 2.3, ZE, .95, AR, AR + .025, '#46557f'); K3(SERIT, s * .58, s * 2.3, .95, 1.0, AR, AR + .03, sari); });
  // arka odanın perdeli penceresi
  K3(g, -.9, .9, 1.0, 2.1, AR2, AR2 + .03, '#7f8fd0'); [-.95, 0, .9].forEach(x => K3(g, x, x + .05, .95, 2.15, AR2, AR2 + .05, '#fff6e6')); [-1, 1].forEach(s => { for (let i = 0; i < 5; i++) sil(g, .07, .08, 1.5, i % 2 ? '#2b3a6b' : '#34467f', s * (.62 + i * .12), .8, AR2 + .12, 10); }); K3(g, -1.3, 1.3, 2.26, 2.3, AR2 + .06, AR2 + .12, '#7d5638');
  // çerçeveli resimler: gün batımında iskele, kırmızı güneşli koy
  const resim = (x, z, ry, w, h, f) => { const c = grup(RES, x, 1.78, z); c.rotation.y = ry; kup(c, w + .1, h + .1, .03, '#5a2f1c'); kup(c, w + .05, h + .05, .034, '#f8f3e8'); const m = ekle(new T.PlaneGeometry(w - .04, h - .04), new T.MeshStandardMaterial({ map: doku(360, Math.round(360 * h / w), f), roughness: .7 }), c, 0, 0, .019); m.castShadow = false; };
  const iskele = (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#f0a868'); q.addColorStop(.45, '#f7d9b0'); q.addColorStop(.5, '#a9b4c4'); q.addColorStop(1, '#e8dccb'); x.fillStyle = q; x.fillRect(0, 0, w, h); x.fillStyle = '#7a6f86'; x.beginPath(); x.moveTo(0, h * .46); x.lineTo(w * .3, h * .3); x.lineTo(w * .55, h * .46); x.lineTo(w * .85, h * .2); x.lineTo(w, h * .46); x.fill(); x.fillStyle = '#6b4a35'; x.beginPath(); x.moveTo(w * .47, h * .52); x.lineTo(w * .53, h * .52); x.lineTo(w * .64, h); x.lineTo(w * .36, h); x.fill(); };
  const koy = (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#8fa3c0'); q.addColorStop(1, '#3f4f70'); x.fillStyle = q; x.fillRect(0, 0, w, h); x.fillStyle = '#e8806a'; x.beginPath(); x.arc(w * .4, h * .34, h * .13, 0, 7); x.fill(); x.fillStyle = '#26304a'; x.beginPath(); x.moveTo(0, h * .7); x.lineTo(w * .4, h * .55); x.lineTo(w, h * .68); x.lineTo(w, h); x.lineTo(0, h); x.fill(); };
  resim(-1.45, AR + .02, 0, .8, .54, koy); resim(-2.285, -1.6, PI / 2, .95, .62, iskele); resim(2.285, -2.4, -PI / 2, .95, .62, koy); resim(1.45, AR + .02, 0, .8, .54, iskele); resim(-2.285, -4.1, PI / 2, .8, .54, koy);
  [.1, -1.9, -3.9, -6.4].forEach(z => { blok(g, 1.3, .05, .24, '#e9dfc8', 0, ta - .055, z, .03); K3(g, -.6, .6, ta - .065, ta - .05, z - .09, z + .09, z > 0 ? lambaM : lambaA); });
  [KAPLAMA, RES, SERIT].forEach(k => birlestir(k));
}
// ---- oyunlar: uydurma, markasız. Yandaki ekranlar yana kayar; kazanılan oyun saniyeye göre çizilir
const oyun = f => { const t = doku(512, 192, f); t.wrapS = T.RepeatWrapping; return t; };
const OYUN = [
  oyun((x, w, h) => { x.fillStyle = '#7cc7f2'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; [[40, 30], [230, 50], [400, 26]].forEach(([a, b]) => { x.fillRect(a, b, 56, 14); x.fillRect(a + 14, b - 12, 28, 12); }); x.fillStyle = '#3f9b4f'; x.fillRect(0, 140, w, 52); x.fillStyle = '#8a5a34'; x.fillRect(0, 160, w, 32); [[90, 100], [300, 84]].forEach(([a, b]) => { x.fillStyle = '#d9694a'; x.fillRect(a, b, 72, 18); }); x.fillStyle = '#e2304a'; x.fillRect(214, 108, 24, 32); }),
  oyun((x, w, h) => { x.fillStyle = '#4f9a55'; x.fillRect(0, 0, w, h); x.fillStyle = '#4a4f5c'; x.fillRect(0, 60, w, 80); x.fillStyle = '#fff'; for (let i = 0; i < 8; i++) x.fillRect(i * 64, 97, 34, 6); [['#e2304a', 110, 68], ['#F2A900', 330, 108]].forEach(([c, a, b]) => { x.fillStyle = c; x.fillRect(a, b, 48, 24); x.fillStyle = '#1c2030'; x.fillRect(a + 14, b + 4, 16, 16); }); x.fillStyle = '#2f7a3f'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(i * 60 + 20, i % 2 ? 28 : 168, 17, 0, 7); x.fill(); } })];
const oyunM = OYUN.map(map => new T.MeshBasicMaterial({ map, toneMapped: false }));
// d: 1/30 saniye. Karakter koşar, çukurun üstünden atlar, bayrağa varır; sonra ekran altına döner, yıldız büyür
const yildizCiz = (x, a, b, r, c) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r, k = i * PI / 5 - PI / 2; x.lineTo(a + Math.cos(k) * q, b + Math.sin(k) * q); } x.fill(); };
const adamCiz = (x, a, b, f, kol, s = 1) => { x.save(); x.translate(a, b); x.scale(s, s); x.fillStyle = '#2b3148'; const k = Math.sin(f) * 9; x.fillRect(-9 + k, -14, 8, 14); x.fillRect(1 - k, -14, 8, 14); x.fillStyle = '#e2304a'; x.fillRect(-12, -38, 24, 26); if (kol) { x.fillRect(-20, -58, 7, 26); x.fillRect(13, -58, 7, 26); } else x.fillRect(4, -32, 16, 7); x.fillStyle = '#fbe0c0'; x.fillRect(-10, -58, 21, 20); x.fillStyle = '#2b3148'; x.fillRect(4, -52, 4, 6); x.fillStyle = '#fff'; x.fillRect(-13, -64, 27, 8); x.restore(); };
const YER = 192, CUKUR = 690, BAYRAK = 960, OHIZ = 185, kos = t => t < DN[0] ? BAYRAK - Math.max(0, Z.kazan - Math.max(t, Z.oyna)) * OHIZ : -1200 + (t - DN[0]) * OHIZ;   // karakterin oyundaki yeri; müşteri başlayana kadar bekler
const ENGEL = [-1010, -770, -520, -240, 0, 210, 425], ATLA = [...ENGEL, CUKUR];
const oyunT = doku(320, 240, (x, w, h, d) => {
  const t = d / 30; if (d < 0) { x.fillStyle = '#23292b'; x.fillRect(0, 0, w, h); return; }
  if (t < Z.ac + 1.1) { x.fillStyle = '#dff1ff'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(70, 104, 180, 30); x.fillStyle = '#2f7fd1'; x.fillRect(76, 110, 168 * ara(t, Z.ac + .1, Z.ac + 1), 18); return; }   // açılıyor
  const p = kos(t), sx = Math.min(p - 105, t < DN[0] ? BAYRAK - 150 : 1e9), son = t < DN[0] ? t - Z.kazan : -9, a = p - sx; let y = YER; ATLA.forEach((j, i) => { const k = .5 + (p - j) / OHIZ / .68; if (k > 0 && k < 1) y -= Math.sin(k * PI) * (i === ENGEL.length ? 66 : 50); });
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5aa9ee'); g.addColorStop(1, '#c9ecfb'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.fillStyle = '#8fcf9a'; for (let i = 0; i < 4; i++) { const b = ((i * 150 - sx * .35) % 600 + 600) % 600 - 100; x.beginPath(); x.arc(b, 205, 62, PI, 0); x.fill(); } x.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { const b = ((i * 190 - sx * .2) % 570 + 570) % 570 - 80; x.fillRect(b, 40 + i * 14, 60, 13); x.fillRect(b + 14, 29 + i * 14, 30, 13); }
  [[-4000, CUKUR - 34], [CUKUR + 34, 3000]].forEach(([b, c]) => { x.fillStyle = '#8a5a34'; x.fillRect(b - sx, YER, c - b, 60); x.fillStyle = '#3f9b4f'; x.fillRect(b - sx, YER, c - b, 13); });
  ENGEL.forEach(b => { x.fillStyle = '#d9694a'; x.fillRect(b - sx - 15, YER - 30, 30, 30); x.fillStyle = '#b84f35'; x.fillRect(b - sx - 15, YER - 16, 30, 3); });
  const f = BAYRAK + 26 - sx, yk = son > 0 ? gec(son, .05, .5) : 0; x.fillStyle = '#fffaf0'; x.fillRect(f - 3, 52, 7, YER - 52); x.fillStyle = sari; x.beginPath(); x.arc(f, 50, 9, 0, 7); x.fill(); x.fillStyle = '#e2304a'; const by = mix(140, 58, yk); x.beginPath(); x.moveTo(f + 4, by); x.lineTo(f + 60, by + 19); x.lineTo(f + 4, by + 38); x.fill();
  if (son < .55) adamCiz(x, a, y - (son > 0 ? Math.sin(kis(son / .5) * PI) * 40 : 0), son > 0 || t < Z.oyna ? 0 : t * 17, son > 0);
  if (son > .4) {   // kazandı
    const k = gec(son, .4, .7); x.save(); x.beginPath(); x.arc(w / 2, h / 2, 210 * k, 0, 7); x.clip(); x.fillStyle = '#ffc93c'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffdf7e'; for (let i = 0; i < 10; i++) { const q = i * PI / 5 + son * .5; x.beginPath(); x.moveTo(w / 2, 96); x.lineTo(w / 2 + Math.cos(q) * 330, 96 + Math.sin(q) * 330); x.lineTo(w / 2 + Math.cos(q + .3) * 330, 96 + Math.sin(q + .3) * 330); x.fill(); }
    const b = geri(ara(son, .55, .95)); yildizCiz(x, w / 2, 92, 84 * b, '#fff'); yildizCiz(x, w / 2, 92, 70 * b, '#f08a1d'); x.fillStyle = '#3f9b4f'; x.fillRect(0, 212, w, 40); adamCiz(x, w / 2, 214 - Math.abs(Math.sin(son * 6)) * 14, 0, true, 1.25);
    for (let i = 0; i < 34; i++) { x.fillStyle = ['#e2304a', '#2f7fd1', '#2f9e6a', '#fff', '#8a6bb0'][i % 5]; x.fillRect((i * 97) % w, ((i * 53 + son * (90 + i % 4 * 24)) % 270) - 20, 9, 12); } x.restore();
  }
}), oyunEk = new T.MeshBasicMaterial({ map: oyunT, toneMapped: false });
// ---- kabin: yerelde ekran (0, ., .1), oyuncu +z tarafında. Ahşap yan bölmeler, raf, numara
const MASA = .6 + ZE, KEN = .85, noT = Array.from({ length: 16 }, (_, i) => new T.MeshStandardMaterial({ map: doku(96, 96, x => { x.fillStyle = ['#e8d44a', '#7a5fc0', '#e2608a', '#4fa3d8'][i % 4]; x.beginPath(); x.arc(48, 48, 46, 0, 7); x.fill(); yz(x, String(i + 1), 48, 66, '700 52px Dm', '#1b2238', 'center'); }), transparent: true, roughness: .8 }));
const tup = (g, m, u0, u1, s = 1) => { const b = '#ddd0ad', b2 = '#c9ba94'; sil(g, .13 * s, .16 * s, .05, b2, 0, 0, -.06, 20); blok(g, .56 * s, .46 * s, .12, b, 0, .05, .04, .05); blok(g, .5 * s, .4 * s, .16, b, 0, .08, -.08, .05); blok(g, .34, .28, .12, b2, 0, .13, -.2, .05); K3(g, -.225 * s, .225 * s, .05 + .08 * s, .05 + .42 * s, .095, .103, '#2a2b2a'); const e = new T.PlaneGeometry(.41 * s, .305 * s), u = e.attributes.uv; for (let i = 0; i < 4; i++) u.setX(i, mix(u0, u1, u.getX(i))); const o = oekle(e, m, g, 0, .05 + .25 * s, .106); o.castShadow = false; K3(g, .18 * s, .21 * s, .065, .08, .1, .106, '#5bbf6a'); };
const kabin = (p, x, z, ry, no, n, ana, atla) => {   // atla: o yandaki bölme takılmaz (elde gelecek)
  const g = ogrup(p, x, 0, z), a = KEN / 2; g.rotation.y = ry; [-a, a].forEach(b => { if (b * atla > 0) return; const u = ana && b < 0 ? .1 : .3; K3(g, b - .014, b + .014, ZE, 1.34, -.38, u, ahsap); K3(g, b - .016, b + .016, 1.33, 1.345, -.38, u + .002, '#e09a5c'); }); K3(g, -a, a, .5, 1.34, -.385, -.36, ahsap); K3(g, -a, a, 1.3, 1.335, -.38, -.2, '#b9632f'); K3(g, -a, a, MASA - .035, MASA, -.37, .27, '#d98a4c'); K3(g, -a, a, MASA - .036, MASA + .001, .27, .29, '#a9552b');
  const c = ogrup(g, ana ? -.02 : -.11, MASA, -.06); if (ana) { c.rotation.y = -.34; c.position.z = .05; } tup(c, ana ? oyunEk : oyunM[n % 2], ana ? 0 : n * .31, ana ? 1 : n * .31 + .375, ana ? 1.22 : 1);
  if (!ana) { blok(c, .19, .42, .3, '#ddd0ad', .41, 0, -.06, .03); K3(c, .35, .47, .33, .37, .085, .095, '#c9ba94'); K3(c, .4, .44, .1, .14, .085, .096, '#5bbf6a'); } blok(g, .38, .03, .14, '#ddd0ad', -.08, MASA, .18, .02); blok(g, .07, .03, .1, '#c9ba94', .2, MASA, .18, .02);
  const e = oekle(new T.PlaneGeometry(.1, .1), noT[no], g, -a + .09, 1.24, -.355); e.castShadow = false; birlestir(g); golgesiz(g); return g;
};
// koltuk: mavi oturak, siyah sırt; +z'ye bakar
const koltukP = (() => { const g = new T.Group(), s = '#22262f'; blok(g, .42, .07, .4, '#2f55b5', 0, .35, 0, .1); const b = sil(g, .2, .2, .06, s, 0, .74, -.24, 24); b.rotation.x = PI / 2; b.scale.set(1.05, 1, .95); K3(g, -.035, .035, .34, .62, -.25, -.21, s); sil(g, .028, .028, .28, '#5d6472', 0, .08, 0, 8); for (let i = 0; i < 5; i++) { const a = i * PI * .4, m = kup(g, .2, .035, .045, s, Math.cos(a) * .11, .07, Math.sin(a) * .11); m.rotation.y = -a; kure(g, .028, s, Math.cos(a) * .21, .03, Math.sin(a) * .21); } birlestir(g); return golgesiz(g); })();
const koltuk = (p, x, z, ry) => { const g = koltukP.clone(); g.position.set(x, ZE, z); g.rotation.y = ry; p.add(g); return g; };

// ================= KİŞİLER =================
const v1 = V3(), v2 = V3(), v3 = V3(), q1 = new T.Quaternion(), e1 = new T.Euler(), COCUK = { kol: .235, but: .12 }, { cocuk, cocuk4: F4, cocuk8: F8, genc, baba, kir, musteri: MUS, usta, yetiskin } = roller(sc);

// ---- salon, dönem dönem: 0 tek masa, 1 ikinci masa, 2 ahşap kabinli dolu salon, 3 ince ekranlar, 4 turnuva (2017), 5 o yılların bir gecesi, 6 bugün. Her kabin, koltuk ve oyuncu kendi grubunda
const OZ = -2, KX = 1.9, SX = 1.2, PIY = PI / 2, DON = [0, 1, 2, 3, 4, 5, 6].map(() => ogrup(S0)), OYUNCU = [];
const UST = ['#5b7fa6', '#4f9a63', '#8a6bb0', '#e4705f', '#3f7f86', '#c4492f', '#7c8aa8', '#a9684a'], SAC = ['#1f1a1c', '#6b4426', '#2b2024', '#8a5a34', '#3a2a22'], TEN = ['#e9b795', '#d99f78', '#f0c4a4', '#c98d68'];
const oturan = (p, s, x, z, n, boy) => { const k = koltuk(p, x, z, s * PIY), g = kisi(p, { ust: UST[(n * 3) % 8], sac: SAC[(n * 2) % 5], ten: TEN[n % 4], uzun: n % 5 === 0, boy: boy || .72 + (n * 7 % 5) * .02 }); g.position.set(x, ZE, z); g.rotation.y = s * PIY; otur(g); const o = { g, k, n, d: DON.indexOf(p) }; OYUNCU.push(o); return o; };
[[-1, .55, 1], [-1, -.3, 1], [-1, -1.15, 1], [-1, OZ, 2], [-1, -2.85, 3], [-1, -3.7, 1], [-1, -4.55, 1], [1, .55, 1], [1, -.3, 1], [1, -1.15, 1], [1, OZ, 3], [1, -2.85, 3], [1, -3.7, 1], [1, -4.55, 0]].forEach(([s, z, tur], n) => {   // tur: 0 boş koltuk, 1 oyuncu, 2 ilk bilgisayarın yeri, 3 koltuksuz. Sağda -2.425'teki bölmeyi baba ile usta takar
  kabin(DON[2], s * KX, z, -s * PIY, n, n, tur === 2, n === 10 ? -1 : n === 11 ? 1 : 0); if (!tur) koltuk(DON[2], s * 1.42, z, s * PIY); if (tur === 1) oturan(DON[2], s, s * SX, z, n);
});
[-.42, .43].forEach((x, i) => kabin(DON[2], x, -7, 0, 14 + i, i, false));   // kemerin arkasındaki oda
// ilk iki masa: bölmesiz, sade; kasa altta
const klavye = (p, x, y, z) => { blok(p, .38, .03, .14, '#ddd0ad', x, y, z, .02); K3(p, x - .17, x + .17, y + .03, y + .034, z - .05, z + .05, '#c9ba94'); }, masa = (p, z, kl) => {
  const g = ogrup(p, -KX, 0, z), a = .44; g.rotation.y = PIY; K3(g, -a, a, MASA - .035, MASA, -.37, .27, '#d98a4c'); K3(g, -a, a, MASA - .036, MASA + .001, .27, .29, '#a9552b'); K3(g, -a + .02, a - .02, MASA - .1, MASA - .035, -.34, -.32, '#b9632f'); [-1, 1].forEach(s => [-.33, .22].forEach(q => K3(g, s * (a - .05) - .022, s * (a - .05) + .022, ZE, MASA - .03, q - .022, q + .022, '#b9632f')));
  blok(g, .19, .42, .4, '#ddd0ad', -.28, ZE, -.08, .03); K3(g, -.34, -.22, ZE + .33, ZE + .37, .12, .13, '#c9ba94'); K3(g, -.3, -.26, ZE + .1, ZE + .14, .12, .131, '#5bbf6a'); if (kl) klavye(g, -.02, MASA, .18); birlestir(g); return golgesiz(g); };
const ERKEN = ogrup(S0); masa(ERKEN, OZ, 1); masa(DON[1], -1.15);
const monitor = (m, s, u1) => { const g = ogrup(S0); tup(g, m, 0, u1, s); birlestir(g); return golgesiz(g); }, oyunIki = new T.MeshBasicMaterial({ map: OYUN[1], toneMapped: false }), M1 = monitor(oyunEk, 1.22, 1), M2 = monitor(oyunIki, 1.1, .375), KLV = ogrup(DON[1]); klavye(KLV, 0, 0, 0); birlestir(KLV); golgesiz(KLV);
const koli = (p, x, z, ry) => { const g = ogrup(p, x, ZE, z), c = '#c49a6a', c2 = '#b0875a', c3 = '#d3ab7c'; g.rotation.y = ry; [-1, 1].forEach(s => { K3(g, s * .27, s * .285, 0, .4, -.25, .25, c); K3(g, -.285, .285, 0, .4, s * .235, s * .25, c2); const f = ogrup(g, s * .28, .4, 0); f.rotation.z = -s * 2.2; K3(f, -.007, .007, 0, .2, -.24, .24, c3); const h = ogrup(g, 0, .4, s * .245); h.rotation.x = s * 2.3; K3(h, -.27, .27, 0, .18, -.007, .007, c3); }); K3(g, -.27, .27, 0, .02, -.24, .24, c2); birlestir(g); golgesiz(g); };
koli(ERKEN, -1.93, -3.48, .12); koli(DON[1], -1.8, -.02, -.1); koltuk(DON[1], -1.75, .72, 2.2);
const mKoltuk = koltuk(DON[0], -1.35, -1.1, PIY), cKoltuk = koltuk(DON[0], -1.0, OZ - .7, .06), ilkYer = oturan(S0, -1, -SX + .04, OZ, 6, .74);   // MUS: ilk müşteri; ilkYer: sonraki yıllarda aynı bilgisayarın başındaki
// ince ekranlı masalar: açık renk tabla, lacivert ayak, siyah kasa
const yeniMasa = (p, z, dolu, s = -1, x = 1.88, L = .92, ekr) => {
  const g = ogrup(p, s * x, 0, z), a = L / 2, k = '#2a3040', y = '#1b1f29'; g.rotation.y = -s * PIY; blok(g, L, .045, .62, '#ece8df', 0, MASA - .045, 0, .04); K3(g, -a + .02, a - .02, MASA - .052, MASA - .044, -.29, .29, lacivert); [-1, 1].forEach(q => { const b = q * (a - .1); K3(g, b - .02, b + .02, ZE, MASA - .05, -.02, .02, k); K3(g, b - .025, b + .025, ZE, ZE + .03, -.27, .27, k); });
  if (dolu !== undefined) { blok(g, .2, .015, .16, k, 0, MASA, -.12, .03); K3(g, -.02, .02, MASA, MASA + .16, -.15, -.13, k); blok(g, .6, .36, .03, '#14171f', 0, MASA + .1, -.11, .012); const e = new T.PlaneGeometry(.56, .315), u = e.attributes.uv; for (let i = 0; i < 4; i++) u.setX(i, mix(dolu * .23, dolu * .23 + .5, u.getX(i))); oekle(e, ekr || oyunM[dolu % 2], g, 0, MASA + .28, -.092); blok(g, .36, .02, .13, y, 0, MASA, .12, .02); blok(g, .06, .025, .09, y, .25, MASA, .13, .02); blok(g, .17, .4, .4, '#171a22', -a + .14, ZE, .05, .02); }
  birlestir(g); return golgesiz(g); };
[-4.45, -3.5, -2.55, -1.6, -.65].forEach((z, i) => { yeniMasa(DON[3], z, i); if (i % 2) oturan(DON[3], -1, -SX, z, 3 + i * 2); else koltuk(DON[3], -1.36, z, -PIY + (i - 2) * .12); }); yeniMasa(DON[3], -4.45, 3, 1); oturan(DON[3], 1, SX, -4.45, 8); yeniMasa(DON[3], -3.5, 4, 1); koltuk(DON[3], 1.36, -3.5, PIY + .2); koltuk(DON[3], -1.75, .6, 2.4);
const TASI = yeniMasa(DON[3], 0, undefined, 1, 0, 1.24);   // elde taşınan masa
// taşınan ahşap bölmeler, usta, çay tepsisi
const bolme = () => { const g = ogrup(S0); K3(g, -.34, .34, 0, 1.26, -.014, .014, ahsap); K3(g, -.342, .342, 1.25, 1.265, -.016, .016, '#e09a5c'); birlestir(g); return golgesiz(g); }, P1 = bolme(), P2 = bolme(), tepsi = ogrup(sc);
sil(tepsi, .15, .14, .012, '#c9ced8', 0, 0, 0, 28); birlestir(tepsi); const bardak = [[-.055, .03], [.06, -.02]].map(yeri => { const g = ogrup(sc); sil(g, .034, .034, .006, '#fff6e6', 0, 0, 0, 16); oekle(new T.LatheGeometry([[0, 0], [.017, .001], [.021, .014], [.014, .03], [.019, .055], [0, .055]].map(a => new T.Vector2(...a)), 16), std('#b5452a', { roughness: .25 }), g, 0, .007, 0); birlestir(g); g.userData.yeri = yeri; return golgesiz(g); });
// duvar takvimi: yalnız ilk akşam yıl yazar, sonra yaprakları değişir
[['2003', -2.3, -1.58, PIY], ['', -2.3, -1.58, PIY], ['', -2.3, -1.58, PIY], ['', 2.3, -1.5, -PIY]].forEach(([yil, x, z, ry], n) => { const g = ogrup(DON[n], x, 1.62, z); g.rotation.y = ry; oekle(new T.PlaneGeometry(.27, .33), new T.MeshStandardMaterial({ roughness: .85, map: doku(216, 264, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); c.fillStyle = ['#d8432f', '#2f7fb0', '#c98a1c', '#3f8f63'][n]; c.fillRect(0, 0, w, 92); yz(c, yil, w / 2, 70, '900 62px Archivo', '#fff', 'center'); c.fillStyle = '#8a8f9c'; for (let i = 0; i < 5; i++) for (let k = 0; k < 6; k++) c.fillRect(20 + k * 31, 112 + i * 28, 20, 13); }) }), g, 0, 0, .012).castShadow = false; kup(g, .29, .02, .02, '#7d5638', 0, .172, .01); });
// ilk bilgisayarın kablosu: ucundan tutulup prize takılır
const KABLO = Array.from({ length: 12 }, () => { const m = sil(ERKEN, .009, .009, 1, '#2a2f3a', 0, 0, 0, 6); m.castShadow = false; return m; }), FIS = ogrup(ERKEN), PRIZ = V3(-2.26, .96, OZ - .6), YUKARI = V3(0, 1, 0); blok(FIS, .05, .05, .06, '#f3efe6', 0, -.025, 0, .015); K3(ERKEN, -2.3, -2.285, PRIZ.y - .05, PRIZ.y + .05, PRIZ.z - .05, PRIZ.z + .05, '#fffaf0');
const kabloKoy = (a, b, sark) => { v2.copy(a); KABLO.forEach((m, i) => { const k = (i + 1) / KABLO.length; v3.lerpVectors(a, b, k); v3.y -= Math.sin(k * PI) * sark; m.position.copy(v2); v1.copy(v3).sub(v2); m.scale.y = v1.length() || .001; m.quaternion.setFromUnitVectors(YUKARI, v1.normalize()); v2.copy(v3); }); };

// ================= SAHNE =================
const EKRAN = V3(DX - 1.82, 1.0, DZ + OZ), EKR2 = V3(DX - 1.84, .95, DZ - 1.15), YUZ = V3(), BYUZ = V3(), MYUZ = V3(), TABELA = V3(DX, 3.1, DZ + ON);
// zamana bağlı yol: [saniye, x, z] (Dost'un yereli); aradan yumuşak eğri geçer
const egim = (K, n, j) => { if (n <= 0 || n >= K.length - 1) return 0; const h0 = K[n][0] - K[n - 1][0], h1 = K[n + 1][0] - K[n][0], d0 = (K[n][j] - K[n - 1][j]) / h0, d1 = (K[n + 1][j] - K[n][j]) / h1; if (d0 * d1 <= 0) return 0; const m = (d0 * h1 + d1 * h0) / (h0 + h1); return Math.sign(m) * Math.min(Math.abs(m), 2.6 * Math.min(Math.abs(d0), Math.abs(d1))); };
const egri = (K, t, j) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], k = ara(t, a[0], b[0]), k2 = k * k, k3 = k2 * k; return a[j] * (2 * k3 - 3 * k2 + 1) + egim(K, i, j) * h * (k3 - 2 * k2 + k) + b[j] * (3 * k2 - 2 * k3) + egim(K, i + 1, j) * h * (k3 - k2); };
const yolKur = K => { const t0 = K[0][0], t1 = K.at(-1)[0], N = Math.ceil((t1 - t0) * 30), L = [0], n = t => kis(t, t0, t1), yer = t => [egri(K, n(t), 1), egri(K, n(t), 2)]; for (let i = 1; i <= N; i++) { const a = yer(mix(t0, t1, (i - 1) / N)), b = yer(mix(t0, t1, i / N)); L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); } return t => { const k = ara(t, t0, t1) * N, i = Math.min(N - 1, k | 0), [x, z] = yer(t), a = yer(t - .06), b = yer(t + .06), dx = b[0] - a[0], dz = b[1] - a[1]; return { x, z, yol: mix(L[i], L[i + 1], k - i), yon: Math.atan2(dx, dz), hiz: yum(kis(Math.hypot(dx, dz) / .12 / .45)) }; }; };
const zeminY = z => z < ON ? ZE : z < ON + .42 ? mix(ZE, .07, ara(z, ON, ON + .1)) : z < ON + .5 ? .07 * (1 - ara(z, ON + .42, ON + .5)) : 0;
const anahtar = (K, t) => K[0].slice(1).map((_, j) => egri(K, kis(t, K[0][0], K.at(-1)[0]), j + 1)), donus = (y, l, t) => l.reduce((y, [a, b, h]) => aciya(y, h, gec(t, a, b)), y), arasi = (t, a, b, c, d) => gec(t, a, b) * (1 - gec(t, c, d));
const BY = yolKur([[Z.yuru, .24, 2.86], [7.1, .18, 1.8], [7.8, .13, 1.08], [8.7, .12, .1], [9.6, .02, -.95], [10.5, -.5, -2.15], [11.3, -1.43, -3.08], [12.3, -1.43, -3.08], [13, -1.38, -2.52], [13.9, -1.36, -2.52], [14.4, -1.58, -2.82], [17.9, -1.58, -2.82], [18.6, -1.38, -3.22], [19.3, -.95, -3.32], [26.9, -.95, -3.32], [27.6, -.15, -3], [28.3, .32, -2.2], [DN[0], .39, -1.09], [29.7, -.45, -.62], [30.3, -1.24, -.26], [31.05, -1.24, -.26], [31.65, -1.28, -.6], [36, -1.28, -.6]]);
const CY = yolKur([[Z.yuru, -.42, 2.9], [7.1, -.29, 1.84], [7.8, -.23, 1.12], [8.7, -.25, .14], [9.6, -.42, -.88], [10.5, -.4, -2.2], [13.1, -.4, -2.2], [Z.tirman - .1, -.56, OZ - .7]]), MY = yolKur([[17.6, 1.7, 2.5], [18.5, .45, 1.95], [19.1, .06, 1.1], [20, .08, -.1], [20.8, -.4, -.8], [21.4, -.95, -1.1]]);
const Y4 = yolKur([[30.6, -.45, -2.35], [31.6, -.72, -1.85], [32.25, -1.45, -1.4], [36, -1.45, -1.4]]), Y8 = yolKur([[36.2, .05, -6.4], [37.5, .02, -4.9], [38.5, -.42, -3.25], [39.2, -1.4, -2.52], [41, -1.4, -2.52]]), YB = yolKur([[44.4, 1.86, -1.77], [45.5, 1.34, -1.28]]), YF = yolKur([[44.4, 1.86, .07], [45.5, 1.22, -.62]]);
// elde taşınanlar: [saniye, x, y, z, dönüş]
const M1K = [[11.7, -1.93, ZE + .06, -3.48, .12], [12.3, -1.78, .74, -3.3, .1], [13, -1.74, .84, -2.62, 1.1], [13.5, -1.85, MASA + .07, -1.98, 1.23], [13.75, -1.85, MASA, -1.98, 1.23]], M2K = [[30.5, -1.8, ZE + .06, -.02, 1.2], [31, -1.62, .74, -.22, 1.3], [31.6, -1.76, .84, -.95, 1.5], [32, -1.86, MASA + .06, -1.15, PIY], [32.2, -1.86, MASA, -1.15, PIY]];
const P1K = [[33.7, 0, .16, .25, PIY], [DN[1], 0, .16, -1.02, PIY], [35.6, .02, .16, -2, PIY], [36.5, .75, .16, -2.425, 0], [37.4, 1.94, .16, -2.425, 0], [37.8, 1.94, ZE, -2.425, 0]], P2K = [[39.4, 0, .16, -.95, PIY], [DN[2], 0, .16, -2.42, PIY], [41.9, 0, .16, -4.2, PIY], [43.2, 0, .16, -6.2, PIY]], TK = [[40.2, .02, .24, 1.5, -PIY], [41.2, .02, .24, .55, -PIY], [42.3, .5, .24, -.45, -PIY], [43.6, 1.86, .24, -.85, -PIY], [44, 1.86, 0, -.85, -PIY]], [P1Y, P2Y, TY] = [P1K, P2K, TK].map(K => yolKur(K.map(a => [a[0], a[1], a[3]])));
const koy = (o, K, t) => { const [x, y, z, r] = anahtar(K, t); o.position.set(x, y, z); o.rotation.y = r; }, dunya = (o, x, y, z, v) => { o.updateWorldMatrix(true, false); return o.localToWorld(v.set(x, y, z)); };
const yer = (g, x, z, yon) => { g.position.set(DX + x, zeminY(z), DZ + z); g.rotation.y = yon; };
// panel taşımak: kişi panelin arkasında yürür, iki eli panelde. s: panel boyunca yeri
const tasi = (g, P, y, t, s, birak) => { const u = g.userData, bt = gec(t, birak, birak + .5); dunya(P, s, 0, -.3, v2); yer(g, v2.x - DX, v2.z - DZ, P.rotation.y + PIY - .75 * (1 - bt)); sal(g, y, 4.3); [0, 1].forEach(i => uzat(u.kol[i], dunya(P, kis(s + (i ? -.12 : .16), -.33, .33), i ? .72 : .82, -.065, v3), .6, 1 - bt)); };
// masanın iki ucu, yüz yüze: s=-1 baba (geri geri yürür), s=1 Fatih. Sonra birbirlerine yaklaşırlar
const masaTut = (g, s, t, y, K) => { const u = g.userData, m = TY(t), k = 1 - gec(t, 44.05, 44.35), f = s < 0 ? 0 : PI; if (t < 44.4) { yer(g, m.x, m.z + s * .92, f); sal(g, { yol: -s * m.yol, hiz: m.hiz }, K, .42); } else { yer(g, y.x, y.z, aciya(aciya(f, y.yon, y.hiz), s < 0 ? -.85 : -1.85, gec(t, 45, 45.8))); sal(g, y, K); }
  u.ic.rotation.x += .14 * k + .3 * tepe(ara(t, 43.5, 44.4)); if (k) [0, 1].forEach(i => uzat(u.kol[i], dunya(TASI, s * .6, MASA - .03, (i ? s : -s) * .2, v3), u.kolBoy, k)); };

// ---- baba: bilgisayarı kurar, sevinir, ikincisini taşır, bölme takar, oğluyla masa taşır
const babaKare = (t, E) => {
  const u = baba.userData; kir(E < 2 ? 0 : E === 2 ? 1 : 2); if (E === 2) return tasi(baba, P1, P1Y(t), t, mix(-.3, -.74, gec(t, 36.3, 37.3)), 37.95); if (E === 3) return masaTut(baba, -1, t, YB(t), 4.3);
  const b = BY(t); yer(baba, b.x, b.z, aciya(donus(PI, [[10.9, 11.4, -2.23], [12.4, 13, -.74], [14, 14.5, 1.37], [15.3, 15.7, -1.36], [16.3, 16.6, -.35], [18.6, 19.3, -.6], [29.9, 30.4, -1.16], [31.1, 31.6, -2.33], [32.9, 33.3, -2.75]], t), b.yon, b.hiz)); sal(baba, b, 4.3);
  u.ic.rotation.x = .72 * arasi(t, 11.2, 11.75, 11.85, 12.4) + .34 * arasi(t, 12.9, 13.4, 13.8, 14.2) + .22 * arasi(t, 14.4, 14.7, 15.1, 15.4) + .25 * arasi(t, 15.6, 15.9, 16.2, 16.4) + .42 * arasi(t, 16.4, 16.8, 17.1, 17.5) + .1 * arasi(t, 22, 23, 25, 25.4) + .72 * arasi(t, 30.05, 30.55, 30.9, 31.5) + .36 * arasi(t, 31.3, 31.8, 32.3, 32.7);
  const el = 1 - gec(t, 10, 10.35), e = u.kol[1]; if (el > 0) { e.rotation.z = mix(e.rotation.z, mix(.32, .2, b.hiz), el); e.rotation.x = mix(e.rotation.x, .02, el); }
  const tk = arasi(t, 11.95, 12.35, 12.95, 13.35); if (tk) M1.position.lerp(dunya(baba, 0, .95, .58, v2).sub(S0.position), tk);   // kucağında taşır
  kavra(baba, M1, .2, .27, arasi(t, 11.45, 11.75, 13.8, 14.05)); kavra(baba, M2, .2, .27, arasi(t, 30.25, 30.55, 32.25, 32.5));
  // önce fiş, sonra düğme
  FIS.position.set(...anahtar([[15.6, .5, -.16, .08], [15.95, .2, -.02, .06], [16.25, 0, 0, 0]], t)).add(PRIZ); FIS.visible = t > 14.4; const fk = arasi(t, 15.4, 15.62, 16.3, 16.5); if (fk) uzat(u.kol[1], dunya(FIS, 0, 0, 0, v3), .6, fk); const dk = arasi(t, 16.45, Z.ac - .05, Z.ac + .2, Z.ac + .5); if (dk) uzat(u.kol[0], dunya(M1, .235, .075, .14, v3), .6, dk);
  const a = arasi(t, Z.kazan + .35, Z.kazan + .8, 26.3, 26.7); if (a) u.kol.forEach((k, i) => { const s = i ? 1 : -1; k.rotation.x = mix(k.rotation.x, -2.8 + Math.sin(t * 7 + i) * .15, a); k.rotation.z = mix(k.rotation.z, .3 * s, a); });
};
// ---- ilk müşteri: kapıdan girer, dönük duran koltuğa oturur, masaya döner, oynar
const mustKare = t => {
  const u = MUS.userData, y = MY(t), o = gec(t, 21.55, 22.1), d = gec(t, 22.05, 22.95), kz = gec(t, Z.kazan + .1, Z.kazan + .42), zp = Math.abs(Math.sin((t - Z.kazan) * 5.6)) * kz * (1 - gec(t, 27, 27.9)), kz0 = mix(-1.1, OZ, d), kx = mix(-1.35, -SX + .04, d) - .12 * gec(t, 26, 26.8);
  yer(MUS, mix(y.x, kx, o), mix(y.z, kz0, o), d ? PIY - PI * d : aciya(aciya(PI, y.yon, y.hiz), PIY, gec(t, 21.15, 21.6))); MUS.position.y += zp * .06; sal(MUS, y, 4.5); mKoltuk.position.set(kx, ZE, kz0); mKoltuk.rotation.y = PIY - PI * d;
  u.ic.position.y = mix(u.ic.position.y, -.27, o); u.bac.forEach(b => b.rotation.x = mix(b.rotation.x, -1.42, o)); u.diz.forEach(b => b.rotation.x = mix(b.rotation.x, 1.36, o)); u.ic.rotation.x = .3 * tepe(o) + .16 * gec(t, 23.4, 24) * (1 - kz) + .05 * kz;
  const e = gec(t, 22.6, 23); if (e) u.kol.forEach((k, i) => { const s = i ? 1 : -1; k.rotation.set(mix(k.rotation.x, mix(-1.02 + (i ? Math.sin(t * 17) * .05 : 0), -2.95 + Math.sin(t * 9 + i) * .12, kz), e), 0, mix(k.rotation.z, mix(-.12, .32, kz) * s, e)); });
};
// ---- üç yaşındaki Fatih: el ele girer, tırmanır, izler, sevinir
const cocukKare = t => {
  const c = CY(t), ub = baba.userData, uc = cocuk.userData, tr = Z.tirman;
  const hop = Math.abs(Math.sin(ara(t, Z.zipla, Z.zipla + .9) * PI * 2)) * .085, sev = gec(t, Z.kol, Z.kol + .35), sevz = sev * Math.abs(Math.sin((t - Z.kol) * 5.2)) * .035 * (1 - gec(t, 27.4, 28));
  const k1 = gec(t, tr, tr + .35), k2 = gec(t, tr + .4, tr + 1.05), k3 = gec(t, tr + .85, tr + 1.4), OT = ZE + .42;   // elini koyar · gövdesini çeker · dizini toplar
  cocuk.position.set(DX + mix(c.x, -1.0, k2), mix(zeminY(c.z), OT - .25 + COCUK.but + .045, k2) + tepe(ara(t, tr + .4, tr + 1.1)) * .05 + hop + sevz, DZ + mix(c.z, OZ - .68, k2));
  cocuk.rotation.y = donus(aciya(donus(PI, [[5.6, 6, PI + .8], [6.3, 6.6, PI], [10.4, 11, -1.9]], t), c.yon, c.hiz), [[tr - .5, tr - .05, -PIY], [tr + .85, tr + 1.4, -.95], [19, 19.6, -.35], [21.9, 22.6, -.95], [Z.kol - .15, Z.kol + .9, .42]], t);
  adimla(uc, c.yol * 10.5, c.hiz, .6); uc.ic.position.y *= .6; uc.ic.rotation.set(.3 * k1 * (1 - k3) + .1 * k3 * (1 - sev), 0, Math.sin(c.yol * 10.5) * .05 * c.hiz + Math.sin(t * 1.9) * .03 * (1 - c.hiz));
  { const a = gec(t, tr + .25, tr + .5) * (1 - k3), e = tepe(ara(t, tr + .5, tr + 1.2)); uc.bac[0].rotation.x += -1.5 * a; uc.diz[0].rotation.x += 1.6 * a; uc.bac[1].rotation.x += .5 * e; uc.diz[1].rotation.x += .5 * e; uc.bac.forEach((q, i) => { q.rotation.x = mix(q.rotation.x, .06, k3); uc.diz[i].rotation.x = mix(uc.diz[i].rotation.x, 1.5, k3); }); }
  uc.kol.forEach((k, i) => { k.scale.set(1, 1, 1); k.rotation.set((i ? 1 : -1) * Math.sin(c.yol * 10.5) * .5 * c.hiz, 0, i ? .22 : -.22); });
  const isaret = arasi(t, Z.zipla - .3, Z.zipla + .05, 5.2, 5.6); if (isaret) uzat(uc.kol[1], v2.set(DX - 1.5, 2.9, DZ + ON), 0, isaret);   // serbest eliyle tabelayı gösterir
  const el = 1 - gec(t, 10, 10.35); if (el > 0) { baba.updateWorldMatrix(true, true); ub.kol[1].localToWorld(v2.set(0, -.62, 0)); uzat(uc.kol[0], v3.copy(v2), COCUK.kol, el); }
  const tut = k1 * (1 - gec(t, tr + .95, tr + 1.35)); if (tut) uc.kol.forEach((k, i) => uzat(k, v3.set(DX - 1.02, OT + .02, DZ + OZ - .7 + (i ? -.13 : .13)), COCUK.kol, tut));
  if (k3) uc.kol.forEach((k, i) => { const s = i ? 1 : -1; e1.set(mix(-.85, -3.05 + Math.sin(t * 9 + i) * .12, sev), 0, mix(-.1, .72, sev) * s); k.quaternion.slerp(q1.setFromEuler(e1), k3); });
  const dst = arasi(t, 14.5, 14.8, 15.15, 15.45); if (dst) uzat(ub.kol[0], dunya(uc.ic, -.08, .34, -.08, v3), .6, dst);   // tırmanırken babası destekler
  // bakışlar
  uc.bas.rotation.set(0, 0, 0); basi(cocuk, YUZ); basi(baba, BYUZ); basi(MUS, MYUZ); const B = (h, a, b, c, d, s = 1.3) => bak(cocuk, h, arasi(t, a, b, c, d), s);
  bak(cocuk, v2.set(DX + .2, 1.1, DZ + ON), 1 - gec(t, Z.yan, Z.yan + .3)); B(TABELA, Z.yan + .1, Z.yan + .6, 5.5, 5.8, 1.4); B(BYUZ, 5.55, 5.85, 6.3, 6.7, 1.5); B(dunya(M1, 0, .2, 0, v2), 10.6, 11.2, 13.1, 13.5, 1.5); B(EKRAN, tr + 1, tr + 1.5, 18.9, 19.4); B(MYUZ, 18.9, 19.4, 21.9, 22.5, 1.4); B(EKRAN, 21.9, 22.5, Z.kol - .4, Z.kol - .1); B(MYUZ, Z.kol - .4, Z.kol - .1, 26.4, 26.9); bak(cocuk, v2.set(cam.position.x + .1, cam.position.y + .12, cam.position.z - .1), gec(t, 26.4, 27));
  yuzu(uc, Math.max(.85 * arasi(t, Z.zipla - .3, Z.zipla, 6.3, 6.7), .8 * arasi(t, Z.ac + .15, Z.ac + .5, 18.4, 18.9), gec(t, Z.kazan + .15, Z.kazan + .4)), t, [.9, 7.5, 9.4, 12.4, 19.8, 23.2, 24.6, 27.5]);
  const A = (g, h, ...a) => bak(g, h, arasi(t, ...a), 1.4); A(baba, TABELA, Z.yan + .1, Z.yan + .6, 4.6, 4.9); A(baba, YUZ, 4.6, 4.95, 6.2, 6.6); A(baba, YUZ, 14.2, 14.5, 15.2, 15.5); A(baba, PRIZ2, 15.4, 15.7, 16.2, 16.4); A(baba, EKRAN, 16.4, 16.7, 17.5, 17.8); A(baba, YUZ, 17.5, 17.8, 18.4, 18.8); A(baba, MYUZ, 19.2, 19.6, 21.9, 22.4); A(baba, EKRAN, 21.9, 22.4, 25.9, 26.2); A(baba, YUZ, 25.9, 26.2, 27, 27.4);
  bak(MUS, YUZ, arasi(t, 19.4, 19.9, 21.1, 21.5)); bak(MUS, EKRAN, gec(t, 22.5, 22.9) * (1 - .3 * gec(t, Z.kazan + .1, Z.kazan + .42)));
}, PRIZ2 = V3(DX + PRIZ.x, PRIZ.y, DZ + PRIZ.z);
// ---- dört yaşında klavyeyi getirir
const f4Kare = t => {
  const u = F4.userData, y = Y4(t), kb = gec(t, 32.4, 32.95); yer(F4, y.x, y.z, aciya(donus(-.75, [[29.4, 29.9, -.1], [31.9, 32.4, -1.0], [33.2, 33.6, -.3]], t), y.yon, y.hiz)); sal(F4, y, 9.4, .55); u.ic.rotation.x = .3 * arasi(t, 32.5, 32.85, 33, 33.4);
  dunya(F4, 0, .4, .22, v2); KLV.position.set(mix(v2.x - DX, -KX + .23, kb), mix(v2.y, MASA, kb) + tepe(kb) * .08, mix(v2.z - DZ, -1.15, kb)); KLV.rotation.y = aciya(F4.rotation.y, PIY, kb); const k = 1 - gec(t, 33, 33.35); if (k) u.kol.forEach((e, i) => uzat(e, dunya(KLV, i ? .13 : -.13, .015, 0, v3), u.kolBoy, k));
  basi(F4, YUZ); basi(baba, BYUZ); bak(F4, BYUZ, 1 - gec(t, 31.6, 32), 1.4); bak(F4, EKR2, arasi(t, 31.6, 32, 33.3, 33.6)); bak(F4, BYUZ, gec(t, 33.3, 33.6), 1.4); bak(baba, EKR2, arasi(t, 31.2, 31.6, 33.2, 33.5)); bak(baba, YUZ, gec(t, 33.2, 33.5), 1.4); yuzu(u, Math.max(.6 * arasi(t, 28, 28.5, 31, 31.4), gec(t, 32.95, 33.25)), t, [30.4, 32.1, 34]);
};
// ---- yedi sekiz yaşında çay götürür
const f8Kare = t => {
  const u = F8.userData, y = Y8(t), kb = gec(t, 39.35, 40), b0 = bardak[0]; yer(F8, y.x, y.z, aciya(donus(0, [[38.9, 39.3, -.95]], t), y.yon, y.hiz)); sal(F8, y, 7); u.ic.rotation.x = .12 * arasi(t, 39.1, 39.45, 40.05, 40.4);
  dunya(F8, 0, .6, .27, tepsi.position); tepsi.rotation.y = F8.rotation.y; bardak.forEach(b => dunya(tepsi, b.userData.yeri[0], .012, b.userData.yeri[1], b.position)); b0.position.lerp(v2.set(DX - 1.66, MASA, DZ - 2.28), kb); b0.position.y += tepe(kb) * .06;
  uzat(u.kol[0], dunya(tepsi, -.13, -.01, 0, v3), u.kolBoy); dunya(tepsi, .13, -.01, 0, v3).lerp(v2.copy(b0.position).add(BUST), arasi(t, 39.2, 39.4, 40.1, 40.4)); uzat(u.kol[1], v3, u.kolBoy);
  basi(F8, YUZ); basi(ilkYer.g, MYUZ); bak(F8, b0.position, .8 * arasi(t, 38.7, 39.2, 40, 40.3)); bak(F8, MYUZ, gec(t, 40, 40.3), 1.4); bak(ilkYer.g, YUZ, gec(t, 39.4, 39.8), 1.35); yuzu(u, .8 * gec(t, 40, 40.3), t, [38.2, 39.9]);
}, BUST = V3(.02, .05, -.02);
// ---- on altısında masanın öbür ucunu tutar; sonunda babası elini omzuna koyar
const gencKare = t => {
  masaTut(genc, 1, t, YF(t), 3.8); const u = genc.userData, k = arasi(t, 42.6, 43, 44.1, 44.4), o = gec(t, 45.3, 45.9); basi(genc, YUZ); basi(baba, BYUZ);
  bak(genc, BYUZ, (1 - k) * (1 - gec(t, 45.9, 46.4)), 1.4); bak(genc, v3.set(DX - 1, 1.2, DZ - 1.2), gec(t, 45.9, 46.4)); bak(genc, dunya(TASI, 0, .7, 0, v2), k * .7); bak(baba, YUZ, 1 - k * .8, 1.4); if (o) uzat(baba.userData.kol[1], dunya(u.ic, -.2, 1.17, -.03, v3), .6, o); yuzu(u, .85 * gec(t, 44.4, 44.8), t, [41.8, 43.2, 45.1, 46.4]);
};
const salonKare = (t, E) => {
  OYUN.forEach((x, i) => x.offset.x = t * [.12, .17][i]); oyunT.ciz(t < Z.ac - .1 ? -1 : Math.round(t * 30)); oyunIki.color.setScalar(gec(t, 33, 33.15));
  DON.forEach((d, i) => d.visible = i === Math.min(E, 6)); [[ERKEN, E < 2], [M1, E < 2], [M2, E === 1], [RES, E === 2], [SERIT, E > 2 && E < 6], [cocuk, E === 0], [MUS, E === 0 && t > 17.5], [F4, E === 1], [F8, E === 2 && t > 36.1], [genc, E > 2 && E < 6], [KUPA, E === 4 || E === 5], [GECEN, t > 46.9 && E < 5], [EKK, t > 46.9 && E < 5], [baba, t < 80.7], [CEPHE26, E > 5], [ESKI, E < 7], [ESKIC, E < 6], [ISKELE, E === 6], [IP[0], false], [IP[1], false], [P1, E === 2 || E === 1 && t > 33.6], [P2, t > 39.3 && t < 44], [usta, E < 3 ? t > 33.6 : t < 43.3], [ilkYer.g, E === 1 || E === 2]].forEach(([o, v]) => o.visible = v); ilkYer.k.visible = ilkYer.g.visible; tepsi.visible = F8.visible; bardak.forEach(b => b.visible = F8.visible); BIS.forEach(b => b.visible = E > 1 && E < 6);
  koy(M1, M1K, t); koy(M2, M2K, t); koy(P1, P1K, t); koy(P2, P2K, t); koy(TASI, TK, t);
  OYUNCU.forEach(({ g, n }) => { if (!g.parent.visible || g.parent === DON[4]) return; const u = g.userData; u.bas.rotation.set(.08 + Math.sin(t * 2.1 + n) * .04, Math.sin(t * 1.3 + n * 1.7) * .14, 0); u.ic.rotation.set(0, 0, Math.sin(t * 1.7 + n * 2.1) * .02); });
  if (t < 39.3) tasi(usta, P1, P1Y(t), t, mix(.25, -.3, gec(t, 36.3, 37.3)), 38); else tasi(usta, P2, P2Y(t), t, 0, 60);
  kapi.rotation.y = 1.5 * Math.max(arasi(t, Z.kapi, Z.kapi + .75, 10.4, 11.2), arasi(t, 18.4, 19, 20.1, 20.9), E < 5 ? gec(t, 38, 38.1) : 0); haneM.map.ciz(E > 5 ? 1 : 0);
};
// ================= İKİNCİ YARI: 2017 turnuvası, 2026 tabelası, üst kat =================
// ---- turnuva: iki takım karşılıklı, arada boş koridor; arkalarında ayakta seyirci. Kapının karşısındaki perdede son hamle görünür
const T17 = DON[4], takim = [[], []], TZ = [-.5, -1.4, -2.3, -3.2];
TZ.forEach((z, i) => [1, -1].forEach((s, k) => { yeniMasa(T17, z, i + k * 2, s, -.95, .88); takim[k].push(oturan(T17, s, -s * 1.6, z, i * 2 + k + 1)); }));
[-1, 1].forEach(s => { const m = new T.MeshBasicMaterial({ color: '#e2482e', toneMapped: false }); K3(T17, s * 2.27, s * 2.3, 2.3, 2.33, AR, ON - .3, m).castShadow = false; K3(T17, s * .67, s * .66, MASA - .06, MASA - .035, -3.6, -.1, m).castShadow = false; });
const arena = doku(640, 320, (x, w, h, d) => {   // uydurma oyun: iki renk ışık topu, ortadaki kuleyi almaya çalışır. d: 1/30 saniye
  const t = d / 30, so = t - Z.son, yk = ['#38c6f4', '#ff7a45']; x.fillStyle = '#182036'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2b3759'; x.lineWidth = 3; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(i * 80, 0); x.lineTo(i * 80, h); x.stroke(); } for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(0, i * 80); x.lineTo(w, i * 80); x.stroke(); }
  const can = kis(1 - ara(t, 48, Z.son)); x.fillStyle = '#fff3d2'; x.beginPath(); x.moveTo(w / 2, 104); x.lineTo(w / 2 + 44, 160); x.lineTo(w / 2, 216); x.lineTo(w / 2 - 44, 160); x.fill(); x.fillStyle = '#2b3759'; x.fillRect(w / 2 - 90, 64, 180, 14); x.fillStyle = yk[1]; x.fillRect(w / 2 - 90, 64, 180 * can, 14);
  for (let i = 0; i < 8; i++) { const s = i & 1, yak = gec(t, 48, Z.son), q = mix(230, 92, yak) + Math.sin(t * 2 + i * 2) * 22, a = (s ? 0 : PI) + ((i >> 1) - 1.5) * .62 + Math.sin(t * 1.3 + i) * .16, X = w / 2 + Math.cos(a) * q, Y = h / 2 + Math.sin(a) * q * .62; if (!s && so > .1) continue; x.fillStyle = yk[s]; x.beginPath(); x.arc(X, Y, 15, 0, 7); x.fill(); if (so < 0 && (d + i * 5) % 14 < 5) { x.strokeStyle = yk[s]; x.lineWidth = 5; x.beginPath(); x.moveTo(X, Y); x.lineTo(mix(X, w / 2, .7), mix(Y, h / 2, .7)); x.stroke(); } }
  if (so > 0) { const k = gec(so, 0, .5); x.save(); x.beginPath(); x.arc(w / 2, h / 2, 380 * k, 0, 7); x.clip(); x.fillStyle = yk[1]; x.fillRect(0, 0, w, h); x.fillStyle = '#ffa36f'; for (let i = 0; i < 12; i++) { const a = i * PI / 6 + so * .4; x.beginPath(); x.moveTo(w / 2, h / 2); x.lineTo(w / 2 + Math.cos(a) * 420, h / 2 + Math.sin(a) * 420); x.lineTo(w / 2 + Math.cos(a + .26) * 420, h / 2 + Math.sin(a + .26) * 420); x.fill(); } yildizCiz(x, w / 2, h / 2, 110 * geri(ara(so, .3, .8)), '#fff'); x.restore(); }
});
{ const g = ogrup(T17, 0, 2.1, AR + .06); blok(g, 1.5, .76, .05, '#14171f', 0, -.38, 0, .02); oekle(new T.PlaneGeometry(1.42, .7), new T.MeshBasicMaterial({ map: arena, toneMapped: false }), g, 0, 0, .04).castShadow = false; }
const seyirciKur = (p, x, z, ry, n) => { const g = golgesiz(kisi(p, { ust: UST[(n * 5 + 2) % 8], sac: SAC[(n * 3 + 1) % 5], ten: TEN[(n + 1) % 4], uzun: n % 4 === 1, boy: .75 + (n * 3 % 4) * .02 })); g.position.set(x, ZE, z); g.rotation.y = ry; return { g, n, y0: ry }; };
const seyirci = [[-2.05, -.95, PIY], [-2.05, -1.85, PIY], [-2.05, -2.75, PIY], [2.05, -.95, -PIY], [2.05, -1.85, -PIY], [2.05, -2.75, -PIY], [-1.5, -4.5, .3], [1.24, -4.6, -.3], [-1.98, -4.0, .8], [1.8, -4.15, -.7]].map(([x, z, ry], n) => seyirciKur(T17, x, z, ry, n));
const KUPA = ogrup(sc); { const m = { metalness: .75, roughness: .22 }, c = '#e9edf5'; sil(KUPA, .075, .085, .07, '#1b1f29', 0, 0, 0, 20); sil(KUPA, .02, .04, .1, c, 0, .07, 0, 14, m); oekle(new T.LatheGeometry([[0, .16], [.05, .165], [.095, .22], [.115, .32], [.12, .36], [.105, .36], [.09, .25], [0, .2]].map(a => new T.Vector2(...a)), 28), std(c, { ...m, side: T.DoubleSide }), KUPA); [-1, 1].forEach(s => { oekle(new T.TorusGeometry(.055, .011, 8, 18), std(c, m), KUPA, s * .13, .28, 0); }); birlestir(KUPA); }
sil(T17, .16, .2, .6, ahsap2, 0, ZE, -4.0, 24); sil(T17, .19, .19, .03, sari, 0, ZE + .6, -4.0, 24);
const GECEN = kisi(sc, { ust: '#3f7f86', sac: SAC[1], ten: TEN[1] }), EKK = ogrup(sc); EKK.rotation.order = 'YXZ'; blok(T17, .5, MASA - ZE, .5, '#2a3040', -1.0, ZE, -3.92, .03); blok(EKK, .7, .44, .05, '#14171f', 0, 0, 0, .015); birlestir(EKK);   // ekranını kucağında getiren oyuncu: dönem onun arkasında değişir
const GY = yolKur([[46.9, .62, .9], [47.5, .74, .1], [47.92, .66, -.62], [DN[3], .2, -.94], [48.6, .06, -1.75], [49.4, -.3, -3.1], [49.9, -.36, -3.72], [50.7, -.36, -3.72], [51.6, -.98, -4.52]]), KAZANAN = takim[1][3], KZY = yolKur([[53.3, 1.42, -3.2], [53.9, 1.2, -3.88], [54.7, 0, -3.64]]);
const turnuvaKare = t => {
  arena.ciz(Math.round(t * 30)); const so = t - Z.son, ger = gec(t, 49.9, 52.2), sev = gec(t, Z.son + .1, Z.son + .5), zp = (n, h = .08) => Math.abs(Math.sin(so * 5.2 + n)) * h * sev * (1 - .7 * gec(t, 55, 56.4));
  takim.forEach((l, k) => l.forEach(({ g, n, k: kl }, i) => {
    const u = g.userData, kalk = k ? sev : 0; if (k && i === 3 && t > 53.25) return; u.ic.position.y = mix(-.27, 0, kalk); u.bac.forEach(b => b.rotation.x = mix(-1.42, 0, kalk)); u.diz.forEach(b => b.rotation.x = mix(1.36, 0, kalk)); g.position.y = ZE + (k ? zp(n) : 0); g.position.x = (k ? 1 : -1) * 1.6; g.position.z = TZ[i]; g.rotation.y = k ? -PIY : PIY; g.scale.setScalar(.74);
    u.ic.rotation.set(mix(.04, .27, ger) * (1 - sev) + (k ? 0 : .3 * sev), 0, 0); u.kol.forEach((e, j) => { const s = j ? 1 : -1; e.scale.set(1, 1, 1); if (k) e.rotation.set(mix(-1.05 + Math.sin(t * 15 + n * 2 + j) * .05 * (1 - sev), -2.9 + Math.sin(t * 8 + n) * .15, sev), 0, s * mix(-.12, .3, sev)); else e.rotation.set(mix(-1.05 + Math.sin(t * 15 + n * 2 + j) * .05 * (1 - sev), -.35, sev), 0, -.12 * s); });
    u.bas.rotation.set(k ? -.1 * sev : .1 + .38 * sev, Math.sin(t * .9 + n * 2) * .06 * (1 - ger), 0); }));
  { const { g } = KAZANAN, u = g.userData; if (t > 53.25) { const y = KZY(t); u.ic.position.y = 0; yer(g, y.x, y.z, aciya(aciya(-PIY, y.yon, y.hiz), PI + PI * gec(t, 55.05, 55.75), gec(t, 54.2, 54.6))); g.position.sub(S0.position); sal(g, y, 4.6); } }
  { const { g } = KAZANAN, k = gec(t, Z.kupa - .3, Z.kupa), y = gec(t, Z.kupa + .2, Z.kupa + 1); KUPA.position.set(DX, ZE + .63, DZ - 4); KUPA.position.lerp(dunya(g, 0, mix(.86, 2.04, y), mix(.49, .1, y), v2), gec(t, Z.kupa - .05, Z.kupa + .15)); KUPA.position.y += Math.sin(t * 6) * .02 * y * (1 - gec(t, 56, 56.5)); if (k) g.userData.kol.forEach((e, i) => { const a = (i ? 1 : -1) * .07; dunya(KUPA, Math.cos(g.rotation.y) * a, .05, -Math.sin(g.rotation.y) * a, v3); uzat(e, v3, .6, k); }); }   // önce kaidesinden alır, sonra dönüp kaldırır
  seyirci.forEach(({ g, n, y0 }) => { const u = g.userData; g.position.y = ZE + zp(n * 1.3, .1); u.ic.rotation.set(.16 * ger * (1 - sev), 0, Math.sin(t * 1.4 + n) * .02); u.kol.forEach((e, j) => e.rotation.set(mix(n % 3 ? 0 : -.9 * ger, -2.85 + Math.sin(t * 8 + n + j) * .2, sev), 0, (j ? 1 : -1) * mix(n % 3 ? .12 : -.25, .32, sev))); u.bas.rotation.set(.12 * ger * (1 - sev), Math.sin(t * .8 + n * 2) * .12 * (1 - ger), 0); });
  // genç Fatih seyircilerin arasında, babası arkasında
  const DUR = { yol: 0, hiz: 0 }; yer(genc, -.6, -4.42, .1); sal(genc, DUR, 1); genc.position.y += zp(.4, .11); yer(baba, .62, -4.62, -.1); sal(baba, DUR, 1); genc.userData.ic.rotation.x = .12 * ger * (1 - sev);
  genc.userData.kol.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.x = mix(0, -2.9 + Math.sin(t * 8 + i) * .15, sev); e.rotation.z = s * mix(.12, .35, sev); }); baba.userData.kol.forEach((e, i) => { const a = arasi(t, Z.son + .3, Z.son + .7, 57.8, 58); e.rotation.set(mix(0, -1.5 + Math.sin(t * 11) * .1, a), 0, (i ? 1 : -1) * mix(.12, -.42, a)); });   // alkış
  basi(genc, YUZ); basi(baba, BYUZ); v2.set(DX, .95, DZ - 1.8); bak(genc, v2, 1 - sev * .8); bak(baba, v2, 1 - sev); bak(baba, YUZ, sev * .8, 1.3); yuzu(genc.userData, Math.max(sev, .15), t, [49.5, 51.8, 54.4]);
};
const gecenKare = t => {   // ekranı masanın ucundaki dolaba yatırır, seyirciye karışır
  const y = GY(t), k = gec(t, 50.05, 50.6), u = GECEN.userData, sev = gec(t, Z.son + .12, Z.son + .5); yer(GECEN, y.x, y.z, aciya(aciya(-PIY, y.yon, y.hiz), .15, gec(t, 51.1, 51.6))); sal(GECEN, y, 4.4); u.ic.rotation.x = .28 * tepe(ara(t, 49.8, 50.9)); dunya(GECEN, 0, .78, .36, EKK.position).lerp(v2.set(DX - .92, MASA + .03, DZ - 3.72), k); EKK.rotation.set(-PIY * k, aciya(GECEN.rotation.y, PIY, k), 0);
  const e0 = 1 - gec(t, 50.6, 50.9); if (e0) u.kol.forEach((e, i) => uzat(e, dunya(EKK, i ? .3 : -.3, .16 * (1 - k), -.02, v3), .6, e0)); if (sev) { GECEN.position.y += Math.abs(Math.sin((t - Z.son) * 5.2 + 2)) * .09 * sev * (1 - .7 * gec(t, 55, 56.4)); u.kol.forEach((e, i) => e.rotation.set(-2.85 * sev + Math.sin(t * 8 + i) * .2 * sev, 0, (i ? 1 : -1) * mix(.12, .32, sev))); }
};

// ================= GECE: turnuvadan sonra boş dükkân. Baba sandalyeleri toplar, Fatih tek yanan ekranın başında; oyun yavaşça koda döner =================
const N17 = DON[5], KAPALI = std('#0d1018', { roughness: .3 }), FZ = -2.55, FX = -1.34;
[-4.45, -3.5, FZ, -1.6].forEach((z, i) => { yeniMasa(N17, z, i, -1, 1.88, .92, KAPALI); if (z !== FZ && i) koltuk(N17, -1.36, z, -PIY + (i - 2) * .1); });
[-3.5, -2.55, -1.6].forEach((z, i) => { yeniMasa(N17, z, i, 1, 1.88, .92, KAPALI); koltuk(N17, 1.36, z, PIY + (1 - i) * .12); });
const FKOL = koltuk(N17, FX, FZ, -PIY), GKOL = koltuk(N17, 0, 0, 0);   // Fatih'in koltuğu; babanın yerine ittiği koltuk
{ const g = ogrup(N17, 1.3, 1.3, AR + .13); K3(g, -.32, .32, -.03, 0, -.13, .13, ahsap2); [-.22, .22].forEach(x => K3(g, x - .015, x + .015, -.13, -.03, -.12, .06, '#2a3040')); birlestir(g); }   // kupanın rafı
const LMB = V3(-2.02, MASA, FZ - .42); { const g = ogrup(N17, LMB.x, LMB.y, LMB.z); sil(g, .05, .06, .02, '#2b3148', 0, 0, 0, 16); sil(g, .01, .01, .26, '#2b3148', 0, 0, 0, 8); oekle(new T.CylinderGeometry(.045, .09, .1, 18), new T.MeshBasicMaterial({ color: '#ffe2a6', toneMapped: false }), g, 0, .3, 0); birlestir(g); golgesiz(g); }
{ // sınava hazırlık: üst üste kitaplar, kurşun kalem
  const kitap = (x, z, y, ry, c, ad) => { const g = ogrup(N17, x, y, z), h = .036; g.rotation.y = PIY + ry; blok(g, .2, h, .27, '#fffaf0', .004, 0, 0, .004); K3(g, -.104, .1, h, h + .005, -.138, .138, c); K3(g, -.104, .1, -.001, .004, -.138, .138, c); K3(g, -.106, -.1, 0, h + .004, -.138, .138, c); birlestir(g); golgesiz(g); const m = oekle(new T.PlaneGeometry(.19, .26), new T.MeshStandardMaterial({ roughness: .8, map: doku(380, 520, (k, w, h) => { k.fillStyle = c; k.fillRect(0, 0, w, h); k.fillStyle = '#fffaf0'; k.fillRect(24, 70, w - 48, 120); yz(k, ad, w / 2, 152, '700 64px Dm', '#1b2238', 'center'); k.strokeStyle = '#fffaf0'; k.lineWidth = 10; k.strokeRect(120, 290, 140, 140); k.beginPath(); k.moveTo(120, 430); k.lineTo(260, 290); k.stroke(); }) }), g, .002, h + .0062, 0); m.rotation.x = -PI / 2; m.castShadow = false; };
  kitap(-1.72, -3.24, MASA, .3, '#2f8f6b', 'Fizik'); kitap(-1.7, -3.22, MASA + .042, -.12, '#d8432f', 'Matematik'); kitap(-1.7, -2.13, MASA, .25, '#2f6fb0', 'Türkçe');
  const k = ogrup(N17, -1.6, MASA + .009, -2.9); k.rotation.set(0, .35, 0); const a = ogrup(k); a.rotation.z = PI / 2; sil(a, .0075, .0075, .15, sari, 0, 0, 0, 6); sil(a, .001, .0075, .022, '#f0d0a0', 0, .15, 0, 6); sil(a, .0078, .0078, .014, '#e88f8f', 0, -.014, 0, 8); birlestir(k); golgesiz(k); }
K3(N17, .5, .56, 1.12, 1.22, ON - .2, ON - .16, '#fffaf0');   // ışık düğmesi
const GKOD = [['let', ' oda = salon.gece();'], ['', ''], ['for', ' (const isik of oda) {'], ['  isik', '.kapat();'], ['}', ''], ['', ''], ['masam', '.isik.acik();']], GHARF = GKOD.reduce((a, [x, y]) => a + (x + y).length, 0), Kg = { bas: 60.6, son: 64.2 };
const geceT = doku(640, 360, (x, w, h, d) => {   // oyun satır satır karanlığa bırakır yerini, her satıra kod gelir. d: 1/15 saniye
  const t = d / 15, S = 8, hs = h / S, p = ara(t, Kg.bas, Kg.son - 1.2) * S; x.fillStyle = '#7cc3ee'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; [[90, 70, 26], [122, 62, 32], [420, 100, 24], [448, 94, 30]].forEach(([a, b, q]) => { x.beginPath(); x.arc((a - t * 9 % 640 + 700) % 700, b, q, 0, 7); x.fill(); });
  x.fillStyle = '#5fae58'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc((i * 150 - t * 26 % 150), 310, 90, 0, 7); x.fill(); } x.fillStyle = '#b9743f'; x.fillRect(0, 300, w, 60); x.fillStyle = '#4b9347'; x.fillRect(0, 292, w, 14); x.fillStyle = '#e2504a'; x.fillRect(250, 252 - Math.abs(Math.sin(t * 2.4)) * 46, 30, 40);
  let n = Math.round(mix(0, GHARF, ara(t, Kg.bas + .5, Kg.son))); for (let i = 0; i < S; i++) { const a = kis(p - i); if (!a) break; x.globalAlpha = yum(a); x.fillStyle = '#141b30'; x.fillRect(0, i * hs, w, hs + 1); x.globalAlpha = 1; }
  x.font = '600 25px Consolas, monospace'; x.textAlign = 'left'; GKOD.forEach(([a, b], i) => { if (n <= 0) return; const Y = 34 + i * hs, q = a.slice(0, n), s = b.slice(0, Math.max(0, n - a.length)); x.fillStyle = '#ffb84d'; x.fillText(q, 34, Y); const e = 34 + x.measureText(q).width; x.fillStyle = '#d9e4ff'; x.fillText(s, e, Y); n -= (a + b).length; if (n <= 0) { x.fillStyle = '#ffcf5a'; if (d % 12 < 8) x.fillRect(e + x.measureText(s).width + 3, Y - 21, 3, 26); } });
});
{ const e = oekle(new T.PlaneGeometry(.56, .315), new T.MeshBasicMaterial({ map: geceT, toneMapped: false }), N17, -1.88 - .087, MASA + .28, FZ); e.rotation.y = PIY; e.castShadow = false; }
const BN = yolKur([[57.6, .62, -4.0], [58.6, .5, -4.05], [60.6, -.5, -4.35], [61.6, -.5, -4.3], [62.6, .35, -3.1], [63.9, .5, -.7], [64.7, .34, .42], [70, .34, .42]]), FEKR = V3(DX - 1.96, .96, DZ + FZ);
const geceKare = t => {
  geceT.ciz(Math.round(t * 15)); const g = genc, u = g.userData, bk = arasi(t, 57, 58, 60.9, 61.3), y = BN(t);
  yer(g, FX, FZ, -PIY); sal(g, { yol: 0, hiz: 0 }, 1); u.ic.position.y = -.25; u.bac.forEach(b => b.rotation.x = -1.45); u.diz.forEach(b => b.rotation.x = 1.4); u.ic.rotation.x = .06 + .05 * gec(t, 61, 64) + Math.sin(t * 1.5) * .008; const yaz = gec(t, 60.8, 61.4);
  u.kol.forEach((e, i) => uzat(e, v3.set(DX - 1.74 + Math.sin(t * 5 + i) * .012 * yaz, MASA + .04 + Math.max(0, Math.sin(t * 11 + i * PI)) * .016 * yaz, DZ + FZ + (i ? -.1 : .1)), u.kolBoy)); basi(g, YUZ); bak(g, FEKR, .85); yuzu(u, .3 * gec(t, 63.4, 64.4), t, [59.6, 62.2, 64.5, 66.3]);
  // baba koltuğu yerine iter, sonra kapıya yürür; durup oğluna bakar, düğmeye basar, masadaki lamba açık kalır
  const yn = aciya(-1.85, y.yon, y.hiz); yer(baba, y.x, y.z, aciya(yn, -2.6, gec(t, 64.2, 65))); sal(baba, y, 4.3, .4); const kx = Math.min(y.x - .52, .3), kd = gec(t, 60.7, 61.2); GKOL.position.set(t < 61 ? Math.max(kx, -1.22) : -1.22, ZE, mix(y.z, -4.45, t < 61 ? gec(t, 59.6, 60.8) : 1)); GKOL.rotation.y = aciya(-.9, -PIY, gec(t, 58.4, 60.8));
  if (bk) baba.userData.kol.forEach((e, i) => uzat(e, dunya(GKOL, 0, .82, -.12, v3).add(v2.set(0, 0, i ? -.13 : .13)), .6, bk * (1 - kd))); baba.userData.ic.rotation.x += .12 * bk; basi(baba, BYUZ); bak(baba, YUZ, gec(t, 64.2, 64.9)); const d = arasi(t, 64.4, 64.75, 64.95, 65.4); if (d) uzat(baba.userData.kol[0], v3.set(DX + .53, 1.17, DZ + ON - .22), .6, d);
};

// ---- bugünkü salon: gri bölmeler, sarı kenarlar, üstte ışıklı kasalar, geniş ekranlar, sarı şeritli koltuklar
const B26 = DON[6], RENK = ['#ff4f6d', '#F2A900', '#3fdc9a', '#4aa8ff', '#9a7bff'].map(c => new T.MeshBasicMaterial({ color: c, toneMapped: false })), RENK0 = RENK.map(m => m.color.clone());
const koltukO = (() => { const g = new T.Group(), k = '#1b1e26'; blok(g, .4, .09, .4, k, 0, .34, 0, .08); const b = ogrup(g, 0, .42, -.2); b.rotation.x = -.16; blok(b, .38, .62, .09, k, 0, 0, 0, .04); [-1, 1].forEach(s => K3(b, s * .17, s * .2, .05, .6, .03, .055, sari)); blok(b, .22, .16, .1, k, 0, .6, 0, .04); K3(b, -.1, .1, .64, .7, .045, .06, sari); K3(b, -.05, .05, .2, .42, .046, .056, sari); sil(g, .028, .028, .28, '#5d6472', 0, .08, 0, 8); for (let i = 0; i < 5; i++) { const a = i * PI * .4; kup(g, .2, .035, .045, k, Math.cos(a) * .11, .07, Math.sin(a) * .11).rotation.y = -a; } birlestir(g); return golgesiz(g); })();
const genisEk = (g, n) => { const w = .74, e = new T.PlaneGeometry(w, .34, 10, 1), p = e.attributes.position, u = e.attributes.uv; for (let i = 0; i < p.count; i++) { p.setZ(i, (p.getX(i) / w * 2) ** 2 * .06); u.setX(i, u.getX(i) * .62 + n * .29); } e.computeVertexNormals(); oekle(e, oyunM[n % 2], g, 0, MASA + .3, -.14).castShadow = false; blok(g, .8, .39, .03, '#0e1118', 0, MASA + .105, -.175, .012); K3(g, -.02, .02, MASA, MASA + .12, -.2, -.17, '#0e1118'); };
const istasyon = (x, z, ry, n, dolu) => {
  const g = ogrup(B26, x, 0, z), a = .46, gri = '#c3c6cc'; g.rotation.y = ry; [-a, a].forEach(b => { K3(g, b - .012, b + .012, ZE, 1.32, -.38, .22, gri); K3(g, b - .014, b + .014, 1.31, 1.33, -.38, .222, sari); K3(g, b - .014, b + .014, MASA, 1.32, .21, .226, sari); }); K3(g, -a, a, ZE, 1.32, -.385, -.36, '#e4e5e8'); K3(g, -a, a, MASA - .04, MASA, -.37, .26, '#2a2e38'); K3(g, -a, a, MASA - .041, MASA + .002, .26, .275, sari); K3(g, -a, a, 1.32, 1.35, -.385, -.02, gri); K3(g, -a, a, 1.319, 1.351, -.02, -.005, sari);
  genisEk(g, n); blok(g, .38, .02, .13, '#14171f', -.04, MASA, .13, .02); K3(g, -.21, .13, MASA + .02, MASA + .023, .08, .18, RENK[(n + 3) % 5]); blok(g, .06, .025, .09, '#14171f', .24, MASA, .13, .02);
  blok(g, .2, .4, .32, '#14171f', -.16, 1.35, -.2, .02); K3(g, -.24, -.08, 1.39, 1.71, -.041, -.038, RENK[n % 5]); K3(g, -.2, -.12, 1.43, 1.67, -.037, -.035, '#14171f'); birlestir(g); golgesiz(g);
  const k = koltukO.clone(); k.position.set(x + Math.sin(ry) * .68, ZE, z + Math.cos(ry) * .68); k.rotation.y = ry + PI + (dolu ? 0 : .5); B26.add(k);
  if (dolu) { const o = { g: kisi(B26, { ust: UST[(n * 3 + 1) % 8], sac: SAC[n % 5], ten: TEN[n % 4], uzun: n % 4 === 2, boy: .74 }), n: n + 20 }; o.g.position.copy(k.position); o.g.rotation.y = ry + PI; otur(o.g); kulaklik(o.g); OYUNCU.push(o); }
};
[.45, -.5, -1.45, -2.4, -3.35, -4.3].forEach((z, i) => { istasyon(-1.88, z, PIY, i, i !== 4); istasyon(1.88, z, -PIY, i + 6, i !== 1); });
[-1, 1].forEach(s => { K3(B26, s * 2.285, s * 2.31, ZE, 2.45, AR, ON - .15, '#4b4a50'); K3(B26, s * .58, s * 2.3, ZE, 2.45, AR, AR + .028, '#4b4a50'); K3(B26, s * 2.27, s * 2.29, 2.36, 2.39, AR, ON - .2, RENK[4]).castShadow = false; }); K3(B26, -2.3, 2.3, ZE, ZE + .006, AR, ON - .15, '#b9b6b1');
const tostcu = kisi(sc, { ust: '#2b3148', sac: SAC[1], ten: TEN[2], onluk: '#F2A900' }), TABAK = ogrup(sc); { sil(TABAK, .12, .09, .015, '#fffaf0', 0, 0, 0, 24); [-.03, .035].forEach((x, i) => { const t = ogrup(TABAK, x, .018, i * .02); t.rotation.y = .5 + i * .5; blok(t, .1, .022, .1, '#d9974c', 0, 0, 0, .015); blok(t, .104, .012, .104, '#ffd35a', 0, .022, 0, .01); blok(t, .1, .022, .1, '#c98442', 0, .034, 0, .015); }); birlestir(TABAK); golgesiz(TABAK); }
const TOY = yolKur([[77.9, -.1, -4.4], [79.3, -.45, -1.9], [80.2, -.72, -.12], [82.3, -.72, -.12]]), tostKare = t => { const y = TOY(t), k = gec(t, 80.3, 80.9); yer(tostcu, y.x, y.z, aciya(aciya(0, y.yon, y.hiz), -PIY, gec(t, 79.8, 80.3))); sal(tostcu, y, 4.4); dunya(tostcu, .1, .95, .42, TABAK.position); TABAK.position.lerp(v2.set(DX - 1.68, MASA + .003, DZ + .02), k); tostcu.userData.ic.rotation.x = .25 * tepe(ara(t, 80.2, 81.4)); uzat(tostcu.userData.kol[1], dunya(TABAK, 0, .01, 0, v3), .6, 1 - gec(t, 80.6, 80.9)); };

// ---- tabela değişir: iki küçük iskele, iki ip. Eski levha iner, yenisi arkasından yükselir; çatıdaki logo yattığı yerden kalkar
const ISKELE = ogrup(S0), PLY = 1.12; [-1.5, 1.5].forEach(x => { const c = '#b98552', d = '#d9a441'; blok(ISKELE, 1.0, .06, .5, c, x, PLY - .06, ON + .92, .02); [-.44, .44].forEach(a => [-.2, .2].forEach(b => K3(ISKELE, x + a - .025, x + a + .025, 0, PLY - .05, ON + .92 + b - .025, ON + .92 + b + .025, d))); [.35, .7].forEach(y => { [-.2, .2].forEach(b => K3(ISKELE, x - .44, x + .44, y, y + .04, ON + .91 + b, ON + .93 + b, d)); K3(ISKELE, x - .45, x - .43, y, y + .04, ON + .72, ON + 1.12, d); }); }); birlestir(ISKELE);
const IP = [-1.15, 1.15].map(x => { const m = sil(sc, .012, .012, 1, '#efe6d2', DX + x, 0, 0, 6); m.castShadow = false; return m; });
const ESKT = [[65.6, 0, 2.72, ON + .05, 0], [66.1, 0, 2.72, ON + .5, 0], [68.5, 0, .02, ON + .5, 0]], YENT = [[68.6, 0, .02, ON + .27, 0], [70.1, 0, 2.72, ON + .27, 0], [70.6, 0, 2.72, ON + .03, 0]];   // eskisi inerken bu taraftan salonun penceresini kapatır: geceden 2026'ya onun arkasında geçilir
const tabelaKare = (t, E) => {   // 6: iş sürüyor, 7: aynı akşam, iş bitmiş
  koy(ESKI, E < 5 ? [[0, 0, 2.72, ON + .05, 0], [1, 0, 2.72, ON + .05, 0]] : ESKT, t); ESKI.position.add(G.position); koy(TB26, YENT, t); LOGO26.rotation.x = -1.5 * (1 - geri(ara(t, 69.7, 71))); YAN26.visible = E > 6; if (E < 6) return;
  const y0 = t < 68.6 ? ESKI : TB26, ust = y0.position.y + (t < 68.6 ? .7 : .78); IP.forEach(m => { m.position.y = ust; m.position.z = DZ + (y0 === ESKI ? y0.position.z - DZ : y0.position.z); m.scale.y = Math.max(.01, 4.35 - ust); m.visible = E === 6 && t < 70.6; });
  if (E === 6) {
    const tut = Math.max(0, arasi(t, 75.7, 76.1, 76.9, 77.3)), g = t < 68.6 ? ESKI : TB26, en = t < 68.6 ? 1.5 : 1.75, ys = Math.max(g.position.y, 1.9), gz = g.position.z + (g === ESKI ? 0 : DZ); yer(baba, -1.5, 0, PI); baba.position.set(DX - 1.5, PLY, DZ + ON + .74); sal(baba, { yol: 0, hiz: 0 }, 1); baba.userData.kol.forEach((e, i) => uzat(e, v3.set(DX - en + (i ? -.12 : .3), ys + .02, gz + .06), .6, tut)); bak(baba, v2.set(DX - .6, g.position.y + .4, DZ + ON + .3), .9);
    yetiskin.koy(t, { x: DX + 1.5, y: PLY, z: DZ + ON + .74, yon: PI, bak: .35, egil: g.position.y < 1.8 ? .3 : -.15, el: v2.set(DX + en - .05, ys + .02, gz + .06), k: tut });
  } else if (t < 80.7) {   // açılıştaki ikili, açılıştaki yerlerinde
    const d = arasi(t, 75.9, 76.5, 77.9, 78.5), o = gec(t, 76.3, 77); yer(baba, .24, 2.86, PI); sal(baba, { yol: 0, hiz: 0 }, 1); basi(baba, BYUZ); yetiskin.koy(t, { x: DX - .42, y: 0, z: DZ + 2.9, yon: PI, bak: 1.0 * d, egil: -.32 * gec(t, Z.yan2, Z.yan2 + .5) * (1 - d) }); bak(baba, TABELA, gec(t, Z.yan2, Z.yan2 + .5) * (1 - d)); bak(baba, yetiskin.omuz(v2).setY(1.3), d, 1.3); if (o) uzat(baba.userData.kol[1], yetiskin.omuz(v3).add(v2.set(.05, -.24, .03)), .6, o);
  }
};

// ---- üst kat: yazılım odası. Döşeme, masa, ekran; köşedeki merdiven boşluğundan aşağının ışığı gelir
const ODA = ogrup(S0), OY = KAT + .08, OT = 4.28; {
  const d = '#f0dcc2', w = '#efe4d6'; K3(ODA, -2.32, 2.32, OY - .02, OY, -2.42, ON - .12, '#b98a62'); for (let i = 0; i < 9; i++) K3(ODA, -2.3, 2.3, OY, OY + .002, .8 - i * .38, .81 - i * .38, '#9a6b42'); K3(ODA, -2.32, 2.32, OT, OT + .02, -2.42, ON - .12, w); [-1, 1].forEach(s => K3(ODA, s * 2.3, s * 2.32, OY, OT, -2.42, ON - .12, d)); K3(ODA, -2.32, 2.32, OY, OT, -2.42, -2.4, d);
  [-1, 1].forEach(s => K3(ODA, s * .4, s * 2.32, OY, OT, ON - .16, ON - .14, d)); K3(ODA, -.41, .41, OY, 3.69, ON - .16, ON - .14, d); K3(ODA, -.41, .41, 4.19, OT, ON - .16, ON - .14, d);
  const m = ogrup(ODA, 1.86, OY, -.55); m.rotation.y = -PIY; K3(m, -.62, .62, .56, .6, -.3, .32, '#c98a55'); [-.56, .56].forEach(x => [-.25, .27].forEach(z => K3(m, x - .02, x + .02, 0, .56, z - .02, z + .02, '#2a3040'))); blok(m, .22, .015, .16, '#14171f', 0, .6, -.16, .03); K3(m, -.02, .02, .6, .74, -.2, -.17, '#14171f'); blok(m, .86, .46, .03, '#14171f', 0, .68, -.17, .012); blok(m, .4, .02, .14, '#2b3148', 0, .6, .12, .02); for (let r = 0; r < 3; r++) K3(m, -.18, .18, .62, .624, .07 + r * .04, .098 + r * .04, '#8f9bc0'); sil(m, .035, .03, .08, '#F2A900', .42, .6, .08, 16);
  sil(m, .05, .06, .02, '#2b3148', -.48, .6, -.05, 16); sil(m, .012, .012, .3, '#2b3148', -.48, .6, -.05, 8); oekle(new T.CylinderGeometry(.04, .09, .1, 18), new T.MeshBasicMaterial({ color: '#ffe2a6', toneMapped: false }), m, -.48, .93, -.05);
  const r = ogrup(ODA, 1.9, OY, .55); K3(r, .15, .38, .5, .53, -.4, .3, ahsap2); [['#e2604a', .16], ['#2f7fd1', .2], ['#4f9a63', .14], ['#F2A900', .19], ['#f3efe6', .17]].forEach(([c, h], i) => K3(r, .17, .33, .53, .53 + h, -.36 + i * .075, -.3 + i * .075, c)); { const s = ogrup(ODA, 2.0, OY, .75); sil(s, .1, .08, .18, '#f3efe6', 0, 0, 0, 14); for (let i = 0; i < 6; i++) { const e = oekle(new T.SphereGeometry(.09, 10, 8), std(i % 2 ? '#4f9a63' : '#6fae5e'), s, Math.cos(i * 1.1) * .07, .32 + (i % 3) * .09, Math.sin(i * 1.1) * .07); e.scale.set(.6, 1.6, .6); } }
  const g = doku(128, 128, x => { const q = x.createRadialGradient(64, 64, 6, 64, 64, 92); q.addColorStop(0, '#a48cff'); q.addColorStop(.6, '#4a5fd0'); q.addColorStop(1, '#232a5a'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); }), b = oekle(new T.PlaneGeometry(1.0, .8), new T.MeshBasicMaterial({ map: g, toneMapped: false }), ODA, -1.6, OY + .004, -1.7); b.rotation.x = -PI / 2; b.castShadow = false; [[-1.1, -2.1, -1.1, -1.3], [-2.1, -1.3, -1.1, -1.3]].forEach(([a, c, e, f]) => { K3(ODA, a - .015, e + .015, OY + .42, OY + .45, c - .015, f + .015, '#2b3148'); for (let i = 0; i <= 5; i++) K3(ODA, mix(a, e, i / 5) - .01, mix(a, e, i / 5) + .01, OY, OY + .43, mix(c, f, i / 5) - .01, mix(c, f, i / 5) + .01, '#2b3148'); });
  birlestir(ODA); golgesiz(ODA);
}
const KOD = [['const', ' lamba = pencere.ac();'], ['', ''], ['function', ' yolaCik(isik) {'], ['  isik', '.parla();'], ['  return', ' isik.git(komsu);'], ['}', ''], ['', ''], ['yolaCik', '(lamba);']], HARF = KOD.reduce((a, [x, y]) => a + (x + y).length, 0);
const kodT = doku(1024, 540, (x, w, h, d) => { x.fillStyle = '#141b30'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d2744'; x.fillRect(0, 0, w, 44); ['#e2604a', '#F2A900', '#4fae6f'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(28 + i * 30, 22, 9, 0, 7); x.fill(); }); let n = d < 0 ? HARF : d, son = [92, 100]; x.font = '600 38px Consolas, monospace'; x.textAlign = 'left'; KOD.forEach(([a, b], i) => { const Y = 100 + i * 54; x.fillStyle = '#52608a'; x.fillText(i + 1, 34, Y); const p = a.slice(0, n), q = b.slice(0, Math.max(0, n - a.length)); if (n > 0) { x.fillStyle = '#ffb84d'; x.fillText(p, 92, Y); const e = 92 + x.measureText(p).width; x.fillStyle = '#d9e4ff'; x.fillText(q, e, Y); son = [e + x.measureText(q).width, Y]; } n -= (a + b).length; }); x.fillStyle = '#ffcf5a'; if (d < 0 || d % 6 < 4) x.fillRect(son[0] + 3, son[1] - 32, 4, 40); });
const kodM = new T.MeshBasicMaterial({ map: kodT, toneMapped: false }), KODE = oekle(new T.PlaneGeometry(.82, .42), kodM, S0, 1.86 + .15, OY + .91, -.55); KODE.rotation.y = -PIY; KODE.castShadow = false;
const PEN = V3(DX, 3.94, DZ + ON), EKRC = V3(DX + 1.98, OY + .91, DZ - .55), ODAK = .47;   // ODAK: model ayakta durur; oturuyor görünsün diye döşemeye bu kadar iner, bacaklar masanın ve koltuğun arkasında kalır
const okoltuk = koltukO.clone(); okoltuk.position.set(1.02, OY, -.55); okoltuk.rotation.y = PIY; S0.add(okoltuk);
const odaKare = t => {
  const bas = tepe(ara(t, Z.tus - .25, Z.tus + .25)), yaz = t < Z.tus - .6 ? 1 : 0; kodT.ciz(Math.min(HARF, Math.round(mix(30, HARF, ara(t, 82.3, Z.tus - .6))))); kodM.color.setScalar(1 + 1.6 * tepe(ara(t, Z.tus, Z.tus + .5)));
  yetiskin.koy(t, { x: DX + 1.2, y: OY - ODAK, z: DZ - .55, yon: PIY, bak: -.7 * gec(t, 87.1, 87.6), egil: .1 * (1 - gec(t, 86.9, 87.3)), iki: 1, k: 1, el: v2.set(DX + 1.72, OY + .66 + (yaz ? Math.abs(Math.sin(t * 13)) * .022 : .07 * tepe(ara(t, Z.tus - .5, Z.tus))) - bas * .02, DZ - .42 + (yaz ? Math.sin(t * 7) * .03 : 0)) });
};

// ---- mahalle ve pencereden çıkan ışık
const MAH = mahalleKur(sc); MAH.g.visible = false; MAH.sig.material = sig.material;
// pencereden çıkan ışık: yumuşak parıltı ve arkasında incelen iz. [saniye, x, y, z] dünyada: ekran, pencere, köprü, yol, Sophram'ın terası
const PARIL = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 'rgba(255,252,236,1)'], [.1, 'rgba(255,236,180,.95)'], [.26, 'rgba(255,204,110,.42)'], [.55, 'rgba(255,170,70,.12)'], [1, 'rgba(255,150,50,0)']].forEach(a => g.addColorStop(...a)); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
const TOP = Array.from({ length: 34 }, (_, i) => { const m = new T.Sprite(new T.SpriteMaterial({ map: PARIL, blending: T.AdditiveBlending, transparent: true, depthWrite: false, fog: false, toneMapped: false, opacity: i ? .5 * (1 - i / 34) ** 1.6 : 1 })); sc.add(m); return m; });
const UK = [[Z.tus + .1, EKRC.x - .05, EKRC.y, EKRC.z], [86.95, DX + .75, 4.02, DZ - .1], [87.5, DX + .02, 3.92, DZ + ON + .1], [87.95, .3, 3, -10.9], [88.3, -.8, 2.1, -8], [88.9, -.75, 1.5, -3.4], [89.6, 0, 1.8, 1], [90.1, 1.6, 2.4, 4.8], [Z.sop, 3.6, 2.2, 5.2]];
const isikYolu = t => TOP.forEach((m, i) => { const a = t - i * .017; m.visible = a > UK[0][0] && t < Z.sop + .45; if (!m.visible) return; m.position.set(...anahtar(UK, a)); const dis = gec(a, 87.3, 88.1), son = 1 - gec(t, Z.sop, Z.sop + .45); m.scale.setScalar(mix(.34, 1.45, dis) * (i ? mix(.55, .12, i / 34) : 1) * gec(a, UK[0][0], UK[0][0] + .25) * (.2 + .8 * son)); });
const CAMO0 = Rk('#4d6b7d'), CAMO1 = Rk('#ffe0a0');
const sonKare = t => {
  const E = donem(t), ust = t > 80.3 && t < 89.3; ODA.visible = ust; KODE.visible = okoltuk.visible = ust; const y = gec(t, Z.oda, Z.oda + .2), ac = gec(t, Z.oda + .5, 82.4) * (1 - gec(t, 88.5, 89.3)); camO.color.copy(CAMO0).lerp(CAMO1, y); camO.emissive.copy(CAMO1); camO.emissiveIntensity = .85 * y; camO.opacity = 1 - .96 * ac;
  MAH.g.visible = t > 84.7; KIYI.visible = !MAH.g.visible; CYFT.visible = E === 7; if (MAH.g.visible) MAH.kare(t, 1, gec(t, Z.sop, Z.sop + .7)); isikYolu(t); yetiskin.g.visible = E > 5 && (t < 80.7 || t > 81.7 && t < 89.3); if (t > 81.7 && t < 89.3) odaKare(t);
  tostcu.visible = TABAK.visible = t > 77.3 && t < 82.3; if (tostcu.visible) tostKare(t); const g = E > 5 ? (E === 6 ? 1 : guc(t)) : 1; RENK.forEach((m, i) => m.color.copy(RENK0[i]).multiplyScalar(mix(.12, 1, g))); oyunM.forEach(m => m.color.setScalar(E === 7 ? mix(.1, 1, g) : 1)); if (E > 4) camS.opacity = E === 5 ? mix(.34, .05, gec(t, 64.9, 66.8)) : E === 6 ? .1 : camS.opacity;
};

// bisiklet yandan; mil yerelde x boyunca
const bisiklet = (x, z, ry, c, s = 1) => {
  const g = ogrup(sc, DX + x, 0, DZ + z), k = '#22283a', boru = (x0, y0, x1, y1, q = .017, r = c) => { const l = Math.hypot(x1 - x0, y1 - y0), m = sil(g, q, q, l, r, x0, y0, 0, 8); m.rotation.z = -Math.atan2(x1 - x0, y1 - y0); };
  g.rotation.set(0, ry, 0); [-.36, .36].forEach(a => { oekle(new T.TorusGeometry(.225, .02, 8, 28), std(k), g, a, .245, 0); for (let i = 0; i < 4; i++) { const m = kup(g, .43, .006, .006, '#c9ced8', a, .245, 0); m.rotation.z = i * PI / 4; } });
  boru(-.36, .245, -.02, .23); boru(-.36, .245, -.13, .56); boru(-.02, .23, -.15, .62); boru(-.02, .23, .27, .55); boru(-.13, .54, .27, .58); boru(.36, .245, .25, .7); blok(g, .2, .05, .1, k, -.16, .61, 0, .04); K3(g, .23, .27, .69, .72, -.17, .17, k); [-.17, .17].forEach(a => K3(g, .16, .26, .69, .725, a - .015, a + .015, k)); K3(g, -.06, .02, .19, .22, -.1, .1, k); sil(g, .06, .06, .02, k, -.02, .23, 0, 14).rotation.x = PI / 2;
  birlestir(g); g.userData.s = s; return g;
};
const BIS = [bisiklet(-1.55, 1.62, 0, '#e2304a'), bisiklet(1.62, 1.66, PI, '#2f7fd1')]; bisiklet(-4.5, 1.72, .12, '#2f9e6a');   // müşteri bisikletleri sonraki yıllarda gelir
{ const f = grup(D, DX - 3.22, 0, DZ - .35); sil(f, .04, .055, .5, '#7d5638', 0, 0, 0, 8); [[0, .62, 0, .2, 0], [.12, .52, .06, .14, 1], [-.12, .53, -.04, .14, 1]].forEach(([a, b, d, q, i]) => ekle(new T.IcosahedronGeometry(q, 2), std(i ? '#6fae5e' : '#4f9a63', { flatShading: true }), f, a, b, d)); sil(D, .3, .34, .08, '#b9a684', DX - 3.22, 0, DZ - .35, 18); }   // yeni dikilmiş fidan

// ================= GÖKYÜZÜ VE IŞIK =================
// her satır günün bir saati; geçişler bilerek uzun: günler hızla dönerken parlaklık sıçramasın
const GUN = [
  { s: 0,    ust: '#18265a', orta: '#33447f', ufuk: '#5a68a0', deniz: '#173a5c', sig: '#23597a', gok: '#8f9fe0', yer: '#5c5878', hi: .3, ort: .06, poz: 1.12, lamba: 1 },
  { s: 2.4,  ust: '#1f2f68', orta: '#48528e', ufuk: '#8a7bb0', deniz: '#1a4263', sig: '#27627e', gok: '#98a4e2', yer: '#66607c', hi: .36, ort: .08, poz: 1.1, lamba: 1 },
  { s: 7.8,  ust: '#5c96cf', orta: '#e2b9b0', ufuk: '#ffc996', deniz: '#23697a', sig: '#2f888c', gok: '#c6d0f0', yer: '#a88468', hi: .92, ort: .25, poz: 1, lamba: .45 },
  { s: 11,   ust: '#5fb0e8', orta: '#bfe0ee', ufuk: '#f3f0df', deniz: '#17757f', sig: '#2b9695', gok: '#e2f1ff', yer: '#cfa67a', hi: 1, ort: .32, poz: .93, lamba: 0 },
  { s: 14,   ust: '#5fb0e8', orta: '#c4e1ec', ufuk: '#f6efda', deniz: '#17757f', sig: '#2b9695', gok: '#e2f1ff', yer: '#cfa67a', hi: 1, ort: .32, poz: .93, lamba: 0 },
  { s: 17.6, ust: '#5a86c4', orta: '#f0bd95', ufuk: '#ffb775', deniz: '#22657a', sig: '#2e8088', gok: '#d2cbe4', yer: '#b08468', hi: .95, ort: .26, poz: .99, lamba: .5 },
  { s: 20.2, ust: '#31478c', orta: '#a477a2', ufuk: '#f0937c', deniz: '#1f4a69', sig: '#296680', gok: '#a7abe4', yer: '#746480', hi: .66, ort: .16, poz: 1.07, lamba: 1 },
  { s: 22.6, ust: '#1b2a60', orta: '#40508e', ufuk: '#7a72a6', deniz: '#183d5f', sig: '#245c7b', gok: '#929fe0', yer: '#5f5a7a', hi: .32, ort: .065, poz: 1.12, lamba: 1 }];
GUN.push({ ...GUN[0], s: 24 }); GUN.forEach(g => ['ust', 'orta', 'ufuk', 'deniz', 'sig', 'gok', 'yer'].forEach(k => g[k] = Rk(g[k])));
const gunes = new T.DirectionalLight('#fff', 1), gok = new T.HemisphereLight('#fff', '#fff', 1); sc.add(gunes, gunes.target, gok); gunes.target.position.set(1.5, 1, DZ);
gunes.castShadow = true; gunes.shadow.mapSize.set(2048, 2048); Object.assign(gunes.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 70 }); gunes.shadow.normalBias = .035; gunes.shadow.radius = 3;
// dört ek ışık, gölgesiz: salonun önü ve arkası, kaldırıma vuran, oyunun ekranından çocuğun yüzüne vuran
const icIsik = [-.3, -3.4].map(z => { const p = new T.PointLight('#ffca8a', 0, 6.5, 1.1); p.position.set(DX + .1, 2.2, DZ + z); sc.add(p); return p; }), onIsik = new T.PointLight('#ffbe78', 0, 7, 1.3), ekIsik = new T.PointLight('#8fd0ff', 0, 4, .6); onIsik.position.set(DX, 2.62, DZ + ON + .7); sc.add(onIsik, ekIsik);
sc.fog = new T.Fog('#fff', 24, 120);
const yon = V3(), ayYon = V3(), gk = { ust: { value: Rk('#fff') }, orta: { value: Rk('#fff') }, ufuk: { value: Rk('#fff') }, yon: { value: yon }, ay: { value: ayYon }, gece: { value: 0 } };
const kubbe = new T.Mesh(new T.SphereGeometry(600, 32, 20), new T.ShaderMaterial({
  side: T.BackSide, depthWrite: false, fog: false, uniforms: gk,
  vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `varying vec3 v; uniform vec3 ust, orta, ufuk, yon, ay; uniform float gece;
  void main(){ vec3 n = normalize(v); float y = max(n.y, 0.), a = max(dot(n, yon), 0.), b = max(dot(n, ay), 0.);
    vec3 c = mix(mix(ufuk, orta, smoothstep(.1, .3, y)), ust, smoothstep(.22, .6, y));
    c += vec3(1., .72, .4) * (pow(a, 60.) * .22 + pow(a, 500.) * .3); c = mix(c, vec3(1., .93, .74), smoothstep(.99895, .99915, a));
    c += vec3(.5, .6, .9) * pow(b, 300.) * .28; c = mix(c, vec3(.96, .95, .86), smoothstep(.9993, .99945, b));
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }` })); kubbe.renderOrder = -2; kubbe.frustumCulled = false; sc.add(kubbe);
const yildizM = new T.PointsMaterial({ color: '#fff6dc', size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }), yildiz = new T.Points(new T.BufferGeometry(), yildizM); { const P = []; for (let i = 0; i < 170; i++) { const a = mix(-2.6, -.5, R()), e = mix(.28, 1, R()); P.push(Math.cos(a) * Math.cos(e) * 520, Math.sin(e) * 520, Math.sin(a) * Math.cos(e) * 520); } yildiz.geometry.setAttribute('position', new T.Float32BufferAttribute(P, 3)); yildiz.renderOrder = -1; yildiz.frustumCulled = false; sc.add(yildiz); }
const bulutM = new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .55, depthWrite: false, fog: false });
const bulut = [[-120, 92, 1.2], [-20, 122, .9], [95, 86, 1.3], [170, 118, 1], [-200, 110, 1.1]].map(([x, y, s]) => { const g = ogrup(sc, x, y, -300); [[0, 0, 16], [13, -1.5, 11], [-14, -1, 12], [25, -2.5, 7], [-26, -2.5, 7]].forEach(([a, b, q]) => { const m = new T.Mesh(new T.SphereGeometry(q, 20, 10), bulutM); m.scale.set(1.25, .3, .5); m.position.set(a, b, 0); g.add(m); }); g.scale.setScalar(s); g.userData.x = x; return g; });
const GSICAK = Rk('#ffae66'), GOGLE = Rk('#fff3dc'), AYR = Rk('#a9bcff'), CAM_G = Rk('#6b8c9c'), CAM_K = Rk('#1e2947'), CAM_Y = Rk('#ffbf62'), ck = new T.Color(), ck2 = new T.Color();
const yanik = (h, on, off) => { const s = h < 12 ? h + 24 : h; return ara(s, on, on + 1.4) * (1 - ara(s, off - 1, off + .6)); };   // komşunun ışığı: akşam yanar, gece söner
const CAM_S0 = Rk('#141c38'), CAM_S1 = Rk('#dff0f4'), LAMBA0 = Rk('#4a4a58'), LAMBA1 = Rk('#fff3d2'), IC_UST = Rk('#ffeedd'), IC_ALT = Rk('#c08a62');
// 2017'den sonra: ek ışıklar sırayla salona, üst kattaki odaya ve Sophram'ın terasına taşınır (sayıları değişmez, malzemeler yeniden derlenmez)
const ICYER = icIsik.map(l => l.position.clone()), KIZIL = Rk('#ff9a6a'), IC0 = Rk('#ffca8a'), MOR = Rk('#a9a4ff'), SAFAK = Rk('#ffb27c');
const sonIsik = (t, E, G0, oda) => {
  const s = gec(t, Z.sop, Z.sop + .7); dostM.forEach(([x, y, n]) => x.emissiveIntensity = mix(y, n * (E === 4 ? 1 : 1), E === 6 ? 0 : G0)); if (E === 4) { icIsik.forEach(l => { l.color.copy(IC0).lerp(KIZIL, .45); l.intensity = 3.6 * (1 - gec(t, 56.5, 57.5)); }); return; }
  if (E === 5) { const g = gec(t, 64.8, 67.4), a = gec(t, DN[4], 59); onIsik.intensity = 0; icIsik[0].position.set(DX + LMB.x + .16, 1.12, DZ + LMB.z); icIsik[0].intensity = .8 * a; icIsik[1].position.set(DX + .2, 1.9, DZ + .1); icIsik[1].color.copy(AYR).lerp(SAFAK, g); icIsik[1].intensity = mix(.9, 3.4, g) * a; return; }
  onIsik.intensity *= E === 6 ? .35 : 1 + 1.4 * gec(t, 90.6, 92.6); icIsik[0].color.copy(IC0).lerp(MOR, .35); icIsik[0].intensity = 4.4 * G0;
  if (t < 81.3) { icIsik[1].color.copy(icIsik[0].color); icIsik[1].intensity = 4 * G0; } else if (t < 89.3) { icIsik[1].position.set(DX - .2, 4.05, DZ - .5); icIsik[1].color.copy(IC0); icIsik[1].intensity = 1.5; } else { icIsik[1].position.set(3.6, 2.4, 5.2); icIsik[1].color.copy(IC0); icIsik[1].intensity = 9 * s; }
};
const isikKur = t => { icIsik.forEach((l, i) => { l.position.copy(ICYER[i]); l.color.copy(IC0); });
  const h = (saatAk(t) % 24 + 24) % 24; let i = 0; while (h >= GUN[i + 1].s) i++; const a = GUN[i], b = GUN[i + 1], k = ara(h, a.s, b.s), m = n => mix(a[n], b[n], k), c = (x, n) => x.lerpColors(a[n], b[n], k), l = m('lamba');
  c(gk.ust.value, 'ust'); c(gk.orta.value, 'orta'); c(gk.ufuk.value, 'ufuk'); c(gok.color, 'gok'); c(gok.groundColor, 'yer'); c(deniz.material.color, 'deniz'); c(sig.material.color, 'sig'); sc.fog.color.copy(gk.ufuk.value).lerp(gk.orta.value, .5); bulutM.color.copy(gk.ufuk.value).lerp(Rk('#fff'), .4 * (1 - l)); bulutM.opacity = mix(.62, .3, l);
  // ışık doğudan (sağdan) batıya önden döner; gökte görünen güneş ve ay aynı saatte binanın arkasından geçer (bilerek ayrı)
  const g = (h - 5.4) / 14.4, gun = g > 0 && g < 1, q = gun ? g : ((h + 24 - 19.8) % 24) / 9.6, p = Math.sin(q * PI), az = mix(.35, PI - .35, q), el = gun ? .22 + p * .68 : .5 + p * .3;
  gunes.position.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)).multiplyScalar(32).add(gunes.target.position); gunes.intensity = gun ? 3.1 * yum(p) : .5 * yum(kis(p * 1.6)); gunes.color.copy(gun ? ck.lerpColors(GSICAK, GOGLE, kis(p * 1.3 - .15)) : AYR);
  const yay = (v, s, yk) => v.set(Math.cos(s * PI) * .62, -.12 + Math.sin(s * PI) * yk, -.78).normalize(); yay(yon, (h - 5.4) / 14.4, .36); yay(ayYon, ((h + 24 - 18.6) % 24) / 11, .35);
  if (!gun) yon.set(0, -1, 0); gok.intensity = m('hi'); sc.environmentIntensity = m('ort'); r.toneMappingExposure = m('poz'); yildizM.opacity = yum(ara(l, .6, 1)) * .8; yildiz.rotation.y = -saatAk(t) * .012;
  isikli.forEach(([x, y, n]) => x.emissiveIntensity = mix(y, n, l));
  // Dost'un ışığı tabelayla birlikte gelir; ilk akşam yalnız öndeki lamba yanar. Kamera içeri girdikçe ortam ışığı akşam mavisinden salonun sıcağına döner
  const G0 = guc(t), E = donem(t), oda = gec(t, 82.3, 83.1) * (1 - gec(t, 87, 88)), ic = Math.max(gec(t, 8.2, 10.2) * (t < DN[5] ? 1 : 0), oda), bos = 1 - gec(t, 28.2, 29.9), gn = E === 3 ? 1 : E === 5 ? gec(t, 65, 67.3) : E === 1 ? .35 * gec(t, DN[0], 30.2) : 0; dostM.forEach(([x, y, n]) => x.emissiveIntensity = mix(y, n, G0)); lambaM.color.copy(LAMBA0).lerp(LAMBA1, G0); lambaA.color.copy(LAMBA0).lerp(LAMBA1, 1 - bos); duvarM.emissiveIntensity = tavanM.emissiveIntensity = mix(.02, mix(.16, .07, bos), G0); icIsik[0].intensity = mix(4.6, 3.4, bos) * G0; icIsik[1].intensity = mix(4.6, .5 * G0, bos); onIsik.intensity = mix(6, 11, arasi(t, 3.6, 4.8, 6.6, 7.6)) * G0 * (1 - ic); haneM.color.setScalar(mix(.42, 1, G0)); camS.opacity = mix(.7, .08, G0); camS.color.copy(CAM_S0).lerp(CAM_S1, G0);
  gok.color.lerp(IC_UST, ic); gok.groundColor.lerp(IC_ALT, ic); gok.intensity = mix(gok.intensity, mix(.95, .55, bos), ic); sc.environmentIntensity = mix(sc.environmentIntensity, mix(.2, .13, bos), ic); r.toneMappingExposure = mix(r.toneMappingExposure, 1, ic); gunes.intensity *= mix(2.4 * (1 - ic), .8, gn * ic); gok.intensity *= mix(1, .55, oda); sc.environmentIntensity *= mix(1, .5, oda); const gc = arasi(t, 56.6, 57.6, 64.9, 67.5) * (E < 6 ? 1 : 0); gok.intensity *= 1 - .7 * gc; sc.environmentIntensity *= 1 - .62 * gc; gok.color.lerp(AYR, .75 * gc); gok.groundColor.lerp(AYR, .5 * gc); if (E > 3) sonIsik(t, E, G0, oda); gok.intensity *= mix(mix(1.5, 1, G0), 1, ic);
  komsuCam.forEach(e => { const y = yanik(h, e.on, e.off); e.m.emissiveIntensity = y * .95; e.m.color.lerpColors(CAM_G, CAM_K, Math.max(l, y)); }); ck2.lerpColors(CAM_G, CAM_K, l); yaka.forEach((e, n) => yaka.mesh.setColorAt(n, ck.lerpColors(ck2, CAM_Y, yanik(h, e.on, e.off)))); yaka.mesh.instanceColor.needsUpdate = true;
  bulut.forEach((o, n) => o.position.x = ((o.userData.x + saatAk(t) * (2.6 + n * .3) + 260) % 520 + 520) % 520 - 260); return l;
};
{ const km = new T.MeshStandardMaterial({ color: '#fff3d6', emissive: '#ffd28a' }); isikli.push([km, .1, 1.5]); [[2.75, 2.5], [4.6, 6.3], [8.2, 6.6], [-6.8, 6.4]].forEach(([x, z]) => { const g = grup(KIYI, DX + x, 0, DZ + z); sil(g, .035, .05, 1.9, '#2b3148', 0, 0, 0, 10); sil(g, .1, .1, .05, '#2b3148', 0, 0, 0, 14); kure(g, .13, km, 0, 1.98, 0); });
  [[6.3, 7.4, 1], [3.9, 8, .8], [10.4, 7.2, 1.1], [-5.2, 7.6, .9], [-8.6, 7, 1.1]].forEach(([x, z, s], i) => { const g = grup(KIYI, DX + x, 0, DZ + z); sil(g, .07 * s, .1 * s, .9 * s, '#7d5638', 0, 0, 0, 8); ekle(new T.IcosahedronGeometry(.62 * s, 2), std(i % 2 ? '#5fa35e' : '#4f9a63', { flatShading: true }), g, 0, 1.3 * s, 0); }); const b = grup(KIYI, DX + 6.4, 0, DZ + 6.1); [.3, .5, .62].forEach((y, i) => K3(b, -.6, .6, y, y + .05, i ? .16 : -.18, i ? .2 : .16, '#a9683c')); [-.5, .5].forEach(x => K3(b, x - .03, x + .03, 0, .66, .12, .18, '#2b3148')); }
birlestir(KIYI); birlestir(D);

// ================= KAMERA =================
// [saniye, kameranın yeri, baktığı yer, dikey görüş açısı]: x ve z Dost'un yerelinde. Kesme yok; dönem geçişleri babanın sırtı ve elde taşınan bölmelerle örtülür
const KUPAY = 1.87, KUPAZ = -3.35;   // kaldırılan kupanın çanağı: kadrajı doldurunca turnuva geceye döner
const YATAY = [
  [0,    1.7, 1.75, 11.6,   -.75, 2.6, 0,       38],
  [2.5,  .7, 1.5, 8.8,      -.3, 2.2, 0,        38],
  [3.6,  -1.1, 1.25, 6.3,   -.1, 1.65, .8,      40],
  [4.8, -1.9, 1.05, 2.5, -.1, 1.1, 2.75, 44],
  [5.8, -1.15, .98, 1.62, -.12, .98, 2.88, 44],
  [6.7, -1.6, 1.0, 2.1, -.05, 1.0, 2.2, 45],
  [7.6,  -1.5, 1.1, 3.0,    0, 1.05, 1.0,       45],
  [8.6,  -.15, 1.15, 2.6,   0, 1.05, -.6,       47],
  [9.6,  .1, 1.22, 1.0,     -.3, .95, -2.0,     50],
  [10.6, .7, 1.4, .25,      -.8, .85, -2.6,     52],
  [12,   .15, 1.25, -.5,    -1.4, .8, -2.7,     48],
  [13.6, -.2, 1.15, -.75,   -1.45, .87, -2.5,   45],
  [15.8, -.35, 1.12, -.9,   -1.35, .92, -2.5,   43],
  [17,   -.42, 1.1, -1.0,   -1.32, .97, -2.55,  41],
  [17.9, -.25, 1.14, -1.2,  -1.3, .97, -2.45,   43],
  [18.9, 1.0, 1.4, -2.5,    -1.0, .92, -1.9,    49],
  [19.9, 1.85, 1.62, -3.75, -.75, .85, -1.0,    52],
  [20.8, 1.88, 1.62, -3.85, -.8, .85, -1.2,     52],
  [21.9, 1.2, 1.38, -2.8,   -1.0, .87, -1.95,   48],
  [23.1, .15, 1.15, -1.1,   -1.25, .92, -2.3,   45],
  [24.9, -.28, 1.1, -.65,   -1.3, .97, -2.42,   45],
  [25.8, -.28, 1.08, -.75,  -1.22, 1.02, -2.5,  45],
  [27,   -.05, 1.05, -1.6,  -.97, 1.1, -2.85,   45],
  [27.8, .1, 1.06, -1.4,    -.95, 1.05, -2.75,  45],
  [28.9, .62, 1.03, -.98, -.9, 1.0, -2.3, 46],
  [29.8, .8, 1.12, -.9, -1.2, .92, -1.4, 47],
  [30.8, .95, 1.15, -.75, -1.5, .87, -.95, 45],
  [32, .95, 1.15, -1.0, -1.55, .92, -1.2, 42],
  [33.6, .75, 1.12, -1.05, -1.5, .95, -1.2, 42],
  [34.7, .42, 1.12, -1.05,  -1.4, .92, -1.3,    44],
  [35.8, .3, 1.25, -.7,     -.2, .95, -3.2,     50],
  [37.2, -.35, 1.3, -.9,    .7, .85, -3.0,      50],
  [38.3, .1, 1.2, -1.6,     -.6, .9, -3.4,      47],
  [39.4, .62, 1.45, -2.1, -1.35, .85, -2.45, 43],
  [40.6, .48, 1.2, -2.45, -1.4, .92, -2.35, 44],
  [41.8, -.6, 1.35, -2.6, .15, .92, .2, 50],
  [43.2, -.55, 1.25, -2.0,  1.0, .85, -.6,      48],
  [44.6, -.35, 1.2, -1.3,   1.6, .95, -.85,     46],
  [46, -.45, 1.2, -1.0, 1.25, 1.12, -.92, 44],
  [47, -.32, 1.2, -1.0, 1.25, 1.1, -.9, 42],
  [47.6, -.1, 1.18, -1.02, .5, 1.08, -1.05, 44],
  [48.2, .16, 1.05, -.6, .08, 1.02, -2.6, 48],
  [49.2, 0, 1.3, .1, 0, 1.12, -3, 50],
  [51, 0, 1.24, -.75, 0, 1.14, -4, 48],
  [52.8, 0, 1.2, -1.45, 0, 1.2, -4.6, 46],
  [53, 0, 1.25, -1.35, .05, 1.28, -4.6, 50],
  [54.6, -.05, 1.28, -1.45, 0, 1.25, -4.2, 48],
  [55.9, 0, 1.3, -1.6, 0, 1.4, -4.1, 46],
  [56.5, 0, 1.5, -2.0, 0, 1.65, -3.6, 42],
  [57.69, 0, KUPAY, KUPAZ, 0, KUPAY, -3.6, 26],
  [57.7, 1.3, 1.58, -5.05, 1.3, 1.58, -5.3, 26],
  [58.7, 1.24, 1.52, -4.0, 1.1, 1.4, -5.3, 40],
  [60.2, .85, 1.45, -2.0, -.3, .95, -4.2, 48],
  [61.6, -.4, 1.5, -3.3, -1.88, .98, -2.72, 42],
  [63.3, -.84, 1.42, -3.68, -1.92, .98, -2.66, 38],
  [64.6, -.75, 1.3, -4.0, -1.1, 1.05, -1.9, 44],
  [65.4, -.62, 1.28, -3.95, -.6, 1.08, -.6, 46],
  [66.4, -.5, 1.28, -2.3, -.75, 1.2, 1, 44],
  [67.05, -.8, 1.29, -.45, -.92, 1.32, 2, 42],
  [67.54, -.95, 1.3, .75, -.95, 1.3, 2, 19],
  [67.55, -.95, 1.3, 2.105, -.95, 1.3, 1, 30],
  [68.3, -.6, 1.4, 4.2, -.4, 1.4, 1, 40],
  [69.2, -.4, 1.65, 7.2, 0, 1.9, 1, 42],
  [70.2, -1.1, 1.9, 7.0, .05, 2.6, 1, 44],
  [71.1, -.6, 2.7, 5.2, 0, 3.1, 1, 43],
  [71.95, 0, 3.15, 3.3, 0, 3.15, 1, 42],
  [72.4, 0, 3.15, 3.2, 0, 3.15, 1, 42],
  [73.4, .9, 2.4, 7, -.4, 2.8, .5, 40],
  [74.2, 1.7, 1.75, 11.6, -.75, 2.6, 0, 38],
  [74.7, 1.7, 1.75, 11.6, -.75, 2.6, 0, 38],
  [76.7, .7, 1.5, 8.8, -.3, 2.2, 0, 38],
  [77.9, -.6, 1.35, 6.4, -.2, 1.6, .8, 40],
  [79, -1.75, 1.3, 3.4, -.9, 1.05, -1.2, 46],
  [80.1, -1.3, 1.25, 1.75, -.95, .95, -1.4, 50],
  [80.9, -1.3, 1.3, 1.8, -1.0, 1.0, -1.4, 50],
  [81.6, -.95, 2.7, 3.7, -.1, 3.6, .6, 48],
  [82.3, -.2, 3.93, 2.5, .1, 3.88, -.5, 46],
  [82.9, 0, 3.94, 1.0, .9, 3.72, -.6, 50],
  [83.9, .5, 3.86, .42, 1.62, 3.5, -.5, 46],
  [86.5, .62, 3.84, .2, 1.7, 3.52, -.5, 42],
  [87.1, .1, 4.0, 1.5, .9, 3.75, -.4, 50],
  [87.6, -.1, 4.35, 2.9, -.5, 3.7, .9, 52],
  [88.2, -2.6, 4.7, 3.6, -5.8, 1.3, 7.2, 50],
  [88.9, -3.75, 4.6, 7.6, -5.7, 1.2, 13, 42],
  [89.7, -3.7, 5.4, 12, -2.4, 1.4, 18, 48],
  [90.5, -4, 6, 16.6, .6, 1.2, 19.8, 48],
  [91.3, -4.4, 6.6, 17.6, .2, 1.4, 18.6, 48],
  [92.4, -4.1, 7.6, 16, -.9, 2.3, 9, 46],
  [93.4, -2.9, 7.3, 11, -.1, 2.8, 1.2, 46],
  [94.05, -2.1, 6, 8.5, .05, 2.9, 1.15, 47],
  [94.6, -1.75, 4.6, 8.15, .1, 2.95, 1.15, 48],
  [95.2, -1.6, 3.9, 8.1, .1, 2.95, 1.15, 48]];
const DIKEY = [
  [0,    1.1, 2.0, 11.6,    0, 2.3, 0,          52],
  [2.5,  .5, 1.5, 8.8,      0, 2.1, 0,          54],
  [3.6, -.5, 1.3, 7.2, .02, 1.6, .9, 56],
  [4.8, -1.9, 1.1, 2.9, -.15, 1.05, 2.8, 62],
  [5.8, -1.4, 1.02, 1.36, -.22, .95, 2.88, 64],
  [6.7, -1.85, 1.05, 2.0, -.15, 1.0, 2.55, 64],
  [7.6,  -1.5, 1.1, 3.4,    0, 1.05, 1.0,       60],
  [8.6,  -.12, 1.15, 2.9,   0, 1.05, -.6,       62],
  [9.6,  .05, 1.2, 1.35,    -.25, .95, -2.0,    64],
  [10.6, .4, 1.3, .8, -.7, .85, -2.5, 64],
  [12, 0, 1.25, .5, -1.05, .85, -2.7, 62],
  [13.6, -.35, 1.2, .45, -1.12, .9, -2.5, 60],
  [15.8, -.55, 1.18, .4, -1.3, .95, -2.45, 58],
  [17, -.55, 1.16, .3, -1.34, .98, -2.4, 56],
  [17.9, -.1, 1.2, -.2, -1.35, .95, -2.35, 58],
  [18.9, 1.8, 1.45, -2.8, -1.35, .88, -2.35, 70],
  [19.9, 2.05, 1.6, -3.7, -.5, .9, -.3, 68],
  [20.8, 2.05, 1.6, -3.7, -.95, .85, -1.25, 72],
  [21.9, 1.9, 1.42, -2.5, -1.35, .87, -1.75, 70],
  [23.1, -.1, 1.2, .0, -1.25, .92, -2.4, 60],
  [24.9, -.5, 1.18, .4, -1.2, .98, -2.5, 58],
  [25.8, -.5, 1.16, .35, -1.2, 1.02, -2.5, 58],
  [27,   -.05, 1.08, -1.3,  -.98, 1.08, -2.85,  60],
  [27.8, .1, 1.08, -1.3,    -.95, 1.05, -2.75,  60],
  [28.9, .62, 1.05, -.98, -.9, 1.0, -2.3, 60],
  [29.8, 1.5, 1.14, -.9, -1.2, .95, -1.0, 62],
  [30.8, 1.95, 1.2, -.9, -1.4, .92, -.62, 60],
  [32, 1.95, 1.2, -1.1, -1.4, .95, -1.05, 56],
  [33.6, 1.6, 1.15, -1.1, -1.4, .97, -1.05, 56],
  [34.7, .48, 1.12, -1.05,  -1.4, .95, -1.25,   57],
  [35.8, .25, 1.25, -.4,    0, .95, -3.2,       62],
  [37.2, -.5, 1.3, -.6,     1.0, .85, -2.7,     62],
  [38.3, .1, 1.2, -1.3,     -.5, .9, -3.4,      62],
  [39.4, .85, 1.45, -2.0, -1.35, .88, -2.4, 58],
  [40.6, .48, 1.12, -2.45,  -1.4, .92, -2.35,   57],
  [41.8, -.6, 1.35, -2.9, .15, .95, .2, 62],
  [43.2, -.75, 1.35, -1.35, 1.2, .9, -.8, 74],
  [44.6, -1.3, 1.35, -.95, 1.6, .95, -.85, 72],
  [46, -1.0, 1.18, -.95, 1.25, 1.05, -.92, 58],
  [47, -.32, 1.2, -1.0, 1.25, 1.1, -.9, 58],
  [47.6, -.1, 1.18, -1.02, .5, 1.08, -1.05, 61],
  [48.2, .16, 1.05, -.6, .08, 1.02, -2.6, 60],
  [49.2, 0, 1.3, .1, 0, 1.12, -3, 69],
  [51, 0, 1.24, -.75, 0, 1.14, -4, 66],
  [52.8, 0, 1.2, -1.45, 0, 1.2, -4.6, 63],
  [53, 0, 1.25, -1.2, .02, 1.28, -4.6, 70],
  [54.6, 0, 1.28, -1.2, 0, 1.25, -4.2, 68],
  [55.9, 0, 1.3, -1.3, 0, 1.35, -4.1, 66],
  [56.5, 0, 1.5, -1.8, 0, 1.6, -3.6, 58],
  [57.69, 0, KUPAY, KUPAZ, 0, KUPAY, -3.6, 26],
  [57.7, 1.3, 1.58, -5.05, 1.3, 1.58, -5.3, 26],
  [58.7, 1.25, 1.52, -3.8, 1.2, 1.35, -5.3, 54],
  [60.2, 1.0, 1.5, -1.6, -.2, 1, -4.3, 66],
  [61.6, -.2, 1.5, -3.1, -1.88, .98, -2.66, 58],
  [63.3, -.7, 1.42, -3.45, -1.92, .98, -2.62, 54],
  [64.6, -.85, 1.32, -4.65, -1.0, 1.0, -.6, 70],
  [65.4, -.85, 1.3, -4.75, -.95, 1, -.6, 70],
  [66.4, -.55, 1.28, -2.4, -.9, 1.2, 1, 58],
  [67.05, -.8, 1.29, -.45, -.92, 1.32, 2, 52],
  [67.54, -.95, 1.3, .75, -.95, 1.3, 2, 19],
  [67.55, -.95, 1.3, 2.105, -.95, 1.3, 1, 30],
  [68.3, -.55, 1.45, 5.0, -.3, 1.5, 1, 54],
  [69.2, -.3, 1.8, 9.3, 0, 1.95, 1, 60],
  [70.2, -.6, 2.1, 9.2, 0, 2.6, 1, 60],
  [71.1, -.3, 3.2, 7.6, 0, 3.4, 1, 60],
  [71.95, 0, 3.9, 5.9, 0, 3.9, 1, 65],
  [72.4, 0, 3.9, 5.75, 0, 3.9, 1, 65],
  [73.4, .6, 2.4, 7.5, 0, 2.6, .5, 54],
  [74.2, 1.1, 2.0, 11.6, 0, 2.3, 0, 52],
  [74.7, 1.1, 2.0, 11.6, 0, 2.3, 0, 52],
  [76.7, .5, 1.5, 8.8, 0, 2.1, 0, 54],
  [77.9, -.6, 1.35, 6.9, -.1, 1.6, .8, 56],
  [79, -1.75, 1.3, 3.4, -.9, 1.05, -1.2, 63],
  [80.1, -1.3, 1.25, 1.75, -.95, .95, -1.4, 69],
  [80.9, -1.3, 1.3, 1.8, -1.0, 1.0, -1.4, 69],
  [81.6, -.95, 2.7, 3.7, -.1, 3.6, .6, 66],
  [82.3, -.2, 3.93, 2.5, .1, 3.88, -.5, 63],
  [82.9, 0, 3.94, 1.0, .8, 3.7, -.6, 64],
  [83.9, .0, 3.92, .62, 1.38, 3.45, -.58, 64],
  [86.5, .08, 3.9, .52, 1.45, 3.46, -.56, 60],
  [87.1, 0, 4.0, 1.7, .7, 3.75, -.4, 62],
  [87.6, -.1, 4.35, 3.1, -.4, 3.7, .9, 66],
  [88.2, -2.6, 4.7, 3.6, -4.8, 1.3, 7.4, 68],
  [88.9, -3.7, 4.6, 7.2, -4.4, 1.2, 13, 60],
  [89.7, -3.7, 5.4, 11.8, -2.4, 1.4, 18, 62],
  [90.5, -4, 6, 16.4, .5, 1.2, 19.8, 62],
  [91.3, -4.3, 6.8, 17.6, .2, 1.4, 18.6, 62],
  [92.4, -4.1, 7.8, 16, -.9, 2.3, 9, 62],
  [93.4, -3, 7.5, 11.2, -.1, 2.6, 1.2, 64],
  [94.05, -2.3, 6.1, 8.7, .05, 2.4, 1.15, 68],
  [94.6, -2, 4.6, 8.35, .05, 2.25, 1.15, 70],
  [95.2, -1.9, 3.8, 8.3, .05, 2.2, 1.15, 70]];
let KAM = YATAY;
// iki yerde kamera, kadrajı dolduran bir şeyin arkasında yer değiştirir (kupa, inen tabela): yol orada bölünür, iki yanı ayrı ayrı yumuşar
const BOL = [0, DN[4], DN[5], 999], parca = new Map([YATAY, DIKEY].map(K => [K, BOL.slice(1).map((b, i) => K.filter(k => k[0] >= BOL[i] && k[0] < b))]));
// kamera, kısa bir süre öncesiyle sonrasının ortalamasında durur: dönüşler yumuşak başlar, yumuşak biter
const AG = Array.from({ length: 9 }, (_, i) => [(i - 4) * .09, Math.cos((i - 4) / 5 * PI / 2) ** 2]), kYer = V3(), kYon = V3();
const kameraKoy = t => { const P = parca.get(KAM)[t < DN[4] ? 0 : t < DN[5] ? 1 : 2]; let f = 0, top = 0; kYer.set(0, 0, 0); kYon.set(0, 0, 0); for (const [d, w] of AG) { const [x, y, z, a, b, c, g] = [1, 2, 3, 4, 5, 6, 7].map(j => egri(P, kis(t + d, P[0][0], P.at(-1)[0]), j)); kYer.addScaledVector(v1.set(x, y, z), w); kYon.addScaledVector(v1.set(a, b, c), w); f += g * w; top += w; } cam.position.copy(kYer.divideScalar(top)).add(G.position); cam.lookAt(kYon.divideScalar(top).add(G.position)); cam.fov = f / top; };

// ================= HER KARE =================
const q = new URLSearchParams(location.search), OKU = q.get('okunus') === '2' ? 2 : 1, CUMLE = ANLATIM.map(([t], i) => [t, ...OKUNUS[OKU][i]]);
// altyazı: [baş, son, yazı, başlık mı]. Üç başlık, gerisi konuşulan cümleler; ses kapalıyken de aynı anda çıkar
const YAZI = [[.25, 1.75, '2003, Tarabya.', 1], [51.2, 52.95, '2017, turnuva.', 1], [77.6, 81.2, '2026', 1], ...CUMLE.map(([t, a, b], i) => [t, i === CUMLE.length - 1 ? 999 : Math.min(t + b - a + .8, CUMLE[i + 1][0] - .12, i === 1 ? 4.85 : i === 9 ? 51 : 999), ANLATIM[i][2]])], GOKM = Rk('#8fd0ff'), ALTIN = Rk('#ffcf5a'), SICAK = Rk('#ffd9a8'), OYUNR = Rk('#8fe0b0'), KODR = Rk('#7f9bff');
const kare = t => {
  const E = donem(t); SAP.length = 0; isikKur(t); salonKare(t, E); tabelaKare(t, E); sonKare(t); if (t > 46.9 && E < 5) gecenKare(t); if (E < 4) babaKare(t, E); else kir(2); if (E === 4) turnuvaKare(t); if (E === 5) { geceKare(t); KUPA.position.set(DX + 1.3, 1.3, DZ + AR + .13); const k = ara(t, Kg.bas, Kg.son - .6); ekIsik.position.set(DX - 1.78, 1.08, DZ + FZ); ekIsik.color.copy(OYUNR).lerp(KODR, yum(k)); ekIsik.intensity = mix(2.3, 2.1, k) * (1 + Math.sin(t * 5) * .06 * (1 - k)) * (1 - .6 * gec(t, 65.5, 67)); return; }
  if (E > 3) { ekIsik.color.copy(E === 4 ? ALTIN : GOKM); ekIsik.position.set(...(E === 4 ? [DX, 1.5, DZ - 2] : [DX + 1.55, OY + .95, DZ - .5])); ekIsik.intensity = E === 4 ? (.5 + .9 * gec(t, Z.son, Z.son + .3)) * (1 - gec(t, 56.6, 57.6)) : t > 81.7 && t < 89.3 ? .8 + 2 * tepe(ara(t, Z.tus, Z.tus + .5)) : 0; return; } if (E < 2) kabloKoy(dunya(M1, 0, .2, -.3, v3).sub(S0.position).clone(), FIS.position, .12); if (!E) { mustKare(t); cocukKare(t); } else [0, f4Kare, f8Kare, gencKare][E](t); KABLO.forEach(k => k.visible = E === 1 || t > 14.4);
  if (t < 9) { ekIsik.position.set(DX - 1, 1.75, DZ + 1.5); ekIsik.color.copy(SICAK); ekIsik.intensity = 2.2 * arasi(t, 3.4, 4.8, 6.6, 7.8); return; }   // kapıda: tabelanın ışığı yüzlere
  ekIsik.position.set(DX - 1.5, 1.05, DZ - 2.1); const k = arasi(t, Z.kazan + .4, Z.kazan + .75, 28.4, 28.9); ekIsik.color.copy(GOKM).lerp(ALTIN, k); ekIsik.intensity = E > 1 ? 0 : gec(t, Z.ac, Z.ac + .15) * mix(.75 + Math.sin(t * 6) * .04, 1.05, k) * (E ? .5 : 1);
};

// ================= OYNATICI =================
// Yavaş cihazda kademe kademe iner, geri çıkmaz: [piksel oranı tavanı, gölge dokusu, kaç karede bir gölge]
const KADEME = [[1.75, 2048, 1], [1.4, 2048, 2], [1.15, 1024, 3], [.9, 1024, 6], [.7, 512, 20]], sabit = q.get('kalite') === 'sabit';
const $ = s => document.querySelector(s), kutu = $('.film'), cubuk = $('#cubuk'), dugme = $('#oynat'), yazi = $('.altyazi'), az = matchMedia('(prefers-reduced-motion: reduce)').matches;
let t = 0, sonMs = 0, oynuyor = false, W = 1, H = 1, kd = 0, n = 0, top = 0, say = 0, onceki = 0, dur1 = false, gor = -1;
const adimlar = (Y, a, b, ad, k, p, g) => { const l = []; let n = 0; for (let s = a; s < b; s += .02) { const f = Math.floor(Y(s).yol * k / PI); if (f > n) { n = f; l.push([s, ad(s), p, g]); } } return l; };
// Anlatım (konuşma) yalnız sayfada "Sesli izle" (#sesli) düğmesi varsa çalar; yoksa yalnız efektler
const ses = sesli($('#ses'), [[Z.yan, 'dugme', 0, .3], [Z.yan + .33, 'dugme', 0, .3], [Z.yan + .66, 'dugme', 0, .5], [Z.yan + .75, 'pirilti', 0, .2], [Z.zipla + .45, 'pat', .1, .2], [Z.zipla + .9, 'pat', .1, .2], [Z.kapi, 'kapiAc', 0, .4], [11.1, 'kapiKapa', 0, .25], ...adimlar(BY, Z.yuru, 34, s => s > 7.8 ? 'tahta' : 'adim', 4.3, 0, .24), ...adimlar(CY, Z.yuru, 13.9, s => s > 7.9 ? 'tahta' : 'adim', 10.5, .1, .1), ...adimlar(MY, 17.8, 21.5, s => s > 19.1 ? 'tahta' : 'adim', 4.5, .1, .2), ...adimlar(Y4, 30.7, 32.2, () => 'tahta', 7.2, .1, .12), ...adimlar(P1Y, 33.8, 37.4, () => 'tahta', 4.3, .1, .22), ...adimlar(Y8, 36.6, 39.2, () => 'tahta', 5.4, .1, .14), ...adimlar(P2Y, 39.6, 42.6, () => 'tahta', 4.3, 0, .2), ...adimlar(TY, 40.7, 43.6, () => 'tahta', 4, .1, .2),
  [11.75, 'kutu', -.2, .2], [13.75, 'kutu', -.2, .35], [Z.tirman + .4, 'kutu', -.1, .18], [Z.tirman + 1.2, 'kutu', -.1, .2], [16.25, 'dugme', -.3, .35], [Z.ac, 'dugme', -.2, .5], [Z.ac + .2, 'siparis', -.2, .22], [18.45, 'kapiAc', .2, .35], [19.1, 'zil', .2, .2], [20.85, 'kapiKapa', .1, .25], [22, 'kutu', -.1, .22], ...ATLA.map(a => Z.kazan - (BAYRAK - a) / OHIZ).filter(a => a > Z.oyna).map(a => [a - .34, 'dokun', -.3, .16]), [Z.kazan, 'siparis', -.3, .35], [Z.kazan + .4, 'sevinc', -.1, .4],
  [30.5, 'kutu', -.3, .2], [32.2, 'kutu', -.2, .35], [32.95, 'pat', -.1, .25], [33.05, 'dugme', -.2, .35], [33.2, 'pirilti', -.1, .16], [37.8, 'tik', .3, .45], [38.05, 'tik', .3, .3], [40, 'zil', -.3, .1], [44, 'kutu', .3, .45], [45.9, 'pirilti', .1, .14],
  ...adimlar(GY, 47.3, 49.4, () => 'tahta', 4.4, 0, .2), ...[49.4, 50.3, 51, 51.5, 51.9, 52.2, 52.5].map(a => [a, 'dokun', .1, .16]), [Z.son, 'siparis', 0, .45], [Z.son + .15, 'sevinc', -.2, .5], [Z.son + .5, 'sevinc', .3, .4], [Z.kupa + .1, 'pirilti', 0, .24], [Z.kupa + .5, 'sevinc', 0, .45], [50.55, 'kutu', -.3, .16], ...adimlar(BN, 58.6, 64.7, () => 'tahta', 4.3, .1, .12), [60.75, 'kutu', -.3, .14], ...Array.from({ length: 11 }, (_, i) => [61.1 + i * .27 + (i % 3) * .04, 'dokun', -.15, .06]), [64.78, 'dugme', .2, .22], [66.15, 'tik', 0, .14], [68.5, 'kutu', 0, .35], [70.4, 'tik', -.3, .5], [70.55, 'tik', .3, .5], [70.9, 'kutu', .2, .35], [Z.yan2, 'dugme', 0, .3], [Z.yan2 + .33, 'dugme', 0, .3], [Z.yan2 + .66, 'dugme', 0, .5], [Z.yan2 + .75, 'pirilti', 0, .24], ...adimlar(TOY, 78.3, 80.2, () => 'tahta', 4.4, 0, .12), [80.9, 'kutu', -.2, .2], [Z.oda, 'dugme', 0, .35], ...Array.from({ length: 14 }, (_, i) => [83.1 + i * .19 + (i % 3) * .03, 'dokun', .15, .09]), [84.1, 'sevinc', -.4, .07], [Z.tus, 'dugme', .2, .6], [Z.tus + .15, 'ucus', 0, .3, Z.sop - Z.tus], [Z.sop, 'siparis', -.1, .3], [Z.sop + .1, 'pirilti', -.1, .28]].map(([a, ...b]) => [filmde(a), ...b]), SURE, $('#sesli') && { url: new URL(`film-dost-anlatim/okunus-${OKU}.mp3`, import.meta.url), cumle: CUMLE });
const ciz = () => {
  const s = sahnede(t); kameraKoy(s); cam.aspect = W / H; cam.updateProjectionMatrix(); kubbe.position.copy(cam.position); yildiz.position.copy(cam.position);
  kare(s); ses.kare(t, oynuyor); if (!oynuyor || n++ % KADEME[kd][2] === 0) r.shadowMap.needsUpdate = true; r.render(sc, cam);
  const g = kutu.classList.contains('basladi') ? YAZI.findIndex(y => t >= y[0] && t < y[1]) : -1; if (g !== gor) { gor = g; yazi.classList.remove('gor'); if (g >= 0) { void yazi.offsetWidth; yazi.textContent = YAZI[g][2]; yazi.classList.toggle('sozlu', !YAZI[g][3]); yazi.classList.add('gor'); } }
  cubuk.value = t; cubuk.style.setProperty('--d', t / SURE * 100 + '%');
};
const boy = () => { W = kutu.clientWidth || 1; H = kutu.clientHeight || 1; KAM = W / H < 1 ? DIKEY : YATAY; r.setPixelRatio(Math.min(devicePixelRatio || 1, W < 800 ? 1.6 : 1.75, KADEME[kd][0])); r.setSize(W, H, false); ciz(); };
const in1 = () => { kd++; const g = KADEME[kd][1]; if (gunes.shadow.mapSize.x !== g) { gunes.shadow.mapSize.set(g, g); gunes.shadow.map?.dispose(); gunes.shadow.map = null; n = 0; } boy(); };
const olc = d => {   // 30 karelik ortalama; inmek işe yaramıyorsa (ekran zaten 30 karede kilitliyse) daha fazla inme
  if (sabit || dur1 || kd >= KADEME.length - 1) return; if (d > 900) { top = say = 0; return; }   // pencere arkada kalmış, cihaz yavaş değil
  top += Math.min(d, 250); if (++say < 30 && top < 1500) return; const o = top / say; top = say = 0;
  if (o < 21) { onceki = 0; return; } if (onceki && o > onceki * .93 && o < 36) { dur1 = true; return; } onceki = o; in1(); say = -3; top = 0;
};
const don = ms => { if (!oynuyor) return; const d = ms - sonMs; sonMs = ms; t = Math.min(SURE, t + kis(d / 1000, 0, .1)); ciz(); if (say < 0) say++; else olc(d); if (t >= SURE) { dur(); kutu.classList.add('bitti'); } else requestAnimationFrame(don); };
const bas = () => { if (t >= SURE) t = 0; oynuyor = true; kutu.classList.add('basladi', 'oynuyor'); kutu.classList.remove('bitti'); dugme.setAttribute('aria-label', 'Durdur'); sonMs = performance.now(); say = -3; top = 0; requestAnimationFrame(don); };
const dur = () => { oynuyor = false; ses.kare(t, false); kutu.classList.remove('oynuyor'); dugme.setAttribute('aria-label', 'Oynat'); };
const degis = () => oynuyor ? dur() : bas();
dugme.onclick = degis; $('#sahne').onclick = degis; $('#basla').onclick = () => { bas(); dugme.focus({ preventScroll: true }); }; if ($('#sesli')) $('#sesli').onclick = async e => { const b = e.currentTarget, y = b.textContent; b.disabled = true; b.textContent = 'Ses geliyor…'; await Promise.race([ses.ac(true), new Promise(c => setTimeout(c, 5000))]); b.disabled = false; b.textContent = y; if (!oynuyor && !document.hidden) bas(); dugme.focus({ preventScroll: true }); }; $('#bastan').onclick = () => { t = 0; bas(); };
addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('button,a')) { e.preventDefault(); degis(); } });
cubuk.max = SURE; const git = s => { t = kis(s, 0, SURE); kutu.classList.add('basladi'); kutu.classList.toggle('bitti', t >= SURE); ciz(); }; cubuk.oninput = () => git(+cubuk.value);
document.addEventListener('visibilitychange', () => document.hidden && dur());
// film başlamadan birkaç an perde arkasında çizilir: malzemeler derlenir, dokular yüklenir, oynarken takılmaz
boy(); { for (const a of [2.9, 5, 10, 17.5, 21, 26.5, 31, 35.5, 39.8, 42, 46, 48, 50, 55, 57.6, 60, 63, 66, 69, 70.5, 76, 79.8, 84.3, 87.5, 89, 91, 94, SON]) { t = filmde(a); ciz(); } t = 0; ciz(); } new ResizeObserver(boy).observe(kutu); kutu.classList.add('hazir');
yetiskin.hazir.then(() => { if (oynuyor) return; const s = t; for (const a of [69, 76, 84]) { t = filmde(a); ciz(); } t = s; ciz(); });
window.FILM = { ANLATIM, CUMLE, ses, filmde, sahnede, hazir: yetiskin.hazir, git, r, sc, cam, T, SURE, Z, cocuk, baba, F4, F8, genc, yetiskin, MAH, M1, M2, P1, P2, TASI, tepsi, usta, KLV, CEPHE26, SAP, kademe: () => kd };
if (q.has('t')) yetiskin.hazir.then(() => git(+q.get('t') || 0)); else if (location.hash === '#oynat' && !az) Promise.race([yetiskin.hazir, new Promise(c => setTimeout(c, 4000))]).then(() => oynuyor || bas());
