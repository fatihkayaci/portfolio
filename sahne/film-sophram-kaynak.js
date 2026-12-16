// Sophram filmi: çatı kalkar, içeride bir akşam servisi geçer. Derleme: derle.sh
import { T, karakter, bildirim, kis, ara, mix, gec, geri, rastgele, std, isik, ekle, grup, sekil, blok, kup, sil, kure, torna, yz, yuvar, pano, doku, balon, insan, yuruyus, yurut, birlestir, kur, oynat } from './ortak.js';
import { sesli } from './ses.js';
const S = kur(), { sc } = S, R = rastgele(11), YS = '#2c5a47', KR = '#fbf3e4', KI = '#b4532a', SA = '#F2A900', PI = Math.PI;
sc.background = new T.Color('#15304c');

// ---- zemin, yol, ağaçlar
const dis = grup(sc);
{ const d = ekle(new T.CircleGeometry(150, 48).rotateX(-PI / 2), std('#15304c'), dis, 0, -1.1, 0); d.castShadow = false; const s = ekle(new T.ShapeGeometry(sekil(33, 28, 8)).rotateX(-PI / 2), std('#23546f'), dis, 0, -1.05, 1.6); s.castShadow = false; }
blok(dis, 27, .6, 21.6, '#c9a877', 0, -1.1, 1.6, 4); blok(dis, 26.4, .62, 21, '#eadfc9', 0, -.62, 1.6, 3.8);
blok(dis, 26.3, .03, 3.2, '#565d70', 0, 0, 9, .3); for (let i = 0; i < 12; i++) kup(dis, 1.1, .02, .1, '#f4ead6', -11.6 + i * 2.1, .04, 9);
[[-11, -5], [11, -5.4], [-11, 1.5], [11.2, 2], [-10.6, 5.6], [10.8, 5.8]].forEach(([x, z]) => { const g = grup(dis, x, 0, z); g.rotation.y = R() * 6; sil(g, .14, .2, 1.3, '#7d5638', 0, 0, 0, 8); [[0, 2, 0, 1], [.55, 1.6, .25, .68], [-.5, 1.65, -.3, .7]].forEach(([a, b, c, q]) => ekle(new T.IcosahedronGeometry(q, 2), std('#4f9a63', { flatShading: true }), g, a, b, c)); });
const lamba = isik('#ffe2a8', 2.4); [[-9.2, 7], [9.2, 7]].forEach(([x, z]) => { sil(dis, .06, .09, 3, '#2b3148', x, 0, z, 8); kure(dis, .26, lamba, x, 3.1, z); });

// ---- içerisi: salon sağda, mutfak sol arkada, kasa sol önde
const ic = grup(sc), DUV = 3.5;
blok(ic, 16.6, .12, 11.6, '#f1e4cc', 0, 0, 0, .2);
{ const t = doku(1024, 704, (x, w, h) => { for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { x.fillStyle = ['#c98e5c', '#c48755', '#cf9663', '#bf8250'][(i * 7 + j * 3 + 21) % 4]; x.fillRect(i * 170 + (j % 2) * 85, j * 44, 168, 42); } }); const z = ekle(new T.PlaneGeometry(16, 11).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: t, roughness: .7 }), ic, 0, .125, 0); z.castShadow = false;
  const f = doku(560, 460, (x, w, h) => { for (let j = 0; j < 9; j++) for (let i = 0; i < 11; i++) { x.fillStyle = (i + j) % 2 ? '#eef0ea' : '#c8d3ca'; x.fillRect(i * 51, j * 51, 51, 51); } }); const m = ekle(new T.PlaneGeometry(5.6, 4.6).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: f, roughness: .5 }), ic, -5.2, .135, -3.2); m.castShadow = false; }
blok(ic, 16.6, DUV, .3, '#f6e7cd', 0, 0, -5.65, .05); blok(ic, .3, DUV, 11.6, '#f1dfc2', -8.15, 0, 0, .05);
blok(ic, 10.4, 1.3, .1, YS, 2.9, .1, -5.46, .03); blok(ic, .1, 1.3, 6.6, YS, -7.96, .1, 2.2, .03); blok(ic, 10.4, .09, .16, KR, 2.9, 1.4, -5.44, .03); blok(ic, .16, .09, 6.6, KR, -7.94, 1.4, 2.2, .03);
blok(ic, 5.4, 1.5, .06, '#dfe8e0', -5.2, 1, -5.47, .02);
// duvardaki çerçeveler ve menü tahtası
pano(ic, 2.6, 1.3, (x, w, h) => { x.fillStyle = '#24392f'; x.fillRect(0, 0, w, h); yz(x, 'Bugün', 34, 66, '700 52px Fr', '#f2c66d'); ['Köfte', 'Mercimek', 'Künefe'].forEach((s, i) => yz(x, s, 34, 126 + i * 50, '600 36px Dm', '#fbf3e4')); }, 2, 2.45, -5.47, 0, .35);
[[4.9, '#e2604a'], [6.6, '#3f8f68']].forEach(([x, c]) => { blok(ic, 1.15, 1.35, .08, '#6b4a33', x, 1.75, -5.45, .04); kup(ic, .95, 1.15, .02, '#fbf3e4', x, 2.43, -5.39); kure(ic, .28, c, x, 2.4, -5.38).scale.z = .1; });
// masalar
const masa = [[1.6, 2.6], [5.7, 2.6], [1.6, -2.4], [5.7, -2.4]].map(([x, z]) => { const m = new T.MeshStandardMaterial({ color: KR, roughness: .55 }); sil(ic, .1, .12, .9, '#6b5a4a', x, .12, z); sil(ic, .42, .46, .06, '#6b5a4a', x, .12, z); sil(ic, .95, .95, .1, m, x, 1, z, 40);
  [[-1.45, 0], [1.45, 0]].forEach(([a]) => { blok(ic, .62, .1, .62, KI, x + a, .55, z, .14); sil(ic, .07, .07, .5, '#6b4a33', x + a, .1, z, 8); blok(ic, .1, .75, .6, KI, x + a * 1.21, .62, z, .05); }); sil(ic, .07, .09, .2, '#fff', x, 1.1, z - .55, 12); kure(ic, .1, '#e88fa0', x, 1.36, z - .55); return { m, x, z }; });
