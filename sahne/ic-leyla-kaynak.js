// Leyla Pektaş iş sayfası: tek bina. Çatıda sinema, zeminde mağaza ve kapı, altında panel, onun altında yayın, en altta teknik taraf. Bir sipariş mağazadan panele iner. Derleme: derle.sh
import { T, ara, mix, gec, geri, yum, rastgele, std, isik, ekle, grup, blok, kup, sil, kure, yz, pano, insan, yuruyus, yurut, birlestir, yenile } from './ortak.js';
import { sayfa } from './ic-ortak.js';
import { K, oda, asansor, sinema, EKRAN } from './ic-alt.js';
import { solan, ozel, aksamGok } from './ic-yeralti.js';
import { cerceve, onYuz, yanDuvar, arkaBlok, cevre, onu, yeralti, sise, tente, cantaYap, isilti, URENK, GV, GK, AC, LC, AL, DUV, AY, YY, BY } from './ic-leyla-dis.js';
import { sayda } from './ic-mahalle.js';
import { filmPerdesi, okuma } from './ic-film.js';
const PI = Math.PI, SA = '#F2A900', R = rastgele(23), CT = DUV + .44, ON = 4.85, ARKA = -5.8, BO = '#8c3346', AH = '#b98a62', altin = std(AL, { metalness: .5, roughness: .34 });
const oku = okuma(document.querySelector('#bodrum'));
const S = sayfa({ yedek: '../img/leyla-bina.webp?v=1', zemin: '#101a33' }), { sc } = S;

// ---- dışarısı
const mah = cevre(sc); cerceve(sc); arkaBlok(sc); const alt = yeralti(sc), aksam = aksamGok(sc), cephe = grup(sc), sagD = grup(sc), teras = grup(sc), kanat = onYuz(cephe); yanDuvar(sagD); onu(teras);

// ---- ortak: ahşap döşeme, tavandan sarkan küre lamba
const doseme = (g, y, c, c2) => { for (let i = 0; i < 14; i++) K(g, -8 + i * 1.16, -7.97 + i * 1.16, y, y + .006, ARKA, ON - .04, c2); };
const kureLamba = (g, x, y, z, b = .55, q = .2) => { sil(g, .018, .018, b, AL, x, y - b, z, 6); kure(g, q, isik('#ffe6c8', 1.5), x, y - b - q * .8, z).castShadow = false; };

