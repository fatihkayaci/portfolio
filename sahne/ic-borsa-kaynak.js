// Borsa Panel iş sayfası: tek bina. Çatıda sinema, zeminde gişeler ve abone kapısı, altında arşiv, en altta sunucu odası. Kurum ve hisse adları örnektir. Derleme: derle.sh
import { T, ara, mix, gec, geri, yum, rastgele, std, isik, ekle, grup, blok, kup, sil, kure, yz, pano, insan, yuruyus, yurut, birlestir, yenile } from './ortak.js';
import { sayfa } from './ic-ortak.js';
import { K, oda, asansor, sinema, EKRAN } from './ic-alt.js';
import { solan, ozel, aksamGok } from './ic-yeralti.js';
import { cerceve, onYuz, yanDuvar, yanAlin, arkaBlok, cevre, onu, yeralti, GV, GK, AC, GU, DUV, AY, BY } from './ic-borsa-dis.js';
import { leyla } from './ic-mahalle.js';
import { filmPerdesi, okuma } from './ic-film.js';
const PI = Math.PI, SA = '#F2A900', R = rastgele(17), CT = DUV + .44, ON = 4.85, ARKA = -5.8;
const oku = okuma(document.querySelector('#bodrum'));
const S = sayfa({ yedek: '../img/borsa-bina.webp?v=1', zemin: '#101a33' }), { sc } = S;

// ---- dışarısı
const mah = cevre(sc), on = cerceve(sc), arka = arkaBlok(sc), alt = yeralti(sc), aksam = aksamGok(sc), cephe = grup(sc), sagD = grup(sc), teras = grup(sc), kanat = onYuz(cephe); yanDuvar(sagD); yanAlin(sagD); onu(teras);

