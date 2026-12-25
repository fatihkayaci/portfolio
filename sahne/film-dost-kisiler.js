// "Dost" filminin kişileri: rolleri kuran ve poz veren her şey burada; sahne kodu (film-dost-kaynak.js) yalnız rol adlarını ve poz işlevlerini bilir.
// Karakterler Blender'dan geldiğinde değişecek tek dosya bu: roller() içindeki kişiler ile aşağıdaki poz işlevleri aynı adlarla kalırsa sahnelere dokunmak gerekmez.
import { T, kis, ara, mix, gec, rastgele, std, ekle as oekle, grup as ogrup, blok, kup, sil, kure, insan, birlestir } from './ortak.js';
import { fatihYukle, yolKur, BOY } from './fatih-yuru.js';
const PI = Math.PI, V3 = (x, y, z) => new T.Vector3(x, y, z), sari = '#F2A900';
const K3 = (p, x0, x1, y0, y1, z0, z1, c) => kup(p, Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0), c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), golgesiz = o => { o.traverse(m => m.castShadow = false); return o; };
const dunya = (o, x, y, z, v) => { o.updateWorldMatrix(true, false); return o.localToWorld(v.set(x, y, z)); };

const BOYU = .8, v1 = V3(), v3 = V3(), ASAGI = V3(0, -1, 0), q1 = new T.Quaternion();
export const kisi = (p, o) => {   // kolu, başı ve bacakları oynayan sade insan
  const g = insan(p, o), u = g.userData, alt = o.alt || '#2b3148'; g.scale.setScalar(o.boy || BOYU);
  u.diz = u.bac.map(b => { b.clear(); sil(b, .095, .082, .37, alt, 0, -.37, 0, 12); kure(b, .083, alt, 0, -.37, 0); const d = ogrup(b, 0, -.37, 0); sil(d, .08, .068, .34, alt, 0, -.34, 0, 12); blok(d, .17, .1, .3, '#f3efe6', 0, -.41, .05, .05); birlestir(b, [d]); birlestir(d); return d; });
  birlestir(u.ic, [...u.bac, ...u.kol, u.bas]); u.kol.forEach(k => birlestir(k)); birlestir(u.bas); u.bas.rotation.order = 'YXZ'; u.kolBoy = .6; return g;
};
export const otur = g => { const u = g.userData; u.ic.position.y = -.27; u.bac.forEach(b => b.rotation.x = -1.42); u.diz.forEach(d => d.rotation.x = 1.36); u.kol.forEach((k, i) => k.rotation.set(-1.02, 0, i ? -.12 : .12)); return golgesiz(g); };
// başı dünyadaki bir noktaya çevirir; k: ne kadar
export const bak = (g, hedef, k, sinir = 1.25) => { if (k <= 0) return; const b = g.userData.bas; b.parent.updateWorldMatrix(true, false); v1.copy(hedef); b.parent.worldToLocal(v1).sub(b.position); const yw = kis(Math.atan2(v1.x, v1.z), -sinir, sinir), pt = kis(-Math.atan2(v1.y, Math.hypot(v1.x, v1.z)), -.75, .6); b.rotation.set(mix(b.rotation.x, pt, k), mix(b.rotation.y, yw, k), b.rotation.z * (1 - k)); };
// kolu dünyadaki bir noktaya uzatır; el tam oraya değsin diye boyu çok az esner (boy 0: yalnız yön)
export const SAP = [];   // denetim: elin hedefinden sapması
export const uzat = (kol, hedef, boy, k = 1) => { kol.parent.updateWorldMatrix(true, false); v1.copy(hedef); kol.parent.worldToLocal(v1).sub(kol.position); const l = v1.length(); kol.quaternion.slerp(q1.setFromUnitVectors(ASAGI, v1.normalize()), k); if (boy) { const s = kis(l / boy, .7, 1.25); kol.scale.y = mix(1, s, k); if (k > .97) SAP.push(l - s * boy); } };
export const adimla = (u, f, h, b = .5) => { u.bac.forEach((e, n) => { const a = f + n * PI; e.rotation.x = -Math.sin(a) * b * h; u.diz[n].rotation.x = Math.max(0, Math.cos(a)) * .75 * h; }); u.ic.position.y = Math.abs(Math.cos(f)) * .03 * h - .025 * h; };