// ---- zemin: mağaza. Arkada kemerli raflar, ortada ürün masası, sağda kasa ve siparişi panele indiren boru
const ic = grup(sc), DV = '#e6b9aa';
K(ic, -8.3, 8.3, -.75, -.02, -6, 5.5, '#d9b8ac'); K(ic, -8, 8, -.02, .03, ARKA, ON, '#b98a62'); doseme(ic, .03, '', '#9b7049');
K(ic, -8.3, 8.3, 0, DUV, -6, ARKA, DV); K(ic, -8, 8, 0, .3, ARKA, ARKA + .1, AC);
const KP = [-.2, 3]; K(ic, -8.3, -8, 0, DUV, ARKA, KP[0], DV); K(ic, -8.3, -8, 0, DUV, KP[1], ON, DV); K(ic, -8.3, -8, 3.2, DUV, KP[0], KP[1], DV); KP.forEach(z => K(ic, -8.36, -7.86, 0, 3.2, z - .1, z + .1, AC)); K(ic, -8.36, -7.86, 3.18, 3.42, KP[0] - .1, KP[1] + .1, AC); [[ARKA, KP[0] - .1], [KP[1] + .1, ON]].forEach(([a, b]) => { K(ic, -8, -7.92, 0, 1, a, b, AC); K(ic, -8, -7.88, 1, 1.07, a, b, altin); });
K(ic, 8, 8.3, 0, DUV, ARKA, 1.6, DV); K(ic, 8, 8.3, 3.4, DUV, 1.6, 4.6, DV); K(ic, 8, 8.3, 0, DUV, 4.6, ON, DV);
const kapi = KP.map((z, k) => { const g = grup(sc, -8.15, .02, z + (k ? -.1 : .1)), s = k ? -1 : 1; blok(g, .1, 3.1, 1.46, LC, 0, 0, s * .73, .03); kup(g, .14, 1.9, .9, isik('#ffd9b8', .7), 0, 1.75, s * .73); kure(g, .08, altin, .12, 1.4, s * 1.28); birlestir(g); return g; });
// tavanda krem kirişler ve lambalar
[-3.4, -.6, 2.2].forEach(z => K(ic, -8, 8, DUV - .26, DUV + .02, z - .12, z + .12, '#f7e4da')); [-5, -1.7, 1.6, 4.9].forEach(x => [-2, 1].forEach(z => kureLamba(ic, x, DUV - .1, z)));
// kemerli raf: arkası ışıklı niş, üç raf
const RX = [-5.6, -2.8, 2.8, 5.6], nis = (x, kod) => {
  const g = grup(ic, x, 0, ARKA + .1), s = new T.Shape(), w = 1.16; s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, 2.75); s.absarc(0, 2.75, w, 0, PI); s.closePath(); const d = new T.Shape(); const W = w + .16; d.moveTo(-W, 0); d.lineTo(W, 0); d.lineTo(W, 2.75); d.absarc(0, 2.75, W, 0, PI); d.closePath();
  ekle(new T.ExtrudeGeometry(d, { depth: .3, bevelEnabled: false, curveSegments: 24 }), std(AC), g, 0, 0, 0); ekle(new T.ShapeGeometry(s, 24), isik('#f6c3ae', .32), g, 0, 0, .31).castShadow = false; blok(g, 2.36, .86, .9, GV, 0, 0, .75, .04); blok(g, 2.44, .08, 1, AC, 0, .86, .75, .03); [-.56, .56].forEach(a => { blok(g, 1, .6, .05, AC, a, .14, 1.2, .02); kure(g, .05, altin, a, .46, 1.26); });
  [0, 1, 2].forEach(j => { const y = [.95, 1.78, 2.61][j]; if (j) blok(g, 2.24, .07, .56, AC, 0, y - .07, .6, .02); [-.75, -.25, .25, .75].forEach((a, i) => { if (kod === 'x' && j === 1 && i === 1) return; const t = [[0, 3, 2, 4], [1, 4, 0, 3], [2, 1, 3, 0]][(j + kod) % 3][i] ?? 0; sise(g, t, a * (j === 2 ? .82 : 1), y, .62, .29, [URENK[t], [GV, LC], [AC, BO], URENK[t]][(i + j + RX.indexOf(x)) % 4]); }); });
}; RX.forEach((x, i) => nis(x, i));
// ortadaki niş: mağazanın sayfası duran ekran
blok(ic, 2.5, 3.7, .24, LC, 0, .2, ARKA + .3, .06);
const sayfaE = pano(ic, 2.26, 3.42, (x, w, h, d) => {
  x.fillStyle = '#fffaf6'; x.fillRect(0, 0, w, h); yz(x, 'Leyla Pektaş', w / 2, h * .105, `italic 700 ${h * .062}px Fr`, LC, 'center'); x.fillStyle = '#f4d8ce'; x.beginPath(); x.roundRect(w * .09, h * .15, w * .82, h * .5, 26); x.fill();
  if (d < 2) { const m = w / 2, a = h * .61, r = (l, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(...l); x.fill(); }; r([m - 62, a - 190, 124, 190, 14], '#e58f83'); r([m - 62, a - 140, 124, 84, 0], '#fff4ec'); r([m - 34, a - 222, 68, 34, 6], AL); r([m - 10, a - 252, 20, 32, 2], AL); r([m - 22, a - 268, 84, 20, 8], AL); r([w * .09, h * .72, w * .82, h * .13, 40], d ? '#3c5290' : LC); yz(x, 'Satın al', m, h * .805, `700 ${h * .058}px Dm`, '#fff', 'center'); }
  else { x.fillStyle = '#5f9a6c'; x.beginPath(); x.arc(w / 2, h * .39, h * .12, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 18; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(w / 2 - 36, h * .39); x.lineTo(w / 2 - 8, h * .43); x.lineTo(w / 2 + 42, h * .345); x.stroke(); yz(x, 'Siparişiniz', w / 2, h * .765, `700 ${h * .062}px Dm`, LC, 'center'); yz(x, 'alındı', w / 2, h * .84, `700 ${h * .062}px Dm`, LC, 'center'); }
}, 0, 2.05, ARKA + .56, 0, 1, 180);
// ürün masası: iki katlı, çiçekli
{ const g = grup(ic, -2.5, 0, -1.6); sil(g, .5, .7, .1, AL, 0, 0, 0, 28); sil(g, .12, .16, .8, AC, 0, .1, 0, 16); sil(g, 1.35, 1.35, .1, AC, 0, .86, 0, 40); sil(g, .1, .1, .5, altin, 0, .96, 0, 12); sil(g, .72, .72, .08, AC, 0, 1.42, 0, 32); for (let i = 0; i < 8; i++) { const a = i * PI / 4; sise(g, i % 5, Math.cos(a) * 1.02, .96, Math.sin(a) * 1.02, .24); } sil(g, .2, .15, .34, BO, 0, 1.5, 0, 18); for (let i = 0; i < 12; i++) { const a = i * 2.4, q = .1 + (i % 4) * .07; sil(g, .012, .012, .3, '#5f9a6c', Math.cos(a) * q * .6, 1.8, Math.sin(a) * q * .6, 5); kure(g, .1, ['#f2b3c2', AC, '#e58f83'][i % 3], Math.cos(a) * q * 1.3, 2.05 + (i % 3) * .1, Math.sin(a) * q * 1.3); } }
// kasa
{ const g = grup(ic, 3.1, 0, -1.9); blok(g, 3, 1.02, 1, GV, 0, 0, 0, .1); for (let i = 0; i < 9; i++) kup(g, .05, .82, .04, GK, -1.28 + i * .32, .5, .51); blok(g, 3.2, .1, 1.16, AC, 0, 1.02, 0, .06); blok(g, .62, .42, .06, LC, 1, 1.2, -.05, .03); kup(g, .06, .16, .06, LC, 1, 1.16, -.05); }
// pirinç boru: mağazadan panele iner
const BX = 4.35, BZ = -3.4, cm = new T.MeshStandardMaterial({ color: '#ffe9dc', transparent: true, opacity: .24, roughness: .1, depthWrite: false, side: T.DoubleSide }); [[1.2, 1.9], [AY + 1.2, AY + 4.5]].forEach(([a, b]) => { const o = sil(sc, .2, .2, b - a, cm, BX, a, BZ, 24); o.castShadow = o.receiveShadow = false; o.renderOrder = 2; }); [0, 1.15, 1.9].forEach(y => sil(ic, .26, .26, .1, altin, BX, y, BZ, 24)); sil(ic, .22, .22, 1.15, altin, BX, 0, BZ, 24); sil(ic, .42, .24, .26, altin, BX, 1.98, BZ, 24); sil(ic, .4, .4, .02, LC, BX, 2.235, BZ, 24);
const kapsul = grup(sc); sil(kapsul, .15, .15, .46, '#fffaf6', 0, -.23, 0, 18); [-.23, .15].forEach(y => sil(kapsul, .165, .165, .09, BO, 0, y, 0, 18)); birlestir(kapsul);
const secili = sise(sc, 3, 0, 0, 0, .34, undefined, 24), canta = grup(sc, 2.35, 1.13, -1.75); birlestir(secili); cantaYap(canta, 1.15); birlestir(canta); const S0 = new T.Vector3(1.85, .95, -5.15); K(ic, 1.32, 1.62, 0, .95, -5.3, -5, AC);   // seçilen şişenin yeri: ekranın yanındaki kaide
{ sil(ic, .3, .34, .95, AC, S0.x, 0, S0.z, 24); sil(ic, .33, .33, .05, altin, S0.x, .9, S0.z, 24); }
const kasiyer = insan(sc, { ust: '#fff4ec', sac: '#4b2f22', uzun: 1, onluk: LC }); kasiyer.position.set(3.1, 0, -2.8); kasiyer.userData.kol.forEach(k => k.rotation.x = -.8);
const musteri = insan(sc, { ust: '#6d5a9c', sac: '#7a4a2c', uzun: 1 }); musteri.position.set(-1.05, 0, -3.5); musteri.rotation.y = PI - .75; const tel = grup(musteri, .14, 1.22, .48); blok(tel, .2, .36, .03, '#20253a', 0, -.18, 0, .03); kup(tel, .17, .31, .01, isik('#ffe9df', 1), 0, 0, -.02); birlestir(tel);
const gezen = [[-5.2, -2.6, PI + .5, { ust: '#e58f83', sac: '#2b2020', uzun: 1 }], [5.9, -.2, -2.4, { ust: '#3f5a8c', sac: '#1f1a1a' }]].map(([x, z, r, o]) => { const g = insan(sc, o); g.position.set(x, 0, z); g.rotation.y = r; return g; });

// ---- alt kat: panel. Sipariş panosu; dağınık kartlar üç sütuna dizilir
const pn = grup(sc); oda(pn, AY, '#f0d9cf', '#b58a66', '#d9a496', AL); doseme(pn, AY + .05, '', '#97704f'); K(pn, -8, 8, AY, AY + 1.05, ARKA, ARKA + .08, LC); K(pn, -8, 8, AY + 1.05, AY + 1.12, ARKA, ARKA + .12, altin); for (let i = 0; i < 20; i++) K(pn, -7.8 + i * .8, -7.74 + i * .8, AY + 1.12, AY + 4.5, ARKA, ARKA + .012, '#e6c6ba');
[-3, .4, 3].forEach(z => K(pn, -8, 8, AY + 4.22, AY + 4.6, z - .13, z + .13, '#f7e4da')); [-5.2, -1.5, 2.2, 5.9].forEach(x => kureLamba(pn, x, AY + 4.3, .4, .3, .2));
const PX = -1.15, PZ = -3.3, KW = 1.9, ST = ['Hazırlanıyor', 'Kargoya Verildi', 'Teslim Edildi'], SR = ['#e58f83', '#6f86c9', '#5f9a6c'];
{ const g = grup(pn, PX, AY + 1.02, PZ); blok(g, KW * 3 + .5, 3.1, .14, LC, 0, 0, -.12, .06); K(g, -KW * 1.5 - .1, KW * 1.5 + .1, .14, 2.96, -.06, -.03, '#fff6f0'); [-2.6, 2.6].forEach(x => { blok(g, .14, 1.1, .14, LC, x, -1, -.14, .03); blok(g, .3, .08, 1, LC, x, -1, -.1, .03); }); }
const sut = ST.map((s, i) => pano(pn, KW - .16, .46, (x, w, h, d) => { x.fillStyle = d ? SR[i] : '#e6dad4'; x.beginPath(); x.roundRect(0, 0, w, h, 24); x.fill(); if (d) yz(x, s, w / 2, h * .67, `700 ${h * .45}px Dm`, '#fff', 'center'); }, PX + (i - 1) * KW, AY + 3.7, PZ, 0, 1, 230)); sut.forEach(o => o.material.transparent = true);
const kart = (c, i) => { const g = grup(sc); blok(g, KW - .26, .54, .05, '#fffdfb', 0, -.27, 0, .02); kup(g, .09, .54, .056, c, -(KW - .26) / 2 + .05, 0, 0); pano(g, KW - .42, .46, (x, w, h) => { x.fillStyle = '#fffdfb'; x.fillRect(0, 0, w, h); x.fillStyle = '#f4d8ce'; x.beginPath(); x.roundRect(6, 8, h - 16, h - 16, 12); x.fill(); const [a, b] = URENK[i % 5]; x.fillStyle = a === '#fff4ec' ? BO : a; x.fillRect(h / 2 - 14, h * .34, 28, h * .46); x.fillStyle = AL; x.fillRect(h / 2 - 8, h * .2, 16, h * .15); yz(x, 'Sipariş', h + 10, h * .47, `700 ${h * .34}px Dm`, LC); x.fillStyle = '#d9cbc6'; x.fillRect(h + 10, h * .64, w - h - 40, h * .11); }, .06, 0, .03, 0, 1, 200); birlestir(g); return g; };
// n sütun, k sıra → yer. İlk kart mağazadan yeni gelen
const YR = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2]], kartlar = YR.map(([a, b], i) => { const o = kart(SR[a], i), hv = new T.Vector3(PX + (a - 1) * KW, AY + 3.16 - b * .565, PZ + .02), yerde = i % 3 === 0; return { o, b: hv, br: 0, a: i ? new T.Vector3(...(yerde ? [-3.4 + R() * 5, AY + .1 + i * .008, -2.1 + R() * 1] : [-3.2 + R() * 4.6, AY + 1.12 + i * .02, -1.15 + R() * .6])) : new T.Vector3(BX, AY + 1.45, BZ + .5), ax: i ? -PI / 2 + .02 : -.5, ay: i ? (R() - .5) * 1.7 : 0, g: i ? i * .13 : 2.4 }; });
// çalışma masası, dizüstü, kutular; borunun altındaki dolap
{ const g = grup(pn, -.8, AY + .05, -.85); blok(g, 5.6, .1, 1.3, AC, 0, .92, 0, .05); [[-2.6, -.5], [2.6, -.5], [-2.6, .5], [2.6, .5]].forEach(([x, z]) => kup(g, .1, .92, .1, altin, x, .46, z)); }
{ const g = grup(pn, BX, AY + .05, BZ); blok(g, 1.1, .95, 1, GV, 0, 0, .15, .06); blok(g, 1.2, .08, 1.1, AC, 0, .95, .15, .04); [.28, .66].forEach(y => { blok(g, .9, .3, .05, AC, 0, y - .15, .66, .02); kure(g, .045, altin, 0, y, .71); }); sil(g, .26, .26, .1, altin, 0, 1.05, 0, 24); sil(g, .26, .26, .1, altin, 0, 4.38, 0, 24); }
[[6.2, 0], [7.2, 0]].forEach(([x], a) => { [0, 1, 2, 3].forEach(j => { if (a && j === 3) return; blok(pn, .9, .62, .8, j % 2 ? '#e8c9a2' : '#d9b48a', x, AY + .05 + j * .63, -4.6, .03); kup(pn, .14, .63, .82, BO, x, AY + .37 + j * .63, -4.6); }); });
// solda ürün dolabı ve paketleme tezgâhı
{ const g = grup(pn, -6.3, AY + .05, -4.6); blok(g, 2.9, 3.3, .8, AC, 0, 0, 0, .05); [0, 1, 2].forEach(j => { K(g, -1.3, 1.3, .25 + j * 1, 1.13 + j * 1, .36, .42, '#f2c9bd'); for (let i = 0; i < 5; i++) sise(g, (i * 2 + j) % 5, -1.05 + i * .52, .26 + j, .6, .28); blok(g, 2.7, .06, .5, AC, 0, .2 + j, .6, .02); }); }
{ const g = grup(pn, -6.2, AY + .05, .6); blok(g, 2.6, .1, 1.2, '#c99c74', 0, .92, 0, .04); [[-1.15, -.45], [1.15, -.45], [-1.15, .45], [1.15, .45]].forEach(([x, z]) => kup(g, .1, .92, .1, LC, x, .46, z)); blok(g, .7, .46, .5, '#e8c9a2', -.6, 1.02, 0, .03); kup(g, .12, .47, .52, BO, -.6, 1.25, 0); blok(g, .5, .32, .4, '#d9b48a', .2, 1.02, .1, .03); ekle(new T.CylinderGeometry(.16, .16, .3, 20), std(BO), g, .85, 1.2, 0).rotation.z = PI / 2; }
// e-posta: aynı ileti önce düz, sonra markanın diliyle
const posta = grup(sc, 2.95, AY + 2.45, -2.5); posta.rotation.y = -.12; const postaIc = grup(posta); blok(postaIc, 1.72, 2.5, .09, LC, 0, -1.25, 0, .05); [-.6, .6].forEach(x => kup(posta, .05, 1.4, .05, altin, x, -1.75, -.06));
const eski = pano(postaIc, 1.56, 2.34, (x, w, h) => { x.fillStyle = '#ecebea'; x.fillRect(0, 0, w, h); yz(x, 'Siparişiniz', 26, 74, '400 44px Dm', '#55555c'); yz(x, 'alındı', 26, 126, '400 44px Dm', '#55555c'); x.fillStyle = '#c4c3c4'; for (let i = 0; i < 9; i++) x.fillRect(26, 172 + i * 30, w - 52 - (i % 3) * 50, 9); }, 0, 0, -.06, PI, 1, 200), yeni = pano(postaIc, 1.56, 2.34, (x, w, h) => { x.fillStyle = '#fffaf6'; x.fillRect(0, 0, w, h); x.fillStyle = LC; x.fillRect(0, 0, w, 96); yz(x, 'Leyla Pektaş', w / 2, 63, 'italic 700 44px Fr', '#fff4ec', 'center'); yz(x, 'Siparişiniz', w / 2, 160, '700 42px Dm', LC, 'center'); yz(x, 'alındı', w / 2, 208, '700 42px Dm', LC, 'center'); x.fillStyle = '#f4d8ce'; x.beginPath(); x.roundRect(30, 236, w - 60, 130, 18); x.fill(); x.fillStyle = '#e58f83'; x.fillRect(w / 2 - 22, 278, 44, 70); x.fillStyle = AL; x.fillRect(w / 2 - 11, 256, 22, 22); x.fillStyle = BO; x.beginPath(); x.roundRect(50, 390, w - 100, 48, 24); x.fill(); yz(x, 'Siparişi gör', w / 2, 423, '700 26px Dm', '#fff', 'center'); }, 0, 0, .06, 0, 1, 200);
const gorevli = insan(sc, { ust: '#fff4ec', sac: '#3a2a22', onluk: BO, uzun: 1 });

