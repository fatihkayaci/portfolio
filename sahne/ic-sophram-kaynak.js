// Sophram iş sayfası: binanın içi. Her bölümün kendi odası ve olayı var; olay saniyeyle, kamera bölümle oynar. Derleme: derle.sh
import { T, karakter, ara, mix, gec, geri, yum, rastgele, std, isik, ekle, grup, sekil, blok, kup, sil, kure, torna, yz, yuvar, pano, doku, balon, insan, yuruyus, yurut, birlestir, yenile } from './ortak.js';
import { sayfa } from './ic-ortak.js';
import { sophramCevresi } from './ic-mahalle.js';
import { gokDeniz, kiyi } from './ic-deniz.js';
import { borsaBina } from './ic-borsa-bina.js';
import { ada, asansor, sinema, bodrum, KESIT, BODRUM, SU, SUA, EKRAN } from './ic-alt.js';
import { yeralti, solan, ozel, aksamGok, KES } from './ic-yeralti.js';
import { cerceve, onPanel, yanDuvar, onu, doseme, baca } from './ic-sophram-dis.js';
import { filmPerdesi, okuma } from './ic-film.js';
const YS = '#2c5a47', KR = '#fbf3e4', KI = '#b4532a', SA = '#F2A900', PI = Math.PI, R = rastgele(11), DUV = 3.5;
const oku = okuma(document.querySelector('#bodrum'));   // 3B açılmasa da çalışır
const S = sayfa({ yedek: '../img/bina-sophram.webp', zemin: '#101a33' }), { sc } = S;

// ---- dışarısı: deniz, ada, ağaçlar
const dis = grup(sc);
const denizE = ekle(new T.CircleGeometry(160, 48).rotateX(-PI / 2), std('#12294a'), sc, 0, -1.1, 0); denizE.castShadow = false;
const sig = grup(sc); { const s = ekle(new T.ShapeGeometry(sekil(33, 28, 8)).rotateX(-PI / 2), std('#1c4560'), sig, 0, -1.05, 1.6); s.castShadow = false; }
blok(dis, 27, .6, 21.6, '#c9a877', 0, -1.1, 1.6, 4); blok(dis, 26.4, .62, 21, '#eadfc9', 0, -.62, 1.6, 3.8);
const mah = sophramCevresi(sc), teras = grup(sc); doseme(mah, -8.7, KES, true);   // yalnız dışarıdayken görünür

// ---- içerisi: salon sağda, mutfak sol arkada, kasa sol önde
const ic = grup(sc), duvar = grup(sc);   // duvar: şubeler bölümünde yere iner
blok(ic, 16.6, .12, 11.6, '#f1e4cc', 0, 0, 0, .2);
{ const t = doku(1024, 704, (x, w, h) => { for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { x.fillStyle = ['#c98e5c', '#c48755', '#cf9663', '#bf8250'][(i * 7 + j * 3 + 21) % 4]; x.fillRect(i * 170 + (j % 2) * 85, j * 44, 168, 42); } }); const z = ekle(new T.PlaneGeometry(16, 11).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: t, roughness: .7 }), ic, 0, .125, 0); z.castShadow = false;
  const f = doku(560, 460, (x, w, h) => { for (let j = 0; j < 9; j++) for (let i = 0; i < 11; i++) { x.fillStyle = (i + j) % 2 ? '#eef0ea' : '#c8d3ca'; x.fillRect(i * 51, j * 51, 51, 51); } }); const m = ekle(new T.PlaneGeometry(5.6, 4.6).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: f, roughness: .5 }), ic, -5.2, .135, -3.2); m.castShadow = false; }
// arka duvarda kapı boşluğu: x 2.15 ile 5.15 arası
const AKX = 3.65, AKG = 3, AKY = 2.8, sol = AKX - AKG / 2, sag = AKX + AKG / 2;
blok(duvar, sol + 8.3, DUV, .3, '#f6e7cd', (sol - 8.3) / 2, 0, -5.65, .05); blok(duvar, 8.3 - sag, DUV, .3, '#f6e7cd', (sag + 8.3) / 2, 0, -5.65, .05); blok(duvar, AKG, DUV - AKY, .3, '#f6e7cd', AKX, AKY, -5.65, .05);
blok(duvar, .3, DUV, 11.6, '#f1dfc2', -8.15, 0, 0, .05);
[[-2.3, sol], [sag, 8.1]].forEach(([a, b]) => { blok(duvar, b - a, 1.3, .1, YS, (a + b) / 2, .1, -5.46, .03); blok(duvar, b - a, .09, .16, KR, (a + b) / 2, 1.4, -5.44, .03); });
blok(duvar, .1, 1.3, 6.6, YS, -7.96, .1, 2.2, .03); blok(duvar, .16, .09, 6.6, KR, -7.94, 1.4, 2.2, .03); blok(duvar, 5.4, 1.5, .06, '#dfe8e0', -5.2, 1, -5.47, .02);
[-1, 1].forEach(k => blok(duvar, .14, AKY, .4, KR, AKX + k * AKG / 2, 0, -5.65, .03)); blok(duvar, AKG + .28, .14, .4, KR, AKX, AKY, -5.65, .03);
const arkaKapi = [[sol, 1], [sag, -1]].map(([x, k]) => { const g = grup(duvar, x, .05, -5.72), w = AKG / 2; kup(g, w - .03, AKY - .08, .1, KI, k * w / 2, AKY / 2, 0); kup(g, .85, 1.2, .13, isik('#ffd28a', .8), k * w / 2, 1.75, 0); kure(g, .07, '#4a3526', k * (w - .2), 1.15, .1); birlestir(g); return g; });
pano(duvar, 2.6, 1.3, (x, w, h) => { x.fillStyle = '#24392f'; x.fillRect(0, 0, w, h); yz(x, 'Bugün', 34, 66, '700 52px Fr', '#f2c66d'); ['Köfte', 'Mercimek', 'Künefe'].forEach((s, i) => yz(x, s, 34, 126 + i * 50, '600 36px Dm', '#fbf3e4')); }, -7.94, 2.35, 1.2, PI / 2, .9);
[[6.05, '#e2604a'], [7.4, '#3f8f68']].forEach(([x, c]) => { blok(duvar, 1.15, 1.35, .08, '#6b4a33', x, 1.75, -5.45, .04); kup(duvar, .95, 1.15, .02, '#fbf3e4', x, 2.43, -5.39); kure(duvar, .28, c, x, 2.4, -5.38).scale.z = .1; });

// ---- masalar ve müşteriler
const masaKur = (p, x, z, renk) => { const m = new T.MeshStandardMaterial({ color: KR, roughness: .55 }); sil(p, .1, .12, .9, '#6b5a4a', x, .12, z); sil(p, .42, .46, .06, '#6b5a4a', x, .12, z); sil(p, .95, .95, .1, m, x, 1, z, 40);
  [-1.45, 1.45].forEach(a => { blok(p, .62, .1, .62, renk, x + a, .55, z, .14); sil(p, .07, .07, .5, '#6b4a33', x + a, .1, z, 8); blok(p, .1, .75, .6, renk, x + a * 1.21, .62, z, .05); }); sil(p, .07, .09, .2, '#fff', x, 1.1, z - .55, 12); kure(p, .1, '#e88fa0', x, 1.36, z - .55); return { m, x, z }; };