// ---- Fatih: her yaşta sarı tişört, koyu dalgalı saç. Ölçüler doğrudan sahne biriminde. kal: kalça, om: yarım omuz, bk/kk: bacak ve kol kalınlığı, gob: karın
export const AILE = '#2e1f19', fatihKur = (p, o) => {
  const g = ogrup(p), ic = ogrup(g), u = g.userData, ten = '#efc09c', sac = AILE, alt = '#3d5a8c', { kal, but, omuz, bas, om, kol, bk, kk, gob } = o, bal = kal - but - .13, e = om / .112, a = bk / .058; Object.assign(u, { ic, kolBoy: kol });
  u.bac = [-1, 1].map(s => { const b = ogrup(ic, s * om * .52, kal, 0); sil(b, bk, bk * .87, but, alt, 0, -but, 0, 14); kure(b, bk * .87, alt, 0, -but, 0); return b; });
  u.diz = u.bac.map(b => { const d = ogrup(b, 0, -but, 0); sil(d, bk * .85, bk * .77, bal + .09, alt, 0, -bal - .09, 0, 14); blok(d, .085 * a, .055, .14 * a, '#fff4e2', 0, -bal - .13, .018 * a, .035); K3(d, -.044 * a, .044 * a, -bal - .132, -bal - .118, -.05 * a, .085 * a, '#e2304a'); return d; });
  const H = omuz + .05 - kal, G1 = new T.LatheGeometry([[0, -.02], [.105, -.015], [.125 * gob, H * .22], [.118 * gob, H * .55], [.095, H * .87], [.05, H * .985], [0, H]].map(([p, q]) => new T.Vector2(p * e, kal + q)), 24); oekle(G1, std(sari), ic).scale.z = .82;
  sil(ic, .04 * Math.sqrt(e), .045 * Math.sqrt(e), bas - omuz - .13, ten, 0, omuz + .03, 0, 14); sil(ic, .1 * e, .098 * e, .03, alt, 0, kal - .04, 0, 20).scale.z = .82;
  u.kol = [-om, om].map(x => { const k = ogrup(ic, x, omuz, 0); kure(k, kk * .94, sari, 0, 0, 0); sil(k, kk, kk * .87, kol * .4, sari, 0, -kol * .4, 0, 14); sil(k, kk * .65, kk * .74, kol * .52, ten, 0, -kol * .87, 0, 12); kure(k, kk * .87, ten, 0, -kol * .93, 0); return k; });
  const b = u.bas = ogrup(ic, 0, bas, 0); b.rotation.order = 'YXZ'; kure(b, .158, ten).scale.set(1.02, o.yuz || 1, .97); [-1, 1].forEach(s => { kure(b, .034, ten, s * .158, -.015, 0); if (!o.buyuk) kure(b, .03, '#f0a08a', s * .088, -.052, .112).scale.set(1, .7, .4); });
  kure(b, .018, '#e5ad88', 0, -.022, .158); [-1, 1].forEach(s => { const q = kup(b, .044, .009, .012, sac, s * .058, .062, .143); q.rotation.z = -s * .16; });
  // saç: tepe örtüsü ve üst üste dalgalar
  const tp = oekle(new T.SphereGeometry(.166, 24, 14, 0, PI * 2, 0, PI * .5), std(sac), b, 0, .018, -.016); tp.rotation.x = -.3; const RS = rastgele(21);
  for (let i = 0; i < 30; i++) { const a = i * 2.399 + RS() * .5, y = 1 - i / 30 * 1.4, q = Math.sqrt(Math.max(0, 1 - y * y)), x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .2 && y < .55 || y < .05 && z > -.1) continue; const e = mix(.056, .078, RS()), m = kure(b, e, RS() < .35 ? '#38261d' : sac, x * .125, .022 + y * .122, -.012 + z * .122); m.scale.set(mix(1, 1.35, RS()), mix(.75, 1, RS()), 1); m.rotation.set(RS() * 3, RS() * 3, RS() * 3); }
  [[-.1, .108, .1, .5], [-.045, .125, .122, .3], [.015, .122, .13, -.2], [.07, .115, .115, -.5], [.115, .09, .085, -.8]].forEach(([x, y, z, r], i) => { const m = kure(b, .042, i % 2 ? '#3d2a21' : sac, x, y, z); m.scale.set(1.2, .72, .8); m.rotation.z = r; });
  birlestir(b); u.goz = ogrup(b, 0, .012, 0); [-1, 1].forEach(s => { kure(u.goz, .0225, '#1c1c22', s * .058, 0, .14).scale.set(.9, 1.2, .6).multiplyScalar(o.goz || 1); kure(u.goz, .0075, '#ffffff', s * .058 + .008, .011, .153); }); birlestir(u.goz);
  u.gul = ogrup(b); oekle(new T.TorusGeometry(.034, .0065, 8, 16, PI), std('#8c3f35'), u.gul, 0, -.058, .146).rotation.z = PI; u.ac = ogrup(b, 0, -.055, .142); { const a = new T.Shape(); a.absarc(0, 0, .045, PI, 2 * PI, false); a.lineTo(-.045, 0); oekle(new T.ExtrudeGeometry(a, { depth: .012, bevelEnabled: false }), std('#7d2f2c'), u.ac); const d = new T.Shape(); d.absarc(0, -.03, .02, 0, PI * 2); oekle(new T.ExtrudeGeometry(d, { depth: .003, bevelEnabled: false }), std('#e8867a'), u.ac, 0, 0, .0115); K3(u.ac, -.034, .034, -.011, 0, .004, .016, '#fffaf0'); birlestir(u.ac); }
  birlestir(ic, [...u.bac, ...u.kol, b]); u.bac.forEach((e, i) => { birlestir(e, [u.diz[i]]); birlestir(u.diz[i]); }); u.kol.forEach(k => birlestir(k)); return g;
};

