// İş sayfalarının son durağı ve denizdeki binalar: akşam göğü, ufukta göğe karışan deniz, kıyıdaki mahalle.
import { T, rastgele, isik, std, ekle, grup, sekil, blok, kup, sil, kure } from './ortak.js';
import { leyla, sayda, agac } from './ic-mahalle.js';
export const UFUK = '#4b5788';
const boya = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
// ufuk çizgisi yok: göğün alt yarısı ufuk renginde, deniz de kenarına doğru saydamlaşıp ona karışır
export const gokDeniz = (p, x, y, z, R = 150) => {
  const g = grup(p), tg = boya(8, 512, (c, w, h) => { const d = c.createLinearGradient(0, 0, 0, h); [[0, '#101a33'], [.3, '#172445'], [.42, '#2a3864'], [.485, UFUK], [1, UFUK]].forEach(a => d.addColorStop(...a)); c.fillStyle = d; c.fillRect(0, 0, w, h); });
  const gok = new T.Mesh(new T.SphereGeometry(280, 32, 32), new T.MeshBasicMaterial({ map: tg, side: T.BackSide, fog: false, toneMapped: false, depthWrite: false })); gok.renderOrder = -9; gok.frustumCulled = false; g.add(gok);
  const td = boya(512, 512, (c, w, h) => { const d = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); [[0, '#1f5a73ff'], [.12, '#1b4a68ff'], [.4, '#25436fff'], [.75, '#3d4d80ff'], [1, '#4b578800']].forEach(a => d.addColorStop(...a)); c.fillStyle = d; c.fillRect(0, 0, w, h); });
  const deniz = new T.Mesh(new T.PlaneGeometry(R * 2, R * 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: td, transparent: true, fog: false, toneMapped: false, depthWrite: false })); deniz.renderOrder = -8; deniz.position.set(x, y, z); g.add(deniz);
  // suyun üstünde kısa parıltılar
  const r = rastgele(41), n = 90, im = new T.InstancedMesh(new T.PlaneGeometry(1, .07).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#a9bce6', transparent: true, opacity: .35, fog: false, depthWrite: false }), n), o = new T.Object3D(), yer = Array.from({ length: n }, () => [x + (r() - .5) * 110, z + (r() - .5) * 110, .8 + r() * 2.4, r() * 6]); im.renderOrder = -7; im.frustumCulled = false; g.add(im);
  return { g, gok, kare: (t, cam) => { gok.position.copy(cam.position); yer.forEach(([a, b, e, f], i) => { o.position.set(a + Math.sin(t * .3 + f) * .5, y + .03, b); o.scale.set(e * Math.max(.02, Math.sin(t * .8 + f)), 1, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; } };
};
// kıyı: su kenarı z = 0, arkaya (-z) doğru mahalle. L, S: Leyla Pektaş ve Sayda'nın yeri [x, z, ölçek]
export const kiyi = (p, x, y, z, { L, S, en = 130, tohum = 9 }) => {
  const g = grup(p, x, y, z), r = rastgele(tohum), der = 46; blok(g, en, 1, der, '#c9a877', 0, -.6, -der / 2, 8); blok(g, en - 1.6, .5, der - 1.6, '#eadfc9', 0, .1, -der / 2, 7.4); blok(g, en - 6, .1, der - 10, '#8fb87a', 0, .58, -der / 2 - 3, 6); blok(g, en - 14, .04, 2.6, '#565d70', 0, .6, -6.2, .5);
  L && leyla(g, L[0], L[1], L[2], r).position.setY(.6); S && sayda(g, S[0], S[1], S[2], r).position.setY(.6);
  const dolu = [L, S].filter(Boolean), bos = (a, b, d) => dolu.every(([X, Z, k]) => Math.abs(a - X) > d + k * 2.6 || b > Z + k * 3.4), isikli = isik('#ffcf87', 1.2), sonuk = std('#4d6488');
  // sıra evler: sıvalı gövde, kırma çatı, yanan pencereler
  for (let i = 0, a = -en / 2 + 9; a < en / 2 - 8; i++) {
    const w = 4.4 + r() * 2.6, h = 3.6 + r() * 4.4, b = -13 - r() * 13; a += w + 1.4 + r() * 2.2; if (!bos(a, b, w / 2 + .6)) continue; const e = grup(g, a, .6, b); blok(e, w, h, 5, ['#d9c3a5', '#c9a08c', '#a9b6c9', '#d8b98a', '#b9a3b8'][i % 5], 0, 0, 0, .14);
    const c = ekle(new T.ConeGeometry(w * .76, 1.7, 4), std(['#a8553c', '#8f4a3d', '#5d6a86'][i % 3]), e, 0, h + .85, 0); c.rotation.y = Math.PI / 4; c.scale.z = 5.4 / w; for (let k = 0; k < Math.floor(h / 1.7); k++) for (let j = -1; j < 2; j++) kup(e, .7, .85, .08, r() < .6 ? isikli : sonuk, j * w * .29, 1.2 + k * 1.65, 2.52).castShadow = false;
  }
  for (let i = 0; i < 26; i++) { const a = (r() - .5) * (en - 14), b = i % 3 ? -9.4 - r() * 1.6 : -30 - r() * 6; if (bos(a, b, 2.4)) agac(g, a, b, 1 + r() * .5, i % 5 ? '#4f9a63' : '#e79ab0', r).position.setY(.6); }
  const lm = isik('#ffe2a8', 2.6); for (let a = -en / 2 + 8; a < en / 2 - 6; a += 9) { sil(g, .08, .12, 3.6, '#2b3148', a, .6, -3.4, 8); kure(g, .32, lm, a, 4.4, -3.4); }
  return g;
};