const masa = [[1.6, 2.6], [5.7, 2.6], [1.6, -2.4], [5.7, -2.4]].map(([x, z]) => masaKur(ic, x, z, KI));
const oturt = (p, m, y, c, s, u) => { const g = insan(p, { ust: c, sac: s, uzun: u }); g.position.set(m.x + y * 1.42, .12, m.z); g.rotation.y = -y * PI / 2; g.userData.otur(); return g; };
const musteri = [[0, -1, '#e2604a', '#3a2a22'], [0, 1, '#3f78b5', '#7a4a2c', 1], [1, -1, '#7a5aa8', '#1f1a1a'], [1, 1, '#f0b23c', '#4b2f22', 1], [2, -1, '#3f8f68', '#8a5a35', 1], [3, 1, '#c96f8d', '#2b2020', 1], [3, -1, '#4d6a8f', '#5a3a28']].map(([i, y, c, s, u]) => oturt(sc, masa[i], y, c, s, u));
const tabak = (p, x, y, z, k) => { const g = grup(p, x, y, z); sil(g, .34, .24, .06, '#fffdf8', 0, 0, 0, 28); if (k) sil(g, .22, .22, .08, '#e59a3c', 0, .05, 0, 24); else { [[-.1, -.07], [.1, -.07], [0, .1]].forEach(([a, b]) => sil(g, .085, .085, .06, '#7a4426', a, .05, b, 12)); kure(g, .07, '#5fa04e', .17, .08, .1); kure(g, .06, '#d8452f', -.17, .08, .1); } return g; };
masa.slice(1).forEach((m, i) => musteri.forEach(g => Math.hypot(g.position.x - m.x, g.position.z - m.z) < 2 && tabak(ic, m.x + Math.sign(g.position.x - m.x) * .5, 1.11, m.z + .05, i === 1)));

// ---- teras: kapı yolunun iki yanında masalar, üstünde ışık dizisi
blok(teras, 16.4, .1, 5.6, '#c98e5c', 0, .01, 8.7, .3); blok(teras, 1.8, .04, 5.6, '#e6cfa4', 0, .1, 8.7, .1);
[[-6.2, 7.7, 1], [-3.3, 9.9, -1], [3.3, 9.9, 1], [6.2, 7.7, -1]].forEach(([x, z, y], i) => { const m = masaKur(teras, x, z, KI); oturt(teras, m, y, ['#e2604a', '#3f78b5', '#f0b23c', '#7a5aa8'][i], ['#3a2a22', '#7a4a2c', '#4b2f22', '#1f1a1a'][i], i % 2); if (i % 2) oturt(teras, m, -y, ['', '#3f8f68', '', '#c96f8d'][i], '#2b2020', i === 3); tabak(teras, x + y * .5, 1.11, z, i % 2); });
onu(teras);
{ const am = isik('#ffdf9e', 4); [-8, -3.6, 3.6, 8].forEach(x => sil(teras, .07, .07, 3.9, '#6b5a4a', x, .05, 11.3, 8)); [[-8, -3.6], [3.6, 8]].forEach(([a, b]) => { const e = new T.QuadraticBezierCurve3(new T.Vector3(a, 3.85, 11.3), new T.Vector3((a + b) / 2, 3.1, 11.3), new T.Vector3(b, 3.85, 11.3)); ekle(new T.TubeGeometry(e, 24, .02, 5), std('#4a3f36'), teras); e.getPoints(b - a > 8 ? 11 : 8).slice(1, -1).forEach(v => ekle(new T.SphereGeometry(.13, 10, 8), am, teras, v.x, v.y - .12, v.z)); }); }

// ---- mutfak: ocak, servis tezgâhı, sipariş ekranı
blok(ic, 5.2, 1.05, 1, '#c9ced3', -5.3, .12, -4.85, .06); blok(ic, 5.3, .08, 1.08, '#eef0f2', -5.3, 1.15, -4.84, .04); kup(ic, 1.3, .6, .04, '#2b3148', -6.6, .62, -4.33);
[[-7.3, -4.85], [-6.4, -4.85]].forEach(([x, z]) => sil(ic, .3, .3, .04, '#2b3148', x, 1.22, z)); blok(duvar, 2, .5, .8, '#aeb5bc', -6.85, 2.75, -5.1, .06);
const tava = grup(sc, -6.4, 1.28, -4.85); sil(tava, .36, .28, .12, '#3a3f4a'); kup(tava, .12, .05, .62, '#1c2030', 0, .08, .55); const yemek = grup(tava, 0, .08, 0); [[-.11, -.08], [.12, -.04], [0, .13]].forEach(([x, z]) => sil(yemek, .1, .1, .06, '#7a4426', x, 0, z, 14));
sil(ic, .27, .25, .42, '#b8bec5', -7.3, 1.26, -4.85); const alev = [0, 1, 2, 3, 4].map(i => ekle(new T.ConeGeometry(.07, .3, 8), isik(i % 2 ? '#ffb02e' : '#ff7a2e', 2.2), sc, -6.4 + Math.cos(i * 1.26) * .2, 1.27, -4.85 + Math.sin(i * 1.26) * .2));
blok(ic, 5.6, 1.15, .7, YS, -5.2, .12, -1, .06); blok(ic, 5.8, .1, .9, KR, -5.2, 1.27, -1, .05);
const ekranG = grup(sc, -3.75, 2.5, -5.36); blok(ekranG, 3.1, 2, .12, '#151b2c', 0, -1, 0, .06);
// d: 0 boş · 1 masa siparişi · 2 set menü eklenmedi · 3 hepsi tamam · 4 bekliyor
const ekran = pano(ekranG, 2.9, 1.8, (x, w, h, d) => {
  x.fillStyle = '#1b2640'; x.fillRect(0, 0, w, h); yz(x, 'Mutfak', 30, 58, '700 44px Dm', '#fff6e4'); yz(x, d === 0 ? 'Sipariş yok' : 'Masa 1', w - 30, 58, '600 34px Dm', '#9db0d0', 'right'); if (!d) return;
  const satir = (y, a, b, z, c) => { x.fillStyle = z; yuvar(x, 24, y, w - 48, 92, 18); yz(x, a, 50, y + 62, '700 46px Dm', c); yz(x, b, w - 50, y + 60, '700 34px Dm', c, 'right'); };
  if (d === 1) { satir(92, '2 köfte', 'Yeni', SA, '#1b2238'); satir(200, '1 künefe', 'Yeni', SA, '#1b2238'); return; }
  if (d === 4) { x.setLineDash([14, 12]); x.lineWidth = 4; x.strokeStyle = '#9db0d0'; [92, 200].forEach(y => { x.beginPath(); x.roundRect(26, y, w - 52, 90, 18); x.stroke(); }); return; }
  satir(92, '2 köfte', 'Geldi', d === 3 ? '#3f8f68' : '#e9e2d2', d === 3 ? '#fff' : '#1b2238'); d === 3 ? satir(200, '1 set menü', 'Geldi', '#3f8f68', '#fff') : satir(200, '1 set menü', 'Eklenmedi', '#a83224', '#fff');
}, 0, 0, .08, 0, 1, 260);

// ---- kasa
blok(ic, 2.9, 1.15, .95, YS, -5.4, .12, 3.2, .08); blok(ic, 3.1, .1, 1.15, KR, -5.4, 1.27, 3.2, .06); const kasaE = grup(sc, -4.7, 1.37, 3.1); kasaE.rotation.y = .72; blok(kasaE, .5, .08, .36, '#2b3148'); sil(kasaE, .05, .05, .3, '#2b3148'); blok(kasaE, 1.75, 1.15, .1, '#151b2c', 0, .26, 0, .05);
const kasaP = pano(kasaE, 1.6, 1, (x, w, h, d) => { x.fillStyle = d ? SA : '#fbf6ea'; x.fillRect(0, 0, w, h); const c = '#1b2238'; yz(x, 'Kasa', 22, 50, '700 38px Dm', c); if (d) { yz(x, 'Masa 1', 22, 124, '800 60px Dm', c); yz(x, '2 köfte, 1 künefe', 22, 174, '600 31px Dm', c); } }, 0, .84, .06, 0, 1);

// ---- dış kabuk: ortasında açılan kapısı olan ön cephe, sağ duvar, çatı, tabela
const cephe = grup(sc), sagD = grup(sc), ust = grup(sc), cati = grup(ust), CT = DUV + .44, pn = isik('#ffd28a', 1.1);
const kanat = onPanel(cephe); yanDuvar(sagD);
const kapi = [-1, 1].map(k => { const g = grup(kanat[k < 0 ? 0 : 1], k * (.98 - 6.9), .05, 5.7); blok(g, .96, 2.62, .12, KI, -k * .49, 0, 0, .04); kup(g, .55, 1.3, .15, pn, -k * .49, 1.75, 0); kure(g, .06, SA, -k * .84, 1.1, .1); birlestir(g); return g; });
blok(cati, 17.2, .35, 12.2, KR, 0, DUV, 0, .2); blok(cati, 16.4, .12, 11.4, '#e3d8c4', 0, DUV + .32, 0, .2);
{ const k = grup(cati, 6.65, DUV + .4, 3.1), a = { metalness: .55, roughness: .3 }; k.scale.setScalar(1.45); torna(k, [[.75, .08], [.72, .3], [.55, .68], [.2, .92], [0, .95]], '#d9a441', a); sil(k, .95, .95, .08, '#d9a441', 0, 0, 0, 32, a); kure(k, .12, '#d9a441', 0, 1.05, 0, a); }

