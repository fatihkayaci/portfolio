// Borsa Panel iş sayfası: binanın içi. Gişeler, arşiv, sökülen iskele, karşı kıyıdaki Leyla Pektaş. Kurum adları ve değerler örnektir (ekran görüntüsündekilerle aynı). Derleme: derle.sh
import { T, ara, mix, gec, geri, yum, rastgele, std, isik, ekle, grup, blok, kup, sil, kure, yz, yuvar, pano, insan, yuruyus, yurut, birlestir, yenile } from './ortak.js';
import { sayfa } from './ic-ortak.js';
import { gokDeniz, kiyi, UFUK } from './ic-deniz.js';
import { borsaBina } from './ic-borsa-bina.js';
const PI = Math.PI, SA = '#F2A900', KR = '#fbf3e4', LA = '#27488f', YE = '#2f8f68', KI = '#b8433a', R = rastgele(17), H = 6;
const S = sayfa({ yedek: '../img/bina-borsa.webp', zemin: '#101a33' }), { sc } = S;

// ---- dışarısı
const ufuk = gokDeniz(sc, 4, -1.9, -14, 240), bb = borsaBina(sc), LX = 34, LZ = -58, kar = kiyi(sc, 12, -1.7, LZ, { L: [LX - 12, -13, 2.5], S: [-22, -17, 1.9], en: 300 }); birlestir(kar); sc.fog.color.set(UFUK); sc.fog.near = 60; sc.fog.far = 230;

// ---- salon: arka duvar boyunca beş gişe, sağ arkada arşivin kapısı
const ic = grup(sc), AKX = 7.9;
blok(ic, 20, .1, 24, '#e9e2d6', 0, -.06, -6, .1);
{ const c = document.createElement('canvas'); c.width = 640; c.height = 320; const x = c.getContext('2d'); for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) { x.fillStyle = (i + j) % 2 ? '#e4dccb' : '#cfd6e2'; x.fillRect(i * 53.4, j * 53.4, 53.4, 53.4); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; ekle(new T.PlaneGeometry(19.6, 9.8).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: t, roughness: .5 }), ic, 0, .06, 1).castShadow = false; }
blok(ic, 19.4, .04, 13.6, '#b98d63', 0, .03, -10.9, .05); for (let i = 0; i < 9; i++) kup(ic, 19.4, .02, .05, '#a57a52', 0, .08, -4.8 - i * 1.5);
const DV = '#dfe6f3'; blok(ic, AKX - 1.1 + 10, H, .3, DV, (AKX - 1.1 - 10) / 2, 0, -4, .05); blok(ic, 10 - AKX - 1.1, H, .3, DV, (AKX + 1.1 + 10) / 2, 0, -4, .05); blok(ic, 2.2, H - 3.2, .3, DV, AKX, 3.2, -4, .05); [-1, 1].forEach(k => blok(ic, .2, 3.2, .5, LA, AKX + k * 1.1, 0, -4, .03)); blok(ic, 2.4, .2, .5, LA, AKX, 3.2, -4, .03);
blok(ic, .3, H, 24, '#cfd8ea', -9.85, 0, -6, .05); blok(ic, 20, H, .3, '#e8ddc9', 0, 0, -17.85, .05); blok(ic, 16.6, 1.2, .1, LA, -1.6, 0, -3.8, .03);
pano(ic, 1.9, .5, (x, w, h) => { x.fillStyle = LA; x.fillRect(0, 0, w, h); yz(x, 'Arşiv', w / 2, h * .74, `800 ${h * .7}px Dm`, '#fff6e4', 'center'); }, AKX, 3.75, -3.8, 0, 1);