const musteri = [[0, -1, '#e2604a', '#3a2a22'], [0, 1, '#3f78b5', '#7a4a2c', 1], [1, -1, '#7a5aa8', '#1f1a1a'], [1, 1, '#f0b23c', '#4b2f22', 1], [2, -1, '#3f8f68', '#8a5a35', 1], [3, 1, '#c96f8d', '#2b2020', 1], [3, -1, '#4d6a8f', '#5a3a28']].map(([i, y, c, s, u]) => { const g = insan(sc, { ust: c, sac: s, uzun: u }); g.position.set(masa[i].x + y * 1.42, .12, masa[i].z); g.rotation.y = -y * PI / 2; g.userData.otur(); return g; });
// mutfak: ocak, fırın, servis tezgâhı, ekran
blok(ic, 5.2, 1.05, 1, '#c9ced3', -5.3, .12, -4.85, .06); blok(ic, 5.3, .08, 1.08, '#eef0f2', -5.3, 1.15, -4.84, .04); kup(ic, 1.3, .6, .04, '#2b3148', -6.6, .62, -4.33);
[[-6.9, -4.85], [-6, -4.85]].forEach(([x, z]) => sil(ic, .3, .3, .04, '#2b3148', x, 1.22, z)); blok(ic, 2.4, .5, .8, '#aeb5bc', -6.4, 2.75, -5.1, .06);
const tava = grup(sc, -6, 1.28, -4.85); sil(tava, .36, .28, .12, '#3a3f4a'); kup(tava, .12, .05, .62, '#1c2030', 0, .08, .55); const yemek = grup(tava, 0, .08, 0); [[-.11, -.08], [.12, -.04], [0, .13]].forEach(([x, z]) => sil(yemek, .1, .1, .06, '#7a4426', x, 0, z, 14));
sil(ic, .27, .25, .42, '#b8bec5', -6.9, 1.26, -4.85); const alev = [0, 1, 2, 3, 4].map(i => ekle(new T.ConeGeometry(.07, .3, 8), isik(i % 2 ? '#ffb02e' : '#ff7a2e', 2.2), sc, -6 + Math.cos(i * 1.26) * .2, 1.27, -4.85 + Math.sin(i * 1.26) * .2));
const buhar = [...Array(9)].map((_, i) => { const m = new T.MeshStandardMaterial({ color: '#fff', transparent: true, opacity: .3, depthWrite: false, emissive: '#fff', emissiveIntensity: .3 }), o = ekle(new T.SphereGeometry(.16, 12, 10), m, sc); o.castShadow = false; return o; });
blok(ic, 5.6, 1.15, .7, YS, -5.2, .12, -1, .06); blok(ic, 5.8, .1, .9, KR, -5.2, 1.27, -1, .05); [-7.6, -2.9].forEach(x => sil(ic, .04, .04, 1.1, '#8a6f55', x, 1.36, -1, 8)); 
const ekranG = grup(sc, -3.7, 2.5, -5.36); blok(ekranG, 2.3, 1.5, .12, '#151b2c', 0, -.75, 0, .05); const ekran = pano(ekranG, 2.12, 1.32, (x, w, h, d) => {
  x.fillStyle = '#1b2640'; x.fillRect(0, 0, w, h); yz(x, 'Mutfak', 22, 44, '700 32px Dm', '#fff6e4'); yz(x, d ? '1 sipariş' : 'Sipariş yok', w - 22, 44, '600 24px Dm', '#9db0d0', 'right');
  if (d) { const hz = d % 2 === 0, pk = d > 2, c = hz ? '#fff' : '#1b2238'; x.fillStyle = hz ? '#3f8f68' : SA; yuvar(x, 20, 64, w - 40, 176, 16); yz(x, pk ? 'Paket' : 'Masa 1', 42, 112, '700 40px Dm', c); yz(x, hz ? 'Hazır' : 'Yeni', w - 42, 112, '700 32px Dm', c, 'right'); yz(x, pk ? '1 Köfte' : '2 Köfte', 42, 164, '600 34px Dm', c); if (!pk) yz(x, '1 Künefe', 42, 212, '600 34px Dm', c); }
}, 0, 0, .08, 0, 1);
// kasa
blok(ic, 2.9, 1.15, .95, YS, -5.4, .12, 3.2, .08); blok(ic, 3.1, .1, 1.15, KR, -5.4, 1.27, 3.2, .06); const kasaE = grup(sc, -4.5, 1.37, 3.15); kasaE.rotation.y = .5; blok(kasaE, .5, .08, .36, '#2b3148'); sil(kasaE, .05, .05, .3, '#2b3148'); blok(kasaE, 1.75, 1.15, .1, '#151b2c', 0, .26, 0, .05);
const kasaP = pano(kasaE, 1.6, 1, (x, w, h, d) => { x.fillStyle = d === 2 ? '#2f7a56' : '#fbf6ea'; x.fillRect(0, 0, w, h); const c = d === 2 ? '#fff' : '#24392f'; yz(x, d === 3 ? 'Paket' : d ? 'Masa 1' : 'Kasa', 22, 48, '700 36px Dm', c); if (d) { yz(x, d === 3 ? '340 ₺' : '860 ₺', 22, 128, '800 72px Dm', c); yz(x, ['', '2 köfte, 1 künefe', 'Ödendi', '1 köfte, adrese', 'IBAN ile ödüyor'][d], 22, 178, '600 28px Dm', c); } }, 0, .84, .06, 0, .85);