// ---- çalışanlar
const garson = insan(sc, { ust: '#fffaf0', alt: '#1b2238', sac: '#35241c', onluk: YS }), asci = insan(sc, { ust: '#fffaf0', alt: '#54585f', sapka: 1, onluk: '#e8e2d4' }), kasiyer = insan(sc, { ust: KI, sac: '#2a1d18', uzun: 1 });
[garson, asci, kasiyer].forEach(g => g.position.y = .12); kasiyer.position.set(-6.75, .12, 2.2); asci.position.set(-6.4, .12, -3.5);
const G = yuruyus([[0, 3.65, .3, 0], [.2, 3.65, .3, 0], [1.4, 1.6, 1.05, 0], [9, 1.6, 1.05, 0], [10.2, 3.65, .3, 0], [99, 3.65, .3, 0]]);
const tablet = grup(sc); ekle(new T.ExtrudeGeometry(sekil(1.5, 1, .09), { depth: .05, bevelSize: .012, bevelThickness: .012, bevelSegments: 3, curveSegments: 8 }).translate(0, 0, -.025), std('#1b2238'), tablet); pano(tablet, 1.34, .84, (x, w, h) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); }, 0, 0, .042, 0, .9); tablet.scale.setScalar(.3);
// garsonun ekranı, okunacak büyüklükte
const sipT = grup(sc, -.6, 2.35, 2.2); sipT.rotation.y = .5; blok(sipT, 1.6, 1.12, .08, '#151b2c', 0, -.56, 0, .04); const sipE = pano(sipT, 1.46, .98, (x, w, h, d) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); yz(x, 'Masa 1', 26, 58, '700 44px Dm', '#24392f'); yz(x, '2 köfte', 26, 118, '600 36px Dm', '#4a574f'); yz(x, '1 künefe', 26, 166, '600 36px Dm', '#4a574f'); x.fillStyle = d ? '#2f7a56' : KI; yuvar(x, 20, h - 100, w - 40, 78, 18); yz(x, d ? 'Gönderildi' : 'Gönder', w / 2, h - 47, '700 38px Dm', '#fff', 'center'); }, 0, 0, .06, 0, 1, 320);
const istek = balon(sc, '2 köfte, 1 künefe', -.75, 1.95, 2.9, '#fffdf8', '#24392f', 2.7);

// ---- 2. bölüm: tek sipariş, aynı anda iki yere düşen fiş
const kart = (w, h, zemin, f) => { const g = grup(sc); blok(g, w, h, .06, zemin, 0, -h / 2, 0, .02); pano(g, w - .02, h - .02, f, 0, 0, .04, 0, 1, 300); pano(g, w - .02, h - .02, f, 0, 0, -.04, PI, 1, 300); g.visible = false; return g; };
const fisCiz = (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); yz(x, 'Masa 1', w / 2, 62, '800 50px Dm', '#24392f', 'center'); x.fillStyle = KI; x.fillRect(24, 84, w - 48, 6); yz(x, '2 köfte', w / 2, 142, '600 40px Dm', '#24392f', 'center'); yz(x, '1 künefe', w / 2, 194, '600 40px Dm', '#24392f', 'center'); };
const fis = [[-3.75, 2.5, -5.1, .1], [-4.65, 2.15, 3.2, .72]].map(([x, y, z, ry]) => ({ g: kart(.85, .82, '#fffdf6', fisCiz), v: new T.Vector3(x, y, z), ry }));
const FB = [new T.Vector3(.9, 2.3, 1), new T.Vector3(-.5, 2.15, 2.6)];

// ---- 3. bölüm: aynı siparişe giden iki istek
const istekCiz = (bas, l, zemin, c) => (x, w, h) => { x.fillStyle = zemin; x.fillRect(0, 0, w, h); yz(x, bas, w / 2, 56, '700 36px Dm', c, 'center'); l.forEach((s, i) => yz(x, s, w / 2, 116 + i * 52, '800 46px Dm', c, 'center')); };
const ist1 = kart(1.25, .54, KR, istekCiz('İstek 1', ['2 köfte'], KR, '#24392f')), ist2 = kart(1.25, .54, SA, istekCiz('İstek 2', ['1 set menü'], SA, '#1b2238')), tek = kart(1.4, .72, '#2f7a56', istekCiz('Tek istek', ['2 köfte', '1 set menü'], '#2f7a56', '#fff'));
const halka = [0, 1].map(() => { const o = ekle(new T.TorusGeometry(1, .06, 10, 60), new T.MeshBasicMaterial({ color: '#ff8a5c', transparent: true, toneMapped: false }), sc); o.castShadow = false; return o; });
const I1 = new T.Vector3(-5.4, 1.72, -1.7), I2 = new T.Vector3(-2, 1.72, -1.7), IT = new T.Vector3(-2.1, 1.74, -1.5), CARP = new T.Vector3(-3.75, 1.6, -2.4), EK = new T.Vector3(-3.75, 2.4, -5.2), YER = new T.Vector3(-3, 1.68, -.95);

