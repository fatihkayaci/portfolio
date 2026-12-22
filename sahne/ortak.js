// Filmlerin ortak parçaları: malzeme, biçim, insan, oynatıcı
import * as T from 'three';
import { RoomEnvironment } from 'ortam';
import { GLTFLoader } from 'gltf';
export { T };
export const kis = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ara = (t, a, b) => kis((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
export const yum = k => k * k * (3 - 2 * k), gec = (t, a, b) => yum(ara(t, a, b));                     // yumuşak geçiş
export const geri = k => k <= 0 ? 0 : 1 + 2.4 * Math.pow(k - 1, 3) + 1.4 * Math.pow(k - 1, 2);   // hafif zıplayarak büyür
export const rastgele = (tohum = 5) => () => (tohum = (tohum * 1664525 + 1013904223) >>> 0) / 4294967296;

const mlz = new Map();
export const std = (c, o) => { const k = c + JSON.stringify(o || 0); if (!mlz.has(k)) { const m = new T.MeshStandardMaterial({ color: c, roughness: .82, ...o }); m.userData.tur = JSON.stringify(o || 0); mlz.set(k, m); } return mlz.get(k); };
export const isik = (c, g = 1) => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: g, roughness: .5 });
const M = (c, o) => typeof c === 'string' ? std(c, o) : c;
export const ekle = (g, m, p, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
export const grup = (p, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
export const sekil = (w, h, q, s = new T.Shape()) => {
  const x = -w / 2, y = -h / 2; s.moveTo(x + q, y); s.lineTo(x + w - q, y); s.absarc(x + w - q, y + q, q, -Math.PI / 2, 0); s.lineTo(x + w, y + h - q); s.absarc(x + w - q, y + h - q, q, 0, Math.PI / 2);
  s.lineTo(x + q, y + h); s.absarc(x + q, y + h - q, q, Math.PI / 2, Math.PI); s.lineTo(x, y + q); s.absarc(x + q, y + q, q, Math.PI, Math.PI * 1.5); return s;
};
export const blok = (p, w, h, d, c, x = 0, y = 0, z = 0, q = .12, o) => {
  const b = Math.min(.05, h * .3, q * .9), g = new T.ExtrudeGeometry(sekil(w - 2 * b, d - 2 * b, Math.max(.01, q - b)), { depth: h - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: q < .1 ? 2 : 8 });
  g.rotateX(-Math.PI / 2); g.translate(0, b, 0); return ekle(g, M(c, o), p, x, y, z);
};
export const kup = (p, w, h, d, c, x = 0, y = 0, z = 0) => ekle(new T.BoxGeometry(w, h, d), M(c), p, x, y, z);
export const sil = (p, a, b, h, c, x = 0, y = 0, z = 0, n = 20, o) => ekle(new T.CylinderGeometry(a, b, h, n).translate(0, h / 2, 0), M(c, o), p, x, y, z);
export const kure = (p, q, c, x = 0, y = 0, z = 0, o) => ekle(new T.SphereGeometry(q, 20, 14), M(c, o), p, x, y, z);
export const torna = (p, n, c, o) => ekle(new T.LatheGeometry(n.map(a => new T.Vector2(a[0], a[1])), 32), M(c, o), p);

export const yz = (x, s, a, b, f, c, al = 'left') => { x.font = f; x.fillStyle = c; x.textAlign = al; x.fillText(s, a, b); };
const yenile = [];
export const doku = (w, h, f) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  let son; t.ciz = (d = 0) => { if (d === son) return; son = d; x.clearRect(0, 0, w, h); f(x, w, h, d); t.needsUpdate = true; }; t.ciz(); yenile.push(() => { const d = son; son = undefined; t.ciz(d); }); return t;
};
export const pano = (p, w, h, f, x = 0, y = 0, z = 0, ry = 0, g = .9, px = 200) => {
  const t = doku(Math.round(w * px), Math.round(h * px), f), o = ekle(new T.PlaneGeometry(w, h), g > .8 ? new T.MeshBasicMaterial({ map: t, side: T.DoubleSide, toneMapped: false }) : new T.MeshStandardMaterial({ map: t, roughness: .6, emissive: '#fff', emissiveMap: t, emissiveIntensity: g, side: T.DoubleSide }), p, x, y, z);
  o.rotation.y = ry; o.castShadow = false; o.ciz = t.ciz; return o;
};
const yuvar = (x, a, b, w, h, q) => { x.beginPath(); x.roundRect(a, b, w, h, q); x.fill(); };
export { yuvar, yenile };
// konuşma balonu: hep kameraya bakar
export const balon = (p, yazi, x, y, z, renk = '#fffdf8', yc = '#1b2238', en = 2.5) => {
  const t = doku(640, 220, (c, w, h) => { c.fillStyle = renk; yuvar(c, 6, 6, w - 12, 158, 60); c.beginPath(); c.moveTo(w / 2 - 34, 160); c.lineTo(w / 2, 212); c.lineTo(w / 2 + 34, 160); c.fill(); c.font = '700 68px Dm'; yz(c, yazi, w / 2, 108, `700 ${Math.min(68, 68 * 530 / c.measureText(yazi).width)}px Dm`, yc, 'center'); });
  const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, toneMapped: false })); s.position.set(x, y, z); s.center.set(.5, 0); s.renderOrder = 9; s.en = en; s.scale.setScalar(.001); p.add(s);
  s.goster = k => { s.visible = k > .01; s.scale.set(en * k, en * .344 * k, 1); }; s.goster(0); return s;
};