// ---- dış kabuk: ön ve sağ duvar, çatı, tabela
const cephe = grup(sc), cati = grup(sc); const pn = isik('#ffd28a', 1.1);
blok(cephe, 16.6, DUV, .3, YS, 0, 0, 5.65, .05); blok(cephe, .3, DUV, 11.6, YS, 8.15, 0, 0, .05);
[[-5, 4.4], [5, 4.4]].forEach(([x, w]) => { kup(cephe, w + .3, 1.9, .12, KR, x, 1.65, 5.8); kup(cephe, w, 1.6, .16, pn, x, 1.65, 5.8); [-1, 0, 1].forEach(k => kup(cephe, .07, 1.6, .2, KR, x + k * w / 4, 1.65, 5.8)); });
blok(cephe, 1.9, 2.7, .18, KI, 0, .05, 5.8, .06); kup(cephe, 1.1, 1.3, .06, pn, 0, 1.75, 5.92); [-3, .5, 4].forEach(z => { kup(cephe, .12, 1.8, 2.2, KR, 8.3, 1.75, z - .5); kup(cephe, .16, 1.5, 1.9, pn, 8.3, 1.75, z - .5); });
{ const g = grup(cephe, 0, 3.05, 5.8), n = 26, s = 16.2 / n; g.rotation.x = .42; for (let i = 0; i < n; i++) { const c = i % 2 ? KR : KI, X = -8.1 + s * (i + .5); kup(g, s, .1, 1.7, c, X, 0, .85); ekle(new T.CylinderGeometry(s / 2, s / 2, .09, 14), std(c), g, X, -.03, 1.68).rotation.x = PI / 2 - .42; } }
blok(cati, 17.2, .35, 12.2, KR, 0, DUV, 0, .2); blok(cati, 16.4, .12, 11.4, '#e3d8c4', 0, DUV + .32, 0, .2); blok(cati, 8.4, 2.3, .35, KR, 0, DUV + .3, 5.2, .2);
const tabela = pano(cati, 8, 2, (x, w, h) => { x.fillStyle = KR; x.fillRect(0, 0, w, h); const f = `700 ${h * .8}px Fr`; x.font = f; const X = (w - x.measureText('Sophram.').width) / 2; yz(x, 'Sophram', X, h * .7, f, '#24392f'); yz(x, '.', X + x.measureText('Sophram').width, h * .7, f, KI); }, 0, DUV + 1.45, 5.4, 0, .75, 120);
{ const k = grup(cati, 4.6, DUV + .4, -1.6), a = { metalness: .55, roughness: .3 }; k.scale.setScalar(2.1); torna(k, [[.75, .08], [.72, .3], [.55, .68], [.2, .92], [0, .95]], '#d9a441', a); sil(k, .95, .95, .08, '#d9a441', 0, 0, 0, 32, a); kure(k, .12, '#d9a441', 0, 1.05, 0, a); }

// ---- oyuncular
const garson = insan(sc, { ust: '#fffaf0', alt: '#1b2238', sac: '#35241c', onluk: YS }), asci = insan(sc, { ust: '#fffaf0', alt: '#54585f', sapka: 1, onluk: '#e8e2d4' }), kasiyer = insan(sc, { ust: KI, sac: '#2a1d18', uzun: 1 }), kurye = insan(sc, { ust: KI, alt: '#2b3148', sac: '#2a1d18' });
[garson, asci, kasiyer, kurye].forEach(g => g.position.y = .12); kasiyer.position.set(-6.65, .12, 2.3);
const G = yuruyus([[0, 3.6, .2, 0], [4, 3.6, .2], [4.7, 1.6, .9, 0], [5, 1.6, .9, 0], [5.9, -3.8, -.05, PI], [6.15, -3.8, -.05, PI], [6.9, -3.4, 3, -1.6], [7.15, -3.4, 3, -1.6], [8, 4.2, .3, .6], [8.3, 4.2, .3, .6], [9.1, .4, .3, -.4], [12.5, .4, .3, -.4], [13.2, 1.6, 1.05, 0], [19.6, 1.6, 1.05, 0], [20.8, -3.6, -.05, PI], [21.4, -3.6, -.05, PI], [23, 1.6, 1.05, 0], [24.6, 1.6, 1.05, 0], [26, 3.7, .2, .4], [60, 3.7, .2, .4]]);
const A = yuruyus([[0, -6, -3.5, PI], [17.9, -6, -3.5, PI], [18.6, -4.4, -2, 0], [21.2, -4.4, -2, 0], [22, -6, -3.5, PI], [29, -6, -3.5, PI], [29.6, -4.4, -2, 0], [32.4, -4.4, -2, 0], [33.1, -6, -3.5, PI], [60, -6, -3.5, PI]]);
const K = yuruyus([[0, -1.8, 7, .5], [30.5, -1.8, 7, .5], [31, -.6, 6], [32.1, -3.3, .25, PI], [32.35, -3.3, .25, PI], [33.6, -.6, 6], [34.1, -1.1, 7.3, .3], [60, -1.1, 7.3, .3]]);
// garsonun ekranı, okunacak büyüklükte
const sipT = grup(sc, .35, 2.35, 1.3); sipT.rotation.y = .5; blok(sipT, 1.6, 1.12, .08, '#151b2c', 0, -.56, 0, .04); const sipE = pano(sipT, 1.46, .98, (x, w, h, d) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); yz(x, 'Masa 1', 26, 58, '700 42px Dm', '#24392f'); yz(x, '2 köfte', 26, 118, '600 34px Dm', '#5a675f'); yz(x, '1 künefe', 26, 166, '600 34px Dm', '#5a675f'); x.fillStyle = d ? '#2f7a56' : KI; yuvar(x, 20, h - 100, w - 40, 78, 18); yz(x, d ? 'Gönderildi' : 'Gönder', w / 2, h - 49, '700 36px Dm', '#fff', 'center'); }, 0, 0, .06, 0, 1, 320);
// hesap masada: müşteri QR'dan hesabı görür, IBAN ile öder, kasa onaylar
const hesapT = grup(sc, .1, 2.35, 2.5); hesapT.rotation.y = .6; blok(hesapT, 1.12, 1.5, .08, '#151b2c', 0, -.75, 0, .04); const hesapE = pano(hesapT, 1, 1.36, (x, w, h, d) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); yz(x, 'Masa 1', 24, 56, '700 38px Dm', '#24392f'); yz(x, '2 köfte', 24, 112, '600 30px Dm', '#5a675f'); yz(x, '1 künefe', 24, 152, '600 30px Dm', '#5a675f'); yz(x, '860 ₺', 24, 248, '800 76px Dm', '#24392f'); x.fillStyle = ['#b4532a', '#8a6a1f', '#2f7a56'][d]; yuvar(x, 20, h - 108, w - 40, 84, 18); yz(x, ['IBAN ile öde', 'Kasa onaylıyor', 'Ödendi'][d], w / 2, h - 54, '700 34px Dm', '#fff', 'center'); }, 0, 0, .06, 0, 1, 320);
// garsonun tableti
const tablet = grup(sc); ekle(new T.ExtrudeGeometry(sekil(1.5, 1, .09), { depth: .05, bevelSize: .012, bevelThickness: .012, bevelSegments: 3, curveSegments: 8 }).translate(0, 0, -.025), std('#1b2238'), tablet); const tabE = pano(tablet, 1.34, .84, (x, w, h, d) => { x.fillStyle = d ? '#fbf6ea' : YS; x.fillRect(0, 0, w, h); if (!d) { yz(x, 'Sophram', w / 2, h * .6, '700 54px Fr', KR, 'center'); return; } yz(x, 'Masa 1', 18, 40, '700 30px Dm', '#24392f'); yz(x, '2 Köfte, 1 Künefe', 18, 80, '600 24px Dm', '#24392f'); x.fillStyle = d === 2 ? '#3f8f68' : KI; yuvar(x, 16, 104, w - 32, 48, 12); yz(x, d === 2 ? 'Gönderildi' : 'Gönder', w / 2, 137, '700 26px Dm', '#fff', 'center'); }, 0, 0, .042, 0, .9);
const parla = ekle(new T.TorusGeometry(1, .05, 10, 60), new T.MeshBasicMaterial({ color: '#ffd27a', transparent: true }), sc); parla.castShadow = false;
// uçuşan kâğıtlar
const kt = doku(150, 190, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); yz(x, 'Sipariş', 14, 40, '700 30px Dm', '#24392f'); x.fillStyle = '#8b94a5'; [66, 92, 118, 144].forEach((y, i) => x.fillRect(14, y, [110, 84, 100, 60][i], 8)); }), km = new T.MeshStandardMaterial({ map: kt, side: T.DoubleSide, emissive: '#fff', emissiveMap: kt, emissiveIntensity: .3 });
const kagit = [...Array(26)].map((_, i) => { const o = ekle(new T.PlaneGeometry(.52, .66), km, sc), m = masa[i % 4], h = [[-4, 1.5, -1], [-5.6, 1.5, 3.2], [R() * 9 - 3, .2, R() * 7 - 3.4]][i % 3]; return { o, a: [m.x, 1.3, m.z], b: [h[0] + R() * 1.6 - .8, h[1] + R() * .12, h[2] + R() * .5 - .25], t: 4.3 + i * .15, r: R() * 6, d: R() * 6 }; });
// siparişin ışığı: masadan üç yere aynı anda
const hat = [[[1.6, .22, 2.6], [-.6, .22, 1.4], [-1.6, .22, .2], [-3.8, .22, .1], [-3.8, 1.45, -.8]], [[1.6, .22, 2.6], [-1, .22, 2.9], [-3, .22, 3.9], [-4.9, .22, 4.1], [-4.9, 1.45, 3.4]], [[-5, 1.45, 3.1], [-3.8, 1.2, 2.9], [-3.3, .22, 1.8], [-3.6, .22, .2], [-3.8, 1.45, -.8]], [[-5, 1.45, 3.1], [-4.4, .6, 4.2], [-3.6, .22, 5], [-2.6, .22, 6.3], [-1.9, .9, 7]],
  [[-3.7, 2, -5.2], [-3.6, 1.5, -1], [-1.8, .22, .5], [0, .22, 1], [1.4, 1, 1.1]], [[-3.7, 2, -5.2], [-3.6, 1.5, -1], [-2.6, .22, 1.6], [-2, .22, 4.6], [-1.85, 1, 6.8]]].map(n => { const e = new T.CatmullRomCurve3(n.map(v => new T.Vector3(...v)), false, 'catmullrom', .2), g = new T.TubeGeometry(e, 90, .075, 8), m = new T.MeshBasicMaterial({ color: '#ffb320', transparent: true, toneMapped: false }), o = ekle(g, m, sc); o.castShadow = false; const u = kure(sc, .17, isik('#ffd98a', 3)); return { e, g, m, o, u, n: g.index.count }; });