// ---- yayın katı: vitrin atölyesi. Döner sahnede iki vitrin sırt sırta; düğmeye basılınca yenisi öne gelir
const ya = grup(sc); oda(ya, YY, '#54406e', '#9c7a86', '#b98a94', AL); doseme(ya, YY + .05, '', '#7f606d'); K(ya, -8, 8, YY, YY + .5, ARKA, ARKA + .08, '#3c2d55'); [-3, .4, 3].forEach(z => K(ya, -8, 8, YY + 4.22, YY + 4.6, z - .13, z + .13, '#3f3058')); for (let i = 0; i < 5; i++) K(ya, -7.2 + i * 3.2, -4.9 + i * 3.2, YY + .9, YY + 3.9, ARKA, ARKA + .03, '#614b7e');
const VX = -1.35, VZ = -3, VT = YY + .62, cark = grup(sc, VX, VT, VZ); { const g = grup(ya, VX, YY + .05, VZ); blok(g, 5.7, .56, 4, AC, 0, 0, 0, .1); blok(g, 5.8, .1, 4.1, altin, 0, .5, 0, .1); [-2.75, 2.75].forEach(x => { blok(g, .4, 3.5, .5, GV, x, .1, 1.75, .06); blok(g, .56, .4, .62, AC, x, 0, 1.75, .04); }); blok(g, 6.1, .44, .6, GV, 0, 3.42, 1.75, .06); [-2.86, 2.86].forEach(x => K(g, x - .05, x + .05, .55, 3.5, -1.9, 1.6, '#7d6197')); }
tente(ya, 5.9, .95, VX, YY + 3.72, VZ + 2, AC, BO, .55);
const acikT = pano(ya, 1.25, .42, (x, w, h) => { x.fillStyle = '#2c6b4a'; x.beginPath(); x.roundRect(0, 0, w, h, 26); x.fill(); yz(x, 'AÇIK', w / 2, h * .76, `800 ${h * .7}px Dm`, '#eafff2', 'center'); }, VX, YY + .33, VZ + 2.03, 0, 1, 220); acikT.material.transparent = true;
sil(cark, 2.25, 2.25, .1, '#fff4ec', 0, 0, 0, 56); K(cark, -2.15, 2.15, .1, 2.8, -.05, .05, '#f7ddd3');
const yuz = [0, 1].map(k => { const g = grup(cark); g.rotation.y = k ? PI : 0; K(g, -2.15, 2.15, .1, 2.8, .05, .08, k ? LC : '#f2bfae'); ekle(new T.TorusGeometry(1.25, .07, 10, 40, PI), altin, g, 0, 1.1, .22); [-1.25, 1.25].forEach(x => sil(g, .07, .07, 1, altin, x, .1, .22, 10)); return g; });
const kaide = (g, l, r2) => l.map(([x, z, h, i, k]) => { sil(g, .3, .32, h, r2, x, .1, z, 24); return sise(g, i, x, .1 + h, z, k, undefined, 20); });
kaide(yuz[0], [[-1.35, .9, .25, 0, .4], [-.45, 1.1, .5, 3, .46], [.45, 1.1, .5, 2, .46], [1.35, .9, .25, 4, .5]], AC); const yeniS = kaide(yuz[1], [[-1.35, .9, .3, 2, .44], [-.5, 1.15, .62, 1, .54], [.5, 1.15, .62, 3, .46], [1.35, .9, .3, 0, .42]], AL); for (let i = 0; i < 9; i++) { const a = PI * (i + .5) / 9; kure(yuz[1], .12, i % 2 ? '#f2b3c2' : AC, Math.cos(a) * 1.25, 1.1 + Math.sin(a) * 1.25, .3); }
birlestir(yuz[0]); birlestir(yuz[1], [yeniS[2]]); birlestir(yeniS[2]);
// solda bekleyen vitrin parçaları: kaideler, kumaş topları, büyük şişe
[[-6.9, -4, 1.5, 0, .62], [-5.7, -3.9, .8, 2, .62], [-6.4, -2.5, .45, 4, .7]].forEach(([x, z, h, i, k]) => { sil(ya, .55, .58, h, [AC, GV, AL][i / 2], x, YY + .05, z, 28); sise(ya, i, x, YY + .05 + h, z, k); }); { const g = grup(ya, -6.6, YY + .05, 1.2); blok(g, 2, .8, .9, '#3c2d55', 0, 0, 0, .05); ['#e58f83', AC, LC, BO].forEach((c, i) => { const o = ekle(new T.CylinderGeometry(.17, .17, 1.7, 18), std(c), g, 0, i > 2 ? 1.24 : .97, i > 2 ? 0 : -.34 + i * .34); o.rotation.z = PI / 2; }); }
// kumanda: büyük düğme, üç adımın ışığı
const DX = 3.25, DZ = -1.7; { const g = grup(ya, DX, YY + .05, DZ); blok(g, 1.1, .95, .9, LC, 0, 0, 0, .1); blok(g, 1.2, .1, 1, AC, 0, .95, 0, .06); sil(g, .36, .4, .1, altin, 0, 1.05, 0, 28); blok(ya, .12, 2.6, .12, altin, DX, YY + .05, DZ - 1.5, .03); }
const dugme = grup(sc, DX, YY + 1.19, DZ), dgM = isik(SA, .5); sil(dugme, .3, .3, .16, dgM, 0, 0, 0, 28); { const o = kure(dugme, .3, dgM, 0, .16, 0); o.scale.y = .4; }
const adimP = ['Testler', 'Yedek', 'Yeni sürüm'].map((s, i) => { const y = YY + 3.5 - i * .66; blok(ya, 2.3, .58, .1, '#2a2040', DX, y - .29, DZ - 1.44, .05); return pano(ya, 2.2, .5, (x, w, h, d) => { x.fillStyle = ['#3a2d55', '#2c6b4a', '#a83248'][d]; x.fillRect(0, 0, w, h); x.fillStyle = ['#6d5c8f', '#bff5d3', '#ffd9de'][d]; x.beginPath(); x.arc(h / 2, h / 2, h * .3, 0, 7); x.fill(); if (d) { x.strokeStyle = d === 1 ? '#1d5136' : '#8a2238'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); if (d === 1) { x.moveTo(h * .36, h * .52); x.lineTo(h * .47, h * .63); x.lineTo(h * .66, h * .39); } else { x.moveTo(h * .38, h * .38); x.lineTo(h * .62, h * .62); x.moveTo(h * .62, h * .38); x.lineTo(h * .38, h * .62); } x.stroke(); } yz(x, s, h * 1.02, h * .68, `700 ${h * .5}px Dm`, d ? '#fff' : '#cfc3e6'); }, DX, y, DZ - 1.38, 0, 1, 200); });
const usta = insan(sc, { ust: '#54585f', sac: '#35241c', alt: '#2b3148' }), bakan = [[2.05, -1.3, -2.2, { ust: '#e58f83', sac: '#4b2f22', uzun: 1 }], [1.5, -.55, -2.3, { ust: '#6f86c9', sac: '#1f1a1a' }]].map(([x, z, r, o]) => { const g = insan(sc, o); g.position.set(x, YY + .05, z); g.rotation.y = r; return g; });