// ---- 4. bölüm: şubeler yan yana, köşede tek hesap
const SX = 18.8, SZ = -14, levha = (p, s, renk, x, y, z) => { sil(p, .06, .06, y, '#2b3148', x, 0, z, 8); const o = grup(p, x, y + .6, z); blok(o, 4.4, 1.5, .16, renk, 0, -.75, 0, .08); pano(o, 4.2, 1.3, (c, w, h) => { c.fillStyle = renk; c.fillRect(0, 0, w, h); yz(c, s, w / 2, h * .7, `800 ${h * .56}px Dm`, '#fff6e4', 'center'); }, 0, 0, .1, 0, 1, 120); return o; };
const sube = (x, z, renk, ad, zemin) => {
  const g = grup(sc, x, 0, z); blok(g, 18, .9, 13, '#c9a877', 0, -1, 0, .8); blok(g, 16.6, .12, 11.6, zemin, 0, 0, 0, .2); blok(g, 16.6, 1.5, .3, renk, 0, 0, -5.65, .05); blok(g, .3, 1.5, 11.6, renk, -8.15, 0, 0, .05);
  [[1.6, 2.6], [5.7, 2.6], [1.6, -2.4], [5.7, -2.4]].map(([a, b]) => masaKur(g, a, b, renk)).forEach((m, i) => { const y = i % 2 ? 1 : -1; oturt(g, m, y, ['#e2604a', '#3f78b5', '#f0b23c', '#7a5aa8'][(i + (x ? 1 : 2)) % 4], '#3a2a22', i % 2); tabak(g, m.x + y * .5, 1.11, m.z, i % 2); });
  blok(g, 5.2, 1.05, 1, '#c9ced3', -5.2, .12, -4.7, .06); blok(g, 5.6, 1.15, .7, renk, -5.2, .12, -1, .06); blok(g, 5.8, .1, .9, KR, -5.2, 1.27, -1, .05);
  blok(g, 2.9, 1.15, .95, renk, -5.4, .12, 3.2, .08); blok(g, 3.1, .1, 1.15, KR, -5.4, 1.27, 3.2, .06); const e = grup(g, -4.7, 1.37, 3.1); e.rotation.y = .72; blok(e, 1.75, 1.15, .1, '#151b2c', 0, .2, 0, .05); kup(e, 1.55, .95, .04, isik('#fbf6ea', .7), 0, .78, .06);
  const a = insan(g, { ust: '#fffaf0', alt: '#54585f', sapka: 1 }); a.position.set(-5.6, .12, -3.2); const k = insan(g, { ust: renk, sac: '#2a1d18' }); k.position.set(-6.75, .12, 2.2); k.rotation.y = .4; const s = insan(g, { ust: '#fffaf0', alt: '#1b2238', onluk: renk }); s.position.set(3.65, .12, .2);
  birlestir(g); levha(g, ad, renk, 3.2, 2.2, -5.2); g.visible = false; return g;
};
const subeler = [sube(SX, 0, '#3f6fa8', 'Şube 2', '#d9b98d'), sube(0, SZ, '#8a4f7d', 'Şube 3', '#cfae86')], s1 = grup(sc); levha(s1, 'Şube 1', YS, 3.2, 2.2, -5.2); s1.visible = false;
const hesap = grup(sc, SX, 0, SZ); blok(hesap, 11, .9, 9, '#c9a877', 0, -1, 0, 2.4); blok(hesap, 10.4, .14, 8.4, '#eadfc9', 0, -.1, 0, 2.2);
{ blok(hesap, 5, 1.1, 1.6, '#6b4a33', 0, .1, 1, .12); const p = insan(hesap, { ust: '#54585f', sac: '#3a2418' }); p.position.set(0, .04, -.6); p.scale.setScalar(1.35); p.userData.kol.forEach(k => k.rotation.x = -.9); birlestir(hesap); }
const hesapE = grup(hesap, 0, 5.4, .4); blok(hesapE, 6.6, 3.6, .2, '#151b2c', 0, -1.8, 0, .1);
pano(hesapE, 6.3, 3.3, (x, w, h) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); yz(x, 'Tek hesap', 34, 74, '800 58px Dm', '#24392f'); [['Şube 1', YS], ['Şube 2', '#3f6fa8'], ['Şube 3', '#8a4f7d']].forEach(([s, c], i) => { x.fillStyle = c; yuvar(x, 30, 104 + i * 92, w - 60, 78, 16); yz(x, s, 58, 158 + i * 92, '700 46px Dm', '#fff'); }); }, 0, 0, .12, 0, 1, 120);
const bag = [[SX - 3.4, .9, SZ + 3, 7.6, .4, -4.2], [SX + .5, .9, SZ + 3.6, SX - 1.5, .4, -6.2], [SX - 4.6, .9, SZ + .5, 8.6, .4, SZ + 1.5]].map(n => { const a = new T.Vector3(...n.slice(0, 3)), b = new T.Vector3(...n.slice(3)), e = new T.QuadraticBezierCurve3(a, a.clone().lerp(b, .5).setY(2), b), g = new T.TubeGeometry(e, 60, .13, 8), m = new T.MeshBasicMaterial({ color: '#ffb320', transparent: true, toneMapped: false }), o = ekle(g, m, sc); o.castShadow = false; const u = kure(sc, .34, isik('#ffd98a', 3)); return { e, g, o, u, n: g.index.count }; });

// ---- çatıda sinema, zeminde arka kapı, altta bodrum
const RENK = { perde2: '#24493a', koltuk: '#c4582c', koltuk2: '#fbf3e4', sirt: '#d9703a', afis: '../img/sophram-teknik-afis.webp?v=1', film: 'Teknik film, 9 sn', duvar3: '#8a4a32', zemin3: '#b89a78', tugla: ['#a65a3c', '#b4684a', '#964e34'] };
const yer = grup(sc), top = ada(yer), on = cerceve(sc), alt = yeralti(sc), aksam = aksamGok(sc), bc = baca(sc), kabin = asansor(yer, CT + 3.7);
const salon = sinema(ust, CT, RENK, '../img/sophram-afis.webp?v=1', (p, x, y, z, i) => { sil(p, .17, .12, .06, '#fffdf8', x, y, z, 16); if (i % 2) sil(p, .1, .1, .06, '#e59a3c', x, y + .05, z, 14); else kure(p, .07, '#7a4426', x, y + .08, z); });
const kenar = grup(ust); kup(kenar, 17.1, .43, .04, KR, 0, DUV + .22, KESIT - .06);
// kesitte üstüne gelinen katın sarı çerçevesi
const cizgi = [[-8.3, 8.3, CT + .02, CT + 4.9, KESIT + .1], [-6.9, 6.9, .06, DUV - .55, 5.9], [-8.3, 11.3, BODRUM + .05, -1.15, 6.12]].map(([a, b, c, d, z]) => { const g = grup(yer), m = new T.MeshBasicMaterial({ color: SA, toneMapped: false, fog: false }), e = .14; [[b - a, e, (a + b) / 2, c], [b - a, e, (a + b) / 2, d], [e, d - c, a, (c + d) / 2], [e, d - c, b, (c + d) / 2]].forEach(([w, h, x, y]) => kup(g, w, h, .06, m, x, y, z).castShadow = false); g.visible = false; return g; });
const bodSoru = [...document.querySelectorAll('#bodrum .kararlar summary b')].map(e => e.textContent);
const mahzen = bodrum(yer, RENK, bodSoru, (p, y) => { kup(p, 7, .1, .7, '#6b4a33', 2.9, y + .75, -5.3); [-.4, 6.2].forEach(x => kup(p, .1, .75, .6, '#6b4a33', x, y + .4, -5.3)); for (let i = 0; i < 9; i++) { const x = -.2 + i * .77, h = y + .8; sil(p, .24, .24, .5, ['#d9583a', '#e8a13a', '#7fa650', '#8f3b52'][i % 4], x, h, -5.3, 16); sil(p, .2, .2, .1, '#fbf3e4', x, h + .5, -5.3, 16); } });
// arka kapının yanında el sallayan görevli; kapıdan çıkıp iskeleye yürüyen müşteri
const ev = insan(sc, { ust: '#1b2238', sac: '#2b2020' }), mus = insan(sc, { ust: '#e2604a', sac: '#7a4a2c', uzun: 1 }); ev.position.set(2.35, .01, -10); ev.rotation.y = .35; ev.userData.kol[0].rotation.x = -.8;
// iskele, deniz ve karşıda sıradaki bina
const IX = AKX, arka = grup(sc); for (let i = 0; i < 12; i++) blok(arka, 2.9, .16, .88, i % 2 ? '#b98552' : '#a9794e', IX, -.15, -9.4 - i * .97, .04); [-1.35, 1.35].forEach(k => { for (let i = 0; i < 12; i += 2) sil(arka, .09, .09, 1.9, '#f6e9d0', IX + k, -1.2, -9.4 - i * .97, 8); const o = kure(arka, .16, isik('#ffd28a', 2), IX + k, .8, -19.1); o.castShadow = false; });
const kopru = [-1.52, 1.52].map(k => { const o = kup(arka, .12, .1, 11.8, new T.MeshBasicMaterial({ color: SA, toneMapped: false, fog: false }), IX + k, .05, -14.8); o.castShadow = false; return o; }); birlestir(arka, kopru); const ufuk = gokDeniz(sc, IX, SU, -40), borsa = grup(sc, IX, 0, -32), BY = SU + .8, KIY = SU + .16; borsa.scale.setScalar(.5); borsa.rotation.y = -.12; const bb = borsaBina(borsa); bb.kare(0, 0, 0);
ufuk.gok.removeFromParent(); aksam.material.transparent = true;   // gök her durakta girişteki akşam
const gokM = ufuk.g.children.map(o => { o.material.transparent = true; return [o.material, o.material.opacity]; });
const karsi = kiyi(sc, IX, KIY, -60, { L: [17, -13, 1.9], S: [-27, -16, 1.5] }); birlestir(karsi);
// kesit: bu düzlemin önünde kalan çizilmez; ada önden dilimlenip katlar açılır
const kesit = new T.Plane(new T.Vector3(0, 0, -1), 1000); S.r.localClippingEnabled = true;   // yalnız binanın malzemelerinde; ada gövdesi, deniz ve karşı kıyı kesilmez
const kesilir = () => { const haric = new Set([...cizgi, top.g, on.g, alt.g, aksam, mah, mah.userData.on, mah.userData.taksi, teras, cephe, sagD, bc.g, kenar, ufuk.g, karsi, borsa, arka]), gez = o => { if (haric.has(o)) return; if (o.material) o.material.clippingPlanes = [kesit]; o.children.forEach(gez); }; gez(sc); };
const perde = filmPerdesi(S), HIK = '../film/sophram.html?izle', TEK = '../film/neyle.html?bolum=sophram';
const yerde = (x, y, z, w, h) => () => { const a = new T.Vector3(x - w / 2, y + h / 2, z).project(S.cam), b = new T.Vector3(x + w / 2, y - h / 2, z).project(S.cam), k = document.querySelector('.sahne-kap').getBoundingClientRect(); return { x: k.left + (a.x + 1) / 2 * k.width, y: k.top + (1 - a.y) / 2 * k.height, w: (b.x - a.x) / 2 * k.width, h: (a.y - b.y) / 2 * k.height }; };
// kameranın perdeye yaklaşacağı yer: perde, açılacak film kutusuyla aynı yere ve boya gelir (ic.css .film-kap)
const hedef = (x, y, z, w, h) => () => { const k = document.querySelector('.sahne-kap').getBoundingClientRect(), f = 32, t = Math.tan(f * PI / 360); if (innerWidth / innerHeight < 1.15) return { p: [x, y, z + w / 2 / (t * k.width / k.height)], l: [x, y, z], f }; const b = Math.min(.94 * innerWidth, (innerHeight - 104) * 16 / 9) * 9 / 16; return { p: [x, y, z + h / 2 / t * k.height / b], l: [x, y, z], f, oy: k.height / 2 - innerHeight / 2 - 14 }; };
const E1 = [0, CT + EKRAN.y, EKRAN.z, EKRAN.w, EKRAN.h], e2 = mahzen.ekran, E2 = [e2.x, e2.y, e2.z, e2.w, e2.h], filmAc = () => perde.ac(HIK, 'Sophram filmi', yerde(...E1), hedef(...E1)), teknikAc = () => perde.ac(TEK, 'Sophram neyle yapıldı?', yerde(...E2), hedef(...E2));
document.addEventListener('click', e => { const a = e.target.closest('[data-film]'); if (!a || e.ctrlKey || e.metaKey) return; e.preventDefault(); if (oku.acik) oku.kapat(); a.dataset.film === 'teknik' ? teknikAc() : filmAc(); });