// tabaklar, tepsi, paket
const tabak = (p, x, y, z, c, k) => { const g = grup(p, x, y, z); sil(g, .34, .24, .06, '#fffdf8', 0, 0, 0, 28); if (k) sil(g, .22, .22, .08, c, 0, .05, 0, 24); else { [[-.1, -.07], [.1, -.07], [0, .1]].forEach(([a, b]) => sil(g, .085, .085, .06, '#7a4426', a, .05, b, 12)); kure(g, .07, '#5fa04e', .17, .08, .1); kure(g, .06, '#d8452f', -.17, .08, .1); } return g; };
masa.slice(1).forEach((m, i) => musteri.forEach(g => Math.hypot(g.position.x - m.x, g.position.z - m.z) < 2 && tabak(ic, m.x + Math.sign(g.position.x - m.x) * .5, 1.11, m.z + .05, '#e59a3c', i === 1)));   // öbür masaların yemeği baştan önünde
const tepsi = grup(sc); sil(tepsi, .62, .6, .05, '#8a6f55', 0, 0, 0, 32); const T3 = [tabak(tepsi, -.28, .06, -.1, KI), tabak(tepsi, .28, .06, -.1, KI), tabak(tepsi, 0, .08, .32, '#e59a3c', 1)];
const masada = [tabak(sc, 1.05, 1.11, 2.6, KI), tabak(sc, 2.15, 1.11, 2.6, KI), tabak(sc, 1.6, 1.11, 3.1, '#e59a3c', 1)];
const paket = grup(sc); blok(paket, .5, .55, .34, '#d9b27c', 0, 0, 0, .04); pano(paket, .34, .3, (x, w, h) => { x.fillStyle = KR; x.fillRect(0, 0, w, h); yz(x, 'S.', w / 2, h * .8, '700 54px Fr', YS, 'center'); }, 0, .28, .175, 0, .3);
const motor = grup(sc); { blok(motor, .5, .22, 2, KI, 0, .42, 0, .12); blok(motor, .5, .6, .16, KI, 0, .5, .85, .08); [-.8, .85].forEach(z => { const w = ekle(new T.CylinderGeometry(.36, .36, .2, 22), std('#1c2030'), motor, 0, .36, z); w.rotation.z = PI / 2; }); blok(motor, .46, .16, .8, '#2b3148', 0, .68, -.1, .08); blok(motor, .9, .8, .8, YS, 0, .85, -.85, .1); pano(motor, .7, .3, (x, w, h) => { x.fillStyle = YS; x.fillRect(0, 0, w, h); yz(x, 'Sophram', w / 2, h * .72, '700 36px Fr', KR, 'center'); }, .46, 1.28, -.85, PI / 2, .6); sil(motor, .04, .04, .7, '#2b3148', 0, 1, .85, 8); kup(motor, .9, .06, .06, '#2b3148', 0, 1.68, .82); kure(motor, .12, isik('#fff0c0', 3), 0, 1.15, .96); }
// kask: yüzü açık kabuk (tepe + yan/arka), krem şerit, siperlik
const kask = grup(kurye.userData.bas, 0, .03, -.01); { const y = std(YS, { side: T.DoubleSide, roughness: .4 }), a = 1.3, k = 1.2;
  ekle(new T.SphereGeometry(.25, 32, 12, 0, PI * 2, 0, k), y, kask); ekle(new T.SphereGeometry(.25, 28, 10, PI / 2 + a, PI * 2 - a * 2, k, .95), y, kask);
  ekle(new T.CylinderGeometry(.234, .315, .035, 20, 1, true, -a, a * 2), y, kask, 0, .075, 0); ekle(new T.TorusGeometry(.25, .022, 8, 28, 3.1), std(KR), kask).rotation.set(0, -PI / 2, PI / 2 - k); }