const KUR = [['Yıldız Rüzgârı', '#5f86c9', 3], ['Örnek Fonlar', '#8a6bb0', 3], ['Meltem Menkul', '#2f8f8a', 3], ['Karayel Yatırım', '#c27a3a', 5], ['Lodos Menkul', '#b8564a', 9]], GX = i => -7.6 + i * 3.1;
const gise = KUR.map(([ad, c], i) => {
  const x = GX(i), g = grup(ic, x, 0, -2.3); blok(g, 2.7, 1.1, .9, c, 0, .06, 0, .08); blok(g, 2.85, .1, 1.05, KR, 0, 1.16, 0, .05); blok(ic, 2.2, .14, 1.4, '#a9774b', x, .06, -.75, .04);
  const m = insan(sc, { ust: ['#3f6fa8', '#fffaf0', '#2c5a47', '#fffaf0', '#54585f'][i], sac: ['#3a2a22', '#7a4a2c', '#1f1a1a', '#4b2f22', '#2b2020'][i], uzun: i % 2 }); m.position.set(x, .06, -3.15); m.userData.kol.forEach(k => k.rotation.x = -.95);
  // tabela: 0 yalnız ad · 1 en çok toplayan · 2 en çok boşaltan
  const l = grup(sc, x, 3.55, -3.7); blok(l, 2.9, 1.24, .12, '#151b2c', 0, -.62, -.04, .06); const p = pano(l, 2.76, 1.1, (y, w, h, d) => { y.fillStyle = d === 1 ? YE : d === 2 ? KI : c; y.fillRect(0, 0, w, h); if (!d) { let b = 64; y.font = `800 ${b}px Dm`; b = Math.min(b, b * (w - 40) / y.measureText(ad).width); yz(y, ad, w / 2, h * .6, `800 ${b}px Dm`, '#fff', 'center'); return; } yz(y, d === 1 ? 'En çok toplayan' : 'En çok boşaltan', w / 2, 50, '700 40px Dm', '#fff6e4', 'center'); yz(y, ad, w / 2, 116, '800 58px Dm', '#fff', 'center'); yz(y, d === 1 ? '+13,3 Mn' : '−34,1 Mn', w / 2, 194, '900 66px Archivo', '#fff', 'center'); }, 0, 0, .05, 0, 1, 190);
  return { x, m, l, p };
});
// yürüyen bant
blok(ic, 17, .5, 1.1, '#3a4358', -1.4, .06, 1.05, .1); const bant = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(() => kup(sc, .1, .02, .9, '#6d7892', 0, .57, 1.05)); blok(ic, 17, .02, .95, '#525d77', -1.4, .55, 1.05, .05);

// ---- lotlar: 23 kutu; sekizi yer değiştirir. Yer: gişenin önündeki palette 3'erli sıra
const yer = (g, n) => new T.Vector3(GX(g) + (n % 3 - 1) * .62, .2 + Math.floor(n / 3) * .58, -.75), say = KUR.map(k => k[2]), kutu = [];
KUR.forEach(([, c, n], g) => { for (let i = 0; i < n; i++) { const o = grup(sc); blok(o, .56, .54, .56, '#d9b27c', 0, 0, 0, .05); kup(o, .1, .56, .58, '#b98a52', 0, .27, 0); pano(o, .4, .22, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); yz(x, 'LOT', w / 2, h * .8, `900 ${h * .72}px Archivo`, '#1b2238', 'center'); }, 0, .3, .3, 0, 1, 180); birlestir(o); kutu.push({ o, a: yer(g, i), g, n: i }); } });
{ let t = .1; [[4, 2], [4, 1], [4, 2], [3, 1], [4, 2], [4, 0], [3, 0], [4, 2]].forEach(([a, b]) => { const k = kutu.filter(o => o.g === a && !o.b).sort((x, y) => y.n - x.n)[0]; k.b = yer(b, say[b]++); k.t = t; t += .22; }); }
const kutuYer = (k, s, o) => { const u = k.b ? ara(s, k.t, k.t + 1.15) : 0; if (u <= 0) { o.copy(k.a); return 0; } if (u >= 1) { o.copy(k.b); return 0; } const x1 = k.a.x, x2 = k.b.x; if (u < .25) { const v = u / .25; o.set(x1, mix(k.a.y, .58, v) + Math.sin(v * PI) * .9, mix(k.a.z, 1.05, v)); } else if (u < .75) o.set(mix(x1, x2, yum((u - .25) / .5)), .58, 1.05); else { const v = (u - .75) / .25; o.set(x2, mix(.58, k.b.y, v) + Math.sin(v * PI) * .9, mix(1.05, k.b.z, v)); } return 1; };