// telefona/tablete düşen bildirim: zil, başlık, satır. balon gibi kameraya bakar
export const bildirim = (p, baslik, satir, en = 3.3) => {
  const t = doku(760, 250, (c, w, h) => {
    c.fillStyle = '#151b2c'; yuvar(c, 6, 6, w - 12, h - 42, 44); c.beginPath(); c.moveTo(w / 2 - 26, h - 38); c.lineTo(w / 2, h - 6); c.lineTo(w / 2 + 26, h - 38); c.fill(); c.fillStyle = '#F2A900'; yuvar(c, 34, 38, 132, 132, 34);
    c.fillStyle = '#151b2c'; c.beginPath(); c.moveTo(66, 130); c.quadraticCurveTo(78, 118, 78, 96); c.bezierCurveTo(78, 62, 122, 62, 122, 96); c.quadraticCurveTo(122, 118, 134, 130); c.closePath(); c.fill(); c.beginPath(); c.arc(100, 136, 11, 0, Math.PI); c.fill(); c.beginPath(); c.arc(100, 68, 7, 0, 7); c.fill();
    yz(c, baslik, 196, 96, '800 60px Dm', '#fff6e4'); c.font = '600 44px Dm'; yz(c, satir, 196, 156, `600 ${Math.min(44, 44 * 530 / c.measureText(satir).width)}px Dm`, '#b9c4dd');
  });
  const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, toneMapped: false })); s.center.set(.5, 0); s.renderOrder = 10; p.add(s); s.goster = k => { s.visible = k > .01; s.scale.set(en * k, en * 250 / 760 * k, 1); }; s.goster(0); return s;
};