// ---- zemin kat: beş gişe, önlerinde yürüyen bant ve lot kutuları; solda abone kapısı
const ic = grup(sc), DV = '#c3d0ec';
K(ic, -8.3, 8.3, -.75, -.02, -6, 5.5, '#c3cde2'); { const c = document.createElement('canvas'); c.width = 768; c.height = 528; const x = c.getContext('2d'); for (let j = 0; j < 11; j++) for (let i = 0; i < 16; i++) { x.fillStyle = (i + j) % 2 ? '#cdd6ea' : '#8fa5d6'; x.fillRect(i * 48, j * 48, 48, 48); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; ekle(new T.PlaneGeometry(16, 11.2).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: t, roughness: .45 }), ic, 0, .01, -.2).castShadow = false; }
K(ic, -8.3, 8.3, 0, DUV, -6, ARKA, DV); K(ic, -8, 8, 0, 1.1, ARKA, ARKA + .1, GK); K(ic, -8, 8, 1.1, 1.2, ARKA, ARKA + .14, AC);
const KP = [-.2, 3]; K(ic, -8.3, -8, 0, DUV, ARKA, KP[0], DV); K(ic, -8.3, -8, 0, DUV, KP[1], ON, DV); K(ic, -8.3, -8, 3.2, DUV, KP[0], KP[1], DV); KP.forEach(z => K(ic, -8.36, -7.86, 0, 3.2, z - .1, z + .1, AC)); K(ic, -8.36, -7.86, 3.2, 3.42, KP[0] - .1, KP[1] + .1, AC); K(ic, -8, -7.9, 0, 1.1, ARKA, KP[0] - .1, GK); K(ic, -8, -7.9, 0, 1.1, KP[1] + .1, ON, GK);
K(ic, 8, 8.3, 0, DUV, ARKA, 1.6, DV); K(ic, 8, 8.3, 3.4, DUV, 1.6, 4.6, DV); K(ic, 8, 8.3, 0, DUV, 4.6, ON, DV);
pano(ic, 2.3, .5, (x, w, h) => { x.fillStyle = GK; x.fillRect(0, 0, w, h); yz(x, 'Aboneler', w / 2, h * .74, `800 ${h * .68}px Dm`, '#fff', 'center'); }, -7.9, 3.82, 1.4, PI / 2, 1);
const kapi = KP.map((z, k) => { const g = grup(sc, -8.15, .02, z + (k ? -.1 : .1)), s = k ? -1 : 1; blok(g, .1, 3.1, 1.46, GK, 0, 0, s * .73, .03); kup(g, .14, 1.9, .9, isik('#cfe4ff', .7), 0, 1.75, s * .73); kure(g, .08, SA, .12, 1.4, s * 1.28); birlestir(g); return g; });
const KUR = [['Yıldız Rüzgârı', '#5f86c9', 3], ['Örnek Fonlar', '#8a6bb0', 3], ['Meltem Menkul', '#2f8fa8', 4], ['Karayel Yatırım', '#c79a3a', 4], ['Lodos Menkul', '#b8506a', 9]], GX = i => -6 + i * 2.72;
const gise = KUR.map(([ad, c], i) => {
  const x = GX(i), g = grup(ic, x, 0, -3.7); blok(g, 2.34, 1.1, .8, c, 0, 0, 0, .08); blok(g, 2.46, .1, .95, AC, 0, 1.1, 0, .05); [-1.13, 1.13].forEach(k => kup(g, .06, 1.1, .06, GU, k, 1.7, .1)); K(ic, x - 1.1, x + 1.1, .01, .13, -3, -1.75, '#a9774b');
  const m = insan(sc, { ust: ['#3f6fa8', '#fffaf0', '#39508c', '#fffaf0', '#54585f'][i], sac: ['#3a2a22', '#7a4a2c', '#1f1a1a', '#4b2f22', '#2b2020'][i], uzun: i % 2 }); m.position.set(x, 0, -4.6); m.userData.kol.forEach(k => k.rotation.x = -.95);
  const l = grup(sc, x, 3.02, -5.5); blok(l, 2.5, 1, .12, '#151b2c', 0, -.5, -.04, .06); pano(l, 2.36, .86, (y, w, h) => { y.fillStyle = c; y.fillRect(0, 0, w, h); let b = 74; y.font = `800 ${b}px Dm`; b = Math.min(b, b * (w - 40) / y.measureText(ad).width); yz(y, ad, w / 2, h * .62, `800 ${b}px Dm`, '#fff', 'center'); }, 0, 0, .05, 0, 1, 190);
  const v = grup(sc, x, 3.02, -5.3), d = i === 2 ? 1 : i === 4 ? 2 : 0; if (d) { blok(v, 2.96, 1.56, .14, '#151b2c', 0, -.78, -.04, .07); pano(v, 2.8, 1.4, (y, w, h) => { y.fillStyle = d === 1 ? '#1c7f66' : '#b83a50'; y.fillRect(0, 0, w, h); yz(y, d === 1 ? 'En çok toplayan' : 'En çok boşaltan', w / 2, h * .25, `700 ${h * .17}px Dm`, '#fff', 'center'); yz(y, ad, w / 2, h * .51, `800 ${h * .2}px Dm`, '#fff', 'center'); yz(y, d === 1 ? '+13,3 Mn' : '−34,1 Mn', w / 2, h * .85, `900 ${h * .29}px Archivo`, '#fff', 'center'); }, 0, 0, .06, 0, 1, 190); } v.visible = false; return { x, m, l, v, d };
});
blok(ic, 14.6, .5, 1, '#3a4358', .3, 0, -.6, .1); blok(ic, 14.6, .03, .84, '#5d6a8c', .3, .5, -.6, .05); for (let i = 0; i < 13; i++) kup(ic, .08, .02, .8, '#7c8aae', -6.6 + i * 1.13, .54, -.6);
const lotYer = (g, n) => new T.Vector3(GX(g) + (n % 3 - 1) * .62, .14 + Math.floor(n / 3) * .56, -2.35), say = KUR.map(k => k[2]), kutu = []; KUR.forEach(([, , n], g) => { for (let i = 0; i < n; i++) { const o = grup(sc); blok(o, .56, .54, .56, '#d9b27c', 0, 0, 0, .05); kup(o, .1, .56, .58, '#b98a52', 0, .27, 0); pano(o, .4, .22, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); yz(x, 'LOT', w / 2, h * .8, `900 ${h * .72}px Archivo`, '#1b2238', 'center'); }, 0, .3, .3, 0, 1, 180); birlestir(o); kutu.push({ o, a: lotYer(g, i), g, n: i }); } });
// dokuz kutu gişe değiştirir: Lodos dağıtır, en çok Meltem toplar
{ let t = .1; [[4, 2], [4, 1], [4, 2], [3, 0], [4, 2], [4, 1], [4, 0], [4, 1], [4, 2]].forEach(([a, b]) => { const k = kutu.filter(o => o.g === a && !o.b).sort((x, y) => y.n - x.n)[0]; k.b = lotYer(b, say[b]++); k.t = t; t += .2; }); }
const kutuYer = (k, s, o) => { const u = k.b ? ara(s, k.t, k.t + 1.2) : 0, B = .55, Z = -.6; if (u <= 0) o.copy(k.a); else if (u >= 1) o.copy(k.b); else { const x1 = k.a.x, x2 = k.b.x; if (u < .25) { const v = u / .25; o.set(x1, mix(k.a.y, B, v) + Math.sin(v * PI) * .9, mix(k.a.z, Z, v)); } else if (u < .75) o.set(mix(x1, x2, yum((u - .25) / .5)), B, Z); else { const v = (u - .75) / .25; o.set(x2, mix(B, k.b.y, v) + Math.sin(v * PI) * .9, mix(Z, k.b.z, v)); } } };
// tavanda kirişler ve küre lambalar; bantın önünde şeritli direkler
[-3.2, -.6, 2, 4.4].forEach(z => K(ic, -8, 8, DUV - .3, DUV + .02, z - .14, z + .14, '#8ba2d4')); [-5.4, -1.8, 1.8, 5.4].forEach(x => [-1.9, .7, 3.2].forEach(z => { sil(ic, .02, .02, .5, GK, x, DUV - .55, z, 6); kure(ic, .24, isik('#fff0d2', 1.5), x, DUV - .72, z).castShadow = false; }));
[-.9, 1.1, 3.1, 5.1, 7.1].forEach((x, i, l) => { sil(ic, .2, .24, .06, GU, x, 0, .75, 16); sil(ic, .035, .035, .92, GU, x, .05, .75, 8); kure(ic, .07, GU, x, 1, .75); if (i) kup(ic, 1.94, .07, .03, GV, x - 1, .82, .75); });
// abone turnikesi, bekleyenler
[-.35, 1.4, 3.15].forEach(z => { K(ic, -6.7, -5.5, 0, 1.05, z - .1, z + .1, GU); K(ic, -6.75, -5.45, 1.05, 1.13, z - .14, z + .14, GK); });
const kol = [.525, 2.275].map(z => { const g = grup(sc, -6.1, .86, z - .72); [0, 1, 2].forEach(i => { const o = kup(g, .06, .06, .8, '#7f93c4', 0, 0, .4); o.geometry.rotateY(0); o.rotation.y = i * PI * 2 / 3; o.position.set(Math.sin(o.rotation.y) * .4, 0, Math.cos(o.rotation.y) * .4); }); birlestir(g); return g; });
const gelen = [[-3.6, 1.9, 2.7, { ust: '#7a5aa8', sac: '#4b2f22', uzun: 1 }], [-2.2, 1.5, 3.4, { ust: '#f0b23c', sac: '#1f1a1a' }], [3, 2.9, 3.4, { ust: '#3f78b5', sac: '#7a4a2c' }], [5.6, 3.3, 3.5, { ust: '#c96f8d', sac: '#2b2020', uzun: 1 }]].map(([x, z, r, o]) => { const g = insan(sc, o); g.position.set(x, 0, z); g.rotation.y = r; return g; });

// ---- arşiv: 5 dolap, 4 raf, 260 dosya; ortadaki dolabın dosyaları sarı
const ars = grup(sc); oda(ars, AY, '#cdb894', '#9c7048', '#d8c7a6', GU); for (let i = 0; i < 13; i++) K(ars, -8 + i * 1.24, -7.96 + i * 1.24, AY + .05, AY + .056, ARKA, ON - .04, '#7f5836'); [-1.6, .4, 2.4, 4.4].forEach(z => K(ars, -8, 8, AY + 4.28, AY + 4.62, z - .15, z + .15, '#7a5233')); K(ars, -8, 8, AY, AY + .95, ARKA, ARKA + .08, '#6b4a33');
const DX = i => -5 + i * 2.5, DZ = -3.1, RY = j => AY + .32 + j * .64, ALT = 13, RENK = ['#6f8fc4', '#a86f86', '#f0b02a', '#4f8fa0', '#8f86b8'], AD = ['HİSSE 1', 'HİSSE 2', 'ÖRNEK', 'HİSSE 3', 'HİSSE 4'];
const LV = []; RENK.forEach((c, i) => { const g = grup(ars, DX(i), AY + .05, DZ); blok(g, 2.44, .22, .95, '#6b4530', 0, 0, 0, .03); [-1.2, 1.2].forEach(x => blok(g, .1, 2.86, .95, '#6b4530', x, 0, 0, .03)); for (let j = 1; j < 5; j++) blok(g, 2.4, .07, .95, '#85593a', 0, .2 + j * .64, 0, .02); K(g, -1.2, 1.2, .1, 2.8, -.46, -.42, '#553626');
  blok(g, 2.2, .5, .1, '#151b2c', 0, 2.88, .42, .03); LV.push(pano(g, 2.1, .42, (x, w, h, d) => { x.fillStyle = d ? '#e8dcc0' : c; x.fillRect(0, 0, w, h); if (d) return yz(x, `${i + 1}. gün`, w / 2, h * .77, `800 ${h * .72}px Dm`, '#4a3525', 'center'); yz(x, AD[i], w / 2, h * .77, `800 ${h * .72}px Dm`, i === 2 ? '#1b2238' : '#fff', 'center'); }, 0, 3.13, .48, 0, 1, 200)); });