// ---- ışık
const gunes = new T.DirectionalLight('#ffd9b0', 1.8); gunes.position.set(9, 22, 13); gunes.castShadow = true; gunes.shadow.mapSize.setScalar(S.dar ? 1024 : 2048); Object.assign(gunes.shadow.camera, { left: -17, right: 17, top: 17, bottom: -15, near: 1, far: 70 }); gunes.shadow.normalBias = .04; gunes.shadow.radius = 3; sc.add(gunes, gunes.target);
const gok = new T.HemisphereLight('#9aaef0', '#5a3f38', 1.15); sc.add(gok); const terI = new T.PointLight('#ffb566', 0, 16, 1.4), icI = [[3.6, 3, 0, 26], [-5, 3, -2.6, 20], [-4.6, 3, 4, 14]].map(([x, y, z, g]) => { const l = new T.PointLight('#ffb566', g, 11, 1.5); l.position.set(x, y, z); sc.add(l); return l; }); terI.position.set(0, 3.6, 9.4); sc.add(terI);

[dis, teras, ic, ...kanat, sagD, cati].forEach(g => birlestir(g)); ozel(cephe); ozel(sagD); cati.traverse(o => o.castShadow = false); kenar.traverse(o => o.castShadow = false); birlestir(duvar, arkaKapi); const onSol = solan(mah.userData.on), terasSol = solan(teras); [...musteri, garson, asci, kasiyer, ev, mus].forEach(g => { const u = g.userData, o = [...u.bac, ...u.kol, u.bas]; birlestir(u.ic, o); o.forEach(p => birlestir(p)); });

// ---- Blender garsonu; inene kadar (ya da inemezse) sade hâli oynar
let yg = null; const tabY = new T.Matrix4(), mA = new T.Matrix4();
karakter(new URL('../sahne/garson.bin?v=1', import.meta.url)).then(k => {
  const g0 = new T.Group(); g0.add(k.kok); k.gogus = k.kemik('gogus'); k.poz([['dur', 'alt', 1, 0], ['tablet', 'ust', 1, 0]]); g0.updateMatrixWorld(true);
  tabY.copy(k.gogus.matrixWorld).invert().multiply(mA.compose(new T.Vector3(.015, 1.125, .335), new T.Quaternion().setFromEuler(new T.Euler(-PI / 2 + .49, PI, 0, 'YXZ')), new T.Vector3(1, 1, 1))); garson.userData.ic.visible = false; garson.add(k.kok); yg = k; S.yenidenCiz();
}).catch(h => console.warn('Garson yüklenemedi, sade hâli oynuyor', h));

// ---- fareye tepki verenler: görünmez kutu, b hangi duraklarda, k tepki (0-1)
const dk = (b, w, h, d, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d)); o.visible = false; o.position.set(x, y, z); o.updateMatrixWorld(); sc.add(o); return { b, kutu: o, k: 0 }; };
const MI = [0, 0, 1, 1, 2, 3, 3], dMasa = masa.map(m => dk([2], 3.6, 1.9, 1.7, m.x, 1, m.z)), dEkran = dk([2, 3], 3.2, 2.1, .3, -3.75, 2.5, -5.36), dKasa = dk([2], 1.9, 1.7, 1.2, -4.7, 2.1, 3.1), dSef = dk([2, 3], 1.3, 2.4, 1.3, -6.4, 1.3, -3.5);
const dSube = [dk([4], 16.6, 2.4, 11.6, SX, 1, 0), dk([4], 16.6, 2.4, 11.6, 0, 1, SZ)], dSube1 = dk([4], 16.6, 2.4, 11.6, 0, 1, 0), dHesap = dk([4], 7, 6, 4, SX, 4, SZ + .4);
const dPerde = { ...dk([1], EKRAN.w, EKRAN.h, .3, 0, CT + EKRAN.y, EKRAN.z), tik: filmAc }, dKopru = { ...dk([5], 3.1, .5, 11.6, AKX, .1, -14.8), tik: () => location.href = BORSA }, dMasaK = dk([5], 1.1, 2.4, 1, 2.35, 1.2, -10), dTek = { ...dk([6], 2.3, 1.4, .4, mahzen.ekran.x, mahzen.ekran.y, 3.9), tik: teknikAc };
const dFis = mahzen.fis.map((o, i) => ({ ...dk([6], 1.55, 1.55, .3, o.position.x, o.position.y - .75, o.position.z), tik: () => oku.ac(i) }));
masa.forEach(m => m.m.emissive.set('#ffb74a'));
// mutfaktaki olayın saatini 5 saniyeye sığdırır: [olayın saniyesi, sahnedeki an]
const S2S = [[0, .3], [1.5, 3.3], [2.5, 6.3], [3.1, 7.4], [4.2, 10.2], [4.7, 10.9]], s2 = s => { for (let i = 1; i < S2S.length; i++) if (s < S2S[i][0]) return mix(S2S[i - 1][1], S2S[i][1], ara(s, S2S[i - 1][0], S2S[i][0])); return 12; };