// balonlar
const B = { nerede: balon(sc, 'Nerede kaldı?', .2, 2.35, 2.6, '#fffdf8', '#b4532a'), kayip: balon(sc, 'Bu kimin?', -5.2, 2.5, -2), kac: balon(sc, 'Hesap kaçtı?', -6.65, 2.4, 2.2), siparis: balon(sc, '2 köfte, 1 künefe', 2.9, 2.3, 2.6, '#fffdf8', '#24392f', 2.9), afiyet: balon(sc, 'Afiyet olsun!', 1.6, 2.5, 1.1, '#fffdf8', '#24392f'), alo: balon(sc, 'Paket mi? Hemen!', -6.65, 2.5, 2.2, '#fffdf8', '#24392f', 2.8), yolda: balon(sc, 'Yola çıktım', 0, 2.7, 9, SA, '#1b2238'), hesap: balon(sc, 'İyi akşamlar!', -6.65, 2.5, 2.2, '#fffdf8', '#24392f') };
// mutfak "Hazır" deyince garsona ve kuryeye düşen bildirim
const bGar = bildirim(sc, 'Masa 1', '2 köfte, 1 künefe hazır'), bKur = bildirim(sc, 'Paket', '1 köfte hazır');
const ahize = blok(kasiyer.userData.kol[1], .1, .1, .42, '#1b2238', 0, -.68, .05, .04);

// ---- ışık
const gunes = new T.DirectionalLight('#ffd9b0', 1.7); gunes.position.set(9, 22, 13); gunes.castShadow = true; gunes.shadow.mapSize.set(2048, 2048); Object.assign(gunes.shadow.camera, { left: -17, right: 17, top: 17, bottom: -15, near: 1, far: 60 }); gunes.shadow.normalBias = .04; gunes.shadow.radius = 3; sc.add(gunes);
const gok = new T.HemisphereLight('#9aaef0', '#5a3f38', 1.05); sc.add(gok); const icI = [[3.6, 3, 0, 26], [-5, 3, -2.6, 20], [-4.6, 3, 4, 14], [0, 2.6, 7.6, 14]].map(([x, y, z, g]) => { const l = new T.PointLight('#ffb566', g, 11, 1.5); l.position.set(x, y, z); sc.add(l); return l; });
[dis, ic].forEach(g => birlestir(g)); birlestir(cephe); birlestir(cati); [...musteri, garson, asci, kasiyer, kurye].forEach(g => { const u = g.userData, o = [...u.bac, ...u.kol, u.bas]; birlestir(u.ic, o); o.forEach(p => birlestir(p, [kask, ahize])); });
const tel1 = grup(musteri[0].userData.kol[1], 0, -.66, .06); blok(tel1, .2, .05, .36, '#151b2c', 0, 0, 0, .04); kup(tel1, .16, .02, .3, isik('#fbf6ea', .8), 0, .06, 0);
const telefon = grup(kurye.userData.kol[0], 0, -.66, .06); blok(telefon, .2, .05, .36, '#151b2c', 0, 0, 0, .04); kup(telefon, .16, .02, .3, isik('#ffc04a', 1.2), 0, .06, 0); [motor, tepsi, ...masada].forEach(g => birlestir(g));

const KAM = [ // saniye, bakılan nokta x y z, uzaklık, yaw, yükseklik açısı
  [0, 0, 2.2, 1.2, 62, .6, .34], [3.8, 0, 1.2, .6, 47, .72, .62], [5.6, -.6, 1, .6, 42, .78, .66], [9, -.8, 1, .4, 40, .62, .6], [10.2, 0, 1.6, .6, 27, .5, .42], [12, 0, 1.7, .6, 21, .42, .3], [13.4, 1.4, 1.3, 2.1, 20, .55, .42], [14.6, 1.2, 1.2, 2.1, 22, .6, .46], [16, -1.8, .9, 2.2, 40, .62, .68],
  [17.2, -4.8, 1.7, -3.4, 20, .45, .4], [18.3, -4.6, 1.7, -3.1, 20, .5, .42], [19.2, -1.5, 1.4, -.8, 27, .6, .48], [21, -2.4, 1.2, 0, 26, .7, .55], [23.2, 1.5, 1.3, 2.4, 18, .62, .45], [24, 1.3, 1.4, 2.4, 19, .66, .44],
  [25, -4.6, 1.6, 2.8, 19, .62, .4], [25.8, -4.4, 1.5, 2.6, 21, .6, .44], [27, -3.6, 1.2, 1.8, 32, .6, .56], [28.4, -4.8, 1.7, -2.9, 21, .5, .42], [29.4, -4.4, 1.6, -2.4, 22, .52, .44], [30.3, -2.8, 1.3, 2.6, 33, .56, .5], [32, -2.6, 1.3, 1.6, 28, .6, .5], [34, -.8, 1.2, 6.2, 25, .52, .38], [36, 1.6, 1.2, 7.8, 27, .42, .32], [38, .4, 1.5, 2.5, 18, .64, .4], [40, -1.6, 1.5, 2.7, 20, .58, .4], [42.2, -1.7, 1.5, 2.7, 19.5, .52, .39], [44.4, 0, 2.4, 1.2, 56, .5, .36], [47, 0, 2.6, 1.2, 60, .62, .32]];