const N = 260, dosya = new T.InstancedMesh(new T.BoxGeometry(.14, .48, .6), new T.MeshStandardMaterial({ roughness: .7 }), N), etiket = new T.InstancedMesh(new T.PlaneGeometry(.09, .22), new T.MeshBasicMaterial({ color: '#fffaf0', toneMapped: false }), N); dosya.castShadow = dosya.receiveShadow = true; dosya.frustumCulled = etiket.frustumCulled = false; sc.add(dosya, etiket);
// her dosyanın iki yeri var: a güne göre (dağınık), b hisseye göre
const gozYer = n => { const d = Math.floor(n / 52); return [DX(d) - 1.03 + n % ALT * .172, RY(Math.floor(n % 52 / ALT)) + .24, DZ + .12, d]; }, sira = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i; i--) { const j = Math.floor(R() * (i + 1)); [sira[i], sira[j]] = [sira[j], sira[i]]; }
const dos = sira.map((a, n) => ({ a: gozYer(a), b: gozYer(n), c: Math.floor(n / 52), eg: (R() - .5) * .3, one: R() * .16, g: R() })), renkler = RENK.map(c => new T.Color(c)), parlak = new T.Color('#ffd257'), ARA = 2; dos.forEach((d, i) => dosya.setColorAt(i, renkler[d.c]));
// sayaç: 0 hazır · 1000+ ilk arama (onda bir saniye) · 2000 diziliyor · 3000+ ikinci arama · 4000 sonuç
const sayacG = grup(sc, 0, AY + 4.02, DZ + .75), sn = d => (d / 10).toFixed(1).replace('.', ',') + ' sn'; blok(sayacG, 5.7, 1.02, .16, '#151b2c', 0, -.51, -.06, .08);
const sayac = pano(sayacG, 5.5, .86, (x, w, h, d) => {
  x.fillStyle = d === 4000 ? '#123f52' : '#16213f'; x.fillRect(0, 0, w, h); const A = b => `900 ${h * b}px Archivo`, F = h * .74;
  if (d === 4000) { x.font = A(.5); const e = x.measureText('38 sn').width; yz(x, '38 sn', 34, h * .68, A(.5), '#8398b8'); x.strokeStyle = '#8398b8'; x.lineWidth = 7; x.beginPath(); x.moveTo(26, h * .51); x.lineTo(42 + e, h * .51); x.stroke(); return yz(x, '1,4 sn', w - 32, h * .8, A(.84), '#7fe0ff', 'right'); }
  if (d === 2000) return yz(x, 'Hisseye göre diziliyor', w / 2, h * .66, `700 ${h * .44}px Dm`, '#eef3ff', 'center');
  yz(x, 'ÖRNEK aranıyor', 34, h * .65, `700 ${h * .36}px Dm`, '#eef3ff'); yz(x, d >= 3000 ? sn(d - 3000) : d >= 1000 ? sn(d - 1000) : '0,0 sn', w - 32, F, A(.66), d >= 3000 ? '#7fe0ff' : d > 1200 ? '#ff8a9a' : '#ffd257', 'right');
}, 0, 0, .04, 0, 1, 150);
const MZ = -.9, YURU = yuruyus([[0, DX(4), MZ, PI], [.1, DX(4), MZ, PI], [.65, DX(1), MZ, PI], [.8, DX(1), MZ, PI], [1.25, DX(3), MZ, PI], [1.4, DX(3), MZ, PI], [2, DX(0), MZ, PI], [2.15, DX(0), MZ, PI], [2.75, DX(4), MZ, PI], [5, DX(4), MZ, PI], [5.7, DX(ARA) - .5, MZ, PI], [99, DX(ARA) - .5, MZ, PI]]), BUL = [[4, 0], [1, .65], [3, 1.25], [0, 2], [4, 2.75]];
// okuma masası, yeşil değil mavi abajurlu lamba, fiş dolabı, merdiven, arşiv görevlisi
{ const g = grup(ars, 6.1, AY + .05, 1.7); blok(g, 3.4, .1, 1.5, '#8d6240', 0, .95, 0, .04); [[-1.5, -.6], [1.5, -.6], [-1.5, .6], [1.5, .6]].forEach(([x, z]) => kup(g, .12, .95, .12, '#6b4530', x, .47, z)); sil(g, .16, .2, .06, '#d9a441', -1.1, 1.05, -.2); sil(g, .03, .03, .55, '#d9a441', -1.1, 1.08, -.2, 8); sil(g, .16, .34, .24, GV, -1.1, 1.56, -.2, 20); kure(g, .1, isik('#ffe0a0', 3), -1.1, 1.56, -.2).castShadow = false; [0, 1, 2].forEach(i => kup(g, .6, .1, .42, RENK[(i + 1) % 5], .7 + (i % 2) * .05, 1.1 + i * .1, .1)); kup(g, .7, .02, .5, '#fffaf0', -.2, 1.06, .3); }
{ const g = grup(ars, -6.7, AY + .05, -1.6); blok(g, 1.1, 1.7, 2.6, '#7a5233', 0, 0, 0, .05); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { kup(g, .04, .32, .42, '#9b6d47', .56, .28 + j * .39, -1 + i * .5); kure(g, .035, '#d9a441', .6, .28 + j * .39, -1 + i * .5); } }
{ const g = grup(ars, 5.6, AY + .05, -2.05); g.rotation.x = -.16; [-.32, .32].forEach(x => kup(g, .08, 2.9, .1, '#b98a52', x, 1.45, 0)); for (let i = 0; i < 7; i++) kup(g, .62, .06, .09, '#b98a52', 0, .3 + i * .4, 0); }
const memur = insan(sc, { ust: '#fffaf0', alt: '#2b3148', sac: '#3a2a22', onluk: GK }); memur.position.set(-1.7, AY + .05, -1); memur.rotation.y = -.5; memur.userData.kol.forEach(k => k.rotation.x = -1.15); const kucak = grup(memur, 0, 1.02, .42); { const k = kucak; [0, 1, 2].forEach(i => kup(k, .5, .1, .34, i % 2 ? '#f0b02a' : '#ffc64a', (i % 2) * .04, i * .11, 0)); birlestir(k); }
[-6.6, 6.6].forEach(x => { sil(ars, .02, .02, .7, '#4a3f36', x, -1.5, .2, 6); sil(ars, .18, .42, .26, GV, x, -1.74, .2, 24); kure(ars, .16, isik('#ffe0a0', 3), x, -1.72, .2).castShadow = false; });

