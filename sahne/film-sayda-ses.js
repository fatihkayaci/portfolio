// "Sayda İnşaat" filminin sesi: deniz, kuşlar, adımlar, kol, iskele, taşlar, kapı, sayaç. Hepsi tarayıcıda üretilir, indirilen ses dosyası yok.
// film-teknik-ses.js'ten kopyalandı: zaman çizelgesi dışarıdan gelir.
const kis = k => Math.min(1, Math.max(0, k));
const zar = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

const tampon = (c, sn, f) => { const n = Math.round(sn * c.sampleRate), x = Math.round(.4 * c.sampleRate), b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const y = f(n + x, c.sampleRate, zar(91 + k * 7)), d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = i < x ? y[i] * Math.sqrt(i / x) + y[n + i] * Math.sqrt(1 - i / x) : y[i]; } return b; };
const rms = (y, h) => { let e = 0; for (const v of y) e += v * v; const g = h / Math.sqrt(e / y.length || 1); for (let i = 0; i < y.length; i++) y[i] *= g; return y; };
const hisirti = (n, sr, R) => { const y = new Float32Array(n); for (let i = 0; i < n; i++) y[i] = R() * 2 - 1; return rms(y, .25); };

// olaylar: [saniye, ses, sağ-sol, yükseklik, ...]
export const sesKur = (c, olaylar) => {
  const ana = c.createGain(), sik = c.createDynamicsCompressor(), oda = c.createConvolver(), odaG = c.createGain(); ana.gain.value = 0; sik.threshold.value = -16; sik.ratio.value = 5; ana.connect(sik).connect(c.destination);
  { const n = Math.round(c.sampleRate * .7), b = c.createBuffer(2, n, c.sampleRate), R = zar(5); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let a = 0; for (let i = 0; i < n; i++) { a += .35 * (R() * 2 - 1 - a); d[i] = a * Math.exp(-i / c.sampleRate * 8); } } oda.buffer = b; odaG.gain.value = .5; oda.connect(odaG).connect(ana); }
  const beyaz = tampon(c, 2, hisirti);
  const surekli = (b, tip, f, q, pan = 0) => { const s = c.createBufferSource(), y = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = b; s.loop = true; y.type = tip; y.frequency.value = f; y.Q.value = q; g.gain.value = 0; p.pan.value = pan; s.connect(y).connect(g).connect(p).connect(ana); s.start(); return { g: g.gain }; };
  const deniz = surekli(beyaz, 'lowpass', 420, .4);

  const cikis = (pan, g, yanki = .4) => { const o = c.createGain(), p = c.createStereoPanner(), e = c.createGain(); o.gain.value = g; p.pan.value = pan; e.gain.value = yanki; o.connect(p).connect(ana); p.connect(e).connect(oda); return o; };
  const nota = (o, f, w, g, d, tip = 'sine', a = .004) => { const s = c.createOscillator(), e = c.createGain(); s.type = tip; s.frequency.value = f; e.gain.setValueAtTime(0, w); e.gain.linearRampToValueAtTime(g, w + a); e.gain.setTargetAtTime(0, w + a, d / 4); s.connect(e).connect(o); s.start(w); s.stop(w + d * 2 + .1); };
  const nefes = (o, w, f, q, g, a, d, f2 = f) => { const s = c.createBufferSource(), y = c.createBiquadFilter(), e = c.createGain(); s.buffer = beyaz; y.type = 'bandpass'; y.Q.value = q; y.frequency.setValueAtTime(f, w); y.frequency.exponentialRampToValueAtTime(f2, w + a + d); e.gain.setValueAtTime(0, w); e.gain.linearRampToValueAtTime(g, w + a); e.gain.setTargetAtTime(0, w + a, d / 4); s.connect(y).connect(e).connect(o); s.start(w, (f * .7 % 100) / 100); s.stop(w + a + d * 1.8); };
  const cal = {
    adim: (w, p, g) => { const o = cikis(p, g * .5, .15); nefes(o, w, 420, .7, .7, .004, .06, 240); nefes(o, w + .05, 1900, .6, .13, .01, .05, 1200); },            // taş, toprak
    tahta: (w, p, g) => { const o = cikis(p, g * .5, .25); nota(o, 138, w, .5, .08, 'triangle', .002); nefes(o, w, 620, .9, .5, .002, .05, 380); },                 // köprü, basamak
    kapiAc: (w, p, g) => { const o = cikis(p, g, .35); nefes(o, w, 1500, 1.2, .5, .001, .03); nota(o, 210, w, .3, .05, 'triangle', .001); for (let i = 0; i < 7; i++) nota(o, 330 + i * 23 + (i % 2) * 18, w + .2 + i * .075, .035, .09, 'triangle', .02); },
    kapiKapa: (w, p, g) => { const o = cikis(p, g, .5); nota(o, 92, w, .8, .13, 'sine', .002); nefes(o, w, 380, .6, .9, .002, .08, 160); nefes(o, w + .07, 2300, 1.4, .3, .001, .02); },
    dugme: (w, p, g) => { const o = cikis(p, g, .3); nefes(o, w, 2100, 1.4, .5, .001, .025); nota(o, 260, w, .25, .05, 'triangle', .001); },
    tente: (w, p, g) => { const o = cikis(p, g, .3); nefes(o, w, 700, .7, .3, .12, .5, 1500); nefes(o, w + .5, 320, .8, .5, .004, .09, 200); },
    pirilti: (w, p, g) => { const o = cikis(p, g, 1); [1568, 1976, 2349, 2637, 3136].forEach((f, i) => nota(o, f, w + i * .075, .2, .35)); },
    dokun: (w, p, g) => { const o = cikis(p, g, .2); nota(o, 880, w, .3, .07, 'sine', .002); },
    siparis: (w, p, g) => { const o = cikis(p, g, .5); nota(o, 988, w, .3, .16); nota(o, 1319, w + .11, .32, .4); },
    kutu: (w, p, g) => { const o = cikis(p, g, .25); nefes(o, w, 520, .8, .8, .002, .06, 260); nota(o, 150, w, .35, .06, 'triangle', .002); },
    pat: (w, p, g) => { const o = cikis(p, g, .3); nota(o, 320, w, .4, .09, 'triangle', .002); nota(o, 640, w + .05, .16, .1, 'sine', .002); nefes(o, w, 900, .9, .35, .002, .04, 400); },
    tik: (w, p, g) => { const o = cikis(p, g, .5); nota(o, 196, w, .6, .07, 'triangle', .001); nefes(o, w, 760, 1, .5, .001, .03, 420); },                     // kapıya vuruş
    ucus: (w, p, g, d) => { const o = cikis(p, g, 1); nefes(o, w, 500, 1.2, .3, d * .5, d * .4, 1900); [0, 2, 4, 7, 9, 12, 14, 16].forEach((n, i) => nota(o, 587 * 2 ** (n / 12), w + i * d / 8, .12, .5, 'sine', .02)); },   // sipariş ışığının yolu
    yaz: (w, p, g, d) => { const o = cikis(p, g, .15); for (let i = 0; i * .11 < d; i++) nefes(o, w + i * .11, 3200 + (i % 3) * 500, 2, .35, .015, .05, 2600); },
    kagit: (w, p, g) => { const o = cikis(p, g, .3); nefes(o, w, 1800, .8, .45, .05, .12, 3600); },
    red: (w, p, g) => { const o = cikis(p, g, .4); nota(o, 233, w, .4, .14, 'triangle', .004); nota(o, 175, w + .15, .42, .26, 'triangle', .004); },
    kilit: (w, p, g) => { const o = cikis(p, g, .5); nota(o, 110, w, .7, .12, 'sine', .002); nefes(o, w, 480, .8, .8, .002, .07, 200); [0, .09, .18, .27].forEach(d => nefes(o, w + .1 + d, 2600, 2, .25, .001, .02)); },
    cirpi: (w, p, g) => { const o = cikis(p, g, .6); [0, .07, .14].forEach(d => nota(o, 4300, w + d, .12, .035, 'sine', .004)); },
    kurdele: (w, p, g) => { const o = cikis(p, g, .3); nefes(o, w, 1700, 1.6, .4, .08, .14, 4200); nefes(o, w + .2, 2100, 1.6, .4, .06, .14, 5000); },
    motor: (w, p, g, d) => { const o = cikis(p, g, .15), s = c.createOscillator(), y = c.createBiquadFilter(), e = c.createGain(); s.type = 'sawtooth'; s.frequency.setValueAtTime(58, w); s.frequency.linearRampToValueAtTime(96, w + d * .45); s.frequency.linearRampToValueAtTime(52, w + d); y.type = 'lowpass'; y.frequency.value = 420; e.gain.setValueAtTime(0, w); e.gain.linearRampToValueAtTime(.35, w + .15); e.gain.setValueAtTime(.35, w + d - .2); e.gain.linearRampToValueAtTime(0, w + d + .1); s.connect(y).connect(e).connect(o); s.start(w); s.stop(w + d + .15); },
    zil: (w, p, g) => { const o = cikis(p, g, .8); [0, .16].forEach(d => { nota(o, 2093, w + d, .28, .35, 'sine', .002); nota(o, 4200, w + d, .06, .2, 'sine', .002); }); },
    sevinc: (w, p, g) => { const o = cikis(p, g, .8); [523, 659, 784, 1047].forEach((f, i) => nota(o, f, w + i * .09, .26, i > 2 ? .9 : .3, 'triangle', .01)); },
    kus: (w, p, g, f, n) => { const o = cikis(p, g, .9); for (let i = 0; i < n; i++) { const s = c.createOscillator(), e = c.createGain(), b = w + i * .13, y = f * (1 + (i % 3) * .06); s.frequency.setValueAtTime(y * 1.18, b); s.frequency.exponentialRampToValueAtTime(y * .88, b + .05); s.frequency.exponentialRampToValueAtTime(y * 1.08, b + .09); e.gain.setValueAtTime(0, b); e.gain.linearRampToValueAtTime(.3, b + .015); e.gain.linearRampToValueAtTime(0, b + .1); s.connect(e).connect(o); s.start(b); s.stop(b + .12); } },
    marti: (w, p, g) => { const o = cikis(p, g, 1); [0, .34, .62].forEach((d, i) => { const s = c.createOscillator(), e = c.createGain(), y = c.createBiquadFilter(), b = w + d; s.type = 'sawtooth'; y.type = 'bandpass'; y.frequency.value = 1500; y.Q.value = 1.6; s.frequency.setValueAtTime(780, b); s.frequency.linearRampToValueAtTime(1080 - i * 60, b + .07); s.frequency.linearRampToValueAtTime(720, b + .26); e.gain.setValueAtTime(0, b); e.gain.linearRampToValueAtTime(.22, b + .05); e.gain.linearRampToValueAtTime(0, b + .28); s.connect(y).connect(e).connect(o); s.start(b); s.stop(b + .3); }); }
  };
  const O = [...olaylar].sort((a, b) => a[0] - b[0]);
  let son = -1, sesli = false; const ayar = (p, v, s = .05) => p.setTargetAtTime(v, c.currentTime, s);
  return {
    kare: (t, oynuyor, acik = true) => {
      const v = oynuyor && acik; if (v !== sesli) { sesli = v; ayar(ana.gain, v ? .9 : 0, .04); }
      ayar(deniz.g, .04 + Math.sin(t * 1.1) * .018, .3);   // dalga gelip gider
      if (v && t > son && t - son < .3) for (const [s, ad, ...a] of O) if (s > son && s <= t) cal[ad](c.currentTime + .005, ...a);
      son = t;
    }
  };
};

