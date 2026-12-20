// Blender'dan gelen Fatih (fatih.bin) ve yürüyüşü. Ayaklar önceden yere dizilir, kalça eğrisi bir kez hesaplanır;
// her poz yalnız saniyeye bağlıdır, film ileri geri sarılabilir. Ölçü: karakter kendi birimiyle, dünyada BOY ile çarpılır.
import { T, kis, ara, mix, yum, gec, GLTFLoader } from './fatih-araclar.js';
const PI = Math.PI, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion();
export const BOY = .76;
const BAC = .7705;   // but + baldır
const ON = .46, ARKA = .68;                        // ayağın gövdenin önünde basışı, arkasında kalkışı (adım cinsinden)
const TOPUK = -.095, PARMAK = .13, BILEK = .09;    // ayak içi ölçüler: topuğun, parmak kökünün, bileğin yeri

// ================= YOL: adımların yeri ve zamanı =================
// nokta: [[x, z]...]; basilan: ayağın tam gelmesi gereken uzaklıklar (köprü tahtaları); egim(s): yokuş/iniş bilgisi zeminden çıkar
export const yolKur = ({ nokta, zemin, t0 = 0, adim = .44, temposu = .42, basilan = [] }) => {
  const c = new T.CatmullRomCurve3(nokta.map(([x, z]) => V(x, 0, z)), false, 'centripetal'); c.arcLengthDivisions = 1200; const L = c.getLength();
  const p = s => c.getPointAt(kis(s / L)), yon = s => { const a = c.getPointAt(kis((s - .15) / L)), b = c.getPointAt(kis((s + .15) / L)); return Math.atan2(b.x - a.x, b.z - a.z); };
  // duraklar arasını eşit adımlarla doldur
  const D = [0, ...basilan, L], S = [0]; for (let i = 0; i < D.length - 1; i++) { const u = D[i + 1] - D[i], n = Math.max(1, Math.round(u / adim)); for (let k = 1; k <= n; k++) S.push(D[i] + u * k / n); }
  const N = S.length - 1, TT = [t0 + .25]; for (let i = 1; i <= N; i++) TT[i] = TT[i - 1] + temposu * mix(.94, 1, kis((S[i] - S[i - 1]) / adim)) * (i === 1 ? 1.12 : i === N ? 1.4 : 1);
  // gövdenin ilerleyişi: duraklardan geçen, hızı kopmayan eğri
  const hiz = S.map((_, i) => { if (!i || i === N) return 0; const a = (S[i] - S[i - 1]) / (TT[i] - TT[i - 1]), b = (S[i + 1] - S[i]) / (TT[i + 1] - TT[i]); return 2 * a * b / (a + b); });
  const bul = t => { let a = 0, b = N; while (b - a > 1) { const m = (a + b) >> 1; TT[m] <= t ? a = m : b = m; } return a; };
  const yer = t => { if (t <= TT[0]) return 0; if (t >= TT[N]) return L; const i = bul(t), h = TT[i + 1] - TT[i], k = (t - TT[i]) / h, k2 = k * k, k3 = k2 * k; return S[i] * (2 * k3 - 3 * k2 + 1) + hiz[i] * h * (k3 - 2 * k2 + k) + S[i + 1] * (3 * k2 - 2 * k3) + hiz[i + 1] * h * (k3 - k2); };
  const say = t => { const i = bul(kis(t, TT[0], TT[N])); return i + ara(t, TT[i], TT[i + 1]); }, an = f => { const i = Math.min(N - 1, Math.floor(f)); return mix(TT[i], TT[i + 1], f - i); };
  const bas = []; for (let i = -1; i <= N + 1; i++) { const s = S[kis(i, 0, N)], q = p(s), a = yon(s), e = (i & 1 ? 1 : -1) * .105 * BOY, x = q.x + Math.cos(a) * e, z = q.z - Math.sin(a) * e; bas[i + 1] = { i, s, x, z, y: zemin(x, z), a }; }
  const B = i => bas[kis(i, -1, N + 1) + 1];
  const Y = { N, L, S, TT, t0, t1: TT[N] + .4, p, yon, yer, say, an, B, zemin };

  // ayağın o anki yeri. w: 0 sağ, 1 sol. aci > 0: topuk kalkık, parmak kökünde döner; aci < 0: burun kalkık, topukta döner
  const inisAci = i => { const b = B(i), o = B(i - 1), e = (b.y - o.y) / Math.max(.1, b.s - o.s); return i < 1 ? 0 : mix(-.3, e > 0 ? .02 : .2, kis(Math.abs(e) * 3)) * kis((b.s - B(i - 2).s) / adim); };
  const kalkAci = i => { const u = kis((B(i + 2).s - B(i).s) / adim); return .66 * u; };
  const bilek = (b, aci) => { const pz = aci > 0 ? PARMAK : TOPUK, dz = -pz, ca = Math.cos(aci), sa = Math.sin(aci); return { ile: (pz + dz * ca + BILEK * sa) * BOY, yuk: b.y + (BILEK * ca - dz * sa) * BOY }; };
  Y.ayak = (f, w) => {
    let i = w ? -1 : 0; while (i + 2 <= N + 1 && f >= Math.min(N, i + 2 - ON)) i += 2; const b = B(i), son = i + 2 > N + 1, k0 = Math.max(0, i + ARKA), k1 = Math.min(N, i + 2 - ON);
    if (son || f < k0 || B(i + 2).s === b.s) {   // yerde
      const inis = inisAci(i) * (1 - gec(f, i - ON, i - ON + .26)), kalk = son || B(i + 2).s === b.s ? 0 : kalkAci(i) * ara(f, i + .16, i + ARKA) ** 1.7 * (i < 0 ? ara(f, 0, .3) : 1), aci = kalk > 0 ? kalk : inis, o = bilek(b, aci);
      return { x: b.x + Math.sin(b.a) * o.ile, z: b.z + Math.cos(b.a) * o.ile, y: o.yuk, aci, yon: b.a, yerde: true, yeri: i, kalk };
    }
    const h = B(i + 2), k = ara(f, k0, k1), a0 = kalkAci(i) * (k0 ? 1 : 0), a1 = inisAci(i + 2), A = bilek(b, a0), C = bilek(h, a1), u = h.s - b.s, dy = h.y - b.y;
    const e = mix(k, yum(k), .78), up = dy > 0 ? gec(k, 0, .62) : gec(k, .25, 1), orta = Math.max(0, zemin(mix(b.x, h.x, .5), mix(b.z, h.z, .5)) - Math.max(b.y, h.y));
    const yuk = mix(A.yuk, C.yuk, up) + Math.sin(PI * Math.pow(k, .85)) * (.028 * kis(u / adim) + .035 * kis(Math.abs(dy) * 5) + orta), aci = mix(a0, a1, gec(k, .05, .9)) - Math.sin(PI * kis(k * 1.15)) * .05;
    return { x: mix(b.x + Math.sin(b.a) * A.ile, h.x + Math.sin(h.a) * C.ile, e), z: mix(b.z + Math.cos(b.a) * A.ile, h.z + Math.cos(h.a) * C.ile, e), y: yuk, aci, yon: b.a + Math.atan2(Math.sin(h.a - b.a), Math.cos(h.a - b.a)) * e, yerde: false, kalk: 0, havada: k };
  };
  // kalça yüksekliği: basan ayakların izin verdiği tavanın altında kalan tek yumuşak eğri
  const IN = 24, M = N * IN, tav = [], alt = [], gv = [], k2 = i => kis(i, 0, M);
  const ort = (d, i, g, si) => { let a = 0, b = 0; for (let k = -g; k <= g; k++) { const w = Math.exp(-k * k / 2 / si / si); a += d[k2(i + k)] * w; b += w; } return a / b; };
  for (let i = 0; i <= M; i++) {
    const f = i / IN, q = p(yer(an(f))); let m = 9;
    for (const w of [0, 1]) { const o = Y.ayak(f, w); if (!o.yerde && o.havada < .86) continue; const d = Math.max(0, Math.hypot(o.x - q.x, o.z - q.z) / BOY - .012); m = Math.min(m, o.y + BOY * Math.sqrt(Math.max(.1, (BAC * .9965) ** 2 - d * d))); }
    tav[i] = m;
  }
  const PW = Math.round(IN * .3); for (let i = 0; i <= M; i++) { let m = 9; for (let k = -PW; k <= PW; k++) m = Math.min(m, tav[k2(i + k)]); alt[i] = m; } for (let i = 0; i <= M; i++) gv[i] = ort(alt, i, PW * 4, PW * 1.35);
  Y.kalca = f => { const a = kis(f, 0, N) * IN, i = Math.min(M - 1, Math.floor(a)); return mix(gv[i], gv[i + 1], a - i); };
  Y.egim = f => kis((Y.kalca(f + .6) - Y.kalca(f - .6)) / Math.max(.2, yer(an(kis(f + .6, 0, N))) - yer(an(kis(f - .6, 0, N)))), -.8, .8);
  return Y;
};