// ---- bodrum: sunucu odası
const sun = grup(sc), mv = isik('#4d9bff', 2.2), mv2 = isik('#9fd0ff', 1.6); oda(sun, BY, '#22315c', '#33467a', '#2a3b6b', GU);
for (let i = 0; i < 14; i++) K(sun, -8 + i * 1.2, -7.97 + i * 1.2, BY + .05, BY + .056, ARKA, ON - .04, '#22315c'); for (let j = 0; j < 9; j++) K(sun, -8, 8, BY + .05, BY + .057, ARKA + j * 1.2, ARKA + .03 + j * 1.2, '#22315c');
const led = ['#7dffd0', '#6fb4ff', '#ffd27a'].map(c => isik(c, 2)), dolap = (x, z, ry = 0) => { const g = grup(sun, x, BY + .05, z); g.rotation.y = ry; blok(g, 1.42, 3.3, 1.3, '#1a2850', 0, 0, 0, .05); kup(g, .05, 3, .04, mv, -.66, 1.65, .66); kup(g, .05, 3, .04, mv, .66, 1.65, .66); for (let j = 0; j < 9; j++) { kup(g, 1.18, .26, .04, '#273a68', 0, .3 + j * .34, .66); for (let i = 0; i < 4; i++) kup(g, .07, .07, .03, led[(i * 2 + j + Math.round(x)) % 3 < 0 ? 0 : (i * 2 + j + Math.abs(Math.round(x))) % 3], -.46 + i * .15, .3 + j * .34, .69); kup(g, .34, .07, .03, '#7f97cc', .34, .3 + j * .34, .69); } };
[-6.9, -5.3, -3.7, -2.1, -.5, 1.1, 2.7, 4.3, 5.9].forEach(x => dolap(x, -1.9)); [.1, 1.8].forEach(z => dolap(-7.2, z, PI / 2));
// kablo tavası ve ışık şeridi, döşemedeki soğuk hava ızgaraları
K(sun, -8, 8, BY + 3.72, BY + 3.78, -2.3, -1.5, '#6d7fae'); [-2.32, -1.48].forEach(z => K(sun, -8, 8, BY + 3.72, BY + 3.9, z - .03, z + .03, '#8fa3d6')); [0, 1, 2, 3].forEach(i => K(sun, -8, 8, BY + 3.79, BY + 3.88, -2.2 + i * .18, -2.1 + i * .18, ['#4d9bff', '#e8edf8', '#f2b01e', '#4d9bff'][i])); [.2, 2.8].forEach(z => K(sun, -7.6, 7.6, BY + 3.98, BY + 4.03, z - .06, z + .06, mv2)); for (let i = 0; i < 6; i++) { for (let k = 0; k < 5; k++) K(sun, -4.9 + i * 1.9, -3.8 + i * 1.9, BY + .057, BY + .064, -.5 + k * .2, -.4 + k * .2, mv); }
// masa, ekran, çalışan; duvardaki iki ekranda koddan iki kesit
const RK = { perde2: GK, koltuk: '#3d6fd6', koltuk2: '#f1f4fb', sirt: '#5a88e2', zemin: '#5c6a90', zemin2: '#46537a', giysi: ['#f0b23c', '#c96f8d', '#7a5aa8', '#e8edf8'] };
{ blok(sun, 3.9, .1, 1.5, '#dfe6f3', 2, BY + .72, 3.6, .04); [.3, 3.7].forEach(x => blok(sun, .12, .7, 1.3, '#8fa3d6', x, BY + .04, 3.6, .03)); }
const eg = grup(sun, 2.7, BY + .82, 3.6), im = new Image(); blok(eg, .7, .05, .4, '#2b3148'); sil(eg, .06, .06, .2, '#2b3148'); const mon = grup(eg, 0, .67, 0); blok(mon, 2.2, 1.26, .1, '#151b2c', 0, -.63, 0, .05); const cer = K(mon, -1.19, 1.19, -.71, .71, -.07, -.02, new T.MeshBasicMaterial({ color: SA, toneMapped: false, fog: false })); cer.visible = false;
const ekr = pano(mon, 2.08, 1.17, (x, w, h, d) => { x.fillStyle = '#101a2e'; x.fillRect(0, 0, w, h); if (d) x.drawImage(im, 0, 0, w, h); const q = x.createLinearGradient(0, h * .6, 0, h); q.addColorStop(0, '#0b132800'); q.addColorStop(1, '#0b1328f2'); x.fillStyle = q; x.fillRect(0, h * .6, w, h * .4); yz(x, 'Teknik film, 7 sn', w / 2, h * .92, `800 ${h * .115}px Dm`, '#fff6e4', 'center'); }, 0, 0, .06, 0, 1, 380); im.onload = () => ekr.ciz(1); im.src = '../img/borsa-teknik-afis.webp?v=1';
const uzman = insan(sc, { ust: '#e8edf8', sac: '#2b2020', alt: '#2b3148' }); uzman.position.set(.7, BY + .05, 2.5); uzman.rotation.y = .7;
const KG = S.dar ? 1.9 : 2.3, KX = [0, 1, 2, 3, 4].map(i => (S.dar ? 1.75 : 2.2) + (i < 3 ? i - 1 : i - 3.5) * KG), KU = [0, 1, 2, 3, 4].map(i => BY + (i < 3 ? 4.16 : 2.94));
const kodAd = [...document.querySelectorAll('#bodrum details summary b')].map(e => e.textContent), kod = kodAd.map((s, i) => { const o = grup(sun, 0, 0, .5); [-.7, .7].forEach(x => kup(o, .04, .3, .04, '#8fa3d6', x, .1, 0)); blok(o, KG - .16, 1.1, .12, '#0f1830', 0, -1.1, 0, .06); pano(o, KG - .28, .98, (x, w, h) => { x.fillStyle = '#12204a'; x.fillRect(0, 0, w, h); yz(x, String(i + 1), 20, 60, '900 52px Archivo', '#7db7ff'); const l = s.split(' '); let b = '', m = 0; const f = `700 ${S.dar ? 29 : 35}px Dm`, yaz = () => yz(x, b, 20, (S.dar ? 97 : 102) + m++ * (S.dar ? 32 : 38), f, '#f1f4fb'); x.font = f; l.forEach(q => { const d = b ? b + ' ' + q : q; if (x.measureText(d).width > w - 34) { yaz(); b = q; } else b = d; }); yaz(); }, 0, -.55, .08, 0, 1, 215); return o; });

