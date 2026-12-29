// Birleştirilecek ağların köşelerini tek dizide toplar (birlestir kullanır). Boy baştan bilindiği için ara dizi ve nesne açılmaz.
import * as T from 'three';
export const topla = (l, ters, renkli) => {
  let n = 0, m = 0; for (const o of l) { const g = o.geometry; n += g.attributes.position.count; m += g.index ? g.index.count : g.attributes.position.count; }
  const P = new Float32Array(n * 3), Q = new Float32Array(n * 3), E = new Float32Array(n * (renkli ? 3 : 2)), I = n > 65535 ? new Uint32Array(m) : new Uint16Array(m), M = new T.Matrix4(), N = new T.Matrix3(); let v = 0, k = 0;
  for (const o of l) {
    const g = o.geometry, a = g.attributes, p = a.position, q = a.normal, u = a.uv, ix = g.index, b = v; M.multiplyMatrices(ters, o.matrixWorld); N.getNormalMatrix(M); const e = M.elements, f = N.elements, c = o.material.color;
    for (let i = 0; i < p.count; i++, v++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), j = v * 3; P[j] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[j + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[j + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      const s = q.getX(i), t = q.getY(i), w = q.getZ(i), X = f[0] * s + f[3] * t + f[6] * w, Y = f[1] * s + f[4] * t + f[7] * w, Z = f[2] * s + f[5] * t + f[8] * w, h = Math.sqrt(X * X + Y * Y + Z * Z) || 1; Q[j] = X / h; Q[j + 1] = Y / h; Q[j + 2] = Z / h;
      if (renkli) { E[j] = c.r; E[j + 1] = c.g; E[j + 2] = c.b; } else if (u) { E[v * 2] = u.getX(i); E[v * 2 + 1] = u.getY(i); }
    }
    if (ix) for (let i = 0; i < ix.count; i++) I[k++] = b + ix.getX(i); else for (let i = 0; i < p.count; i++) I[k++] = b + i;
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(Q, 3)); g.setAttribute(renkli ? 'color' : 'uv', new T.BufferAttribute(E, renkli ? 3 : 2)); g.setIndex(new T.BufferAttribute(I, 1)); return g;
};