// ---- arşiv: 5 dolap, 4 raf, 260 dosya; sarılar aranan hisse
const DX = i => -5.9 + i * 2.5, DZ = -17.1, RY = j => .42 + j * .86, ALT = 13, RENK = ['#6f8fc4', '#a86f86', '#f0b02a', '#5f9a86', '#8f86b8'], AD = ['ÖRNEK 1', 'ÖRNEK 2', 'ORNEK', 'ÖRNEK 3', 'ÖRNEK 4'], ARA = 2;
RENK.forEach((c, i) => { const g = grup(ic, DX(i), .06, DZ); blok(g, 2.44, .24, 1, '#7a5233', 0, 0, 0, .04); [-1.2, 1.2].forEach(x => blok(g, .1, 3.8, 1, '#7a5233', x, 0, 0, .03)); for (let j = 1; j < 5; j++) blok(g, 2.4, .08, 1, '#8d6240', 0, .24 + j * .86, 0, .02); kup(g, 2.4, 3.7, .06, '#5f4029', 0, 1.9, -.46); });
const N = 260, dosya = new T.InstancedMesh(new T.BoxGeometry(.14, .62, .62), new T.MeshStandardMaterial({ roughness: .7 }), N), etiket = new T.InstancedMesh(new T.PlaneGeometry(.09, .26), new T.MeshBasicMaterial({ color: '#fffaf0', toneMapped: false }), N); dosya.castShadow = dosya.receiveShadow = true; dosya.frustumCulled = etiket.frustumCulled = false; sc.add(dosya, etiket);
const gozYer = n => { const d = Math.floor(n / 52), j = Math.floor(n % 52 / ALT), i = n % ALT; return [DX(d) - 1.03 + i * .172, RY(j) + .31 + .02, DZ + .12, d]; };
const sira = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i; i--) { const j = Math.floor(R() * (i + 1)); [sira[i], sira[j]] = [sira[j], sira[i]]; }
const dos = sira.map((a, n) => ({ a: gozYer(a), b: gozYer(n), c: Math.floor(n / 52), eg: (R() - .5) * .5, one: R() * .16, g: R() })), renkler = RENK.map(c => new T.Color(c)), parlak = new T.Color('#ffd257'); dos.forEach((d, i) => dosya.setColorAt(i, renkler[d.c]));
const isim = AD.map((s, i) => { const g = grup(sc, DX(i), 4.25, DZ + .5); blok(g, 2.2, .56, .08, '#151b2c', 0, -.28, -.03, .04); pano(g, 2.1, .48, (x, w, h) => { x.fillStyle = RENK[i]; x.fillRect(0, 0, w, h); yz(x, s, w / 2, h * .76, `800 ${h * .72}px Dm`, i === ARA ? '#1b2238' : '#fff', 'center'); }, 0, 0, .03, 0, 1, 170); return g; });
// sayaç: 0 hazır · 1000+ ilk arama (onda bir saniye) · 2000 diziliyor · 3000+ ikinci arama · 4000 sonuç
const sayacG = grup(sc, -.9, 5.55, DZ + .2); blok(sayacG, 7.4, 1.86, .16, '#151b2c', 0, -.93, -.06, .1); const sn = d => (d / 10).toFixed(1).replace('.', ',') + ' sn';
const sayac = pano(sayacG, 7.1, 1.6, (x, w, h, d) => {
  x.fillStyle = d === 4000 ? '#17463a' : '#1b2640'; x.fillRect(0, 0, w, h); const A = b => `900 ${b}px Archivo`;
  if (d === 4000) { x.font = A(h * .26); const e = x.measureText('38 sn').width; yz(x, '38 sn', 36, h * .6, A(h * .26), '#7f93a8'); x.strokeStyle = '#7f93a8'; x.lineWidth = 6; x.beginPath(); x.moveTo(28, h * .51); x.lineTo(44 + e, h * .51); x.stroke(); yz(x, '1,4 sn', w - 34, h * .75, A(h * .68), '#6ff0b4', 'right'); return; }
  yz(x, d === 2000 ? 'Hisseye göre diziliyor' : 'ORNEK aranıyor', d === 2000 ? w / 2 : 36, h * .6, `700 ${h * (d === 2000 ? .36 : .19)}px Dm`, '#fff6e4', d === 2000 ? 'center' : 'left'); if (d === 2000) return;
  yz(x, d >= 3000 ? sn(d - 3000) : d >= 1000 ? sn(d - 1000) : '0,0 sn', w - 36, h * .7, A(h * .52), d >= 3000 ? '#6ff0b4' : d > 1200 ? '#ff8a72' : '#ffd257', 'right');
}, 0, 0, .04, 0, 1, 130);
const memur = insan(sc, { ust: '#fffaf0', alt: '#2b3148', sac: '#3a2a22', onluk: LA }), kucak = grup(memur); [0, 1, 2, 3, 4].forEach(i => kup(kucak, .5, .1, .34, i % 2 ? '#f0b02a' : '#ffc64a', (i % 2) * .04, i * .11, 0)); birlestir(kucak); kucak.position.set(0, 1.02, .42);
const MZ = -15.5, YURU = yuruyus([[0, DX(4), MZ, PI], [.1, DX(4), MZ, PI], [.65, DX(1), MZ, PI], [.8, DX(1), MZ, PI], [1.25, DX(3), MZ, PI], [1.4, DX(3), MZ, PI], [2, DX(0), MZ, PI], [2.15, DX(0), MZ, PI], [2.75, DX(4), MZ, PI], [5, DX(4), MZ, PI], [5.7, DX(ARA), MZ, PI], [99, DX(ARA), MZ, PI]]), BUL = [[4, 0], [1, .65], [3, 1.25], [0, 2], [4, 2.75]];