// ---- çatı, sinema, asansör
const cati = grup(sc); blok(cati, 17, .32, 11.7, AC, 0, DUV, -.15, .1); blok(cati, 16.6, .13, 11.3, '#cdd6e8', 0, DUV + .31, -.15, .1);
const salon = sinema(sc, CT, RK, '../img/borsa-afis.webp?v=1', (p, x, y, z, i) => { sil(p, .15, .11, .24, i % 2 ? '#f1f4fb' : '#3d6fd6', x, y, z, 14); for (let k = 0; k < 5; k++) kure(p, .07, '#ffe9b0', x + Math.cos(k * 1.3) * .08, y + .27 + (k % 2) * .03, z + Math.sin(k * 1.3) * .08); });
const yer = grup(sc), kabin = asansor(yer, CT + 3.7, { alt: BY, renk: '#a9bfea', renk2: '#12305f', isik: '#8dbcff', kabin: '#dbe6fb', yer: [AY, -.05, DUV + .14], lamba: [-8, -3.2, 2.2, 7.4] });
const KAT = [[CT + .02, CT + 4.9], [.06, DUV - .2], [AY + .08, -1.2], [BY + .08, AY - .95]], cizgi = KAT.map(([c, d], j) => { const g = grup(yer), m = new T.MeshBasicMaterial({ color: SA, toneMapped: false, fog: false }), a = -8.2, b = j > 1 ? 11.2 : 8.2, z = j > 1 ? 6.12 : 5.95, e = .14; [[b - a, e, (a + b) / 2, c], [b - a, e, (a + b) / 2, d], [e, d - c, a, (c + d) / 2], [e, d - c, b, (c + d) / 2]].forEach(([w, h, x, y]) => kup(g, w, h, .06, m, x, y, z).castShadow = false); g.visible = false; return g; });
// kapıya gelenler: soldan ve sağdan meydanı geçip basamaklardan girerler
const Y0 = (x, z) => z < 7.4 && z > 5.9 && Math.abs(x) < 3 ? .46 : z <= 5.9 ? 0 : z < 8 ? .3 : z < 8.6 ? .15 : .02;
const gidenG = grup(sc), TUR = 17, giden = [[-30, 10.75, 0, '#7a5aa8', '#3a2a22', 0], [-27, 11, 3.4, '#3f78b5', '#7a4a2c', 1], [30, 10.8, 8, '#f0b23c', '#1f1a1a', 0], [28, 11.05, 12.4, '#c96f8d', '#4b2f22', 1]].map(([x, z, f, c, s, u]) => { const g = insan(gidenG, { ust: c, sac: s, uzun: u }), k = Math.sign(x); g.userData.f = f; g.userData.yol = yuruyus([[0, x, z], [9.5, k * 3.4, z], [11, k * .5, 8.9], [13.4, 0, 4.2], [14.4, k * 2.6, 2.6], [99, k * 2.6, 2.6]]); return g; });
const bekleyen = [[-5, 8.8, 2.2, { ust: '#e8edf8', sac: '#4b2f22' }], [-4.1, 9.3, -2, { ust: '#c96f8d', sac: '#2b2020', uzun: 1 }]].map(([x, z, r, o]) => { const g = insan(teras, o); g.position.set(x, .02, z); g.rotation.y = r; return g; });

// ---- aboneler kapıdan girer, turnikeden geçer; kapının dışında sıradaki bina
const SX4 = [-1.4, -2.6, -3.7, -4.8], abone = [['#5a88e2', '#3a2a22', 0], ['#c96f8d', '#7a4a2c', 1], ['#f0b23c', '#1f1a1a', 0], ['#7a5aa8', '#4b2f22', 1]].map(([c, r, u], i) => { const g = insan(sc, { ust: c, sac: r, uzun: u }), z = i % 2 ? 2.275 : .525, h = i * .5; g.userData.yol = yuruyus([[0, -17 - i * 1.5, 1.4], [1.1 + h, -9.6, 1.4], [1.5 + h, -8.2, 1.4], [2 + h, -6.9, z], [2.5 + h, -5.2, z], [3.2 + h, SX4[i], .6, PI], [99, SX4[i], .6, PI]]); g.userData.g = 2.1 + h; return g; });
const kapiDis = grup(sc); leyla(kapiDis, 0, 0, 1.05, rastgele(4)); kapiDis.position.set(-23.2, 0, -5.4); kapiDis.rotation.y = 1.16; birlestir(kapiDis);
{ const y = new T.Mesh(new T.PlaneGeometry(13, 2.6).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: '#b9c6e2', roughness: .9 })); y.position.set(-14.6, .02, 1.4); y.receiveShadow = true; sc.add(y); kapiDis.userData.yol = y; }

// ---- film
const perde = filmPerdesi(S, { gec: true }), HIK = '../film/borsa.html?izle', TEK = '../film/neyle.html?bolum=borsa';
const yerde = (x, y, z, w, h) => () => { const a = new T.Vector3(x - w / 2, y + h / 2, z).project(S.cam), b = new T.Vector3(x + w / 2, y - h / 2, z).project(S.cam), k = document.querySelector('.sahne-kap').getBoundingClientRect(); return { x: k.left + (a.x + 1) / 2 * k.width, y: k.top + (1 - a.y) / 2 * k.height, w: (b.x - a.x) / 2 * k.width, h: (a.y - b.y) / 2 * k.height }; };
const hedef = (x, y, z, w, h) => () => { const k = document.querySelector('.sahne-kap').getBoundingClientRect(), f = 32, t = Math.tan(f * PI / 360); if (innerWidth / innerHeight < 1.15) return { p: [x, y, z + w / 2 / (t * k.width / k.height)], l: [x, y, z], f }; const b = Math.min(.94 * innerWidth, (innerHeight - 104) * 16 / 9) * 9 / 16; return { p: [x, y, z + h / 2 / t * k.height / b], l: [x, y, z], f, oy: k.height / 2 - innerHeight / 2 - 14 }; };
const E1 = [0, CT + EKRAN.y, EKRAN.z, EKRAN.w, EKRAN.h], E2 = [2.7, BY + 1.49, 3.67, 2.08, 1.17], filmAc = () => perde.ac(HIK, 'Borsa Panel filmi', yerde(...E1), hedef(...E1)), teknikAc = () => perde.ac(TEK, 'Borsa Panel neyle yapıldı?', yerde(...E2), hedef(...E2));
document.addEventListener('click', e => { const a = e.target.closest('[data-film]'); if (!a || e.ctrlKey || e.metaKey) return; e.preventDefault(); if (oku.acik) oku.kapat(); a.dataset.film === 'teknik' ? teknikAc() : filmAc(); });