// ================= KARAKTER =================
export const fatihYukle = async url => {
  const c = await fetch(url); if (!c.ok) throw new Error(url + ' ' + c.status); let b = await c.arrayBuffer(); const i2 = new Uint8Array(b, 0, 2);
  if (i2[0] === 31 && i2[1] === 139) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const { scene: kok } = await new GLTFLoader().parseAsync(b, ''), g = new T.Group(); g.scale.setScalar(BOY); g.add(kok);
  kok.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; } }); const canta = kok.getObjectByName('Canta'); g.add(canta);
  // tişört eteği: kumaş kalçada durur, kalkan uyluk onu dışarı iter (köşe gölgelendiricisinde; gölgede de aynı)
  const ET = { uKal: { value: [V(), V()] }, uDiz: { value: [V(), V()] } }, ES = [.68, 1.15], ER = [.149, .126];
  const GL = `uniform vec3 uKal[2]; uniform vec3 uDiz[2];
    vec3 etekIt(vec3 p, float y0, out float g){ g = 0.; float w = 1. - smoothstep(1.0, 1.1, y0); vec3 top = vec3(0.);
      for (int i = 0; i < 2; i++) { vec3 s = vec3((p.x - mix(uKal[i].x, uDiz[i].x, .3)) * uKal[i].x > 0. ? 1. / ${ES[0].toFixed(2)} : 1. / ${ES[1].toFixed(2)}, 1., 1.), q = p * s, a = uKal[i] * s, b = uDiz[i] * s - a; float h = clamp(dot(q - a, b) / dot(b, b), 0., 1.); vec3 d = q - a - b * h; float u = max(length(d), 1e-4), r = mix(${ER[0]}, ${ER[1]}, h) - u, k = .5 * (r + sqrt(r * r + .0004)); top += d / u * k / s; g = max(g, k); }
      return p + top * w; }`;
  const etekle = (m, renk) => { m.onBeforeCompile = h => { Object.assign(h.uniforms, ET); h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\n' + (renk ? '' : 'attribute vec4 color;\n') + GL).replace('#include <skinning_vertex>', '#include <skinning_vertex>\n{ float g; if (color.a < .75) { vec3 o = ' + (renk ? 'color.a < .37 ? objectNormal * .0098 : vec3(0.)' : 'vec3(0.)') + '; transformed = etekIt(transformed - o, position.y, g) + o; } }'); }; m.customProgramCacheKey = () => 'etek' + renk; return m; };
  kok.traverse(o => { if (o.isSkinnedMesh && o.geometry.attributes.color?.itemSize === 4) { etekle(o.material, true); o.customDepthMaterial = etekle(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), false); } });
  // kemikler: dinlenme duruşundaki yer ve yön (karakterin kendi ekseninde). Pozlar hep bu eksende verilir, sıfır = dinlenme.
  g.updateMatrixWorld(true); const K = {}, m = new T.Matrix4(), ters = g.matrixWorld.clone().invert(), sil1 = V();
  kok.traverse(o => { if (!o.isBone) return; const k = { o, yer: V(), R: Q(), G: Q(), P: V(), ust: null }; m.multiplyMatrices(ters, o.matrixWorld).decompose(k.yer, k.R, sil1); K[o.name] = k; });
  for (const a in K) { const u = K[a].o.parent; K[a].ust = u?.isBone ? K[u.name] : null; }
  const sira = []; kok.traverse(o => o.isBone && sira.push(K[o.name])); const q1 = Q(), q2 = Q(), kal = K.kalca, kalYer0 = kal.o.position.clone(), kokTers = Q(); { const p = kal.o.parent; m.multiplyMatrices(ters, p.matrixWorld); kokTers.setFromRotationMatrix(m).invert(); }
  const G = (k, q) => {   // q: kemiğin karakter eksenindeki toplam dönüşü
    k.G.copy(q); k.o.quaternion.copy(k.ust ? q2.copy(k.ust.R).invert().multiply(q1.copy(k.ust.G).invert()) : kokTers).multiply(q).multiply(k.R);
    k.ust ? k.P.copy(k.yer).sub(k.ust.yer).applyQuaternion(k.ust.G).add(k.ust.P) : 0; return k;
  };
  const eu = new T.Euler(), qe = Q(), qt = Q(), yerel = (k, x = 0, y = 0, z = 0, s = 'YXZ') => G(k, qt.copy(k.ust.G).multiply(qe.setFromEuler(eu.set(x, y, z, s))));
  // iki kemikli uzuv: kökten hedefe; bük: dizin/dirseğin bakacağı yön
  const M0 = new T.Matrix4(), M1 = new T.Matrix4(), ax = V(), ay = V(), az = V(), yn = V(), d1 = V(), qa = Q(), cerceve = (mm, y, x) => { ay.copy(y).normalize(); az.crossVectors(x, ay).normalize(); ax.crossVectors(ay, az); return mm.makeBasis(ax, ay, az); };
  const kemikYon = (k, uc, yon, yan, yan0) => { cerceve(M0, d1.copy(uc.yer).sub(k.yer), yan0).transpose(); cerceve(M1, yon, yan); return G(k, qa.setFromRotationMatrix(M1.multiply(M0))); };
  const X = V(1, 0, 0), yan = V(), h = V(), n1 = V(), n2 = V(), buk = V();
  const uzuv = (A, B, C, hedef, bukYon) => {   // A: but/kol, B: baldır/ön kol, C: ayak/el
    const a = A.yer.distanceTo(B.yer), b = B.yer.distanceTo(C.yer); A.P.copy(A.yer).sub(A.ust.yer).applyQuaternion(A.ust.G).add(A.ust.P);
    h.copy(hedef).sub(A.P); const d = kis(h.length(), Math.abs(a - b) + .02, a + b - .0008); h.normalize(); buk.copy(bukYon).addScaledVector(h, -bukYon.dot(h)).normalize(); yan.crossVectors(h, buk).normalize();
    const ca = kis((a * a + d * d - b * b) / (2 * a * d), -1, 1), sa = Math.sqrt(1 - ca * ca); n1.copy(h).multiplyScalar(ca).addScaledVector(buk, sa); n2.copy(h).multiplyScalar(d).addScaledVector(n1, -a);
    return { A, B, C, n1: n1.clone(), n2: n2.clone(), yan: yan.clone(), d: d / (a + b) };
  };
  const bacak = ['R', 'L'].map(s => ({ but: K['but' + s], bal: K['baldir' + s], ayak: K['ayak' + s], burun: K['burun' + s] })), kol = ['R', 'L'].map(s => ({ kol: K['kol' + s], on: K['onkol' + s], el: K['el' + s], p1: K['parmak' + s], p2: K['parmak2' + s], bp: K['basp' + s] }));
  const hed = V(), ileri = V(), qy = Q(), EKS = V(0, 1, 0), tu = V();
  const etekIt = (p, y0) => {   // gölgelendiricinin aynısı, ölçüm için
    const w = 1 - gec(y0, 1, 1.1), t = V(); for (const i of [0, 1]) { const A = ET.uKal.value[i], B = ET.uDiz.value[i], s = V(1 / ES[(p.x - mix(A.x, B.x, .3)) * A.x > 0 ? 0 : 1], 1, 1), q = p.clone().multiply(s), a = A.clone().multiply(s), b = B.clone().multiply(s).sub(a), h = kis(q.clone().sub(a).dot(b) / b.dot(b)), d = q.clone().sub(a).addScaledVector(b, -h), u = Math.max(d.length(), 1e-4), r = mix(ER[0], ER[1], h) - u, k = .5 * (r + Math.sqrt(r * r + .0004)); t.add(d.multiplyScalar(k / u).divide(s)); }
    return p.add(t.multiplyScalar(w)); };
  const F = { g, canta, K, etekIt, diz: [0, 0], bilekP: [V(), V()] };

  // Y: yol, t: saniye. o: { burk, bak, uzan: {hedef: dünya noktası, w}, cantasiz }
  F.poz = (Y, t, o = {}) => {
    const f = Y.say(t), s = Y.yer(t), q = Y.p(s), burk = o.burk || 0, a = Y.yon(s) + burk, ca = Math.cos(a), sa = Math.sin(a);
    const hz = yum(kis(Math.min(f * 1.1, (Y.N - f) * 1.1))), eg = Y.egim(f), fa = PI * f, sn = Math.sin(fa), cs = Math.cos(fa), nef = Math.sin(t * 1.9), agir = Math.sin(t * .7) * (1 - hz);
    const y = mix(Y.kalca(f), Y.zemin(q.x, q.z) + (BAC * .992 + BILEK) * BOY, Math.max(1 - gec(t, Y.t0 - .15, Y.t0 + .3), gec(t, Y.TT[Y.N] - .05, Y.TT[Y.N] + .55))) - .003 * (1 - Math.cos(2 * fa)) * hz; g.position.set(q.x, y - kal.yer.y * BOY, q.z); g.rotation.y = a;
    // kalça: basan bacağın üstüne hafifçe kayar, adımla döner, boştaki yan biraz iner
    const ky = -.12 * sn * hz, kr = -.035 * cs * hz, yana = (-.016 * cs * hz + .006 * agir), egil = .028 * hz + .16 * Math.max(0, eg) * hz - .02 * Math.max(0, -eg) * hz;
    kal.P.copy(kal.yer); kal.P.x += yana; kal.P.y -= .004 * (1 - hz); kal.o.position.copy(kalYer0).add(tu.set(yana, -.004 * (1 - hz), 0).applyQuaternion(kokTers)); G(kal, qe.setFromEuler(eu.set(egil * .4, ky, kr, 'YXZ')));
    // omuz kalçaya karşı döner, baş yola bakar
    yerel(K.bel, egil * .3, -ky * .75, -kr * .7); yerel(K.gogus, egil * .3 - .010 * nef * (1 - hz * .5), -ky * .95, -kr * .8 + .008 * agir); const gy = ky * -.7;
    const bak = o.bak || 0; yerel(K.boyun, -egil * .45, -gy * .5 + bak * .4, .01 * cs * hz); yerel(K.bas, -egil * .4 + .06 * Math.max(0, -eg) * hz + .05 * kis(Math.abs(eg) * 2) * hz + .008 * nef, -gy * .5 + bak * .6, .008 * cs * hz - .006 * agir);
    // bacaklar
    [0, 1].forEach(w => {
      const u = Y.ayak(f, w), e = bacak[w], dx = u.x - q.x, dz = u.z - q.z; hed.set((dx * ca - dz * sa) / BOY, (u.y - y) / BOY + kal.yer.y, (dx * sa + dz * ca) / BOY);
      const don = u.yon - a; ileri.set(Math.sin(don) * .8 + (w ? .05 : -.05), 0, Math.cos(don)); const r = uzuv(e.but, e.bal, e.ayak, hed, ileri); F.diz[w] = r.d; F.bilekP[w].copy(hed);
      kemikYon(e.but, e.bal, r.n1, r.yan.negate(), X); kemikYon(e.bal, e.ayak, r.n2, r.yan, X);
      ET.uKal.value[w].copy(e.but.P); ET.uDiz.value[w].copy(e.bal.P);
      G(e.ayak, qe.setFromEuler(eu.set(u.aci, don, 0, 'YXZ'))); const kal1 = u.kalk || (u.yerde ? 0 : Math.max(0, u.aci) * (1 - gec(u.havada, 0, .35))); G(e.burun, qe.setFromEuler(eu.set(u.aci - kal1, don, 0, 'YXZ')));
      if (o.ayak) o.ayak[w] = u;
    });
    // kollar: karşı bacakla salınır, ön kol biraz geriden gelir
    const sal = Math.sin(fa - .12), sal2 = Math.sin(fa - .55), yk = 1 - .35 * kis(Math.abs(eg) * 2);
    yerel(kol[0].kol, (.03 - .36 * sal) * hz * yk + .01 * nef, 0, -.035 - .02 * hz); yerel(kol[0].on, -.16 - (.10 + .16 * sal2) * hz, 0, .05); yerel(kol[0].el, -.04 - .05 * sal2 * hz, -.12, .04);
    yerel(kol[1].kol, (.02 + .13 * sal) * hz * yk, 0, .15 + .012 * hz); yerel(kol[1].on, -.07 - .03 * hz, 0, -.06); yerel(kol[1].el, .04, 0, -.1);
    // boştaki el gevşek, öbürü sapı kavrar
    yerel(kol[0].p1, 0, 0, .28); yerel(kol[0].p2, 0, 0, .42); yerel(kol[0].bp, 0, 0, .1);
    if (o.cantasiz) { yerel(kol[1].p1, 0, 0, -.28); yerel(kol[1].p2, 0, 0, -.42); yerel(kol[1].bp, 0, 0, -.1); } else { yerel(kol[1].p1, 0, 0, -1.05); yerel(kol[1].p2, 0, 0, -1.6); yerel(kol[1].bp, .1, 0, -.5); }
    // sağ el dışarıdan verilen noktaya uzanır (kapı tokmağı)
    const uz = o.uzan; if (uz?.w > 0) {
      const e = kol[0], eski = [e.kol, e.on, e.el].map(k => k.G.clone()); g.updateMatrixWorld(true); hed.copy(uz.hedef); g.worldToLocal(hed); const ucu = e.p1.yer.distanceTo(e.el.yer); K.kolR.P.copy(K.kolR.yer).sub(K.gogus.yer).applyQuaternion(K.gogus.G).add(K.gogus.P);
      const yn1 = hed.clone().sub(K.kolR.P).normalize(), bil = hed.clone().addScaledVector(yn1, -ucu), r = uzuv(e.kol, e.on, e.el, bil, tu.set(-.35, -1, -.25).clone());
      kemikYon(e.kol, e.on, r.n1, r.yan, X); const g1 = e.kol.G.clone(); kemikYon(e.on, e.el, r.n2, r.yan, X); const g2 = e.on.G.clone(); kemikYon(e.el, e.p1, yn1, r.yan, X); const g3 = e.el.G.clone();
      G(e.kol, eski[0].slerp(g1, uz.w)); G(e.on, eski[1].slerp(g2, uz.w)); G(e.el, eski[2].slerp(g3, uz.w)); yerel(e.p1, 0, 0, mix(.28, .75, uz.w)); yerel(e.p2, 0, 0, mix(.42, .95, uz.w)); yerel(e.bp, 0, 0, mix(.1, .3, uz.w));
    }
    // çanta hep aşağı sarkar, elin avucundan tutulur
    canta.visible = !o.cantasiz; const e = kol[1]; canta.position.set(-.027, -.1, 0).applyQuaternion(e.el.G).add(e.el.P); canta.rotation.set(-.05 * Math.sin(fa - .9) * hz, .02, .012 * cs * hz);
    return { f, hz };
  };
  return F;
};