// ---- rollerin ortak pozları
export const sal = (g, y, K, b = .5) => { const u = g.userData, f = y.yol * K; adimla(u, f, y.hiz, b); u.ic.rotation.set(0, 0, 0); u.bas.rotation.set(0, 0, 0); u.kol.forEach((k, i) => { const s = i ? 1 : -1; k.scale.set(1, 1, 1); k.rotation.set(s * Math.sin(f) * .38 * y.hiz, 0, s * .12); }); };
export const kavra = (g, o, h, w, k) => { if (k > 0) g.userData.kol.forEach((e, i) => { dunya(o, 0, h, -.03, v3); const s = (i ? 1 : -1) * w; v3.x += Math.cos(g.rotation.y) * s; v3.z -= Math.sin(g.rotation.y) * s; uzat(e, v3, g.userData.kolBoy, k); }); };   // iki yanından tutar
export const yuzu = (u, gl, t, kirp) => { u.ac.scale.set(mix(.3, 1, gl), Math.max(gl, .01), 1); u.ac.visible = gl > .1; u.gul.visible = !u.ac.visible; u.goz.scale.y = kis(Math.min(...kirp.map(a => Math.abs(t - a) / .07)), .12, 1); };
export const basi = (g, v) => { g.updateWorldMatrix(true, true); return g.userData.bas.getWorldPosition(v); };

export const kulaklik = g => { const b = ogrup(g.userData.bas, 0, .02, 0), k = '#1b1f29'; oekle(new T.TorusGeometry(.225, .022, 8, 20, PI), std(k), b); [-1, 1].forEach(s => { const m = sil(b, .075, .075, .06, sari, s * .215, 0, 0, 16); m.rotation.z = PI / 2; m.position.x = s * .235 + .03; }); birlestir(b); return golgesiz(b); };

// ================= ROLLER =================
export const roller = sc => {
  const cocuk = fatihKur(sc, { kal: .25, but: .12, omuz: .44, bas: .64, om: .112, kol: .235, bk: .058, kk: .046, gob: 1 }),   // Fatih, üç yaşında (.84 boyunda)
    cocuk4 = fatihKur(sc, { kal: .285, but: .135, omuz: .495, bas: .7, om: .116, kol: .262, bk: .058, kk: .046, gob: .98 }),   // dört yaşında
    cocuk8 = fatihKur(sc, { kal: .4, but: .185, omuz: .675, bas: .88, om: .126, kol: .325, bk: .058, kk: .045, gob: .9 }),   // yedi sekiz yaşında
    genc = fatihKur(sc, { kal: .74, but: .35, omuz: 1.13, bas: 1.36, om: .185, kol: .5, bk: .072, kk: .056, gob: .82, goz: .86, buyuk: 1, yuz: 1.06 });   // on altı, on yedi
  // babası: saçı oğluyla aynı renk; yıllar geçtikçe şakakları kırlaşır (kir: 0 yok, 1 az, 2 çok)
  const baba = kisi(sc, { ust: '#5f8a80', alt: '#4a4038', sac: AILE, ten: '#e6b48f' }), KIR = ['#6b6057', '#9d968d'].map((c, i) => { const g = ogrup(baba.userData.bas); [-1, 1].forEach(s => kure(g, .1, c, s * .115, .01, -.03).scale.set(.84, .62 + i * .22, 1.05 + i * .2)); birlestir(g); return g; });
  const kir = n => KIR.forEach((k, i) => k.visible = i === n - 1);
  const musteri = kisi(sc, { ust: '#e4705f', sac: '#8a5a34', ten: '#e9b795', boy: .74 }), usta = kisi(sc, { ust: '#56657f', alt: '#56657f', sac: '#4a3428', ten: '#d99f78' });
  return { cocuk, cocuk4, cocuk8, genc, baba, kir, musteri, usta, yetiskin: yetiskinKur(sc) };
};