// ---- aboneler: iskele sökülünce kapıdan girerler
const abone = [['#e2604a', '#3a2a22', 0], ['#3f78b5', '#7a4a2c', 1], ['#f0b23c', '#1f1a1a', 0], ['#7a5aa8', '#4b2f22', 1], ['#3f8f68', '#2b2020', 0]].map(([c, s, u], i) => { const g = insan(sc, { ust: c, sac: s, uzun: u }), x = [-.5, .6, -.3, .5, 0][i]; g.userData.yol = yuruyus([[0, x * 5 - 1, 21 + i * 1.7], [2.2 + i * .16, x * 2, 12.6 + i * 1.5], [4.6 + i * .16, x, 1.5 + i * 1.7], [99, x, 1.5 + i * 1.7]]); return g; }), basamak = z => z > 10.7 ? -.8 : z > 9.4 ? -.4 : z > 8.4 ? -.1 : .06;

// ---- ışık: akşam dışarıda, içerisi sıcak
const gunes = new T.DirectionalLight('#ffb58a', 1.5); gunes.castShadow = true; gunes.shadow.mapSize.setScalar(S.dar ? 1024 : 2048); gunes.shadow.camera.near = 1; gunes.shadow.normalBias = .05; gunes.shadow.radius = 3; sc.add(gunes, gunes.target); const gok = new T.HemisphereLight('#9aaef0', '#5a3f38', 1.15); sc.add(gok);
const icI = [[-4, 4.6, 1, 34], [4.5, 4.6, 1, 30], [-1, 4.8, -12.5, 46]].map(([x, y, z, g]) => { const l = new T.PointLight('#ffc07a', g, 17, 1.4); l.position.set(x, y, z); l.userData.g = g; sc.add(l); return l; }), kapiI = new T.PointLight('#ffb566', 30, 15, 1.4); kapiI.position.set(0, 3.4, 9.6); sc.add(kapiI);
birlestir(ic); [...gise.map(g => g.m), memur, ...abone].forEach(g => { const u = g.userData, o = [...u.bac, ...u.kol, u.bas]; birlestir(u.ic, o); o.forEach(p => birlestir(p)); });