const v = new T.Vector3(), eu = new T.Euler(); let sb = -1, sokak = true;
// t: sayfanın saniyesi · b: bölüm · s: bölümün saniyesi · cik: olay toparlanıyor (0-1 ya da null), kal: olayın eşyaları (1 → 0) · kapiA: kapı kanatları, ac: içeri girince tavanın açılması (0-1) · i, y: hangi bölümden sonraki yolun neresindeyiz
function kare({ t, b, s, cik, kal, i, hi, y, cam, yak }) {
  // L: yan yana iki durağın arası (yoksa -1) · in_: kesit ne kadar açık · cy: çatı ne kadar kalkmış · sk: şubeler
  const L = hi > i ? i : -1, in_ = L === 0 ? gec(y, .2, .46) : L === 3 ? 1 - gec(y, .2, .7) : L === 4 ? gec(y, .2, .6) : 1, cy = L === 3 ? gec(y, 0, .42) : L === 4 ? 1 - gec(y, .3, .8) : 0, sk = L === 3 ? ara(y, .3, .95) : L === 4 ? 1 - ara(y, .02, .6) : 0, dista = L === 0 && in_ < 1, ck = L === 0 ? gec(y, .6, 1) : 1;
  // sokak: bina girişteki yerinde, akşam göğünün altında; kesitte ve çatıda da böyle. Kamera çatıdan aşağı inerken döşeme geçer, deniz tarafı o arada gelir
  sokak = L === 0 || L < 0 && i === 1 || L === 1 && y < .5;
  altKare({ t, b, s, cik, i, hi, y, L, in_, cam, yak });
  ust.position.y = cy * 20; ust.visible = cy < .98 && !(i === 6 && y === 0); cephe.visible = sagD.visible = dista; mah.visible = alt.g.visible = bc.g.visible = sokak; aksam.visible = sokak || in_ > 0; on.g.visible = L === 0; on.kare(in_); bc.kare(t); aksam.position.copy(cam.position); { const k = L === 0 ? 1 - ara(y, .15, .4) : 0; onSol(k); terasSol(k); } { const u = L === 0 ? gec(y, .3, .43) : 0; kanat.forEach(o => { o.scale.x = Math.max(.01, 1 - u); o.visible = u < .99; }); sagD.position.z = -5.8 * u; sagD.scale.z = Math.max(.01, 1 - u); sagD.visible = dista && u < .99; } { const u = L === 0 ? ara(y, 0, .2) : 0, tk = mah.userData.taksi; tk.position.x = 4.6 - 44 * Math.pow(u, 1.7); tk.visible = L === 0 && u < 1; }   // taksi, bina açılmadan yoldan geçip gider
  duvar.position.y = -gec(sk, 0, .5) * 3.9; duvar.visible = sk < .55; ekranG.scale.setScalar(Math.max(.001, (1 - gec(sk, 0, .4)) * (1 + dEkran.k * .06))); kasaE.scale.setScalar(1 + dKasa.k * .1);
  // garson
  const g = G(b !== 2 ? 0 : cik === null ? s : s < 1.4 ? mix(s, 0, cik) : mix(9, 10.2, cik)); yurut(garson, g); const kn = i === 5 || hi === 5 && y > .5 ? 1 : 0; if (kn) { garson.position.set(6.95, .12, .3); garson.rotation.y = -PI / 2; } const bas = b === 2 ? gec(s, 2.4, 2.6) * (1 - gec(s, 3.2, 3.5)) * kal : 0;
  garson.userData.kol.forEach((k, i) => { k.rotation.x = -1.15 - (i ? bas * .3 : 0); k.rotation.z = 0; });
  if (yg) { const tur = Math.max(1, Math.round(g.boy / 1.6)), h = g.hiz; yg.poz([['yuru', 'alt', h, g.oran * tur], ['dur', 'alt', 1 - h, t], ['tablet', 'ust', 1, b === 2 ? (s < 3.3 ? ara(s, 2.4, 3.3) * 1.9 : Math.min(3, s - 1.4)) * kal : 0]]); garson.updateMatrixWorld(true); mA.multiplyMatrices(yg.gogus.matrixWorld, tabY); tablet.position.setFromMatrixPosition(mA); tablet.quaternion.setFromRotationMatrix(mA); }
  else { const y = garson.rotation.y; tablet.position.set(garson.position.x + Math.sin(y) * .57, 1.3, garson.position.z + Math.cos(y) * .57); tablet.quaternion.setFromEuler(eu.set(-PI / 2 + .1, y + PI, 0, 'YXZ')); }
  // aşçı, kasiyer, müşteriler
  asci.rotation.y = PI; asci.position.y = .12 + dSef.k * Math.abs(Math.sin(t * 7)) * .14; asci.userData.kol[1].rotation.x = -1.2 + Math.sin(t * 7) * .16; asci.userData.kol[0].rotation.x = -1 + Math.sin(t * 4) * .1;
  tava.position.y = 1.28 + Math.max(0, Math.sin(t * 3.4)) * .16; yemek.position.y = .08 + Math.max(0, Math.sin(t * 3.4 - .5)) * (.42 + dSef.k * .4); yemek.rotation.x = t * 3.4; alev.forEach((o, i) => o.scale.y = .75 + Math.sin(t * 13 + i * 2) * .35);
  kasiyer.rotation.y = .5 + Math.sin(t * .8) * .12; kasiyer.userData.kol.forEach(k => k.rotation.x = -.95);
  musteri.forEach((m, i) => { const u = m.userData; u.bas.rotation.y = Math.sin(t * .9 + i * 2) * .22; u.kol[1].rotation.x = -.85 - (i > 1 ? Math.max(0, Math.sin(t * 2.6 + i * 2)) * .65 : 0) - dMasa[MI[i]].k * (1.5 + Math.sin(t * 9 + i) * .25); });
  masa.forEach((m, i) => m.m.emissiveIntensity = Math.max(dMasa[i].k, dSube1.k) * .32);
  // sipariş → iki fiş aynı anda
  const S1 = b === 2 ? s : -1, sg = geri(ara(S1, 2.1, 2.4)) * (1 - gec(S1, 3.2, 3.45)) * kal; sipT.visible = sg > .01; sipT.scale.setScalar(Math.max(.001, sg)); sipE.ciz(S1 > 2.85 ? 1 : 0); istek.goster(geri(ara(S1, .7, 1.05)) * (1 - gec(S1, 1.8, 2.05)) * kal);
  const uc = gec(S1, 3.6, 4.9); fis.forEach((f, i) => { const k = geri(ara(S1, 3.35, 3.6)) * (1 - gec(S1, 4.75, 5)) * kal; f.g.visible = k > .01; if (f.g.visible) { f.g.position.lerpVectors(FB[i], f.v, uc); f.g.position.y += Math.sin(uc * PI) * (i ? .5 : .35); f.g.rotation.set(0, mix(.5, f.ry, uc), Math.sin(uc * PI) * (i ? .18 : -.18)); f.g.scale.setScalar(Math.max(.001, k)); } });
  masa[0].m.color.set(KR).lerp(v2c, S1 > 0 ? gec(S1, 3, 3.4) * kal * .85 : 0); kasaP.ciz(S1 > 4.8 && kal > .5 ? 1 : 0);
  // iki istek çarpışır, sonra tek istek
  const S2 = b === 3 ? s2(s) : -1, git = Math.pow(ara(S2, 1.6, 2.5), 2), gir = gec(S2, 2.6, 3.2), dus = ara(S2, 2.5, 3.5), topla = gec(S2, 6.4, 6.9), v1 = geri(ara(S2, .5, .9));
  ist1.visible = S2 > .5 && gir < .99 && kal > .01; if (ist1.visible) { ist1.position.lerpVectors(I1, CARP, git).lerp(EK, gir); ist1.position.x -= .35 * git * (1 - gir); ist1.rotation.y = mix(.35, .1, git); ist1.scale.setScalar(Math.max(.001, v1 * (1 - gir * .9) * kal)); }
  ist2.visible = S2 > .5 && topla < .99 && kal > .01; if (ist2.visible) { ist2.position.lerpVectors(I2, CARP, git); ist2.position.x += .45 * git; const d = yum(dus); if (dus > 0) { ist2.position.lerp(YER, d); ist2.position.y += Math.sin(d * PI) * .25; } ist2.rotation.set(-.3 * d, mix(.2, .35, d), d * (PI * 2 - .12)); ist2.scale.setScalar(Math.max(.001, v1 * (1 - topla) * kal)); }
  const tv = geri(ara(S2, 6.8, 7.2)), t1 = gec(S2, 7.7, 8.5), sek = gec(S2, 8.5, 8.9) * (1 - gec(S2, 9.7, 10.2)), t2 = gec(S2, 10.1, 10.7); tek.visible = S2 > 6.8 && t2 < .99 && kal > .01; if (tek.visible) { tek.position.lerpVectors(IT, CARP, t1 * (1 - sek * .5)).lerp(EK, t2); tek.position.y += sek * .15; tek.rotation.set(0, mix(.3, .1, t1), Math.sin(ara(S2, 8.5, 9.1) * PI * 3) * .12 * sek); tek.scale.setScalar(Math.max(.001, tv * (1 - t2 * .9) * kal)); }
  halka.forEach((o, i) => { const k = Math.max(b === 3 ? ara(S2, 2.45 + i * .12, 3.1 + i * .12) % 1 : 0, b === 3 ? ara(S2, 8.45 + i * .12, 8.95 + i * .12) % 1 * .6 : 0); o.visible = k > 0 && kal > .5; o.position.copy(CARP); o.scale.setScalar(.15 + k * .75); o.material.opacity = 1 - k; o.lookAt(cam.position); });
  ekran.ciz(kal < .5 ? 0 : b === 2 ? (S1 > 4.8 ? 1 : 0) : b === 3 ? (S2 < 3 ? 4 : S2 < 6.6 ? 2 : S2 < 10.5 ? 4 : 3) : 0);
  // şubeler
  subeler.forEach((o, i) => { const k = gec(sk, .25 + i * .15, .7 + i * .15); o.visible = k > .01; o.position.y = -(1 - k) * 9; o.scale.setScalar(Math.max(.001, (.6 + k * .4) * (1 + dSube[i].k * .025))); }); s1.visible = sk > .5; s1.scale.setScalar(Math.max(.001, geri(ara(sk, .5, .8))));
  const hk = gec(sk, .5, .95); hesap.visible = hk > .01; hesap.position.y = -(1 - hk) * 11; hesap.scale.setScalar(Math.max(.001, .5 + hk * .5)); hesapE.scale.setScalar(1 + dHesap.k * .08); hesapE.lookAt(cam.position.x + SX - SX, cam.position.y * .5, cam.position.z);
  bag.forEach((o, i) => { const c = b === 4 && sk > .95 ? gec(s, 1.3, 2.8) * kal : 0; o.o.visible = o.u.visible = c > 0; o.g.setDrawRange(0, Math.floor(o.n * c / 48) * 48); o.e.getPoint(c < 1 ? c : 1 - Math.abs((t * .35 + i * .33) % 2 - 1), o.u.position); });
  const gn = L === 0 && y < .02 ? 2 : in_ > 0 ? 3 : 1; if (gn !== 3 && gn !== sb) { sb = gn; const [k, x, z] = [[1, 0, 0], [2.1, 9, -6], [1.75, 0, -3]][gn]; gunes.target.position.set(x, 0, z); gunes.position.set(9 * k, 22 * k, 13 * k); Object.assign(gunes.shadow.camera, { left: -17 * k, right: 17 * k, top: 17 * k, bottom: -17 * k, far: 70 * k }); gunes.shadow.camera.updateProjectionMatrix(); }
  // dışarısı akşam, içerisi sıcak
  terI.intensity = L === 0 ? 34 * (1 - in_ * .7) * (1 - ck) : 0; gunes.color.lerpColors(AK.g, IC.g, ck); gunes.intensity = mix(.95, 1.8, ck); gok.color.lerpColors(AK.h, IC.h, ck); gok.groundColor.lerpColors(AK.z, IC.z, ck); gok.intensity = mix(.85, 1.15, ck); isikKur(i, hi, y, L, in_, ck, yak); sb = gn;
}
// ---- kesitte görünen katlar: 1 çatıda sinema, 5 zeminde kapı, 6 bodrum
const KY = [0, CT, 0, 0, 0, 0, BODRUM], FA = new T.Color('#101a33'), FB2 = new T.Color('#574a72');
function altKare({ t, b, s, cik, i, hi, y, L, in_, cam, yak }) {
  const v = in_ > 0, dur = y === 0, dk1 = L === 0 ? gec(y, .2, .46) : i <= 1 ? 1 : i === 2 ? 1 - y : L === 5 ? gec(y, .3, .55) : i === 6 ? 1 : 0, dY = (SUA - SU) * dk1;   // dk1: ada denizden ne kadar yükselmiş (su o kadar alçalır)
  ufuk.g.position.y = dY; top.su.forEach(o => o.visible = dk1 > .5); dis.visible = sig.visible = in_ < 1 && !sokak; mahzen.g.visible = !(in_ < 1 && (L === 3 || L === 4)); top.g.visible = mahzen.g.visible && !sokak; kabin.g.visible = L < 3 || L > 4 || in_ > .5; yer.visible = v; kesit.constant = v ? mix(14, KESIT, in_) : 1000; top.kare(t, in_ * dk1); kabin.g.position.y = -17 * (1 - in_); kabin.koy(mix(KY[i], KY[hi], L === 0 ? gec(y, .4, .78) : yum(y)));
  const an = (n, son) => b !== n ? 0 : cik === null ? s : mix(Math.min(s, son), 0, gec(cik, 0, .6));
  salon.g.visible = !(dur && i === 6); salon.kare(t, an(1, 1.5), dPerde.k, b === 1 ? yak : 0);
  mahzen.kare(t, L === 0 ? 9 : an(6, 3), dFis.map(o => o.k), dTek.k, L === 0); kopru.forEach(o => o.visible = dKopru.k > .03);
  // arka kapı
  const yakin = i === 5 || hi === 5 && !dur, a5 = an(5, 1.4), ka = gec(a5, .1, 1.3); arkaKapi.forEach((o, j) => o.rotation.y = (j ? -1 : 1) * ka * 1.75); ev.visible = mus.visible = yakin;
  if (yakin) { ev.userData.kol[1].rotation.x = -2.5 * Math.max(gec(a5, .7, 1.2) * (1 - gec(s, 3, 3.5) * (b === 5 ? 1 : 0)), dMasaK.k); ev.userData.kol[1].rotation.z = .12 + Math.sin(t * 7) * .22 * (b === 5 && s > .7 && s < 3.4 || dMasaK.k > .1 ? 1 : 0); const u = b === 5 ? ara(s, 1.2, 4) : 0, yu = yum(u), h = u > 0 && u < 1 ? Math.sin(u * PI) : 0; mus.position.set(AKX + 1.05, .12 - .1 * gec(yu, .15, .3), mix(-5.1, -15.5, yu)); mus.rotation.y = PI; mus.userData.adim(yu * 26); mus.userData.bac.forEach(q => q.rotation.x *= h); mus.userData.kol.forEach((q, j) => q.rotation.x = Math.sin(yu * 26) * (j ? .5 : -.5) * h); }
  // akşam göğü, deniz ve karşı kıyı
  ufuk.g.visible = karsi.visible = borsa.visible = arka.visible = v && !sokak; if (v) { const sn = b === 1 ? 1 - .82 * gec(yak, 0, .7) : 1; gokM.forEach(([m, o]) => { m.opacity = o * in_; m.color?.setScalar(sn); }); aksam.material.color.setScalar(sn); aksam.material.opacity = sokak ? 1 : in_; S.r.toneMappingExposure = 1.05 * mix(.3, 1, sn); ufuk.kare(t, cam); const yu = 1 - gec(in_, .15, 1); borsa.position.y = BY - 26 * yu + dY; karsi.position.y = KIY - 26 * yu + dY; arka.position.y = -6 * yu + dY; if (yakin) { ev.position.y = .01 - 6 * yu + dY; mus.position.y -= 6 * yu - dY; } bb.usta.rotation.y = PI + Math.sin(t * .7) * .3; } denizE.visible = in_ < 1 && !sokak;
  const sf = sokak ? 0 : in_; sc.fog.color.lerpColors(FA, FB2, sf).multiplyScalar(b === 1 ? 1 - .82 * gec(yak, 0, .7) : 1); sc.fog.near = mix(60, 45, sf); sc.fog.far = mix(130, 190, sf);
  if (cik === null && b === 1 && s >= 1.5) perde.hazirla(HIK);
}
// ışık: her durağın üç lambası; kesitten geçerken her kata bir lamba düşer
const LAM0 = icI.map((l, j) => [...l.position.toArray(), [26, 20, 14][j]]), LAM = { 1: [[-4, CT + 3.6, 1, 13], [4, CT + 3.6, 0, 13], [0, CT + 3.4, 3.5, 8]], 6: [[-4.5, BODRUM + 3.8, 0, 26], [2, BODRUM + 4, 3, 26], [5.8, BODRUM + 3.3, -1, 16]] }, LAMK = [[0, CT + 3.2, 1.5, 24], [1, 3, 1.5, 30], [0, BODRUM + 3.4, 1.5, 40]];
const G1 = new T.Vector3(9, 22, 13), G2 = new T.Vector3(9, 13, 25), GH = new T.Vector3();
function isikKur(i, hi, y, L, in_, ck, yak) {
  const orta = L === 0 ? (y < .5 ? gec(y, .2, .47) : 1 - gec(y, .82, 1)) : 0, gk = L === 0 ? +(y >= .5) : gec(y, .2, .8), A0 = LAM[i] || LAM0, A1 = LAM[hi] || LAM0, pay = n => (i === n ? 1 - gk : 0) + (hi === n && i !== n ? gk : 0) + (i === n && hi === n ? gk : 0), yB = pay(6), yS = pay(1) * (1 - orta), w = sokak ? yB : Math.max(yB, orta * .8) * in_;
  const kB = mix(1, mahzen.isik, yB), kS = mix(1, salon.isik * .72, yS); gunes.intensity *= kB * mix(1, .55, yS) * kS; gok.intensity *= mix(.35, 1, kB) * mix(1, .8, yS) * kS; sc.environmentIntensity = .32 * mix(.3, 1, kS);
  icI.forEach((l, j) => { const a = A0[j].map((x, n) => mix(x, A1[j][n], gk)), m = LAMK[j]; l.position.set(mix(a[0], m[0], orta), mix(a[1], m[1], orta), mix(a[2], m[2], orta)); l.intensity = mix(a[3] * (L === 0 && y < .5 ? 1.9 : 1) * mix(1, salon.isik, pay(1)) * mix(1, mahzen.isik, yB), m[3], orta); });
  if (in_ > 0) { const gb = sokak ? 1.75 : 1; GH.set(0, yB * -3 + yS * 4, sokak ? -3 : 0); gunes.target.position.copy(GH); gunes.position.lerpVectors(G1, G2, w).multiplyScalar(gb).add(GH); if (gunes.shadow.camera.right !== 17 * gb) { Object.assign(gunes.shadow.camera, { left: -17 * gb, right: 17 * gb, top: 17 * gb, bottom: -17 * gb, far: 70 * gb }); gunes.shadow.camera.updateProjectionMatrix(); } }
}
const v2c = new T.Color(SA), renk3 = (g, h, z) => ({ g: new T.Color(g), h: new T.Color(h), z: new T.Color(z) }), AK = renk3('#ff9d78', '#7583d8', '#3a2f4a'), IC = renk3('#ffd9b0', '#9aaef0', '#5a3f38');