// ---- insan: ayakta 1,95 boyunda; +z yönüne bakar
export const insan = (p, { ust = '#54585f', alt = '#2b3148', sac = '#3a2a22', ten = '#e9b795', onluk, sapka, uzun } = {}) => {
  const g = grup(p), ic = grup(g), u = g.userData; u.ic = ic;   // ic: otururken/yürürken oynayan bütün gövde; birleştirme bunun içinde yapılmalı
  u.bac = [-.11, .11].map(x => { const b = grup(ic, x, .78, 0); sil(b, .09, .075, .72, alt, 0, -.72, 0, 12); blok(b, .17, .1, .3, '#f3efe6', 0, -.78, .05, .05); return b; });
  sil(ic, .25, .2, .7, ust, 0, .74, 0, 20).scale.z = .75; kure(ic, .25, ust, 0, 1.43, 0).scale.set(1, .4, .75); sil(ic, .075, .08, .14, ten, 0, 1.48, 0, 12);
  if (onluk) { const o = ekle(new T.CylinderGeometry(.255, .235, .78, 20, 1, true, -1.15, 2.3), std(onluk, { side: T.DoubleSide }), ic, 0, .96, 0); o.scale.z = .8; }
  u.kol = [-.28, .28].map(x => { const k = grup(ic, x, 1.4, 0); k.rotation.z = x > 0 ? .12 : -.12; sil(k, .065, .075, .3, ust, 0, -.3, 0, 12); sil(k, .052, .058, .28, ten, 0, -.56, 0, 12); kure(k, .075, ten, 0, -.6, 0); return k; });
  const b = u.bas = grup(ic, 0, 1.76, 0); kure(b, .19, ten).scale.y = 1.1; [-.07, .07].forEach(x => kure(b, .022, '#1c1c22', x, .01, .178)); kure(b, .03, ten, 0, -.04, .19);
  ekle(new T.TorusGeometry(.05, .01, 6, 12, Math.PI), std('#8c3f35'), b, 0, -.075, .168).rotation.z = Math.PI;
  kure(b, .2, sac, 0, .06, -.035).scale.set(1.02, .95, 1); if (uzun) kure(b, .17, sac, 0, -.1, -.1).scale.set(1.05, 1.3, .7);
  ekle(new T.SphereGeometry(.185, 20, 14), std(ten), b, 0, -.02, .022).scale.set(.96, .98, 1);
  if (sapka) { sil(b, .17, .16, .2, '#fffaf0', 0, .16, -.02, 20); kure(b, .2, '#fffaf0', 0, .4, -.02).scale.y = .6; }
  u.otur = () => { u.oturuyor = true; ic.position.y = -.3; u.bac.forEach(b => b.rotation.x = -1.45); u.kol.forEach(k => k.rotation.x = -.75); };
  u.adim = f => { u.bac[0].rotation.x = Math.sin(f) * .62; u.bac[1].rotation.x = -Math.sin(f) * .62; ic.position.y = Math.abs(Math.cos(f)) * .05; };
  return g;
};
// yürüyüş: [saniye, x, z, (dururken baktığı yön)]
export const yuruyus = d => t => {
  let i = 0; while (i < d.length - 2 && t >= d[i + 1][0]) i++;
  const yon = n => { const a = d[n], b = d[n + 1]; return Math.hypot(b[1] - a[1], b[2] - a[2]) < .02 ? (a[3] ?? (n ? yon(n - 1) : 0)) : Math.atan2(b[1] - a[1], b[2] - a[2]); };
  const a = d[i], b = d[i + 1], k = ara(t, a[0], b[0]), e = yum(k), L = Math.hypot(b[1] - a[1], b[2] - a[2]); let y = yon(i);
  if (i) { const o = yon(i - 1), f = Math.atan2(Math.sin(y - o), Math.cos(y - o)); y = o + f * gec(t, a[0], a[0] + .3); }
  return { x: mix(a[1], b[1], e), z: mix(a[2], b[2], e), yon: y, yol: L * e * 3.6, boy: L, oran: e, sn: b[0] - a[0], hiz: L > .02 ? Math.min(1, k * 8, (1 - k) * 8) : 0 };
};
export const yurut = (g, y) => { g.position.x = y.x; g.position.z = y.z; g.rotation.y = y.yon; g.userData.adim(y.yol); g.userData.bac.forEach(b => b.rotation.x *= y.hiz); g.userData.kol.forEach((k, i) => k.rotation.x = Math.sin(y.yol) * (i ? .55 : -.55) * y.hiz); };