// ---- fareye tepki verenler
const dk = (b, w, h, d, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d)); o.visible = false; o.position.set(x, y, z); o.updateMatrixWorld(); sc.add(o); return { b, kutu: o, k: 0 }; };
const dGise = gise.map(g => dk([1], 2.9, 4.2, 3.4, g.x, 2.1, -2)), dDolap = AD.map((_, i) => dk([2], 2.4, 4.4, 1.2, DX(i), 2.2, DZ)), dSayac = dk([2], 7.4, 1.9, .4, -.9, 5.55, DZ + .2), dKapi = dk([3], 3, 4, 1, 0, 1.9, 6), dTabela = dk([3], 15, 1.6, 1, 0, 6.7, 8.6);

const m4 = new T.Matrix4(), po = new T.Vector3(), qu = new T.Quaternion(), eu = new T.Euler(), ol = new T.Vector3(), kf = new T.Color(); let sg = -1, dosyaSon = '';
const renk3 = (g, h, z) => ({ g: new T.Color(g), h: new T.Color(h), z: new T.Color(z) }), AK = renk3('#ffb58a', '#8f9fe0', '#4a3a50'), IC = renk3('#ffe0ba', '#a9b8ee', '#5a463f');
// değişkenler ic-sophram-kaynak.js'teki kare ile aynı
function kare({ t, b, s, cik, kal, kapiA, ac, i, y, iceride, cam }) {
  const ck = gec(ac, .02, .7), geriye = cik === null ? 1 : 1 - yum(cik); ufuk.kare(t, cam);
  const S3 = b === 3 ? s : -1, sok = ara(S3, .1, 2.6) * (S3 > 0 ? geriye : 0), ka = Math.max(kapiA, gec(S3, 2.3, 3) * geriye, dKapi.k * .25); bb.kare(t, ka, sok); bb.cati.position.y = ck * 24; bb.cati.visible = ck < .97; bb.kabuk.visible = !iceride; bb.insaat.visible = kar.visible = !iceride; if (iceride) bb.isk.visible = bb.levha.visible = false; bb.cati.scale.setScalar(1 + dTabela.k * .012);
  const salon = !iceride || i < 2 || (i === 2 && y > 0), arsiv = iceride && !(i === 0) && !(i === 1 && b === 1 && y === 0);
  // gişeler
  const S1 = b === 1 ? s * geriye : -1, one = gec(S1, 2.7, 3.1); gise.forEach((g, n) => { const d = n === 2 ? 1 : n === 4 ? 2 : 0, k = d ? geri(ara(S1, 2.65, 3.15)) : 0; g.p.ciz(d && one > .02 ? d : 0); g.l.position.set(g.x, 3.55 + k * 1.2, -3.7 + k * .9); g.l.scale.setScalar((1 + k * .26) * (1 - (d ? 0 : one * .14)) * (1 + dGise[n].k * .08)); g.m.position.y = .06 + dGise[n].k * Math.abs(Math.sin(t * 7)) * .16; g.m.userData.bas.rotation.y = Math.sin(t * .9 + n * 2) * .25; g.m.userData.kol[1].rotation.x = -.95 - Math.max(0, Math.sin(t * 2.4 + n * 1.7)) * .4 - dGise[n].k * 1.3; g.l.visible = g.m.visible = salon; });
  let oynar = 0; kutu.forEach(k => { oynar += kutuYer(k, S1, k.o.position); k.o.visible = salon; }); bant.forEach((o, n) => { o.visible = salon; const f = b === 1 ? Math.min(s, 3) * 2.4 * geriye : 0; o.position.x = -9.7 + ((n * 1.13 - f) % 16.9 + 16.9) % 16.9; });
  // arşiv
  const S2 = b === 2 ? s : -1, dz = S2 > 0 ? ara(S2, 3.15, 4.75) * geriye : 0, bulK = gec(S2, 5.6, 6.1) * kal; dosya.visible = etiket.visible = sayacG.visible = memur.visible = arsiv;
  if (arsiv) {
    const anahtar = [S2.toFixed(2), dz.toFixed(3), kal.toFixed(2), ...dDolap.map(o => o.k.toFixed(2))].join();
    if (anahtar !== dosyaSon) { dosyaSon = anahtar; dos.forEach((d, n) => {
      const u = yum(ara(dz, d.a[3] * .09 + d.g * .2, d.a[3] * .09 + d.g * .2 + .44)), dl = u < .5 ? d.a[3] : d.b[3]; let on = d.one * (1 - u), pr = 0;
      if (d.c === ARA && S2 >= 0) { if (S2 < 3.1) BUL.forEach(([w, t0]) => { if (w === d.a[3]) pr = Math.max(pr, gec(S2, t0, t0 + .1) * (1 - gec(S2, t0 + .4, t0 + .7))); }); pr = Math.max(pr * kal, u * bulK); }
      on += pr * .3 + dDolap[dl].k * .14 * (1 + Math.sin(n * 2.1)); po.set(mix(d.a[0], d.b[0], u), mix(d.a[1], d.b[1], u) + Math.sin(u * PI) * .25, mix(d.a[2], d.b[2], u) + on + Math.sin(u * PI) * (1 + d.g * 1.1)); qu.setFromEuler(eu.set(0, Math.sin(u * PI) * 1.2 * (d.g - .5), d.eg * .35 * (1 - u))); m4.compose(po, qu, ol.setScalar(1)); dosya.setMatrixAt(n, m4); po.z += .315; m4.setPosition(po); etiket.setMatrixAt(n, m4);
      dosya.setColorAt(n, kf.copy(renkler[d.c]).lerp(parlak, d.c === ARA ? pr * .8 : 0).multiplyScalar(1 + pr * .5 - (d.c !== ARA ? bulK * .35 : 0)));
    }); dosya.instanceMatrix.needsUpdate = etiket.instanceMatrix.needsUpdate = dosya.instanceColor.needsUpdate = true; }
    const g = YURU(b !== 2 ? 0 : s); if (cik !== null && b === 2) g.x = mix(g.x, DX(4), yum(cik)); yurut(memur, g); memur.position.y = .08 + dSayac.k * Math.abs(Math.sin(t * 7)) * .14; const top = S2 < 0 ? 0 : S2 < 3.1 ? Math.min(1, S2 / 2.9) * .45 : S2 < 5 ? .45 * (1 - gec(S2, 3.1, 3.5)) : bulK; kucak.visible = top * kal > .02; kucak.scale.set(1, Math.max(.01, top * kal * 1.3), 1); if (g.hiz < .5 || top > .05) memur.userData.kol.forEach((k, n) => k.rotation.x = -1.15 + (S2 > 0 && S2 < 3 ? Math.sin(t * 16 + n * 3) * .25 : 0));
    sayac.ciz(S2 < 0 || kal < .5 ? 0 : S2 < 3 ? 1000 + Math.round(380 * Math.pow(ara(S2, .1, 2.8), 1.25)) : S2 < 3.15 ? 1380 : S2 < 5 ? 2000 : S2 < 6.45 ? 3000 + Math.round(ara(S2, 5, 6.4) * 14) : 4000);
    const so = geri(ara(S2, 6.4, 6.9)) * kal; sayacG.scale.setScalar(1 + (S2 > 6.4 ? so * .1 : 0) + dSayac.k * .05);
  }
  isim.forEach((g, n) => { const k = geri(ara(dz, .5 + n * .07, .72 + n * .07)); g.visible = arsiv && k > .01; g.scale.setScalar(Math.max(.001, k * (1 + (n === ARA ? bulK * .18 : 0)))); });
  // aboneler
  abone.forEach((g, n) => { g.visible = S3 > .02 && kal > .02 && !iceride; if (!g.visible) return; const h = g.userData.yol(s); yurut(g, h); g.position.y = basamak(h.z); g.scale.setScalar(Math.min(1, ara(S3, 0, .4)) * kal); });
  const gn = iceride ? 0 : b === 4 || i === 3 && y > .5 ? 2 : 1; if (gn !== sg) { sg = gn; const [k, x, z] = [[1.25, 0, -6], [2, -2, 0], [2.4, LX - 8, LZ - 8]][gn]; gunes.target.position.set(x, 0, z); gunes.position.set(x + 11 * k, 21 * k, z + 15 * k); Object.assign(gunes.shadow.camera, { left: -17 * k, right: 17 * k, top: 17 * k, bottom: -17 * k, far: 62 * k }); gunes.shadow.camera.updateProjectionMatrix(); }
  icI.forEach(l => l.intensity = l.userData.g * mix(.35, 1, ck)); kapiI.intensity = iceride ? 0 : 26 + ka * 26; gunes.color.lerpColors(AK.g, IC.g, ck); gunes.intensity = mix(1.7, 1.55, ck); gok.color.lerpColors(AK.h, IC.h, ck); gok.groundColor.lerpColors(AK.z, IC.z, ck);
}

