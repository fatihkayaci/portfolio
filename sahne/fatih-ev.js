// Evin önünde duran Fatih: filmlerdeki model (fatih.bin). Bekler, arada el sallar; posta gelince mektuba uzanır.
// Hem teknik/kaynak.js (ana sayfa) hem mahalle-kaynak.js (iş yazıları) kullanır.
import { T, mix, gec } from './fatih-araclar.js';
import { fatihYukle, yolKur, BOY } from './fatih-yuru.js';
const PI = Math.PI, OLCEK = 1.0, TUR = 8;   // TUR saniyede bir selam

// kap: karakterin grubu (yeri, yönü ve ölçeği sahneden gelir). İnene kadar boş durur, inemezse eski sade hâli görünür.
export const fatihKoy = async kap => {
  kap.visible = false; let F;
  try { F = await fatihYukle(new URL('../sahne/fatih.bin?v=1', import.meta.url)); } catch (h) { console.warn('Fatih modeli yüklenemedi, sade hâli duruyor', h); kap.visible = true; return null; }
  // tişört kolunun altında kalan ten incelir, kol kalkınca kumaştan taşmaz (film-leyla'dan)
  F.g.traverse(m => {
    if (m.isMesh) m.raycast = () => {};   // tıklama aşağıdaki kutudan okunur, her fare hareketinde kemik hesabı yapılmaz
    const a = m.isSkinnedMesh && m.geometry.attributes; if (!a?.color) return; const A = F.K.kolR.yer, B = F.K.onkolR.yer;
    for (let i = 0; i < a.position.count; i++) { if (a.color.getX(i) < .5) continue; const x = a.position.getX(i), y = a.position.getY(i), z = a.position.getZ(i), s = Math.sign(x); if (y < 1.15 || y > 1.3 || Math.abs(x) < .14) continue; const c = s * -mix(B.x, A.x, (y - B.y) / (A.y - B.y)), k = mix(1, .3, gec(y, 1.15, 1.2)); a.position.setXYZ(i, c + (x - c) * k, y, z * k); } a.position.needsUpdate = true;
  });
  const kutu = new T.Mesh(new T.BoxGeometry(.6, 1.5, .5).translate(0, .75, 0)); kutu.visible = false; kutu.userData.bina = 'fatih';
  kap.clear(); kap.scale.setScalar(OLCEK); kap.add(F.g, kutu); kap.visible = true;
  const Y = yolKur({ nokta: [[0, 0], [0, .5]], zemin: () => 0, t0: 1e7 }), omuz = F.K.kolR.yer, ust = F.K.kolR.o, on = F.K.onkolR.o, r0 = ust.quaternion.clone(), eks = on.position.clone().normalize(), q1 = new T.Quaternion(), hedef = new T.Vector3(), mek = new T.Vector3();
  return {
    // don: 0 bekliyor, 1 postacıya dönük, eli mektupta
    poz: (t, don = 0) => {
      const d = t % TUR, sel = gec(d, .3, 1) * (1 - gec(d, 4.6, 5.4)), w = Math.max(sel, don), sal = Math.sin(t * 6.5) * gec(d, .8, 1.3) * (1 - gec(d, 4.2, 4.8));
      kap.updateWorldMatrix(true, true);
      hedef.set(omuz.x - .36 + sal * .1, omuz.y + .46 - Math.abs(sal) * .02, omuz.z + .16); mek.set(omuz.x + .06, omuz.y - .16, omuz.z + .5); F.g.localToWorld(hedef.lerp(mek, don));
      F.poz(Y, t, { cantasiz: true, bak: -.1 * sel * (1 - don), uzan: { hedef, w } });
      if (w > 0) { q1.copy(r0).invert().multiply(ust.quaternion); let a = 2 * Math.atan2(q1.x * eks.x + q1.y * eks.y + q1.z * eks.z, q1.w); if (a > PI) a -= 2 * PI; if (a < -PI) a += 2 * PI; ust.quaternion.multiply(q1.setFromAxisAngle(eks, -a)); on.quaternion.premultiply(q1.setFromAxisAngle(eks, a)); }
    },
    el: v => { kap.updateWorldMatrix(true, true); return F.K.parmakR.o.getWorldPosition(v); },
    boy: BOY
  };
};
