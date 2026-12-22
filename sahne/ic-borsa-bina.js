// Borsa Panel'in dışı: mahalledeki yarım binanın büyüğü. is/borsa.html'de içine girilir, Sophram sayfasının sonunda sıradaki bina olarak görünür.
import { T, ara, gec, mix, rastgele, std, isik, ekle, grup, sekil, blok, kup, sil, kure, yz, pano, insan, birlestir } from './ortak.js';
const PI = Math.PI, AC = '#f1f4fb', GV = '#3565c4', TU = '#d99a24', TA = '#a9774b';
// ön cephe z = 6, kapı x = 0, içerinin zemini y = 0, toprak y = -.8, su y = -1.9
export const borsaBina = p => {
  const g = grup(p), ada = grup(g), kabuk = grup(g), cati = grup(g), insaat = grup(g), R = rastgele(7), cam = isik('#ffd9a0', 1), pn = isik('#cfe4ff', .75);
  blok(ada, 44, 1.5, 47, '#c9a877', -1, -2.4, -2.5, 9); blok(ada, 42, .5, 45, '#dcc39a', -1, -1.3, -2.5, 8.4);
  blok(ada, 25, .4, 30, '#cdd5e6', 0, -.8, -4.4, .5); blok(ada, 23.4, .3, 28, '#dfe5f1', 0, -.4, -4.6, .4); blok(ada, 22, .12, 26.4, AC, 0, -.12, -4.8, .3); blok(ada, 5, .06, 7, '#d8c08f', 0, -.8, 13.8, .2);
  // gövde: sol taraf bitmiş, sağ taraf tuğla (iskele sökülürken sıvanır)
  blok(kabuk, 6.4, 5.8, .4, GV, -5.1 - 1.7, 0, 5.8, .05); blok(kabuk, 2.3, 5.8, .4, GV, -2.45, 0, 5.8, .05); blok(kabuk, 2.6, 2.1, .4, GV, 0, 3.7, 5.8, .05); blok(kabuk, 2.1, 5.8, .4, GV, 2.35, 0, 5.8, .05); blok(kabuk, .4, 5.8, 24, GV, 10, 0, -6, .05);
  kup(kabuk, 3.9, 3.4, .1, AC, -6.6, 2.7, 6.02); kup(kabuk, 3.5, 3, .14, pn, -6.6, 2.7, 6.04); [-1, 1].forEach(k => kup(kabuk, .08, 3, .2, AC, -6.6 + k * .6, 2.7, 6.04)); [-1, 1].forEach(k => blok(kabuk, .22, 3.8, .6, AC, k * 1.4, 0, 5.9, .04)); blok(kabuk, 3.02, .26, .6, AC, 0, 3.7, 5.9, .04);
  { const im = new T.InstancedMesh(new T.BoxGeometry(.78, .4, .36), new T.MeshStandardMaterial({ roughness: .85 }), 8 * 13), o = new T.Object3D(), c = new T.Color(); let n = 0; for (let j = 0; j < 13; j++) for (let i = 0; i < 8; i++) { o.position.set(3.82 + i * .82 + (j % 2) * .16, .24 + j * .44, 5.8); o.scale.setScalar(j > 9 && i > 12 - j + 3 ? .001 : 1); o.updateMatrix(); im.setMatrixAt(n, o.matrix); im.setColorAt(n++, c.set((i + j) % 2 ? '#d9694a' : '#c85c3f')); } im.castShadow = im.receiveShadow = true; im.frustumCulled = false; kabuk.add(im); }
  const siva = grup(kabuk, 6.7, 0, 5.84); blok(siva, 6.6, 5.8, .44, GV, 0, 0, 0, .05); kup(siva, 3.9, 3.4, .1, AC, 0, 2.7, .24); kup(siva, 3.5, 3, .14, pn, 0, 2.7, .26); [-1, 1].forEach(k => kup(siva, .08, 3, .2, AC, k * .6, 2.7, .26));
  [-9.6, -3.9, 3.9, 9.6].forEach(x => { blok(kabuk, 1.3, .3, 1.3, AC, x, 0, 7.5, .06); sil(kabuk, .44, .54, 5.1, AC, x, .3, 7.5, 24); blok(kabuk, 1.3, .4, 1.3, AC, x, 5.4, 7.5, .06); });
  // kapı kanatları
  const kapi = [-1, 1].map(k => { const o = grup(kabuk, k * 1.28, .02, 5.9); blok(o, 1.26, 3.6, .12, '#27488f', -k * .64, 0, 0, .04); kup(o, .8, 2.3, .16, cam, -k * .64, 2.1, 0); kure(o, .09, '#F2A900', -k * 1.08, 1.6, .14); return o; });
  // çatı kuşağı, tabela, mumlar
  blok(cati, 22.6, 1.8, 26.6, AC, 0, 5.8, -4.6, .3); pano(cati, 15, 1.35, (x, w, h) => { x.fillStyle = AC; x.fillRect(0, 0, w, h); yz(x, 'BORSA PANEL', w / 2, h * .78, `900 ${h * .76}px Archivo`, '#1f3f8a', 'center'); }, 0, 6.7, 8.74, 0, .8, 80);
  const ye = isik('#3fc896', .35), ki = isik('#ee6a78', .35); [[2.6, 0], [3.6, 0], [2.7, 1], [4.4, 0], [3.4, 1], [3.9, 0], [4.8, 0]].forEach(([h, k], i) => { const x = -8 + i * 2.5; if (i > 4) { [-.3, .3].forEach(a => sil(insaat, .07, .07, 1.8, '#b5623a', x + a, 7.6, 1, 6)); return; } const m = k ? ki : ye; blok(cati, 1.4, h, 1.4, m, x, 8.1, 1, .16); sil(cati, .12, .12, h + 1.4, m, x, 7.4, 1, 8); });
  // yan duvarda dev ekran (örnek çizgiler)
  { kup(kabuk, .3, 5, 9, '#0c1120', 10.35, 3, -1); pano(kabuk, 8.6, 4.6, (x, w, h) => { x.fillStyle = '#111728'; x.fillRect(0, 0, w, h); x.strokeStyle = '#26304a'; x.lineWidth = 2; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, h * i / 5); x.lineTo(w, h * i / 5); x.stroke(); } [['#38bdf8', .42, 0], ['#34d399', .6, 2.1], ['#f59e0b', .72, 4.2]].forEach(([c, o, f]) => { x.strokeStyle = c; x.lineWidth = 8; x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, v = o + Math.sin(u * 5 + f) * .12 + Math.sin(u * 17 + f * 3) * .045 - u * (c === '#34d399' ? .28 : .04); i ? x.lineTo(u * w, v * h) : x.moveTo(0, v * h); } x.stroke(); }); }, 10.54, 3, -1, PI / 2, .7, 90); }
  // vinç
  { const v = grup(insaat, -15.2, -.8, -6); blok(v, 4, 1, 4, '#9a8f86', 0, 0, 0, .2); [[-.9, -.9], [.9, -.9], [-.9, .9], [.9, .9]].forEach(([x, z]) => kup(v, .26, 21, .26, TU, x, 11, z)); for (let i = 0; i < 10; i++) [[0, .9, 0], [.9, 0, PI / 2]].forEach(([x, z, a]) => { const o = kup(v, 2.5, .14, .14, TU, x, 2.4 + i * 2, z); o.rotation.set(0, a, i % 2 ? .72 : -.72, 'YXZ'); }); blok(v, 3, 2.4, 3, TU, 0, 21, 0, .2);
    const k = grup(v, 0, 23.4, 0); k.rotation.y = -.5; kup(k, 19, .4, .4, TU, 7, 0, 0); kup(k, 16, .26, .26, TU, 6, 1.5, 0); for (let i = 0; i < 12; i++) { const o = kup(k, .16, 1.9, .16, TU, -1.4 + i * 1.3, .75, 0); o.rotation.z = i % 2 ? .6 : -.6; } blok(k, 2.4, 2, 1.8, '#6f6764', -3.4, -.9, 0, .2); kup(k, .08, 7, .08, '#1c2030', 13.5, -3.5, 0); blok(k, 1.4, 3.4, 1.4, ye, 13.5, -10.6, 0, .16); sil(k, .12, .12, 4.6, ye, 13.5, -11.2, 0, 8); }
  // kazı çukuru, toprak yığını, dubalar
  { const c = ekle(new T.ShapeGeometry(sekil(8, 6, 1.4)).rotateX(-PI / 2), std('#6b3f25'), insaat, -16, -.77, 8); c.castShadow = false; [[-17.4, 3.4, 2.3], [-14.6, 3, 1.5]].forEach(([x, z, h]) => ekle(new T.ConeGeometry(h * 1.05, h, 7), std('#a8683a', { flatShading: true }), insaat, x, -.8 + h / 2, z)); [[-11.6, 12.4], [-6.4, 15], [5.4, 13.4]].forEach(([x, z]) => { blok(insaat, 1, .1, 1, '#e2604a', x, -.8, z, .1); sil(insaat, .08, .36, 1.1, '#e2604a', x, -.75, z, 14); sil(insaat, .19, .26, .26, '#fff6e6', x, -.38, z, 14); }); }
  // iskele: her parça ayrı sökülür. [mesh, sıra 0-1]
  const iskele = [], par = (m, s) => { m.userData.y = m.position.y; m.userData.x = m.position.x; iskele.push([m, s]); return m; };
  const isk = grup(g); [3.6, 6.7, 9.8].forEach((x, i) => [8.7, 10.3].forEach((z, j) => par(sil(isk, .1, .1, 7, TU, x, -.4, z, 8), .62 + (2 - i) * .1 + j * .05))); [1.7, 4].forEach((y, k) => { [0, 1, 2, 3].forEach(i => par(kup(isk, 1.62, .14, 1.9, TA, 4.4 + i * 1.62, y, 9.5), (1 - k) * .3 + i * .05)); [8.7, 10.3].forEach((z, j) => par(kup(isk, 6.8, .12, .12, TU, 6.7, y + 1.1, z), (1 - k) * .3 + .1 + j * .06)); });
  const usta = insan(isk, { ust: '#c4492f', alt: '#2b3148' }); usta.position.set(7.6, 4.07, 9.4); { const b = usta.userData.bas; ekle(new T.SphereGeometry(.24, 20, 10, 0, PI * 2, 0, PI / 2), std('#F2A900'), b, 0, .08, 0); sil(b, .3, .3, .04, '#F2A900', 0, .07, .03, 20); }
  const levha = grup(g, -4, -.8, 11.6); [-1.9, 1.9].forEach(x => sil(levha, .11, .11, 2.4, '#5d3a22', x, 0, 0, 8)); blok(levha, 5.4, 2.2, .18, '#F2A900', 0, 1.5, 0, .06); pano(levha, 5.1, 1.95, (x, w, h) => { x.fillStyle = '#f5c02c'; x.fillRect(0, 0, w, h); yz(x, 'Yapım', w / 2, h * .44, `900 ${h * .33}px Archivo`, '#1b2238', 'center'); yz(x, 'aşamasında', w / 2, h * .82, `900 ${h * .33}px Archivo`, '#1b2238', 'center'); }, 0, 2.6, .11, 0, .8, 110);
  birlestir(ada); birlestir(cati); birlestir(insaat); birlestir(siva); kapi.forEach(k => birlestir(k)); birlestir(kabuk, [siva, ...kapi]);
  return {
    g, ada, kabuk, cati, insaat, isk, levha, usta, kapi,
    // k: kapı 0-1 · s: iskelenin sökülmesi 0-1 · t: sayfanın saniyesi
    kare(t, k, s) {
      kapi.forEach((o, i) => o.rotation.y = (i ? -1 : 1) * k * 1.75); isk.visible = s < .995; iskele.forEach(([m, a]) => { const u = gec(s, a * .8, a * .8 + .2); m.visible = u < .99; m.position.y = m.userData.y + u * u * 9; m.rotation.z = u * .25; m.scale.setScalar(Math.max(.001, 1 - ara(u, .7, 1))); });
      const uy = gec(s, 0, .16); usta.visible = uy < .99; usta.scale.setScalar(Math.max(.001, 1 - uy)); usta.rotation.y = PI + Math.sin(t * .7) * .3; usta.userData.kol[1].rotation.x = -1.5 + Math.sin(t * 6) * .4;
      const lv = gec(s, .45, .7); levha.visible = lv < .99; levha.rotation.x = -lv * PI / 2; levha.position.y = -.8 - lv * lv * .4; levha.scale.setScalar(Math.max(.001, .8 * (1 - ara(lv, .8, 1)))); const sv = gec(s, .3, .95); siva.visible = sv > .01; siva.scale.y = Math.max(.001, sv);
    },
  };
};