// ---- yetişkin Fatih: sitedeki Blender modeli (sahne/fatih.bin). İnene kadar, inemezse sade insan oynar.
// koy(t, { x, y, z, yon, bak, el, k, iki }): dünyadaki yeri; el: sağ elin değeceği nokta, k: ne kadar uzandığı; iki: sol el de sağın eşi olur (klavye)
const yetiskinKur = sc => {
  const kap = ogrup(sc), sade = kisi(kap, { ust: '#54585f', alt: '#2b3148', sac: '#35241c', boy: .78 }), h = V3(), a1 = new T.Quaternion(), a2 = new T.Quaternion(), a3 = new T.Quaternion(); let F = null, Y, r0, eks;
  const G = k => a2.copy(k.ust.G).multiply(k.ust.R).multiply(k.o.quaternion).multiply(a3.copy(k.R).invert()), kur = (k, q) => { k.G.copy(q); k.o.quaternion.copy(k.ust.R).invert().multiply(a3.copy(k.ust.G).invert()).multiply(q).multiply(k.R); };
  const hazir = fatihYukle(new URL('./fatih.bin?v=1', import.meta.url)).then(m => {
    m.g.traverse(o => {   // tişört kolunun altında kalan ten incelir, kol kalkınca kumaştan taşmaz (film-leyla'dan)
      const a = o.isSkinnedMesh && o.geometry.attributes; if (!a?.color) return; const A = m.K.kolR.yer, B = m.K.onkolR.yer;
      for (let i = 0; i < a.position.count; i++) { if (a.color.getX(i) < .5) continue; const x = a.position.getX(i), y = a.position.getY(i), z = a.position.getZ(i), s = Math.sign(x); if (y < 1.15 || y > 1.3 || Math.abs(x) < .14) continue; const c = s * -mix(B.x, A.x, (y - B.y) / (A.y - B.y)), k = mix(1, .3, gec(y, 1.15, 1.2)); a.position.setXYZ(i, c + (x - c) * k, y, z * k); } a.position.needsUpdate = true;
    });
    F = m; Y = yolKur({ nokta: [[0, 0], [0, .5]], zemin: () => 0, t0: 1e7 }); r0 = F.K.kolR.o.quaternion.clone(); eks = F.K.onkolR.o.position.clone().normalize(); sade.visible = false; kap.add(F.g);
  }).catch(e => console.warn('Fatih modeli yüklenemedi, sade insan oynuyor', e));
  const koy = (t, o) => {
    kap.position.set(o.x, o.y, o.z); kap.rotation.y = o.yon; kap.updateWorldMatrix(true, true); const w = o.k || 0;
    if (!F) { const u = sade.userData; u.kol.forEach((e, i) => { e.scale.set(1, 1, 1); e.rotation.set(0, 0, i ? .12 : -.12); if (o.el && (i === 0 || o.iki)) { h.copy(o.el); if (i) { kap.worldToLocal(h); h.x *= -1; kap.localToWorld(h); } uzat(e, h, .6, w); } }); u.bas.rotation.set(o.egil || 0, o.bak || 0, 0); return; }
    F.poz(Y, t, { cantasiz: true, bak: o.bak || 0, uzan: { hedef: o.el || h, w } });
    if (o.egil) { const b = F.K.bas; kur(b, a1.copy(b.G).multiply(a2.setFromAxisAngle(h.set(1, 0, 0), o.egil))); }
    if (w > 0) {   // omuzun burulması dirseğe verilir: tişörtün kolu yırtılmaz (film-gun'dan)
      const u = F.K.kolR.o, on = F.K.onkolR.o; a1.copy(r0).invert().multiply(u.quaternion); let a = 2 * Math.atan2(a1.x * eks.x + a1.y * eks.y + a1.z * eks.z, a1.w); if (a > PI) a -= 2 * PI; if (a < -PI) a += 2 * PI; u.quaternion.multiply(a1.setFromAxisAngle(eks, -a)); on.quaternion.premultiply(a1.setFromAxisAngle(eks, a));
      if (o.iki) ['kol', 'onkol', 'el'].forEach(n => { const R = F.K[n + 'R']; R.G.copy(G(R)); a1.set(R.G.x, -R.G.y, -R.G.z, R.G.w); kur(F.K[n + 'L'], a1); });
    }
  };
  return { g: kap, koy, hazir, omuz: v => dunya(kap, .02, BOY * 1.36, 0, v) };
};
