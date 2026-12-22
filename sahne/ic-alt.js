// Binanın hikâye dışındaki katları: çatıda açık hava sineması, yerin altında bodrum, yanda asansör ve adanın kesiti. Dört binanın ortak parçası; her bina kendi rengini ve eşyasını verir.
// Kesit yüzü z = 4.85, odalar x -8 ile 8 arası, asansör sağda. y: katın zemini.
import { T, ara, mix, gec, geri, rastgele, std, isik, ekle, grup, blok, kup, sil, kure, yz, pano, insan, birlestir } from './ortak.js';
const PI = Math.PI, KR = '#fbf3e4', SA = '#F2A900', KOYU = '#151b2c', ON = 4.85, ARKA = -5.8, TAV = 4.6;
export const KESIT = ON + .05, BODRUM = -5.4, SU = -1.08;
const K = (p, x0, x1, y0, y1, z0, z1, c) => kup(p, x1 - x0, y1 - y0, z1 - z0, c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
const oda = (g, y, duvar, zemin) => { K(g, -8.3, 8.3, y - .7, y, ARKA - .2, ON, KR); K(g, -8, 8, y, y + .05, ARKA, ON - .04, zemin); K(g, -8.3, -8, y, y + TAV, ARKA - .2, ON, duvar); K(g, 8, 8.3, y, y + TAV, ARKA - .2, 1.6, duvar); K(g, 8, 8.3, y, y + TAV, 4.6, ON, duvar); K(g, 8, 8.3, y + 3.4, y + TAV, 1.6, 4.6, duvar); [1.6, 4.6].forEach(z => K(g, 7.9, 8.4, y, y + 3.4, z - .1, z + .1, SA)); K(g, -8, 8, y, y + TAV, ARKA - .2, ARKA, duvar); };

// ---- adanın kesiti: toprak, zemin döşemesi, iki yanda suyun kesiti. DUV: zemin katın duvar boyu, cati: çatının üstü, duvar: kesilen duvarın rengi
export const ada = (p, { DUV, cati, duvar }) => {
  const g = grup(p), R = rastgele(8), b = BODRUM, D = -16;
  [[-.75, -3.4, '#8a5f3f'], [-3.4, b - 1.4, '#74492f'], [b - 1.4, D, '#5a3826']].forEach(([u, v, r]) => { K(g, -13.2, -8.3, v, u, -9, ON - .03, r); K(g, 11.3, 13.2, v, u, -9, ON - .03, r); }); K(g, -8.3, 11.3, D, b - .7, -9, ON - .03, '#5a3826'); K(g, -8.3, 11.3, b - .7, -.75, -9, -6.05, '#74492f');
  K(g, -13.2, 13.2, -.75, -.03, -9, ON - .02, '#8fb87a'); K(g, -8.5, 11.3, -.72, -.02, ARKA - .2, ON, KR); K(g, -8.3, -8, 0, DUV, ON - .1, ON, duvar);
  for (let i = 0; i < 34; i++) { const x = i % 3 ? -8.8 - R() * 4 : 11.7 + R() * 1.1, m = ekle(new T.IcosahedronGeometry(.14 + R() * .32, 0), std(['#9d7450', '#6b4a35', '#a58a6c'][i % 3], { flatShading: true }), g, x, -1.4 - R() * 11, ON); m.scale.z = .35; }
  birlestir(g);
  const sg = new T.BufferGeometry(), v = [], c = [], r1 = new T.Color('#1d4f6b'), r2 = new T.Color('#0f2140'); [[-90, -13.15], [13.15, 90]].forEach(([a, e]) => [[a, 1], [a, 0], [e, 0], [a, 1], [e, 0], [e, 1]].forEach(([x, u]) => { v.push(x, u ? SU : -24, ON - .05); const q = u ? r1 : r2; c.push(q.r, q.g, q.b); }));
  sg.setAttribute('position', new T.Float32BufferAttribute(v, 3)); sg.setAttribute('color', new T.Float32BufferAttribute(c, 3)); const su = new T.Mesh(sg, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, side: T.DoubleSide, toneMapped: false, fog: false })); g.add(su);
  return { g, su, levha: (ad, y, p2 = g) => pano(p2, 8.2, .8, (x, w, h) => { x.fillStyle = '#1b2238'; x.fillRect(0, 0, w, h); yz(x, ad, 26, h * .73, `700 ${h * .66}px Dm`, '#fff6e4'); }, -4.1, y, ON + .03, 0, 1, 110) };
};
// ---- asansör: kuyu ve kabin; kesit açılırken yerden çıkar
export const asansor = (p, ust) => {
  const g = grup(p), alt = BODRUM, Z = ARKA + 4.6; K(g, 8.3, 11.3, alt - .7, ust, Z, Z + .2, '#33405f'); K(g, 11, 11.3, alt - .7, ust, Z, ON, KR); K(g, 8.3, 11.3, alt - .7, alt, Z, ON, KR); [8.75, 10.55].forEach(x => K(g, x, x + .12, alt, ust, .1, .22, '#8d99b5')); K(g, 8.3, 11.3, ust, ust + .4, Z, ON, SA); birlestir(g);
  const k = grup(g, 9.72, 0, 3); blok(k, 2.3, .16, 2.5, SA, 0, 0, 0, .06); blok(k, 2.3, .16, 2.5, SA, 0, 3.2, 0, .06); K(k, -1.1, 1.1, .16, 3.2, -1.2, -1.14, '#fff1c9'); [-1.08, 1.08].forEach(x => K(k, x - .05, x + .05, .16, 3.2, 1.1, 1.2, SA)); const y = insan(k, { ust: '#1b2238', sac: '#2b2020' }); y.position.y = .16; birlestir(k); const ip = kup(g, .05, 1, .05, '#c7cfdd', 9.72, 0, 3);
  return { g, koy: h => { k.position.y = h; const b = Math.max(.01, ust - h - 3.3); ip.position.y = ust - b / 2; ip.scale.y = b; } };
};