// ---- bodrum: depo ve teknik oda. Duvarda çerçeveli kararlar, masada teknik film
const dp = grup(sc), gul = isik('#ffb0a0', 1.7); oda(dp, BY, '#5d3a4c', '#8a6470', '#7c5260', AL); doseme(dp, BY + .05, '', '#6d4b57'); [-3, .6].forEach(z => K(dp, -7.6, 7.6, BY + 4.34, BY + 4.39, z - .06, z + .06, gul));
[-7.1, -5.5, -3.9, 7.2].forEach((x, a) => { const g = grup(dp, x, BY + .05, -4.8); [-.72, .72].forEach(k => kup(g, .07, 3.9, .9, '#3b2433', k, 1.95, 0)); [0, 1, 2, 3].forEach(j => { blok(g, 1.46, .07, .94, '#3b2433', 0, .1 + j * 1, 0, .02); [-.36, .34].forEach((k, i) => { const h = .5 + ((a + i + j) % 3) * .13; blok(g, .6, h, .7, (i + j + a) % 2 ? '#e8c9a2' : '#d9a496', k, .17 + j, 0, .03); kup(g, .1, h + .01, .72, (i + j) % 2 ? BO : LC, k, .17 + j + h / 2, 0); }); }); });
const led = ['#7dffc4', '#ffb0a0', '#ffd27a'].map(c => isik(c, 2)); [-2.2, -.7].forEach((x, a) => { const g = grup(dp, x, BY + .05, -4.7); blok(g, 1.36, 3.4, 1.2, '#2e1f33', 0, 0, 0, .06); for (let j = 0; j < 8; j++) { kup(g, 1.12, .3, .04, '#4a3350', 0, .34 + j * .39, .61); for (let i = 0; i < 4; i++) kup(g, .07, .07, .03, led[(i * 2 + j + a) % 3], -.42 + i * .15, .34 + j * .39, .64); kup(g, .34, .07, .03, '#a98aa8', .32, .34 + j * .39, .64); } });
{ blok(dp, 3.9, .1, 1.5, AC, 2, BY + .72, 3.6, .04); [.3, 3.7].forEach(x => blok(dp, .12, .7, 1.3, altin, x, BY + .04, 3.6, .03)); }
const eg = grup(dp, 2.7, BY + .82, 3.6), im = new Image(); blok(eg, .7, .05, .4, '#2b2233'); sil(eg, .06, .06, .2, '#2b2233'); const mon = grup(eg, 0, .67, 0); blok(mon, 2.2, 1.26, .1, '#20182a', 0, -.63, 0, .05); const cer = K(mon, -1.19, 1.19, -.71, .71, -.07, -.02, new T.MeshBasicMaterial({ color: SA, toneMapped: false, fog: false })); cer.visible = false;
const ekr = pano(mon, 2.08, 1.17, (x, w, h, d) => { x.fillStyle = '#20182a'; x.fillRect(0, 0, w, h); if (d) x.drawImage(im, 0, 0, w, h); const q = x.createLinearGradient(0, h * .6, 0, h); q.addColorStop(0, '#20182a00'); q.addColorStop(1, '#20182af2'); x.fillStyle = q; x.fillRect(0, h * .6, w, h * .4); yz(x, 'Teknik film, 7 sn', w / 2, h * .92, `800 ${h * .115}px Dm`, '#fff6e4', 'center'); }, 0, 0, .06, 0, 1, 380); im.onload = () => ekr.ciz(1); im.src = '../img/leyla-teknik-afis.webp?v=1';
[[5.6, 1.6, 1.1, .8], [6.9, 1.4, 1, 1.1], [5.7, 1.6, .7, .55, .8], [-6.4, 1.2, 1.2, .9], [-5.2, 1.5, .8, .6]].forEach(([x, z, w, h, y0 = 0], i) => { blok(dp, w, h, w * .9, i % 2 ? '#d9a496' : '#e8c9a2', x, BY + .05 + y0, z, .03); kup(dp, .14, h + .01, w * .9 + .02, i % 2 ? LC : BO, x, BY + .05 + y0 + h / 2, z); });
const uzman = insan(sc, { ust: '#e8a99a', sac: '#2b2020', alt: '#2b3148' }); uzman.position.set(.7, BY + .05, 2.5); uzman.rotation.y = .7;
// kararlar: iki sıra altın çerçeve; yazıları sayfadaki gerçek başlıklardan
const kAd = [...document.querySelectorAll('#bodrum details summary b')].map(e => e.textContent), NK = Math.ceil(kAd.length / 2), KG = S.dar ? 1.86 : 2.26, KX = i => (S.dar ? 1.75 : 2.2) + (i % NK - (NK - 1) / 2) * KG, KYy = i => BY + (i < NK ? 3.6 : 2.42);
const tablo = kAd.map((s, i) => { const o = grup(dp, KX(i), KYy(i), .3); blok(o, KG - .16, 1.12, .1, altin, 0, -.56, 0, .04); pano(o, KG - .3, .98, (x, w, h) => { x.fillStyle = '#fffaf6'; x.fillRect(0, 0, w, h); yz(x, String(i + 1), 20, 62, '900 54px Archivo', BO); const l = s.split(' '), f = `700 ${S.dar ? 29 : 35}px Dm`; let b = '', m = 0; const yaz = () => yz(x, b, 20, (S.dar ? 98 : 104) + m++ * (S.dar ? 32 : 38), f, LC); x.font = f; l.forEach(q => { const d = b ? b + ' ' + q : q; if (x.measureText(d).width > w - 34) { yaz(); b = q; } else b = d; }); yaz(); }, 0, 0, .06, 0, 1, 215); [-.7, .7].forEach(a => kup(o, .02, .3, .02, altin, a * (KG / 2.3), .7, 0)); return o; });