// ---- Blender'dan gelen karakter. Bacaklar ve gövde ayrı ayrı karıştırılır; poz yalnızca verilen ağırlık ve saniyelere bağlıdır.
export const karakter = async url => {
  const c = await fetch(url); if (!c.ok) throw new Error(url + ' ' + c.status); let b = await c.arrayBuffer(); const i = new Uint8Array(b, 0, 2);
  if (i[0] === 31 && i[1] === 139) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const { scene: kok, animations } = await new GLTFLoader().parseAsync(b, ''), mx = new T.AnimationMixer(kok), h = {}; kok.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; } });
  for (const a of animations) for (const yer of ['alt', 'ust']) { const k = a.clone(); k.name = a.name + yer; k.tracks = k.tracks.filter(x => /^(kalca|but|baldir|ayak)/.test(x.name) === (yer === 'alt')); h[k.name] = mx.clipAction(k).play(); }
  return { kok, kemik: ad => kok.getObjectByName(T.PropertyBinding.sanitizeNodeName(ad)), poz: l => { for (const k in h) h[k].setEffectiveWeight(0); for (const [ad, yer, w, s] of l) { const a = h[ad + yer], n = a.getClip().duration; a.setEffectiveWeight(a.getEffectiveWeight() + w); a.time = (s % n + n) % n; } mx.update(0); } };
};

// ---- kımıldamayan parçaları birleştir
const turM = new Map();
export const birlestir = (kok, haric = []) => {
  const ayri = new Set(haric), kume = new Map(), ters = new T.Matrix4(), m4 = new T.Matrix4(), v = new T.Vector3(), N = new T.Matrix3(); kok.updateMatrixWorld(true); ters.copy(kok.matrixWorld).invert();
  const gez = o => { for (const c of [...o.children]) { if (ayri.has(c)) continue; if (c.isMesh) { const t = c.material.userData.tur, k = (t ?? c.material.uuid) + c.castShadow; kume.has(k) || kume.set(k, []); kume.get(k).push(c); } gez(c); } }; gez(kok);
  for (const l of kume.values()) {
    const ilk = l[0], tur = ilk.material.userData.tur; if (l.length < 2) continue; const P = [], Q = [], U = [], C = [], I = [];
    for (const o of l) {
      const g = o.geometry, a = g.attributes, b = P.length / 3; m4.multiplyMatrices(ters, o.matrixWorld); N.getNormalMatrix(m4);
      for (let i = 0; i < a.position.count; i++) { v.fromBufferAttribute(a.position, i).applyMatrix4(m4); P.push(v.x, v.y, v.z); v.fromBufferAttribute(a.normal, i).applyMatrix3(N).normalize(); Q.push(v.x, v.y, v.z); tur === undefined ? U.push(a.uv ? a.uv.getX(i) : 0, a.uv ? a.uv.getY(i) : 0) : C.push(o.material.color.r, o.material.color.g, o.material.color.b); }
      const n = g.index ? g.index.count : a.position.count; for (let i = 0; i < n; i++) I.push(b + (g.index ? g.index.getX(i) : i)); o.removeFromParent();
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Q, 3)); g.setIndex(I); let m = ilk.material;
    if (tur === undefined) g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); else { g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); if (!turM.has(tur)) { const y = m.clone(); y.color.set('#fff'); y.vertexColors = true; turM.set(tur, y); } m = turM.get(tur); }
    const o = new T.Mesh(g, m); o.castShadow = ilk.castShadow; o.receiveShadow = true; kok.add(o);
  }
};