// ---- çatıda açık hava sineması. y: çatının üstü · r: { perde2, koltuk, koltuk2, sirt } · esya(p, x, y, z, i): koltuk arasındaki sehpanın üstü
// kare(t, s, k, yak): s olayın saniyesi (ampuller kısılır, film ışığı gelir), yak: filme yaklaşma (0-1), ışıklar söner
export const EKRAN = { w: 7, h: 3.9375, y: 2.95, z: -5.05 };
export const sinema = (p, y, r, afis, esya) => {
  const g = grup(p), E = EKRAN, a = y + E.y - E.h / 2, b = y + E.y + E.h / 2;
  K(g, -8.1, 8.1, y, y + .05, -5.7, 5.4, '#a9774b'); for (let i = -7; i < 8; i++) K(g, i * 1.08 - .02, i * 1.08 + .02, y + .05, y + .055, -5.7, 5.4, '#8c5f3a'); K(g, -8.2, 8.2, y, y + .75, -5.85, -5.6, KR); K(g, -8.2, -7.95, y, y + .75, -5.7, 5.4, KR); K(g, 7.95, 8.2, y, y + .75, -5.7, 1.5, KR);
  [-1, 1].forEach(k => { K(g, k * (E.w / 2 + .1) - .11, k * (E.w / 2 + .1) + .11, y, b + .25, E.z - .3, E.z - .08, KOYU); blok(g, .9, .3, 1.4, r.perde2, k * (E.w / 2 + .1), y, E.z - .1, .08); }); K(g, -E.w / 2 - .16, E.w / 2 + .16, a - .16, b + .16, E.z - .14, E.z - .03, '#0b0f14');
  const tx = new T.TextureLoader().load(afis); tx.colorSpace = T.SRGBColorSpace; const em = new T.MeshBasicMaterial({ map: tx, toneMapped: false, fog: false }), ek = ekle(new T.PlaneGeometry(E.w, E.h), em, g, 0, y + E.y, E.z); ek.castShadow = false;
  const kisi = []; [[-1.5, 0], [1.3, .5]].forEach(([z, kay], s) => { K(g, -6, 5.6, y + .05, y + .13, z - .95, z + 1.05, r.perde2); for (let i = 0; i < 5; i++) { const x = -4.6 + i * 2 + kay; blok(g, 1.25, .5, 1, r.koltuk, x, y + .13, z, .16); blok(g, 1.25, 1.05, .3, r.sirt, x, y + .35, z + .52, .12); blok(g, .9, .1, .32, r.koltuk2, x, y + 1.36, z + .52, .04); if (i < 4) { sil(g, .06, .06, .62, KOYU, x + 1, y + .1, z, 8); sil(g, .27, .27, .06, KR, x + 1, y + .72, z, 20); esya(g, x + 1, y + .78, z, i + s); }
    if ([1, 3, 5, 7].includes(i + s * 5)) { const m = insan(g, { ust: ['#e2604a', '#f0b23c', '#7a5aa8', '#3f78b5'][(i + s) % 4], sac: ['#3a2a22', '#7a4a2c', '#1f1a1a'][(i + s) % 3], uzun: i % 2 }); m.position.set(x, y + .12, z + .08); m.rotation.y = PI; m.userData.otur(); kisi.push(m); } } });
  // ampul dizileri ve makine
  const lam = isik('#ffcf87', 2.4), on = [[-7.6, 4.3], [7.6, 1]]; on.forEach(([x, z]) => sil(g, .07, .07, 4.3, '#6b5a4a', x, y, z, 8)); on.forEach(([x, z], k) => { const e = new T.QuadraticBezierCurve3(new T.Vector3((k ? 1 : -1) * (E.w / 2 + .1), b + .2, E.z - .2), new T.Vector3(x * .8, y + 3.4, (z + E.z) / 2), new T.Vector3(x, y + 4.25, z)); ekle(new T.TubeGeometry(e, 20, .02, 5), std('#4a3f36'), g); e.getPoints(8).slice(1).forEach(q => { const o = kure(g, .13, lam, q.x, q.y - .14, q.z); o.castShadow = false; }); });
  const MX = -6.4, MZ = 3; [0, 2.1, 4.2].forEach(w => { const o = sil(g, .035, .035, 1.75, KOYU, MX + Math.cos(w) * .22, y, MZ + Math.sin(w) * .22, 6); o.rotation.set(-Math.sin(w) * .2, 0, Math.cos(w) * .2); }); const mk = grup(g, MX, y + 1.7, MZ); mk.rotation.y = -.55; blok(mk, .6, .45, .85, KOYU); sil(mk, .13, .13, .2, '#8d99b5', 0, .22, -.5, 16).rotation.x = PI / 2;
  const A = [MX + .25, y + 1.95, MZ - .45], w = E.w / 2, z = E.z + .05, hg = new T.BufferGeometry(); hg.setAttribute('position', new T.Float32BufferAttribute([...A, -w, a, z, w, a, z, ...A, w, a, z, w, b, z, ...A, w, b, z, -w, b, z, ...A, -w, b, z, -w, a, z], 3)); const hm = new T.MeshBasicMaterial({ color: '#dfe8ff', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, fog: false }), huz = new T.Mesh(hg, hm); g.add(huz);
  kisi.forEach(m => { const u = m.userData; birlestir(u.ic, [u.bas]); birlestir(u.bas); }); birlestir(g, [ek, ...kisi, huz]);
  return { g, isik: 1, kare(t, s, k = 0, yak = 0) { const ya = gec(s, .5, 1.5); this.isik = (1 - gec(s, .1, 1.2) * .4) * (1 - yak * .9); em.color.setScalar(.3 + ya * (.62 + k * .08)); hm.opacity = ya * .045 * (1 - yak); lam.emissiveIntensity = 2.4 * this.isik; kisi.forEach((m, i) => m.userData.bas.rotation.y = Math.sin(t * .5 + i * 2.3) * .3 * (1 - ya * .7)); } };
};