// ---- çatı, sinema, asansör
const cati = grup(sc); blok(cati, 17, .32, 11.7, AC, 0, DUV, -.15, .1); blok(cati, 16.6, .13, 11.3, '#ecd3c9', 0, DUV + .31, -.15, .1);
const RK = { perde2: BO, koltuk: '#d98a86', koltuk2: AC, sirt: '#e8a39c', zemin: '#c99c8a', zemin2: '#ab7d70', giysi: ['#6f86c9', '#fff4ec', '#6d5a9c', '#e0a94a'] };
const salon = sinema(sc, CT, RK, '../img/leyla-afis.webp?v=1', (p, x, y, z, i) => { sil(p, .13, .1, .2, i % 2 ? AC : BO, x, y, z, 14); for (let k = 0; k < 4; k++) kure(p, .06, ['#ffe9b0', '#f2b3c2'][k % 2], x + Math.cos(k * 1.6) * .06, y + .23, z + Math.sin(k * 1.6) * .06); });
const yer = grup(sc), kabin = asansor(yer, CT + 3.7, { alt: BY, renk: '#e2b06a', renk2: '#6b4208', isik: '#ffc0a4', kabin: '#fbe3da', yer: [YY, AY, -.05, DUV + .14], lamba: [-12.8, -8, -3.2, 2.2, 7.4] });
const KAT = [[CT + .02, CT + 4.9], [.06, DUV - .2], [AY + .08, -1.2], [YY + .08, AY - .95], [BY + .08, YY - .95]], cizgi = KAT.map(([c, d], j) => { const g = grup(yer), m = new T.MeshBasicMaterial({ color: SA, toneMapped: false, fog: false }), a = -8.2, b = j > 1 ? 11.2 : 8.2, z = j > 1 ? 6.12 : 5.95, e = .14; [[b - a, e, (a + b) / 2, c], [b - a, e, (a + b) / 2, d], [e, d - c, a, (c + d) / 2], [e, d - c, b, (c + d) / 2]].forEach(([w, h, x, y]) => kup(g, w, h, .06, m, x, y, z).castShadow = false); g.visible = false; return g; });
// kapıya gelenler
const Y0 = (x, z) => z < 7.75 && Math.abs(x) < 2.3 && z > 5.9 ? .15 : z <= 5.9 ? 0 : .02;
const gidenG = grup(sc), TUR = 17, giden = [[-30, 10.75, 0, '#6d5a9c', '#3a2a22', 1], [-27, 11, 3.4, '#e0a94a', '#7a4a2c', 0], [30, 10.8, 8, '#8c3346', '#1f1a1a', 1], [28, 11.05, 12.4, '#4f8a8a', '#4b2f22', 0]].map(([x, z, f, c, s, u]) => { const g = insan(gidenG, { ust: c, sac: s, uzun: u }), k = Math.sign(x); g.userData.f = f; g.userData.yol = yuruyus([[0, x, z], [9.5, k * 3.4, z], [11, k * .5, 8.9], [13.4, 0, 4.2], [14.4, k * 2.6, 2.6], [99, k * 2.6, 2.6]]); return g; });
const bekleyen = [[-4.6, 8.2, 2.9, { ust: '#e58f83', sac: '#4b2f22', uzun: 1 }], [4.2, 8.4, -2.9, { ust: '#6f86c9', sac: '#2b2020' }]].map(([x, z, r, o]) => { const g = insan(teras, o); g.position.set(x, .02, z); g.rotation.y = r; return g; });