const YAZI = [[.3, 3.6, 'Bir restoranda akşam servisi.'], [4, 6.6, 'Siparişler kâğıda yazılır, elden ele dolaşır.'], [6.6, 9.4, 'Masa 1’in kâğıdı kaybolur, müşteri bekler.'], [9.8, 12.2, 'Şimdi aynı akşam, bu kez Sophram’la.'], [12.6, 14.6, 'Garson siparişi masada bir kez girer.'], [14.6, 16.8, 'Mutfak yemeği, kasa hesabı görür.'], [16.9, 18.6, 'Aşçı ekrandan okur, hazırlar.'], [18.8, 20.9, 'Hazır olunca garsona bildirim gider.'], [21.1, 24, 'Yemek doğru masaya gider.'],
  [24.4, 26, 'Telefon çalar: bu sefer paket siparişi.'], [26, 28.4, 'Mutfak hazırlamaya başlar, kuryeye haber gider.'], [29.4, 31.5, 'Paket hazır, bildirim kuryeye düşer.'], [31.7, 33.7, 'Kurye paketi içeriden alır.'], [34, 37.2, 'Ve yola çıkar.'], [37.5, 39.9, 'Masa 1 hesabını telefonunda görür.'], [40.1, 42.3, 'Masadan kalkmadan öder, kasa onaylar.'], [43, 47.1, 'Sophram. Bir akşam servisi, tek yerde.']];