// ---- bodrum: teknik taraf. sorular: askıdaki fişlerin yazısı (sayfadaki gerçek yazıdan okunur)
export const bodrum = (p, r, sorular, esya) => {
  const g = grup(p), y = BODRUM, R = rastgele(3); oda(g, y, r.duvar3, r.zemin3);
  { const n = 24 * 11, im = new T.InstancedMesh(new T.BoxGeometry(.6, .32, .08), new T.MeshStandardMaterial({ roughness: .9 }), n), o = new T.Object3D(), c = new T.Color(); let i = 0; for (let j = 0; j < 11; j++) for (let k = 0; k < 24; k++) { o.position.set(-7.7 + k * .665 + (j % 2) * .3, y + .28 + j * .4, ARKA + .04); o.scale.setScalar(R() < .72 && o.position.x < 7.7 ? 1 : .001); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i++, c.set(r.tugla[Math.floor(R() * 3)])); } im.receiveShadow = true; im.frustumCulled = false; g.add(im); }
  // sunucu dolapları
  const led = [0, 1, 2].map(i => isik(['#6ff0b4', '#6ff0b4', '#ffc64a'][i], 0)); [-4.3, -2.65].forEach((x, d) => { K(g, x - .75, x + .75, y + .05, y + 3.9, ARKA + .3, ARKA + 1.7, '#1a2436'); for (let j = 0; j < 9; j++) { K(g, x - .64, x + .64, y + .3 + j * .39, y + .6 + j * .39, ARKA + 1.7, ARKA + 1.75, '#2b3a58'); for (let i = 0; i < 3; i++) kure(g, .055, led[(i + j + d) % 3], x - .46 + i * .2, y + .45 + j * .39, ARKA + 1.78).castShadow = false; K(g, x + .15, x + .52, y + .41 + j * .39, y + .49 + j * .39, ARKA + 1.75, ARKA + 1.77, '#6f82ab'); } });
  // masa, ekran, çalışan
  blok(g, 3.7, 1.05, 1.3, '#7a5233', 1.3, y + .05, 3.9, .07); blok(g, 4, .12, 1.55, '#a9774b', 1.3, y + 1.1, 3.9, .05); const eg = grup(g, 2, y + 1.22, 3.9); sil(eg, .06, .06, .12, '#2b3148'); blok(eg, .7, .05, .4, '#2b3148'); blok(eg, 1.9, 1.1, .1, KOYU, 0, .08, 0, .05); const ekr = pano(eg, 1.76, .96, (x, w, h) => { x.fillStyle = '#101a2e'; x.fillRect(0, 0, w, h); for (let j = 0; j < 9; j++) { x.fillStyle = ['#6ff0b4', '#7ea2ef', '#ffc64a', '#9db0d0'][j % 4]; x.fillRect(24 + (j % 3) * 26, 24 + j * 21, 70 + (j * 53) % 190, 10); } }, 0, .63, .06, 0, 1);
  const us = insan(g, { ust: r.koltuk, sac: '#2b2020' }); us.position.set(.2, y + .05, 2.7); us.rotation.y = .7; esya(g, y);
  // askıdaki fişler: üstte dört, altta kalanlar
  const n = sorular.length, ust = Math.ceil(n / 2), tel = [], fis = sorular.map((s, i) => { const a = i < ust ? 0 : 1, c = a ? n - ust : ust, k = a ? i - ust : i, X = 1.5 + (k - (c - 1) / 2) * 1.76, Y = y + (a ? 2.84 : 4.48), o = grup(g, X, Y, a ? -.4 : -1.1); K(o, -.07, .07, -.12, .12, -.05, .07, r.koltuk);
    pano(o, 1.66, 1.52, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = r.koltuk; x.fillRect(0, 0, w, 12); yz(x, String(i + 1), 24, 96, '900 72px Archivo', r.koltuk); const l = s.split(' '); let b = '', m = 0; x.font = '700 41px Dm'; const yaz = () => { yz(x, b, 24, 150 + m++ * 46, '700 41px Dm', '#1b2238'); }; l.forEach(q => { const d = b ? b + ' ' + q : q; if (x.measureText(d).width > w - 40) { yaz(); b = q; } else b = d; }); yaz(); }, 0, -.82, .03, 0, 1, 230); return o; });
  [[ust, 4.5, -1.1], [n - ust, 2.86, -.4]].forEach(([c, h, z]) => c > 0 && tel.push(K(g, 1.5 - c * .88 - .4, 1.5 + c * .88 + .4, y + h, y + h + .03, z - .015, z + .015, '#c7cfdd')));
  { const u = us.userData; birlestir(u.ic, [...u.kol]); u.kol.forEach(q => birlestir(q)); } birlestir(g, [us, ekr, eg, ...fis]);
  return { g, fis, ekran: { x: 2, y: y + 1.85, z: 3.97, w: 1.76, h: .96 }, isik: 1, kare(t, s, k = []) { const ti = ara(s, 0, .7); this.isik = ti <= 0 ? .3 : ti < 1 ? .3 + .7 * (Math.sin(ti * 38) > 0 ? ti : ti * .3) : 1; led.forEach((m, i) => m.emissiveIntensity = s < .5 + i * .25 ? .1 : 1.6 + Math.sin(t * (5 + i * 2.3) + i) * 1.1); us.userData.kol.forEach((q, i) => q.rotation.x = -1.05 + Math.sin(t * 9 + i * 2) * .1);
    fis.forEach((o, i) => { const a = .7 + i * .26, u = geri(ara(s, a, a + .5)), h = k[i] || 0; o.scale.setScalar(Math.max(.001, u * (1 + h * .12))); o.rotation.z = Math.sin(t * 1.3 + i) * .025 + Math.sin(Math.max(0, s - a) * 7) * .22 * Math.exp(-Math.max(0, s - a) * 2) * (s > a ? 1 : 0); o.rotation.x = -h * .12; }); } };
};