// ---- kapı: paket kuryeyle çıkar, müşteriler girer; dışarıda sıradaki bina
const kurye = insan(sc, { ust: '#e0a94a', sac: '#1f1a1a', alt: LC }), paket = grup(kurye, 0, 1.02, .42); blok(paket, .62, .46, .46, '#e8c9a2', 0, 0, 0, .03); kup(paket, .12, .47, .47, BO, 0, .23, 0); birlestir(paket);
kurye.userData.yol = yuruyus([[0, -3.4, .9], [.7, -4.4, 1.2], [1.2, -6.4, 1.3], [2, -8.4, 1.4], [3.6, -13.2, 1.7], [99, -13.2, 1.7]]);
const gelenler = [['#6d5a9c', '#7a4a2c', 1, -4.2, -.3], ['#4f8a8a', '#3a2a22', 0, -2.9, 2.6]].map(([c, r, u, x, z], i) => { const g = insan(sc, { ust: c, sac: r, uzun: u }), h = 2.1 + i * .8; g.userData.yol = yuruyus([[0, -19, 1.8], [h, -12, 1.8], [h + 1.2, -8.3, 1.5], [h + 1.7, -6.8, 1.2], [h + 2.6, x, z, .9], [99, x, z, .9]]); return g; });
const kapiDis = grup(sc); sayda(kapiDis, 0, 0, .4, rastgele(4)); kapiDis.position.set(-24, 0, -4.6); kapiDis.rotation.y = 1.02; birlestir(kapiDis);
{ const y = new T.Mesh(new T.PlaneGeometry(13, 2.6).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: '#efdcd4', roughness: .9 })); y.position.set(-14.6, .02, 1.4); y.receiveShadow = true; sc.add(y); }

// ---- film
const perde = filmPerdesi(S, { gec: true }), HIK = '../film/leyla.html?izle', TEK = '../film/neyle.html?bolum=leyla';
const yerde = (x, y, z, w, h) => () => { const a = new T.Vector3(x - w / 2, y + h / 2, z).project(S.cam), b = new T.Vector3(x + w / 2, y - h / 2, z).project(S.cam), k = document.querySelector('.sahne-kap').getBoundingClientRect(); return { x: k.left + (a.x + 1) / 2 * k.width, y: k.top + (1 - a.y) / 2 * k.height, w: (b.x - a.x) / 2 * k.width, h: (a.y - b.y) / 2 * k.height }; };
const hedef = (x, y, z, w, h) => () => { const k = document.querySelector('.sahne-kap').getBoundingClientRect(), f = 32, t = Math.tan(f * PI / 360); if (innerWidth / innerHeight < 1.15) return { p: [x, y, z + w / 2 / (t * k.width / k.height)], l: [x, y, z], f }; const b = Math.min(.94 * innerWidth, (innerHeight - 104) * 16 / 9) * 9 / 16; return { p: [x, y, z + h / 2 / t * k.height / b], l: [x, y, z], f, oy: k.height / 2 - innerHeight / 2 - 14 }; };
const E1 = [0, CT + EKRAN.y, EKRAN.z, EKRAN.w, EKRAN.h], E2 = [2.7, BY + 1.49, 3.67, 2.08, 1.17], filmAc = () => perde.ac(HIK, 'Leyla Pektaş filmi', yerde(...E1), hedef(...E1)), teknikAc = () => perde.ac(TEK, 'Leyla Pektaş neyle yapıldı?', yerde(...E2), hedef(...E2));
document.addEventListener('click', e => { const a = e.target.closest('[data-film]'); if (!a || e.ctrlKey || e.metaKey) return; e.preventDefault(); if (oku.acik) oku.kapat(); a.dataset.film === 'teknik' ? teknikAc() : filmAc(); });

// ---- ışık
const gunes = new T.DirectionalLight('#ff9d78', 1); gunes.castShadow = true; gunes.shadow.mapSize.setScalar(S.dar ? 1024 : 2048); Object.assign(gunes.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 130 }); gunes.shadow.normalBias = .05; gunes.shadow.radius = 3; sc.add(gunes, gunes.target);
const gok = new T.HemisphereLight('#7583d8', '#3a2f4a', .9), onI = new T.PointLight('#ffb98a', 0, 18, 1.4); onI.position.set(0, 3.4, 9.6); sc.add(gok, onI); const lam = [0, 1, 2, 3, 4].map(() => { const l = new T.PointLight('#ffc98a', 20, 15, 1.4); sc.add(l); return l; });
[ic, pn, ya, cati].forEach(g => birlestir(g)); birlestir(dp, [eg, ...tablo]); tablo.forEach(g => birlestir(g)); birlestir(postaIc); birlestir(cark, yuz); birlestir(teras, bekleyen); ozel(cephe); ozel(sagD); const onSol = solan(mah.on), terasSol = solan(teras); { const o = ekle(new T.PlaneGeometry(130, 40), new T.MeshBasicMaterial({ color: '#101a33', toneMapped: false, fog: false }), mah.on, 0, -21, 17.4); o.castShadow = o.receiveShadow = false; }
[kasiyer, musteri, ...gezen, gorevli, usta, ...bakan, uzman, kurye, ...gelenler, ...giden].forEach(g => { const u = g.userData, o = [...u.bac, ...u.kol, u.bas]; birlestir(u.ic, o); o.forEach(p => birlestir(p)); }); const gidenSol = solan(gidenG);

const dk = (b, w, h, d, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d)); o.visible = false; o.position.set(x, y, z); o.updateMatrixWorld(); sc.add(o); return { b, kutu: o, k: 0 }; };
const dPerde = { ...dk([1], EKRAN.w, EKRAN.h, .3, ...E1.slice(0, 3)), tik: filmAc }, dTek = { ...dk([6], 2.3, 1.4, .3, ...E2.slice(0, 3)), tik: teknikAc }, SAY = 'sayda.html', dKapi = { ...dk([3], .8, 3.2, 3.2, -8.3, 1.6, 1.4), tik: () => location.href = SAY };
const dTablo = tablo.map((_, i) => ({ ...dk([6], KG - .16, 1.12, .3, KX(i), KYy(i), .4), tik: () => oku.ac(i) }));
const KY = [0, CT, 0, 0, AY, YY, BY], FA = new T.Color('#101a33'), renk3 = (g, h, z) => ({ g: new T.Color(g), h: new T.Color(h), z: new T.Color(z) }), AK = renk3('#ff9d78', '#7583d8', '#3a2f4a'), IC = renk3('#ffe2cc', '#c9b2dc', '#5a4456'), SI = new T.Color('#ffc490'), BE = new T.Color('#fff0e2'), GU = new T.Color('#ff9f8e'), MO = new T.Color('#d9b0ff');
const LK = [[0, CT + 3.2, 1.5, 24, SI], [0, 3.2, 1.6, 26, BE], [0, AY + 3.4, 1.8, 34, BE], [0, YY + 3.4, 1.8, 46, MO], [0, BY + 3.4, 1.6, 50, GU]];
const L0 = [[-4.5, 2.9, .6, 13, BE], [4, 2.9, .6, 12, BE], [0, 3, 4, 7, BE], [0, AY + 3.4, 1.8, 0, BE], [0, 3, -3.5, 4, SI]], bos = [0, 3, 0, 0, BE], LAM = [L0, [[-4, CT + 3.6, 1, 13, SI], [4, CT + 3.6, 0, 13, SI], [0, CT + 3.4, 3.5, 8, SI], bos, bos], L0, L0,
  [[-4, AY + 3, .8, 15, BE], [4, AY + 3, .8, 14, BE], [0, AY + 2.8, 4, 8, SI], bos, bos], [[-4.4, YY + 2.6, 1.8, 16, MO], [4.2, YY + 2.4, 1.4, 11, BE], [VX, YY + 2.2, VZ + 4, 13, SI], bos, bos], [[-4.5, BY + 2.6, 0, 16, GU], [4.4, BY + 2.4, -1.4, 13, GU], [2.2, BY + 2.9, 4.8, 13, BE], bos, bos]];