const KUSLAR = [[.2, 'kus', -.5, .14, 3300, 4], [2.2, 'kus', .5, .13, 3900, 3], [3.8, 'marti', -.4, .12], [5, 'kus', .4, .14, 3500, 5], [6.6, 'kus', -.5, .12, 3700, 3], [14.6, 'marti', .4, .13], [15.8, 'kus', -.4, .12, 3600, 3], [29.2, 'marti', -.3, .12], [30.6, 'kus', .5, .13, 3900, 4], [34.2, 'kus', -.5, .12, 3400, 3], [37.9, 'marti', -.4, .13], [39, 'cirpi', .5, .25], [41.6, 'cirpi', -.5, .22]];
export const sesli = (dugme, olaylar, sure) => {
  let c, s, acik = false, uyku, t0 = 0, o0 = false;
  const yaz = () => { dugme.setAttribute('aria-pressed', acik); dugme.querySelector('span').textContent = acik ? 'Sesi kapat' : 'Sesi aç'; };
  const kare = (t, o) => { t0 = t; if (!s) { o0 = o; return; } if (acik && o && c.state !== 'running') c.resume(); if (o !== o0) { clearTimeout(uyku); if (!o) uyku = setTimeout(() => c.suspend(), t >= sure - .1 ? 2200 : 300); } o0 = o; s.kare(t, o, acik); };
  dugme.onclick = () => { acik = !acik; try { if (!c) { c = new (window.AudioContext || window.webkitAudioContext)(); s = sesKur(c, [...KUSLAR, ...olaylar]); } if (acik) { clearTimeout(uyku); c.resume(); } } catch (h) { console.warn('Ses açılamadı', h); acik = false; } yaz(); kare(t0, o0); };
  yaz(); return { kare };
};