// ---- ışık: akşam güneşi, gök, dört gezici lamba, kapının önü
const gunes = new T.DirectionalLight('#ff9d78', 1); gunes.castShadow = true; gunes.shadow.mapSize.setScalar(S.dar ? 1024 : 2048); Object.assign(gunes.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 130 }); gunes.shadow.normalBias = .05; gunes.shadow.radius = 3; sc.add(gunes, gunes.target);
const gok = new T.HemisphereLight('#7583d8', '#3a2f4a', .9), onI = new T.PointLight('#ffc07a', 0, 18, 1.4); onI.position.set(0, 4, 9.6); sc.add(gok, onI); const lam = [0, 1, 2, 3].map(() => { const l = new T.PointLight('#ffc98a', 20, 15, 1.4); sc.add(l); return l; });
[ic, ars, cati].forEach(g => birlestir(g)); birlestir(sun, [eg, ...kod]); kod.forEach(g => birlestir(g)); birlestir(teras, bekleyen); ozel(cephe); ozel(sagD); const onSol = solan(mah.on), terasSol = solan(teras); { const o = ekle(new T.PlaneGeometry(130, 40), new T.MeshBasicMaterial({ color: '#101a33', toneMapped: false, fog: false }), mah.on, 0, -21, 17.4); o.castShadow = o.receiveShadow = false; }   // yolun altı: sokak inerken bodrum önünden görünmesin
[...gise.map(g => g.m), ...gelen, ...abone, ...giden, memur, uzman].forEach(g => { const u = g.userData, o = [...u.bac, ...u.kol, u.bas]; birlestir(u.ic, o); o.forEach(p => birlestir(p)); }); const gidenSol = solan(gidenG);

const dk = (b, w, h, d, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d)); o.visible = false; o.position.set(x, y, z); o.updateMatrixWorld(); sc.add(o); return { b, kutu: o, k: 0 }; };
const dPerde = { ...dk([1], EKRAN.w, EKRAN.h, .3, ...E1.slice(0, 3)), tik: filmAc }, dTek = { ...dk([5], 2.3, 1.4, .3, ...E2.slice(0, 3)), tik: teknikAc }, LEY = 'leyla-pektas.html', dKapi = { ...dk([3], .8, 3.2, 3.2, -8.3, 1.6, 1.4), tik: () => location.href = LEY };
const dGise = gise.map(g => dk([2], 2.5, 3.6, 2.6, g.x, 1.8, -3.4)), dDolap = AD.map((_, i) => dk([4], 2.4, 3.4, 1.2, DX(i), AY + 1.7, DZ)), dSayac = dk([4], 5.7, 1, .3, 0, AY + 4.02, DZ + .75), dKod = kod.map((_, i) => ({ ...dk([5], KG - .16, 1.1, .3, KX[i], KU[i] - .55, .5), tik: () => oku.ac(i) }));
const m4 = new T.Matrix4(), po = new T.Vector3(), qu = new T.Quaternion(), eu = new T.Euler(), bir = new T.Vector3(1, 1, 1), kf = new T.Color(); let dosyaSon = '';
const KY = [0, CT, 0, 0, AY, BY], FA = new T.Color('#101a33'), renk3 = (g, h, z) => ({ g: new T.Color(g), h: new T.Color(h), z: new T.Color(z) }), AK = renk3('#ff9d78', '#7583d8', '#3a2f4a'), IC = renk3('#ffe0c0', '#a9b8ee', '#4a4660'), SI = new T.Color('#ffc98a'), BE = new T.Color('#fff0dc'), MA = new T.Color('#5f9dff');
// her durağın dört lambası [x, y, z, güç, renk]; kesitte her kata biri düşer
const LK = [[0, CT + 3.2, 1.5, 24, SI], [0, 3.2, 1.6, 26, BE], [0, AY + 3.4, 1.8, 44, SI], [0, BY + 3.4, 1.6, 60, MA]], L0 = [[-4.5, 3.4, 0, 34, BE], [4, 3.4, 0, 34, BE], [0, 3.6, 4, 20, BE], [0, AY + 3.4, 1.8, 0, SI]], LAM = [L0, [[-4, CT + 3.6, 1, 13, SI], [4, CT + 3.6, 0, 13, SI], [0, CT + 3.4, 3.5, 8, SI], [0, 3.6, 1.6, 0, BE]], L0, L0, [[-4, AY + 3.6, .5, 26, SI], [4, AY + 3.6, .5, 26, SI], [0, AY + 3.4, 4, 14, SI], [0, 3.6, 1.6, 0, BE]], [[-4.5, BY + 3.4, 0, 34, MA], [4, BY + 3.4, -1, 34, MA], [2.2, BY + 3.2, 4.6, 14, BE], [0, AY + 3.4, 1.8, 0, SI]]];
function kare({ t, b, s, cik, kal, i, hi, y, cam, yak }) {
  const L = hi > i ? i : -1, ilk = i === 0, in_ = L === 0 ? gec(y, .2, .46) : ilk ? 0 : 1, u = L === 0 ? gec(y, .3, .43) : +!ilk, k = L === 0 ? 1 - ara(y, .15, .4) : +ilk, an = (n, son) => b !== n ? 0 : cik === null ? s : mix(Math.min(s, son), 0, gec(cik, 0, .6));
  aksam.position.copy(cam.position); alt.g.visible = ars.visible = sun.visible = memur.visible = uzman.visible = dosya.visible = etiket.visible = !(ilk && y < .13);   /* yol dururken altı görünmesin */ on.g.visible = ilk || L === 0; on.kare(t); arka.kare(t); onSol(k); terasSol(k); gidenSol(k); kanat.forEach(o => { o.scale.x = Math.max(.01, 1 - u); o.visible = u < .99; }); sagD.position.z = -5.8 * u; sagD.scale.z = Math.max(.01, 1 - u); sagD.visible = u < .99;
  { const v = L === 0 ? ara(y, 0, .2) : +!ilk; mah.taksi.position.x = 14.2 - 56 * v ** 1.7; mah.taksi.visible = v < 1; }
  giden.forEach(g => { const q = (t + g.userData.f) % TUR, h = g.userData.yol(q); yurut(g, h); const icte = h.z <= 5.9; g.position.y = Y0(h.x, h.z) + (icte ? 15 * (1 - k) ** 1.6 : 0); g.scale.setScalar(Math.max(.001, (1 - ara(q, 14, 14.4)) * (icte ? ara(k, .6, 1) : 1))); g.visible = q < 14.4 && k > .01; });
  yer.visible = in_ > 0; kabin.g.position.y = -26 * (1 - in_); kabin.koy(mix(KY[i], KY[hi], L === 0 ? gec(y, .4, .78) : yum(y)));
  salon.kare(t, an(1, 1.5), dPerde.k, b === 1 ? yak : 0); cer.visible = dTek.k > .03; mon.scale.setScalar(1 + dTek.k * .07);
  olaylar({ t, b, s, cik, kal, i, hi, y, L });
  gise.forEach((g, n) => { g.m.userData.bas.rotation.y = Math.sin(t * .9 + n * 2) * .25; g.m.userData.kol[1].rotation.x = -.95 - Math.max(0, Math.sin(t * 2.4 + n * 1.7)) * .4; }); gelen.forEach((g, n) => g.userData.bas.rotation.y = Math.sin(t * .8 + n * 2) * .25); uzman.userData.kol.forEach((q, n) => q.rotation.x = -1.05 + Math.sin(t * 9 + n * 2) * .1); led.forEach((m, n) => m.emissiveIntensity = 1.7 + Math.sin(t * (4 + n * 2.3) + n) * .9);
  const ck = L === 0 ? gec(y, .6, 1) : +!ilk, sn = b === 1 ? 1 - .82 * gec(yak, 0, .7) : 1, orta = L === 0 ? (y < .5 ? gec(y, .2, .47) : 1 - gec(y, .82, 1)) : 0, gk = L === 0 ? +(y >= .5) : gec(y, .2, .8); aksam.material.color.setScalar(sn); S.r.toneMappingExposure = 1.05 * mix(.3, 1, sn); sc.fog.color.copy(FA).multiplyScalar(sn); sc.environmentIntensity = .32 * mix(.3, 1, sn);
  lam.forEach((l, j) => { const A = LAM[i][j], Z = LAM[hi][j], m = LK[j], f = n => mix(mix(A[n], Z[n], gk), m[n], orta); l.position.set(f(0), f(1), f(2)); l.intensity = f(3) * mix(.2, 1, sn); l.color.lerpColors(A[4], Z[4], gk).lerp(m[4], orta); });
  onI.intensity = 24 * k; gunes.color.lerpColors(AK.g, IC.g, ck); gunes.intensity = mix(1.05, 1.5, ck) * sn; gok.color.lerpColors(AK.h, IC.h, ck); gok.groundColor.lerpColors(AK.z, IC.z, ck); gok.intensity = mix(.9, 1.05, ck) * sn; gunes.target.position.set(0, -2, -3); gunes.position.set(18, 26, 40);
  if (cik === null && b === 1 && s >= 1.5 && !indi) { indi = true; document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: '../sahne/film-borsa.js?v=1' })); }   // yalnız dosya iner, film kurulmaz
}