// ---- sahne ve oynatıcı. Her kare yalnızca saniyeye bağlıdır; ileri geri sarılabilir, istenirse videoya dökülür.
export const kur = () => {
  let r; try { r = new T.WebGLRenderer({ canvas: document.querySelector('#sahne'), antialias: true, powerPreference: 'high-performance' }); } catch (h) { const d = document.querySelector('#basla'), y = document.createElement('p'); y.textContent = 'Bu tarayıcı 3D filmi açamıyor. Başka bir tarayıcıda ya da telefonda dene.'; d.replaceWith(y); throw h; }
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.02;
  const sc = new T.Scene(); sc.environment = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .3;
  return { r, sc, cam: new T.PerspectiveCamera(22, 1, 1, 300) };
};
export const oynat = ({ r, sc, cam }, { sure, kamera, yazilar, kare, ses }) => {
  const $ = s => document.querySelector(s), kutu = $('.film'), cubuk = $('#cubuk'), dugme = $('#oynat'), yazi = $('.altyazi'); let t = 0, son = 0, oynuyor = false, W, H, n = 0, sonYazi = -1, oran = 9, top = 0, say = 0;
  const boy = () => { W = kutu.clientWidth; H = kutu.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio || 1, W < 800 ? 1.6 : 1.75, oran)); r.setSize(W, H, false); ciz(); };
  const ciz = () => {
    let i = 0; while (i < kamera.length - 2 && t >= kamera[i + 1][0]) i++; const a = kamera[i], b = kamera[i + 1], k = gec(t, a[0], b[0]), [x, y, z, u0, yaw0, el] = [1, 2, 3, 4, 5, 6].map(j => mix(a[j], b[j], k));
    const en = W / H, u = u0 * Math.max(1, 1.5 / en * .92), yaw = yaw0 + Math.sin(t * .35) * .035;
    cam.position.set(x + Math.sin(yaw) * Math.cos(el) * u, y + Math.sin(el) * u, z + Math.cos(yaw) * Math.cos(el) * u); cam.lookAt(x, y, z); cam.aspect = en; cam.setViewOffset(W, H, 0, H * .085, W, H);
    kare(t); ses?.kare(t, oynuyor); if (n++ % 2 === 0 || !oynuyor) r.shadowMap.needsUpdate = true; r.render(sc, cam);
    let y2 = yazilar.findIndex(s => t >= s[0] && t < s[1]); if (!kutu.classList.contains('basladi')) y2 = -1; if (y2 !== sonYazi) { sonYazi = y2; yazi.classList.remove('gor'); if (y2 >= 0) { void yazi.offsetWidth; yazi.textContent = yazilar[y2][2]; yazi.classList.add('gor'); } }
    cubuk.value = t; cubuk.style.setProperty('--d', t / sure * 100 + '%');
  };
  const don = ms => { if (!oynuyor) return; const d = ms - son; son = ms; t = Math.min(sure, t + Math.min(.1, d / 1000)); if (d < 200) { top += d; if (++say === 60) { if (top / say > 22 && oran > 1) { oran = Math.max(1, r.getPixelRatio() - .25); boy(); } top = say = 0; } } ciz(); if (t >= sure) { dur(); kutu.classList.add('bitti'); } else requestAnimationFrame(don); };
  const bas = () => { if (t >= sure) t = 0; oynuyor = true; kutu.classList.add('basladi', 'oynuyor'); kutu.classList.remove('bitti'); dugme.setAttribute('aria-label', 'Durdur'); son = performance.now(); requestAnimationFrame(don); };
  const dur = () => { oynuyor = false; ses?.kare(t, false); kutu.classList.remove('oynuyor'); dugme.setAttribute('aria-label', 'Oynat'); };
  const degis = () => oynuyor ? dur() : bas();
  dugme.onclick = degis; $('#sahne').onclick = degis; $('#basla').onclick = () => { bas(); dugme.focus({ preventScroll: true }); }; $('#bastan').onclick = () => { t = 0; bas(); };
  addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('button,a')) { e.preventDefault(); degis(); } });
  cubuk.max = sure; cubuk.oninput = () => { t = +cubuk.value; kutu.classList.add('basladi'); kutu.classList.toggle('bitti', t >= sure); ciz(); };
  document.addEventListener('visibilitychange', () => document.hidden && dur());
  return Promise.all(['900 40px Archivo', '700 60px Fr', '700 40px Dm'].map(f => document.fonts.load(f, 'Şğı'))).catch(() => {}).then(() => { yenile.forEach(f => f()); new ResizeObserver(boy).observe(kutu); boy(); kutu.classList.add('hazir'); if (location.hash === '#oynat') bas(); window.FILM = { git: s => { t = s; kutu.classList.add('basladi'); ciz(); }, r }; });
};