S.basla({
  kare,
  kapiZ: 5.9, bitir: true,
  durak: [
    { p: [31, 17, 47], l: [-.6, 5.8, 0], f: 34.5, son: 0 },
    { p: [3.2, 5.3, 13.2], l: [.35, 2.1, -2.4], f: 51, ara: [[10, 6, 27], [.7, 2, 14.5], [0, 1.8, 9], [0, 1.8, 5.2], [.6, 2.8, 4.4], [3.4, 4.6, 8]], arabak: [[0, 2.6, 5], [0, 2, 0], [-.2, 1.9, -3], [-.8, 1.8, -3]], sure: 1.35, son: 3.8 },
    { p: [2.6, 4.1, -4.7], l: [-.35, 2.85, -17], f: 58, ara: [[7.4, 2.8, 4], [AKX, 1.9, -1.4], [AKX, 1.9, -5], [6.2, 3.2, -5.9]], arabak: [[5, 1.8, -6], [AKX - .8, 1.8, -10], [3.4, 2, -15]], sure: 1.2, son: 7.2 },
    { p: [7.5, 4.6, 30], l: [1.1, 3.5, 5], f: 44, ic: false, ara: [[6.4, 2.8, -5.8], [AKX, 1.9, -4.6], [7.6, 1.9, -.2], [3, 2.1, 3.2], [0, 1.9, 5.4], [0, 1.9, 9], [2, 2.4, 15]], arabak: [[AKX - 1, 1.9, -12], [5, 1.9, -8], [1, 1.9, -5], [0, 2, -2], [0, 2.4, 1]], sure: 1.4, son: 5 },
    { p: [27, 7.4, -9], l: [LX - 1.5, 5.4, LZ - 12], f: 29, ic: false, ara: [[17, 7.6, 25], [25, 8.4, 10]], arabak: [[14, 4, -18], [28, 5, -46]], sure: 1.2, son: 0 },
  ],
  yazi: [[],
    [[.1, 2.6, 'Lotlar kutu kutu gişe değiştiriyor.'], [2.6, 99, 'En çok toplayan ve boşaltan öne çıkıyor.']],
    [[.1, 3.1, 'Tek hissenin dosyaları her rafa dağılmış.'], [3.1, 5, 'Raflar hisseye göre diziliyor.'], [5, 99, 'Aynı arama artık en geç 1,4 saniye.']],
    [[.1, 2.4, 'İskele sökülüyor.'], [2.4, 99, 'Kapı abonelere açılıyor.']],
    []],
  dokun: [...dGise, ...dDolap, dSayac, dKapi, dTabela],
  hava: () => [...kutu.filter(k => k.o.visible && k.b && ![k.a, k.b].some(v => v.distanceTo(k.o.position) < .01)).map((_, i) => 'lot' + i), ...(kucak.visible && memur.visible ? ['kucak'] : [])],
  hazirla: () => yenile.forEach(f => f()),
});