let indi = false;
function olaylar({ t, b, s, cik, kal, i, hi, y, L }) {
  const once = i < 2 || L === 1, geriye = cik === null ? 1 : 1 - yum(cik);   // once: binaya ilk girişte katlar sakin
  gelen.forEach((g, n) => g.visible = i === 0 || i === 1 && y < .2);
  // gişeler: lotlar el değiştirir, en çok toplayan ve boşaltan öne çıkar
  const S1 = b === 2 ? s * geriye : 0; kutu.forEach(k => kutuYer(k, S1, k.o.position));
  const one = geri(ara(S1, 3.05, 3.55)); gise.forEach((g, n) => { const v = g.d ? one : 0, h = dGise[n].k; g.v.visible = v > .01; g.v.position.y = 3.02 + v * .1; g.v.scale.setScalar(Math.max(.001, v * (1 + h * .06))); g.l.visible = v < .6; g.l.scale.setScalar(1 + h * .07); g.m.position.y = h * Math.abs(Math.sin(t * 7)) * .14; });
  // kapı: açılır, aboneler turnikeden geçer
  const yakin = i === 3 || L === 2, S3 = b === 3 ? s : -1, ka = gec(S3, .1, 1) * geriye; kapi.forEach((o, n) => o.rotation.y = (n ? 1 : -1) * ka * 1.75 * (1 + dKapi.k * .04)); kapiDis.visible = yakin; mah.sayda2 && (mah.sayda2.visible = !yakin);
  let don = [0, 0]; abone.forEach((g, n) => { g.visible = yakin && S3 > .3 && kal > .02; const u = ara(S3, g.userData.g, g.userData.g + .45); don[n % 2] += u; if (!g.visible) return; yurut(g, g.userData.yol(s)); g.scale.setScalar(Math.max(.001, kal)); }); kol.forEach((o, n) => o.rotation.y = don[n] * PI * 2 / 3);
  // arşiv: aynı arama iki kez; arada raflar hisseye göre dizilir
  const S2 = b === 4 ? s : -1, dz = i < 3 ? 1 : i === 5 || L === 4 && b === 5 ? 1 : S2 > 0 ? ara(S2, 3.15, 4.75) * geriye : 0, bulK = b === 4 ? gec(S2, 5.6, 6.1) * kal : 0; sayacG.visible = i >= 3;
  const anahtar = [S2.toFixed(2), dz.toFixed(3), kal.toFixed(2), ...dDolap.map(o => o.k.toFixed(2))].join(); if (anahtar !== dosyaSon) { dosyaSon = anahtar; dos.forEach((d, n) => {
    const u = yum(ara(dz, d.a[3] * .09 + d.g * .2, d.a[3] * .09 + d.g * .2 + .44)), dl = u < .5 ? d.a[3] : d.b[3]; let on = d.one * (1 - u), pr = 0;
    if (d.c === ARA && S2 >= 0) { if (S2 < 3.1) BUL.forEach(([w, t0]) => { if (w === d.a[3]) pr = Math.max(pr, gec(S2, t0, t0 + .1) * (1 - gec(S2, t0 + .4, t0 + .7))); }); pr = Math.max(pr * kal, u * bulK); }
    on += pr * .3 + dDolap[dl].k * .12 * (1 + Math.sin(n * 2.1)); po.set(mix(d.a[0], d.b[0], u), mix(d.a[1], d.b[1], u) + Math.sin(u * PI) * .25, mix(d.a[2], d.b[2], u) + on + Math.sin(u * PI) * (.9 + d.g)); qu.setFromEuler(eu.set(0, Math.sin(u * PI) * 1.2 * (d.g - .5), d.eg * .35 * (1 - u))); dosya.setMatrixAt(n, m4.compose(po, qu, bir)); po.z += .306; etiket.setMatrixAt(n, m4.setPosition(po));
    dosya.setColorAt(n, kf.copy(renkler[d.c]).lerp(parlak, d.c === ARA ? pr * .8 : 0).multiplyScalar(1 + pr * .5 - (d.c !== ARA ? bulK * .35 : 0)));
  }); dosya.instanceMatrix.needsUpdate = etiket.instanceMatrix.needsUpdate = dosya.instanceColor.needsUpdate = true; }
  LV.forEach((p, n) => p.ciz(dz < .45 + n * .09 ? 1 : 0));
  const g = YURU(S2 < 0 ? 0 : s); if (cik !== null && b === 4) g.x = mix(g.x, DX(4), yum(cik)); yurut(memur, g); memur.position.y = AY + .05 + dSayac.k * Math.abs(Math.sin(t * 7)) * .12; const top = S2 < 0 ? 0 : S2 < 3.1 ? Math.min(1, S2 / 2.9) * .45 : S2 < 5 ? .45 * (1 - gec(S2, 3.1, 3.5)) : bulK; kucak.visible = top * kal > .02; kucak.scale.set(1, Math.max(.01, top * kal * 1.3), 1); if (g.hiz < .5 || top > .05) memur.userData.kol.forEach((k, n) => k.rotation.x = -1.15 + (S2 > 0 && S2 < 3 ? Math.sin(t * 16 + n * 3) * .25 : 0));
  sayac.ciz(i === 5 || L === 4 && b === 5 ? 4000 : S2 < 0 || kal < .5 ? 0 : S2 < 3 ? 1000 + Math.round(380 * Math.pow(ara(S2, .1, 2.8), 1.25)) : S2 < 3.15 ? 1380 : S2 < 5 ? 2000 : S2 < 6.45 ? 3000 + Math.round(ara(S2, 5, 6.4) * 14) : 4000); sayacG.scale.setScalar(1 + geri(ara(S2, 6.4, 6.9)) * kal * .07 + dSayac.k * .04);
  // bodrum: kesitte ekranlar alçakta ve yanda, katın içinde masanın üstünde
  kod.forEach((o, n) => { const ks = i < 2; o.position.set(KX[n], KU[n] - (ks ? .45 : 0), .5 + dKod[n].k * .35); o.scale.setScalar(1 + dKod[n].k * .06); });
}