// Blender garsonu; yüklenmezse eskisi oynar
const yg = await karakter(new URL('garson.bin?v=1', import.meta.url)).catch(h => { console.warn('Garson yüklenemedi', h); return null; }), tabY = new T.Matrix4(), tepY = new T.Vector3(), mA = new T.Matrix4();
if (yg) {
  const g0 = new T.Group(); g0.add(yg.kok); yg.gogus = yg.kemik('gogus'); yg.el = yg.kemik('el.R');   // tabletin göğse, tepsinin avuca göre yeri
  yg.poz([['dur', 'alt', 1, 0], ['tablet', 'ust', 1, 0]]); g0.updateMatrixWorld(true); tabY.copy(yg.gogus.matrixWorld).invert().multiply(mA.compose(new T.Vector3(.015, 1.125, .335), new T.Quaternion().setFromEuler(new T.Euler(-PI / 2 + .49, PI, 0, 'YXZ')), new T.Vector3(1, 1, 1)));
  yg.poz([['dur', 'alt', 1, 0], ['tepsi', 'ust', 1, 0]]); g0.updateMatrixWorld(true); tepY.set(-.44, 1.43, .42).sub(new T.Vector3().setFromMatrixPosition(yg.el.matrixWorld)); garson.userData.ic.visible = false; garson.add(yg.kok);
}
const v = new T.Vector3(), qa = new T.Quaternion(), qb = new T.Quaternion(), eu = new T.Euler();
function kare(t) {
  // kabuk: çatı yukarı, duvarlar aşağı; sonda geri gelir
  const a = gec(t, 1.5, 3.7) * (1 - gec(t, 42.3, 44.4)); cati.position.y = a * 17; cati.rotation.y = a * .25; cati.visible = a < .97; cephe.position.y = -a * 4.6; cephe.visible = a < .97;
  // garson
  const g = G(t); yurut(garson, g); const tasir = t > 21 && t < 23.1; const [sol, sag] = garson.userData.kol; sol.rotation.z = -.12; sag.rotation.z = .12;
  if (tasir) garson.userData.kol.forEach(k => k.rotation.x = -1.35);
  else if (t > 9.6 && t < 20.4) {   // önce tablete uzanır, sonra iki kenarından tutar; sağ eliyle dokunur
    const al = gec(t, 12, 12.4), bk = 1 - gec(t, 20, 20.4), dk = gec(t, 13.4, 13.6) * (1 - gec(t, 14.4, 14.7)), vr = Math.max(0, Math.sin((t - 13.4) * 11)) * .09;
    sol.rotation.x = mix(sol.rotation.x, -1.15, al) * bk; sag.rotation.x = sol.rotation.x - dk * (.3 - vr); sol.rotation.z = -.12 * (1 - al); sag.rotation.z = .12 * (1 - al) - dk * .34;
  }
  if (yg) {   // yürüyüş + elinin işi: duruş, tablet ya da tepsi
    const tur = Math.max(1, Math.round(g.boy / mix(1.2, 2.4, ara(g.boy / g.sn, 1, 5)))), f = g.oran * tur, h = g.hiz, tb = gec(t, 11.7, 12.3) * (1 - gec(t, 19.95, 20.4)), tp = gec(t, 20.8, 21.25) * (1 - gec(t, 23.1, 23.6)), bos = 1 - tb - tp;
    yg.poz([['yuru', 'alt', h, f], ['dur', 'alt', 1 - h, t], ['yuru', 'ust', h * bos, f], ['dur', 'ust', (1 - h) * bos, t], ['tablet', 'ust', tb, t < 14.2 ? ara(t, 13.3, 14.2) * 1.9 : Math.min(3, t - 12.3)], ['tepsi', 'ust', tp, f]]); garson.updateMatrixWorld(true);
  }
  // aşçı
  yurut(asci, A(t)); const pis = t < 4.6 || (t > 15.9 && t < 17.9) || (t > 27 && t < 28.9), tez = (t > 18.6 && t < 21.2) || (t > 29.6 && t < 32.4); if (pis) { asci.userData.kol[1].rotation.x = -1.2 + Math.sin(t * 7) * .16; asci.userData.kol[0].rotation.x = -1 + Math.sin(t * 4) * .1; } else if (tez) asci.userData.kol.forEach(k => k.rotation.x = -1.1);
  if (t > 4.6 && t < 9.4) { asci.rotation.y = PI * .12 + Math.sin(t * 5) * .4; asci.userData.kol.forEach((k, i) => k.rotation.x = -1.9 + Math.sin(t * 9 + i) * .4); kasiyer.userData.kol.forEach((k, i) => k.rotation.x = -1.7 + Math.sin(t * 8 + i * 2) * .45); } else kasiyer.userData.kol.forEach((k, i) => k.rotation.x = -.95 + (t > 27 ? Math.sin(t * 6 + i * 2) * .12 : 0));
  ahize.visible = t > 24.3 && t < 26; if (ahize.visible) kasiyer.userData.kol[1].rotation.x = -2.35;
  ekranG.scale.setScalar(Math.max(.001, geri(ara(t, 11, 11.6)))); kasaE.scale.setScalar(Math.max(.001, .85 * geri(ara(t, 11.3, 11.9))));
  kasiyer.rotation.y = .1 + Math.sin(t * .8) * .12; const ya = pis ? 1 : 0; yemek.visible = pis; tava.position.y = 1.28 + Math.max(0, Math.sin(t * 3.4)) * .16 * ya; yemek.position.y = .08 + Math.max(0, Math.sin(t * 3.4 - .5)) * .42 * ya; yemek.rotation.x = t * 3.4 * ya;
  alev.forEach((o, i) => { o.visible = pis; }); alev.forEach((o, i) => o.scale.y = .75 + Math.sin(t * 13 + i * 2) * .35); buhar.forEach((o, i) => { o.visible = pis; const k = (t * .45 + i / 9) % 1; o.position.set(-6 + (i % 3 - 1) * .3 + Math.sin(t + i) * .12, 1.6 + k * 1.5, -4.8); o.scale.setScalar(.5 + k * 1.3); o.material.opacity = Math.sin(k * PI) * .26; });
  // müşteriler: önce sabırsız, sonra keyifli
  const sab = gec(t, 6, 6.8) * (1 - gec(t, 9.2, 9.8)), key = gec(t, 23.2, 23.8);
  musteri.forEach((m, i) => { const u = m.userData, yer = i < 2 ? key : 1, sb = i < 2 ? sab : 0; u.bas.rotation.y = Math.sin(t * .9 + i * 2) * .3 * (1 - yer * .7); u.kol[1].rotation.x = -.75 - sb * (1.5 + Math.sin(t * 10 + i) * .35) - yer * (.3 + Math.max(0, Math.sin(t * 2.6 + i * 2)) * .75); u.bas.rotation.x = sb * -.1; });
  const tl = gec(t, 36.8, 37.3) * (1 - gec(t, 41.6, 42)); tel1.visible = tl > .05; if (tel1.visible) { musteri[0].userData.kol[1].rotation.x = mix(-.75, -1.45, tl); musteri[0].userData.bas.rotation.y = mix(musteri[0].userData.bas.rotation.y, t > 40 ? .75 : 0, tl); }
  const hb = geri(ara(t, 37.2, 37.7)) * (1 - gec(t, 41.9, 42.3)); hesapT.visible = hb > .01; hesapT.scale.setScalar(Math.max(.001, hb)); hesapE.ciz(t < 38.5 ? 0 : t < 41 ? 1 : 2);
  // kâğıtlar: uçar, yığılır, sonra ortada toplanır
  const top = gec(t, 9.3, 10.9); kagit.forEach((p, i) => { const k = gec(t, p.t, p.t + 1.1), o = p.o; o.visible = t > p.t && top < .99; const s = (1 - top) * 1; v.set(mix(p.a[0], p.b[0], k), mix(p.a[1], p.b[1], k) + Math.sin(k * PI) * (1.6 + i % 3 * .5), mix(p.a[2], p.b[2], k)); const q = p.d + top * 9, rr = (1 - top) * (2.6 + i % 5 * .5); if (top > 0) { const m = Math.min(1, top * 2.4); v.lerp(new T.Vector3(-.2 + Math.cos(q) * rr, 2.4 + Math.sin(i) * .7 * s, 1.8 + Math.sin(q) * rr), m); } o.position.copy(v); o.rotation.set(-PI / 2 * k * (1 - top) + Math.sin(k * PI) * 3 + top * 8, p.r * (1 - top), p.r + top * 6); o.scale.setScalar(.25 + .75 * Math.min(1, s * 1.6)); });
  // tablet: kâğıtlardan doğar, garsonun eline gelir
  const dog = geri(ara(t, 10.5, 11.3)), el = gec(t, 11.6, 12.3); tablet.visible = dog > 0 && t < 20.4; const ey = garson.rotation.y, ex = garson.position.x + Math.sin(ey) * .62, ez = garson.position.z + Math.cos(ey) * .62;
  tablet.position.set(mix(-.2, garson.position.x + Math.sin(ey) * .57, el), mix(2.55, 1.3, el) + Math.sin(el * PI) * .25, mix(1.8, garson.position.z + Math.cos(ey) * .57, el));
  qa.setFromEuler(eu.set(0, .45 + (1 - dog) * 5, 0, 'YXZ')); qb.setFromEuler(eu.set(-PI / 2 + .1, ey + PI, 0, 'YXZ')); if (yg) { mA.multiplyMatrices(yg.gogus.matrixWorld, tabY); qb.setFromRotationMatrix(mA); v.setFromMatrixPosition(mA); tablet.position.set(mix(-.2, v.x, el), mix(2.55, v.y, el) + Math.sin(el * PI) * .25, mix(1.8, v.z, el)); } tablet.quaternion.slerpQuaternions(qa, qb, el);
  tablet.scale.setScalar(Math.max(.001, dog * mix(1.35, yg ? .3 : .36, gec(t, 11.6, 12.05)) * (1 - gec(t, 20, 20.4)))); const td = t < 12.6 ? 0 : t < 14.2 ? 1 : 2; tabE.ciz(td);
  const sb2 = geri(ara(t, 13.5, 13.9)) * (1 - gec(t, 15.2, 15.6)); sipT.visible = sb2 > .01; sipT.scale.setScalar(Math.max(.001, sb2)); sipE.ciz(td === 2 ? 1 : 0);
  const p1 = ara(t, 10.5, 11.5), p2 = ara(t, 14.2, 15), pk = p2 > 0 ? p2 : p1; parla.visible = pk > 0 && pk < 1; parla.position.copy(tablet.position); parla.scale.setScalar(.2 + pk * (p2 > 0 ? 1.6 : 3)); parla.material.opacity = 1 - pk; if (t > 41 && t < 41.9) { const k = ara(t, 41, 41.9); parla.visible = true; parla.position.copy(hesapT.position); parla.scale.setScalar(.3 + k * 1.6); parla.material.opacity = 1 - k; } parla.lookAt(S.cam.position);
  // sipariş ışığı
  hat.forEach((h, i) => { const hzr = i > 3, b = hzr ? (i === 4 ? 18.45 : 29.5) : i === 1 && t > 30 ? 38.5 : i < 2 ? 14.3 : 25.6, c = gec(t, b, b + (hzr ? .75 : 1.3)), so = 1 - (hzr ? gec(t, b + 1.2, b + 1.8) : gec(t, b + 2.3, b + 3)); h.o.visible = h.u.visible = c > 0 && so > 0; h.g.setDrawRange(0, Math.floor(h.n * c / 48) * 48); h.m.opacity = .9 * so; h.e.getPoint(Math.max(.001, c), h.u.position); h.u.scale.setScalar(Math.max(.001, so * (1 + Math.sin(t * 12) * .15))); });
  ekran.ciz(t < 15.6 ? 0 : t < 18.5 ? 1 : t < 22 ? 2 : t < 26.9 ? 0 : t < 29.6 ? 3 : t < 33 ? 4 : 0); kasaP.ciz(t < 15.6 ? 0 : t < 25.4 ? 1 : t < 34 ? 3 : t < 39.8 ? 1 : t < 41 ? 4 : 2);
  // tabaklar
  const hz = geri(ara(t, 18.3, 18.9)), tp = gec(t, 20.9, 21.3), in2 = gec(t, 23, 23.4); tepsi.visible = hz > 0 && in2 < .99; const gx = garson.position.x + Math.sin(ey) * .7, gz = garson.position.z + Math.cos(ey) * .7; tepsi.position.set(mix(-3.7, gx, tp), mix(1.38, 1.48, tp), mix(-1, gz, tp)); tepsi.rotation.y = ey * tp; tepsi.scale.setScalar(Math.max(.001, hz * (1 - in2) * (yg ? mix(1, .62, tp) : 1)));
  if (yg) { v.copy(tepY).applyAxisAngle(garson.up, ey); const q = v.clone(); v.setFromMatrixPosition(yg.el.matrixWorld).add(q); tepsi.position.set(mix(-3.7, v.x, tp), mix(1.38, v.y, tp), mix(-1, v.z, tp)); }
  masada.forEach((o, i) => { const k = geri(ara(t, 23 + i * .15, 23.5 + i * .15)); o.visible = k > 0; o.scale.setScalar(Math.max(.001, k)); });
  const renk = (i, x) => masa[i].m.color.set(x); renk(0, KR); const y1 = gec(t, 14.2, 14.6), y2 = gec(t, 23.2, 23.8); masa[0].m.color.lerp(new T.Color(SA), y1 * .85).lerp(new T.Color('#6cc295'), y2);
  // kurye
  const ky = K(t), bin = gec(t, 34.1, 34.7), git = Math.pow(ara(t, 35, 39), 1.9), tas = t > 32.2 && t < 34.3; yurut(kurye, ky); motor.position.set(-.3 + git * 30, .02, 8.6); motor.rotation.y = PI / 2; motor.visible = git < .95; kurye.position.set(mix(ky.x, motor.position.x - .1, bin), mix(.1, .28, bin) + Math.sin(bin * PI) * .5, mix(ky.z, 8.6, bin)); kurye.rotation.y = mix(ky.yon, PI / 2, bin); kurye.visible = motor.visible;
  telefon.visible = t > 26.4 && t < 30.6; if (bin > .5) { kurye.userData.bac.forEach(b => b.rotation.x = -1.15); kurye.userData.kol.forEach(k => k.rotation.x = -1.25); } else if (tas) kurye.userData.kol.forEach(k => k.rotation.x = -1.15); else if (telefon.visible) kurye.userData.kol[0].rotation.x = -1.2 * gec(t, 26.5, 27); kask.visible = t > 34;
  const pa = geri(ara(t, 29.5, 30)), al = gec(t, 32.05, 32.35), pb = gec(t, 34.1, 34.6), kx = ky.x + Math.sin(ky.yon) * .55, kz = ky.z + Math.cos(ky.yon) * .55; paket.visible = pa > 0 && pb < .98; paket.scale.setScalar(Math.max(.001, pa * (1 - pb * .6))); paket.position.set(mix(mix(-3.7, kx, al), -1.15, pb), mix(mix(1.37, 1.05, al), 1.4, pb) + Math.sin(pb * PI) * .7, mix(mix(-1, kz, al), 8.6, pb)); paket.rotation.y = ky.yon * al;
  // balonlar
  const bl = (o, a, b) => o.goster(geri(ara(t, a, a + .35)) * (1 - gec(t, b - .25, b))); bl(B.nerede, 6.7, 9.3); bl(B.kayip, 5.4, 7.6); bl(B.kac, 7.2, 9.2); bl(B.siparis, 12.8, 13.8); bl(B.afiyet, 23.2, 24.5); bl(B.alo, 24.5, 26); bl(bGar, 19.05, 20.9); bGar.position.set(garson.position.x, 2.35, garson.position.z); bl(bKur, 30.1, 31.6); bKur.position.set(kurye.position.x, 2.3, kurye.position.z); bl(B.yolda, 35, 37); bl(B.hesap, 41.2, 42.4); B.yolda.position.x = motor.position.x;
  icI.forEach((l, i) => l.intensity = [26, 20, 14, 14][i] * (a > .05 || i === 3 ? mix(.4, 1, a) : .25)); tabela.material.emissiveIntensity = .75 + gec(t, 44, 45) * .25;
}
oynat(S, { sure: 47, kamera: KAM, yazilar: YAZI, kare, ses: sesli(document.querySelector('#ses')) });