function kare({ t, b, s, cik, kal, i, hi, y, cam, yak }) {
  const L = hi > i ? i : -1, ilk = i === 0, in_ = L === 0 ? gec(y, .2, .46) : ilk ? 0 : 1, u = L === 0 ? gec(y, .3, .43) : +!ilk, k = L === 0 ? 1 - ara(y, .15, .4) : +ilk, an = (n, son) => b !== n ? 0 : cik === null ? s : mix(Math.min(s, son), 0, gec(cik, 0, .6));
  aksam.position.copy(cam.position); const altG = !(ilk && y < .13); [alt.g, pn, ya, dp, cark, dugme, posta, gorevli, usta, uzman, ...bakan].forEach(o => o.visible = altG); onSol(k); terasSol(k); gidenSol(k); kanat.forEach(o => { o.scale.x = Math.max(.01, 1 - u); o.visible = u < .99; }); sagD.position.z = -5.8 * u; sagD.scale.z = Math.max(.01, 1 - u); sagD.visible = u < .99;
  { const v = L === 0 ? ara(y, 0, .2) : +!ilk; mah.arac.position.x = 14.4 - 56 * v ** 1.7; mah.arac.visible = v < 1; }
  giden.forEach(g => { const q = (t + g.userData.f) % TUR, h = g.userData.yol(q); yurut(g, h); const icte = h.z <= 5.9; g.position.y = Y0(h.x, h.z) + (icte ? 15 * (1 - k) ** 1.6 : 0); g.scale.setScalar(Math.max(.001, (1 - ara(q, 14, 14.4)) * (icte ? ara(k, .6, 1) : 1))); g.visible = q < 14.4 && k > .01; });
  yer.visible = in_ > 0; kabin.g.position.y = -30 * (1 - in_); kabin.koy(mix(KY[i], KY[hi], L === 0 ? gec(y, .4, .78) : yum(y)));
  salon.kare(t, an(1, 1.5), dPerde.k, b === 1 ? yak : 0); cer.visible = dTek.k > .03; mon.scale.setScalar(1 + dTek.k * .07);
  olaylar({ t, b, s, cik, kal, i, hi, y, L });
  uzman.userData.kol.forEach((q, n) => q.rotation.x = -1.05 + Math.sin(t * 9 + n * 2) * .1); gezen.forEach((g, n) => { g.userData.bas.rotation.y = Math.sin(t * .7 + n * 2) * .3; g.userData.kol[1].rotation.x = -.5 - Math.sin(t * .9 + n) * .25; }); led.forEach((m, n) => m.emissiveIntensity = 1.7 + Math.sin(t * (4 + n * 2.3) + n) * .9);
  const ck = L === 0 ? gec(y, .6, 1) : +!ilk, sn = b === 1 ? 1 - .82 * gec(yak, 0, .7) : 1, orta = L === 0 ? (y < .5 ? gec(y, .2, .47) : 1 - gec(y, .82, 1)) : 0, gk = L === 0 ? +(y >= .5) : gec(y, .2, .8); aksam.material.color.setScalar(sn); S.r.toneMappingExposure = 1.05 * mix(.3, 1, sn); sc.fog.color.copy(FA).multiplyScalar(sn); sc.environmentIntensity = .3 * mix(.3, 1, sn);
  lam.forEach((l, j) => { const A = LAM[i][j], Z = LAM[hi][j], m = LK[j], f = n => mix(mix(A[n], Z[n], gk), m[n], orta); l.position.set(f(0), f(1), f(2)); l.intensity = f(3) * mix(.2, 1, sn); l.color.lerpColors(A[4], Z[4], gk).lerp(m[4], orta); });
  onI.intensity = 22 * k; gunes.color.lerpColors(AK.g, IC.g, ck); gunes.intensity = mix(1.05, 1.3, ck) * sn; gok.color.lerpColors(AK.h, IC.h, ck); gok.groundColor.lerpColors(AK.z, IC.z, ck); gok.intensity = mix(.9, .95, ck) * sn; gunes.target.position.set(0, -2, -3); gunes.position.set(18, 26, 40);
  if (cik === null && b === 1 && s >= 1.5 && !indi) { indi = true; document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: '../sahne/film-leyla.js?v=1' })); }
}

let indi = false; const v3 = new T.Vector3();
const kemer = (o, a, b, u, h) => { o.position.lerpVectors(a, b, yum(u)); o.position.y += Math.sin(u * PI) * h; };
function olaylar({ t, b, s, cik, kal, i, hi, y, L }) {
  const geriye = cik === null ? 1 : 1 - yum(cik);
  // mağaza: ekranda "Satın al", ürün çantaya, sipariş boruya
  const S1 = b === 2 ? s * geriye : b === 3 || L === 2 ? 5 : 0; sayfaE.ciz(S1 < .7 ? 0 : S1 < 1.05 ? 1 : 2);
  { const u = ara(S1, 1.2, 2.3), son = v3.set(canta.position.x, 1.45, canta.position.z); kemer(secili, S0, son.clone(), u, 1); secili.scale.setScalar(.34 * (1 - .35 * gec(u, .6, 1))); secili.rotation.y = u * 5; secili.visible = u < 1; canta.scale.setScalar(1 + geri(ara(S1, 2.25, 2.7)) * .1 * (1 - ara(S1, 2.7, 3))); }
  { const u = ara(S1, 2.5, 3.2), d = ara(S1, 3.25, 3.9); kapsul.visible = S1 > 2.5 && d < 1; if (kapsul.visible) { if (u < 1) kemer(kapsul, new T.Vector3(3.1, 1.35, -1.9), new T.Vector3(BX, 2.35, BZ), u, .7); else kapsul.position.set(BX, mix(2.35, -.6, d * d), BZ); kapsul.rotation.z = (1 - u) * 1.3; } }
  kasiyer.userData.kol.forEach((k, n) => k.rotation.x = -.8 - .5 * Math.sin(ara(S1, 1.9 + n * .1, 3.1) * PI)); musteri.userData.kol[1].rotation.x = -1.35; musteri.userData.kol[0].rotation.x = -1.2 - .3 * Math.sin(ara(S1, .4, 1) * PI); musteri.userData.bas.rotation.x = .16;
  // kapı: kurye paketi çıkarır
  const yakin = i === 3 || L === 2, S3 = b === 3 ? s : -1, ka = gec(S3, .1, 1) * geriye; kapi.forEach((o, n) => o.rotation.y = (n ? 1 : -1) * ka * 1.75 * (1 + dKapi.k * .04)); kapiDis.visible = yakin; mah.sayda.visible = !yakin; musteri.visible = !(yakin && b === 3);
  { const g = kurye.userData.yol(S3 < 0 ? 0 : s); kurye.visible = yakin && kal > .02; if (kurye.visible) { yurut(kurye, g); kurye.scale.setScalar(kal); kurye.userData.kol.forEach(k => k.rotation.x = -1.25); } } gelenler.forEach(g => { g.visible = yakin && S3 > .3 && kal > .02; if (!g.visible) return; yurut(g, g.userData.yol(s)); g.scale.setScalar(Math.max(.001, kal)); });
  // panel: sipariş borudan gelir, kartlar üç sütuna dizilir, e-posta markanın diline döner
  const S4 = b === 4 ? s * (cik === null ? 1 : geriye) : i > 4 || L === 4 ? 9 : 0; if (!kapsul.visible && S4 > .05 && S4 < 1.9) { kapsul.visible = true; kapsul.rotation.z = 0; const d = ara(S4, .1, 1); kapsul.position.set(BX, mix(AY + 4.3, AY + 1.4, d * d) + Math.abs(Math.sin(ara(S4, 1, 1.5) * PI)) * .2, BZ); kapsul.scale.setScalar(1 - gec(S4, 1.55, 1.85)); } else kapsul.scale.setScalar(1);
  kartlar.forEach((k, n) => { const T0 = 1.5 + k.g, u = ara(S4, T0, T0 + .75), e = yum(u); k.o.visible = i >= 1 && (n > 0 || S4 > 1.5); if (!k.o.visible) return; kemer(k.o, k.a, k.b, u, .8); k.o.rotation.set(mix(k.ax, 0, e), 0, mix(k.ay, 0, e)); k.o.scale.setScalar(n ? 1 : mix(.35 * ara(S4, 1.5, 1.8), 1, e) * (1 + geri(ara(S4, T0 + .7, T0 + 1.1)) * .1 * (1 - ara(S4, T0 + 1.3, T0 + 1.7)))); });
  sut.forEach((o, n) => o.ciz(S4 > 1.4 + n * .3 ? 1 : 0)); postaIc.rotation.y = PI * (1 - yum(ara(S4, 4.9, 5.7)));
  gorevli.position.set(1.15, AY + .05, -1.95); gorevli.rotation.y = -.15; gorevli.userData.kol.forEach((k, n) => k.rotation.x = -1 - (S4 > 1.4 && S4 < 4.6 ? .6 + Math.sin(t * 8 + n * 2.4) * .4 : Math.sin(t * 1.5 + n) * .06)); gorevli.userData.bas.rotation.y = Math.sin(t * .8) * .2;
  // yayın: test, yedek, yeni sürüm; ürün düşünce eski vitrin kendiliğinden döner. AÇIK tabelası hep yanar
  const S5 = b === 5 ? s * geriye : 0, bas = Math.sin(ara(S5, .5, .95) * PI), ileri = yum(ara(S5, 2.7, 3.9)), don = yum(ara(S5, 5.6, 6.8)); dugme.position.y = YY + 1.19 - bas * .1; dgM.emissiveIntensity = .5 + bas * 1.6 + Math.sin(t * 3) * .12; cark.rotation.y = (ileri + don) * PI;
  adimP[0].ciz(S5 > 1.3 ? 1 : 0); adimP[1].ciz(S5 > 2 ? 1 : 0); adimP[2].ciz(S5 > 6.8 ? 0 : S5 > 5 ? 2 : S5 > 3.9 ? 1 : 0);
  { const d = ara(S5, 4.3, 4.95), o = yeniS[2]; o.rotation.set(d * d * 1.52, 0, 0); o.position.set(.5, .72 - Math.max(0, d - .45) * 1.02, 1.15 + d * .34); if (S5 > 6.7) { o.rotation.x = 0; o.position.set(.5, .72, 1.15); } }
  usta.position.set(4.15, YY + .05, DZ + .15); usta.rotation.y = -1.75; usta.userData.kol[0].rotation.x = -.5 - bas * .75; usta.userData.kol[1].rotation.x = -.1; usta.userData.bas.rotation.y = -.1 + Math.sin(t * .7) * .12; bakan.forEach((g, n) => { g.userData.bas.rotation.y = Math.sin(t * .9 + n * 2) * .15; g.position.y = YY + .05 + Math.abs(Math.sin(ara(S5, 4.95, 5.35) * PI)) * .1; });
  tablo.forEach((o, n) => { const ks = i < 2, h = dTablo[n].k; o.position.set(KX(n), KYy(n), .3 + h * .35); o.scale.setScalar(1 + h * .06); });
}