const KS = { p: S.dar ? [13, 2.4, 50] : [11, 1.7, 40], l: [1.6, -.3, 0] };
const katlar = [[1, CT + 2.9, 5], [2, 2.3, 4.4], [4, AY + 2.1, 4.2], [5, BY + 2, 4]].map(([h, y, b], j) => ({ h, kutu: dk([], 16.6, b, .2, 0, y, 5).kutu, isik: k => cizgi[j].visible = !!k }));
const isaretler = [
  ...[['Sinemaya çık', 'Çatı: açık hava sineması', CT + 1.2, -90], ['Gişelere gir', 'Zemin: gişeler ve aboneler', 2, 0], ['Arşive in', 'Alt kat: arşiv', AY + 2.1, 90], ['Bodruma in', 'Bodrum: teknik taraf', BY + 2, 90]].map(([yazi, etiket, y, don], j) => ({ b: 'kesit', tur: 'ok', don, yazi, etiket: S.dar ? etiket.split(':')[0] : etiket, yer: [-8.4, y, 6], d: katlar[j], solda: true, tik: () => S.kataGit(katlar[j].h) })),
  { b: 1, tur: 'oynat', buyuk: true, yazi: 'Filmi izle, 42 saniye', kisa: 'Filmi izle, 42 sn', yer: E1.slice(0, 3), d: dPerde, tik: filmAc, bas: .4 },
  { b: 5, tur: 'oynat', buyuk: true, yazi: 'Teknik filmi izle, 7 saniye', kisa: '', yer: E2.slice(0, 3), d: dTek, tik: teknikAc, bas: .4 },
  { b: 3, tur: 'ok', don: 180, yazi: "Leyla Pektaş'a geç", yer: [-9.6, .5, 1.3], d: dKapi, href: LEY, bas: 1.2 },
  ...kodAd.map((q, i) => ({ b: 5, tur: 'arti', yazi: 'Kararı oku', kisa: '', solM: true, ad: 'Kararı oku: ' + q, yer: [KX[i] + KG / 2 - .28, KU[i] - (S.dar ? .14 : 1), .7], d: dKod[i], tik: () => oku.ac(i), bas: .7 + i * .16 })),
];
S.basla({
  katlar, isaretler, kare, kapiZ: 5.4,
  durak: [
    { p: S.dar ? [20, 9.6, 40] : [19.5, 8.4, 33], l: [.2, 4.6, 0], f: 37, son: 0 },
    { p: [3.6, CT + 3.2, 8.4], l: [-1.45, CT + 1.75, -4], f: 47, ara: [KS.p], arabak: [KS.l], orta: true, kes: [2.2, 2, .85], son: 1.5 },
    { p: S.dar ? [1.7, 2.7, 11.4] : [1.3, 2.5, 8.4], l: S.dar ? [.5, 1.7, -3.6] : [-.1, 1.6, -3.6], f: 55, sure: 1.05, son: 3.8 },
    { p: [2.4, 2.7, 6.2], l: [-7.6, 1.5, .6], f: 50, sure: .95, son: 4.8 },
    { p: [1.3, AY + 2.5, 6.3], l: [.25, AY + 2.3, -3], f: 49, ara: [[2.9, 1.6, 9.6], [2.9, -2.4, 9.8]], arabak: [[-3.4, .9, -1.6], [-1.2, -2.6, -2.6]], sure: 1.25, son: 7 },
    { p: [3.4, BY + 2.7, S.dar ? 12.4 : 10.2], l: [S.dar ? 1.9 : 2.6, BY + 2.05, 0], f: 37, sure: 1.1, son: 3 },
  ],
  yazi: [[], [],
    [[.1, 3, 'Lotlar kutu kutu gişe değiştiriyor.'], [3, 99, 'En çok toplayan ve boşaltan öne çıkıyor.']],
    [[.1, 99, 'Kapı abonelere açılıyor.']],
    [[.1, 3.1, 'Tek hissenin dosyaları her rafa dağılmış.'], [3.1, 5, 'Raflar hisseye göre diziliyor.'], [5, 99, 'Aynı arama artık en geç 1,4 saniye.']],
    []], bitir: true, dokun: [dPerde, dTek, dKapi, ...dGise, ...dDolap, dSayac, ...dKod],
  hava: () => kutu.filter(k => k.o.visible && k.b && ![k.a, k.b].some(v => v.distanceTo(k.o.position) < .01)).map((_, i) => 'lot' + i), hazirla: () => yenile.forEach(f => f()),
});