// ---- duraklar: p kameranın yeri, l baktığı yer, f görüş açısı · ara: önceki duraktan gelirken geçtiği yerler
const KS = { p: S.dar ? [15, 6.6, 43] : [12, 6.1, 33], l: [2.4, .35, 0] };   // binanın kesiti: bütün katlar görünür
// kesitte tıklanan katlar: çatı, zemin, bodrum
const katlar = [[1, CT + 2.9, 5], [2, 1.7, 4.1], [6, BODRUM + 1.3, 6.2]].map(([h, y, b], j) => ({ h, kutu: dk([], 16.6, b, .2, 0, y, KESIT).kutu, isik: k => cizgi[j].visible = !!k }));
const BORSA = 'borsa.html';
// tıklanabilen her yerin sarı işareti (anlamları ic-ortak.js'te)
const isaretler = [
  ...[['Sinemaya çık', 'Çatı: açık hava sineması', CT + 1.3, 5.2, -90], ['Restorana gir', 'Zemin: restoran ve kapı', 1.55, 6, 0], ['Bodruma in', 'Bodrum: teknik taraf', BODRUM + 2.1, 6.1, 90]].map(([yazi, etiket, y, z, don], j) => ({ b: 'kesit', tur: 'ok', don, yazi, etiket: S.dar ? etiket.split(':')[0] : etiket, yer: [-8.35, y, z], d: katlar[j], solda: true, tik: () => S.kataGit(katlar[j].h) })),
  { b: 1, tur: 'oynat', buyuk: true, yazi: 'Filmi izle, 47 saniye', kisa: 'Filmi izle, 47 sn', yer: [0, CT + EKRAN.y, EKRAN.z], d: dPerde, tik: filmAc, bas: .4 },
  { b: 5, tur: 'ok', don: -90, yazi: "Borsa Panel'e geç", yer: [AKX + .1, .1, -13], d: dKopru, href: BORSA, bas: 1.2 },
  { b: 6, tur: 'oynat', buyuk: true, yazi: 'Teknik filmi izle, 9 saniye', kisa: '', yer: [e2.x, e2.y, e2.z], d: dTek, tik: teknikAc, bas: .4 },
  ...bodSoru.map((q, i) => { const o = mahzen.fis[i].position; return { b: 6, tur: 'arti', yazi: 'Kararı oku', kisa: 'Oku', solM: true, ad: 'Kararı oku: ' + q, yer: [o.x + .62, o.y - (S.dar ? 1.52 : 1.32), o.z + .1], d: dFis[i], tik: () => oku.ac(i), bas: .9 + i * .26 }; }),
];
S.basla({
  katlar, isaretler,
  kare,
  kapiZ: 5.4,   // kamera bu çizgiyi geçince içerideyiz
  // Üst üste iki katın kamerası aynı uzaklıkta ve aynı yöne bakar: geçiş dikey bir kaymadır, aradaki döşeme görüntüden geçer. Kesit yalnız girişten sonra.
  durak: [   // son: olayın bittiği saniye · sure: önceki duraktan yolculuk, saniye · kes: kesitten geçen yol (çekil, dur, gir)
    { p: S.dar ? [20, 9.4, 32] : [17.5, 8, 28.5], l: [.2, 2.9, 1.5], f: 36, son: 0 },
    { p: [3.6, CT + 3.2, 8.4], l: [-1.45, CT + 1.75, -4], f: 47, ara: [KS.p], arabak: [KS.l], orta: true, kes: [2.2, 2, .85], son: 1.5 },
    { p: [3.6, 2.6, 8.4], l: [-4.2, 1.15, -2], f: 47, sure: 1.05, son: 5.2 },
    { p: [-1.7, 2.6, 4.7], l: [-3.6, 1.65, -3.9], f: 48, sure: .95, son: 5 },
    { p: [40, 38, 25.2], l: [10.2, 0, -7.2], f: 46, ara: [[3, 3.1, 12], [15, 17, 25]], sure: 1.2, son: 3.4 },
    { p: [3.65, 2.25, -1.7], l: [3.85, 1.75, -9], f: 60, ara: [[15, 14, 27], [4.2, 3.1, 8.5]], arabak: [[5, 1, -3], [3.75, 1.9, -5]], sure: 1.5, son: 4 },
    { p: [3.4, BODRUM + 3.8, 10.5], l: [1.75, BODRUM + 1.45, -2], f: 36, ara: [[3.6, 2.6, 8.6]], arabak: [[3.4, 1.5, -5]], sure: 1.35, son: 3.2 },
  ],
  yazi: [[], [],
    [[.2, 2.1, 'Masa 1 sipariş veriyor.'], [2.1, 3.45, 'Garson siparişi bir kez giriyor.'], [3.45, 99, 'Fiş mutfağa ve kasaya aynı anda düşüyor.']],
    [[.1, 2.5, 'İki istek çarpışıyor, set menü eklenmiyor.'], [2.6, 4.3, 'Çözüm: ikisi tek işlemde.'], [4.4, 99, 'Sipariş eksiksiz geldi.']],
    [[.1, 1.7, 'Her şubenin masası, çalışanı ve kasası ayrı.'], [1.7, 99, 'Sahibi hepsini tek hesaptan yönetiyor.']],
    [], []],
  dokun: [...dMasa, dEkran, dKasa, dSef, ...dSube, dSube1, dHesap, dPerde, dKopru, dMasaK, dTek, ...dFis],
  hava: () => Object.entries({ tablet: sipT, fis1: fis[0].g, fis2: fis[1].g, istek1: ist1, istek2: ist2, tek, halka: halka[0], bag: bag[0].o }).filter(([, o]) => o.visible).map(([a]) => a),   // yerel denemede havada ne var
  hazirla: () => { yenile.forEach(f => f()); kesilir(); },
});
