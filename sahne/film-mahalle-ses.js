// "Dört dert, bir mahalle" filminin sesi. sahne/ses.js'in kopyası: çalgılar aynı, zaman çizelgesi dışarıdan gelir.
// lokanta.mp3: gerçek lokanta uğultusu, freesound.org/s/501025, edlundart, CC0. Yalnız ses açılınca iner.
const kis = k => Math.min(1, Math.max(0, k));
const zar = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

const tampon = (c, sn, f) => { const n = Math.round(sn * c.sampleRate), x = Math.round(.4 * c.sampleRate), b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const y = f(n + x, c.sampleRate, zar(91 + k * 7)), d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = i < x ? y[i] * Math.sqrt(i / x) + y[n + i] * Math.sqrt(1 - i / x) : y[i]; } return b; };
const rms = (y, h) => { let e = 0; for (const v of y) e += v * v; const g = h / Math.sqrt(e / y.length || 1); for (let i = 0; i < y.length; i++) y[i] *= g; return y; };
const hisirti = (n, sr, R) => { const y = new Float32Array(n); for (let i = 0; i < n; i++) y[i] = R() * 2 - 1; return rms(y, .25); };

// olaylar: [saniye, ses, sağ-sol, yükseklik, ...] · ugultu(t): kalabalık sesinin yüksekliği (0-1)
export const sesKur = (c, kayit, olaylar, ugultu) => {
  const ana = c.createGain(), sik = c.createDynamicsCompressor(), oda = c.createConvolver(), odaG = c.createGain(); ana.gain.value = 0; sik.threshold.value = -16; sik.ratio.value = 5; ana.connect(sik).connect(c.destination);
  { const n = Math.round(c.sampleRate * .7), b = c.createBuffer(2, n, c.sampleRate), R = zar(5); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let a = 0; for (let i = 0; i < n; i++) { a += .35 * (R() * 2 - 1 - a); d[i] = a * Math.exp(-i / c.sampleRate * 8); } } oda.buffer = b; odaG.gain.value = .5; oda.connect(odaG).connect(ana); }
  const beyaz = tampon(c, 2, hisirti);
  const surekli = (b, tip, f, q, pan = 0) => { const s = c.createBufferSource(), y = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = b; s.loop = true; y.type = tip; y.frequency.value = f; y.Q.value = q; g.gain.value = 0; p.pan.value = pan; s.connect(y).connect(g).connect(p).connect(ana); s.start(); return { g: g.gain }; };
  const deniz = surekli(beyaz, 'lowpass', 420, .4);
  let salon; kayit?.then(b => c.decodeAudioData(b)).then(b => {
    const d = b.getChannelData(0), x = Math.round(1.5 * b.sampleRate), n = d.length - x, y = c.createBuffer(1, n, b.sampleRate), e = y.getChannelData(0); for (let i = 0; i < n; i++) e[i] = i < x ? d[i] * Math.sqrt(i / x) + d[n + i] * Math.sqrt(1 - i / x) : d[i];
    salon = surekli(y, 'lowpass', 7000, .3);
  }).catch(h => console.warn('Kalabalık sesi yüklenemedi', h));

  const cikis = (pan, g, yanki = .4) => { const o = c.createGain(), p = c.createStereoPanner(), e = c.createGain(); o.gain.value = g; p.pan.value = pan; e.gain.value = yanki; o.connect(p).connect(ana); p.connect(e).connect(oda); return o; };
  const nota = (o, f, w, g, d, tip = 'sine', a = .004) => { const s = c.createOscillator(), e = c.createGain(); s.type = tip; s.frequency.value = f; e.gain.setValueAtTime(0, w); e.gain.linearRampToValueAtTime(g, w + a); e.gain.setTargetAtTime(0, w + a, d / 4); s.connect(e).connect(o); s.start(w); s.stop(w + d * 2 + .1); };
  const nefes = (o, w, f, q, g, a, d, f2 = f) => { const s = c.createBufferSource(), y = c.createBiquadFilter(), e = c.createGain(); s.buffer = beyaz; y.type = 'bandpass'; y.Q.value = q; y.frequency.setValueAtTime(f, w); y.frequency.exponentialRampToValueAtTime(f2, w + a + d); e.gain.setValueAtTime(0, w); e.gain.linearRampToValueAtTime(g, w + a); e.gain.setTargetAtTime(0, w + a, d / 4); s.connect(y).connect(e).connect(o); s.start(w, (f * .7 % 100) / 100); s.stop(w + a + d * 1.8); };
  const cal = {
    tabak: (w, p, g) => { const o = cikis(p, g, .6); [880, 1730, 2890].forEach((f, i) => nota(o, f, w, .35 / (i + 1), .16, 'sine', .001)); nefes(o, w, 1500, .8, .5, .001, .04); },
    kagit: (w, p, g) => { const o = cikis(p, g, .3); nefes(o, w, 3200, .7, .6, .02, .07, 5200); nefes(o, w + .08, 4600, .8, .4, .015, .05, 2800); },
    tik: (w, p, g) => { const o = cikis(p, g, .25); nota(o, 1150, w, .5, .05, 'sine', .001); nota(o, 2300, w, .15, .03, 'sine', .001); },
    tak: (w, p, g) => { const o = cikis(p, g, .2); nota(o, 1900, w, .4, .025, 'square', .001); },                                    // kronometre
    cekic: (w, p, g) => { const o = cikis(p, g, .5); nota(o, 190, w, .7, .09, 'triangle', .001); nefes(o, w, 900, .8, .6, .001, .03); },
    pop: (w, p, g, f = 520) => { const o = cikis(p, g, .5); nota(o, f, w, .5, .1, 'sine', .002); nota(o, f * 1.5, w + .05, .4, .16, 'sine', .002); },
    gonder: (w, p, g) => { const o = cikis(p, g, .5); nota(o, 659, w, .4, .16, 'triangle'); nota(o, 988, w + .09, .45, .3, 'triangle'); },
    ding: (w, p, g) => { const o = cikis(p, g, .9); [[1319, 0], [1760, .16]].forEach(([f, d]) => { nota(o, f, w + d, .5, 1.3, 'sine', .002); nota(o, f * 2.76, w + d, .1, .5, 'sine', .001); nota(o, f * 2, w + d, .12, .8, 'sine', .002); }); },
    olmadi: (w, p, g) => { const o = cikis(p, g, .5); nota(o, 311, w, .45, .3, 'sawtooth', .01); nota(o, 233, w + .2, .5, .5, 'sawtooth', .01); },
    puf: (w, p, g) => { const o = cikis(p, g, .5); nefes(o, w, 700, .6, 1, .01, .3, 180); nota(o, 150, w, .5, .12, 'sine', .002); },
    ruzgar: (w, p, g, d, a, b) => nefes(cikis(p, g, .4), w, a, .8, .6, d * .55, d * .5, b),
    parilti: (w, p, g) => { const o = cikis(p, g, .9); [523, 659, 784, 1047].forEach((f, i) => nota(o, f, w + i * .075, .3, .7, 'sine', .006)); },
    tamam: (w, p, g) => { const o = cikis(p, g, .8); [659, 831, 988, 1319].forEach((f, i) => nota(o, f, w + i * .085, .34, i === 3 ? 1.1 : .35, 'triangle')); },
    kapanis: (w, p, g) => { const o = cikis(p, g, 1); [262, 392, 523, 659, 784].forEach((f, i) => nota(o, f, w + i * .14, .28, 2.4, 'sine', .03)); }
  };
  const O = [...olaylar].sort((a, b) => a[0] - b[0]);
  let son = -1, sesli = false; const ayar = (p, v, s = .05) => p.setTargetAtTime(v, c.currentTime, s);
  return {
    kare: (t, oynuyor, acik = true) => {
      const v = oynuyor && acik; if (v !== sesli) { sesli = v; ayar(ana.gain, v ? .9 : 0, .04); }
      const u = ugultu(t); if (salon) ayar(salon.g, .45 * u, .15); ayar(deniz.g, .035 * (1 - u * .6), .2);
      if (v && t > son && t - son < .3) for (const [s, ad, ...a] of O) if (s > son && s <= t) cal[ad](c.currentTime + .005, ...a);
      son = t;
    }
  };
};

export const sesli = (dugme, olaylar, ugultu, sure) => {
  let c, s, acik = false, uyku, t0 = 0, o0 = false;
  const yaz = () => { dugme.setAttribute('aria-pressed', acik); dugme.querySelector('span').textContent = acik ? 'Sesi kapat' : 'Sesi aç'; };
  const kare = (t, o) => { t0 = t; if (!s) { o0 = o; return; } if (acik && o && c.state !== 'running') c.resume(); if (o !== o0) { clearTimeout(uyku); if (!o) uyku = setTimeout(() => c.suspend(), t >= sure - .1 ? 2200 : 300); } o0 = o; s.kare(t, o, acik); };
  dugme.onclick = () => { acik = !acik; try { if (!c) { c = new (window.AudioContext || window.webkitAudioContext)(); s = sesKur(c, fetch(new URL('../sahne/lokanta.mp3?v=1', import.meta.url)).then(y => { if (!y.ok) throw new Error(y.status); return y.arrayBuffer(); }), olaylar, ugultu); } if (acik) { clearTimeout(uyku); c.resume(); } } catch (h) { console.warn('Ses açılamadı', h); acik = false; } yaz(); kare(t0, o0); };
  yaz(); return { kare };
};