const KS = { p: S.dar ? [15, 0, 62] : [12, -1, 46], l: [1.6, -2.7, 0] };
const katlar = [[1, CT + 2.9, 5], [2, 2.3, 4.4], [4, AY + 2.1, 4.2], [5, YY + 2, 4], [6, BY + 2, 4]].map(([h, y, b], j) => ({ h, kutu: dk([], 16.6, b, .2, 0, y, 5).kutu, isik: k => cizgi[j].visible = !!k }));
const isaretler = [
  ...[['Sinemaya çık', 'Çatı: açık hava sineması', S.dar ? CT + 2.4 : CT + 1.4, -90], ['Mağazaya gir', 'Zemin: mağaza ve kapı', 2, 0], ['Panele in', '1. alt kat: panel', AY + 2.1, 90], ['Yayına in', '2. alt kat: yayın', YY + 2, 90], ['Bodruma in', 'Bodrum: teknik taraf', BY + 2, 90]].map(([yazi, etiket, y, don], j) => ({ b: 'kesit', tur: 'ok', don, yazi, etiket: S.dar ? ['Çatı', 'Zemin', 'Panel', 'Yayın', 'Bodrum'][j] : etiket, yer: [-8.4, y, 6], d: katlar[j], solda: true, tik: () => S.kataGit(katlar[j].h) })),
  { b: 1, tur: 'oynat', buyuk: true, yazi: 'Filmi izle, 49 saniye', kisa: 'Filmi izle, 49 sn', yer: E1.slice(0, 3), d: dPerde, tik: filmAc, bas: .4 },
  { b: 6, tur: 'oynat', buyuk: true, yazi: 'Teknik filmi izle, 7 saniye', kisa: '', yer: E2.slice(0, 3), d: dTek, tik: teknikAc, bas: .4 },
  { b: 3, tur: 'ok', don: 180, yazi: "Sayda İnşaat'a geç", kisa: "Sayda'ya geç", yer: [-9.6, .5, 1.3], d: dKapi, href: SAY, bas: 1.2 },
  ...kAd.map((q, i) => ({ b: 6, tur: 'arti', yazi: 'Kararı oku', kisa: '', solM: true, ad: 'Kararı oku: ' + q, yer: [KX(i) + KG / 2 - .28, KYy(i) + (S.dar ? .42 : -.46), .5], d: dTablo[i], tik: () => oku.ac(i), bas: .7 + i * .16 })),
];
S.basla({
  katlar, isaretler, kare, kapiZ: 5.4,
  durak: [
    { p: S.dar ? [20, 9.6, 41] : [19.5, 8.6, 34], l: [.2, 5, 0], f: 37, son: 0 },
    { p: [3.6, CT + 3.2, 8.4], l: [-1.45, CT + 1.75, -4], f: 47, ara: [KS.p], arabak: [KS.l], orta: true, kes: [1.25, 1, .75], son: 1.5 },
    { p: S.dar ? [1.9, 2.5, 5.4] : [1.5, 2.4, 6.6], l: S.dar ? [1.1, 1.8, -3.6] : [.5, 1.75, -3.6], f: S.dar ? 74 : 53, sure: 1.05, son: 4 },
    { p: [2.4, 2.7, 6.2], l: [-7.6, 1.5, .6], f: 50, sure: .95, son: 5.6 },
    { p: S.dar ? [1, AY + 2.6, 7.4] : [1.2, AY + 2.5, 6], l: S.dar ? [.5, AY + 2.2, -3] : [.12, AY + 2.2, -3], f: 50, ara: [[2.9, 1.6, 9.6], [2.9, -2.4, 9.8]], arabak: [[-3.4, .9, -1.6], [-1.2, -2.6, -2.6]], sure: 1.25, son: 6 },
    { p: S.dar ? [1.2, YY + 2.7, 8.2] : [1.4, YY + 2.6, 6.4], l: [.75, YY + 2.2, -3], f: 47, sure: 1.1, son: 7.2 },
    { p: [3.4, BY + 2.7, S.dar ? 12 : 10.2], l: [S.dar ? 1.9 : 2.6, BY + 2.1, 0], f: 37, sure: 1.1, son: 3 },
  ],
  yazi: [[], [],
    [[.1, 1.2, 'Ürün seçiliyor.'], [1.2, 2.5, 'Çantaya giriyor.'], [2.5, 99, 'Sipariş panele iniyor.']],
    [[.1, 99, 'Paket kapıdan çıkıyor.']],
    [[.1, 1.5, 'Sipariş mağazadan iniyor.'], [1.5, 4.7, 'Kartlar sıraya giriyor.'], [4.7, 99, 'E-posta markanın diliyle gidiyor.']],
    [[.1, 2.6, 'Önce test, sonra yedek.'], [2.6, 4.4, 'Vitrin, dükkân açıkken yenileniyor.'], [4.4, 5.6, 'Bir şey ters gitti.'], [5.6, 99, 'Önceki sürüm kendiliğinden döndü.']],
    []], bitir: true, dokun: [dPerde, dTek, dKapi, ...dTablo], hava: () => [], hazirla: () => yenile.forEach(f => f()),
});
