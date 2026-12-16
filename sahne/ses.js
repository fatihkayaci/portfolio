// Filmin sesi. Kapalı başlar; düğmeye basılınca kurulur. Olay sesleri burada üretilir.
// lokanta.mp3: gerçek lokanta uğultusu, freesound.org/s/501025, edlundart, CC0. Yalnız ses açılınca iner.
const kis = k => Math.min(1, Math.max(0, k)), gec = (t, a, b) => { const k = kis((t - a) / (b - a)); return k * k * (3 - 2 * k); }, arasi = (t, a, b, y = .2) => gec(t, a, a + y) * (1 - gec(t, b - y, b));
const zar = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, PI2 = Math.PI * 2;

// uzun sesler bir kez hesaplanır, dikişsiz döner
const tampon = (c, sn, f) => { const n = Math.round(sn * c.sampleRate), x = Math.round(.4 * c.sampleRate), b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const y = f(n + x, c.sampleRate, zar(91 + k * 7)), d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = i < x ? y[i] * Math.sqrt(i / x) + y[n + i] * Math.sqrt(1 - i / x) : y[i]; } return b; };
const rms = (y, h) => { let e = 0; for (const v of y) e += v * v; const g = h / Math.sqrt(e / y.length || 1); for (let i = 0; i < y.length; i++) y[i] *= g; return y; };
// tava: ince hışırtı + çıtırtılar
const cizirti = (n, sr, R) => { const y = new Float32Array(n); let a = 0, b = 0, g = 1, h = 1; for (let i = 0; i < n; i++) { const w = R() * 2 - 1; a += .55 * (w - a); if (i % 900 === 0) h = .55 + R() * .6; g += (h - g) * .0008; y[i] = (w - a) * g * .5; if (R() < 26 / sr) b = .6 + R() * 1.6; b *= .985; y[i] += (R() * 2 - 1) * b; } return rms(y, .12); };
const hisirti = (n, sr, R) => { const y = new Float32Array(n); for (let i = 0; i < n; i++) y[i] = R() * 2 - 1; return rms(y, .25); };

export const sesKur = (c, kayit) => {
  const ana = c.createGain(), sik = c.createDynamicsCompressor(), oda = c.createConvolver(), odaG = c.createGain(); ana.gain.value = 0; sik.threshold.value = -16; sik.ratio.value = 5; ana.connect(sik).connect(c.destination);
  { const n = Math.round(c.sampleRate * .7), b = c.createBuffer(2, n, c.sampleRate), R = zar(5); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let a = 0; for (let i = 0; i < n; i++) { a += .35 * (R() * 2 - 1 - a); d[i] = a * Math.exp(-i / c.sampleRate * 8); } } oda.buffer = b; odaG.gain.value = .5; oda.connect(odaG).connect(ana); }
  const beyaz = tampon(c, 2, hisirti);
  const surekli = (b, tip, f, q, pan = 0) => { const s = c.createBufferSource(), y = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = b; s.loop = true; y.type = tip; y.frequency.value = f; y.Q.value = q; g.gain.value = 0; p.pan.value = pan; s.connect(y).connect(g).connect(p).connect(ana); s.start(); return { g: g.gain, f: y.frequency, p: p.pan }; };
  const tava = surekli(tampon(c, 3, cizirti), 'bandpass', 4200, .5, -.3);
  // lokanta kaydı: başı sonuna karıştırılır, döngü yeri duyulmaz
  let salon; kayit?.then(b => c.decodeAudioData(b)).then(b => {
    const d = b.getChannelData(0), x = Math.round(1.5 * b.sampleRate), n = d.length - x, y = c.createBuffer(1, n, b.sampleRate), e = y.getChannelData(0); for (let i = 0; i < n; i++) e[i] = i < x ? d[i] * Math.sqrt(i / x) + d[n + i] * Math.sqrt(1 - i / x) : d[i];
    salon = surekli(y, 'lowpass', 7000, .3);
  }).catch(h => console.warn('Lokanta sesi yüklenemedi', h));
  // motor: dört zamanlı patırtı, git gide uzaklaşır
  const mo = { a: c.createOscillator(), b: c.createOscillator(), y: c.createBiquadFilter(), g: c.createGain(), p: c.createStereoPanner() }; mo.a.type = 'sawtooth'; mo.b.type = 'square'; mo.y.type = 'lowpass'; mo.y.Q.value = 1.2; mo.g.gain.value = 0; { const g = c.createGain(); g.gain.value = .5; mo.b.connect(g).connect(mo.y); } mo.a.connect(mo.y); mo.y.connect(mo.g).connect(mo.p).connect(ana); mo.a.start(); mo.b.start();

  // tek seferlik sesler
  const cikis = (pan, g, yanki = .4) => { const o = c.createGain(), p = c.createStereoPanner(), e = c.createGain(); o.gain.value = g; p.pan.value = pan; e.gain.value = yanki; o.connect(p).connect(ana); p.connect(e).connect(oda); return o; };
  const nota = (o, f, w, g, d, tip = 'sine', a = .004) => { const s = c.createOscillator(), e = c.createGain(); s.type = tip; s.frequency.value = f; e.gain.setValueAtTime(0, w); e.gain.linearRampToValueAtTime(g, w + a); e.gain.setTargetAtTime(0, w + a, d / 4); s.connect(e).connect(o); s.start(w); s.stop(w + d * 2 + .1); };
  const nefes = (o, w, f, q, g, a, d, f2 = f) => { const s = c.createBufferSource(), y = c.createBiquadFilter(), e = c.createGain(); s.buffer = beyaz; y.type = 'bandpass'; y.Q.value = q; y.frequency.setValueAtTime(f, w); y.frequency.exponentialRampToValueAtTime(f2, w + a + d); e.gain.setValueAtTime(0, w); e.gain.linearRampToValueAtTime(g, w + a); e.gain.setTargetAtTime(0, w + a, d / 4); s.connect(y).connect(e).connect(o); s.start(w, (f * .7 % 100) / 100); s.stop(w + a + d * 1.8); };
  const cal = {
    catal: (w, p, g) => { const o = cikis(p, g, .7), k = 1 + (p * 977 % 1) * .12; [2350, 3920, 5680, 7900].forEach((f, i) => nota(o, f * k, w, .3 / (i + 1), .22 - i * .04, 'sine', .001)); nefes(o, w, 5200, 1, .25, .001, .02); },
    tabak: (w, p, g) => { const o = cikis(p, g, .6); [880, 1730, 2890].forEach((f, i) => nota(o, f, w, .35 / (i + 1), .16, 'sine', .001)); nefes(o, w, 1500, .8, .5, .001, .04); },
    kagit: (w, p, g) => { const o = cikis(p, g, .3); nefes(o, w, 3200, .7, .6, .02, .07, 5200); nefes(o, w + .08, 4600, .8, .4, .015, .05, 2800); },
    tik: (w, p, g) => { const o = cikis(p, g, .25); nota(o, 1150, w, .5, .05, 'sine', .001); nota(o, 2300, w, .15, .03, 'sine', .001); },
    gonder: (w, p, g) => { const o = cikis(p, g, .5); nota(o, 659, w, .4, .16, 'triangle'); nota(o, 988, w + .09, .45, .3, 'triangle'); },
    gelen: (w, p, g) => { const o = cikis(p, g, .5); nota(o, 784, w, .4, .14, 'triangle'); nota(o, 784, w + .16, .35, .2, 'triangle'); },
    ding: (w, p, g) => { const o = cikis(p, g, .9); [[1319, 0], [1760, .16]].forEach(([f, d]) => { nota(o, f, w + d, .5, 1.3, 'sine', .002); nota(o, f * 2.76, w + d, .1, .5, 'sine', .001); nota(o, f * 2, w + d, .12, .8, 'sine', .002); }); },
    telefon: (w, p, g) => { const o = cikis(p, g, .6); for (let i = 0; i < 9; i++) [1240, 1570].forEach(f => nota(o, f, w + i * .05, .28, .07, 'triangle', .002)); },
    ruzgar: (w, p, g, d, a, b) => nefes(cikis(p, g, .4), w, a, .8, .6, d * .55, d * .5, b),
    parilti: (w, p, g) => { const o = cikis(p, g, .9); [523, 659, 784, 1047].forEach((f, i) => nota(o, f, w + i * .075, .3, .7, 'sine', .006)); },
    odendi: (w, p, g) => { const o = cikis(p, g, .8); [659, 831, 988, 1319].forEach((f, i) => nota(o, f, w + i * .085, .34, i === 3 ? 1.1 : .35, 'triangle')); },
    mars: (w, p, g) => { const o = cikis(p, g, .2); for (let i = 0; i < 6; i++) nefes(o, w + i * .065, 420, 1.4, .8, .006, .04); },
    kapanis: (w, p, g) => { const o = cikis(p, g, 1); [262, 392, 523, 659].forEach((f, i) => nota(o, f, w + i * .12, .28, 2, 'sine', .03)); }
  };
  // zaman çizelgesi: [saniye, ses, sağ-sol, yükseklik, ...]
  const R = zar(23), O = [[1.5, 'ruzgar', 0, .22, 2, 260, 900]];
  for (let i = 0; i < 11; i++) O.push([4.35 + i * .4 + R() * .18, 'kagit', R() * 1.2 - .7, .1 + R() * .08]);
  for (let t = 4.4; t < 9.3; t += .22 + R() * .4) O.push([t, R() < .6 ? 'catal' : 'tabak', R() * 1.4 - .7, .05 + R() * .06]);
  for (let t = 11.8; t < 42.5; t += .9 + R() * 1.9) O.push([t, R() < .75 ? 'catal' : 'tabak', .1 + R() * .7, .018 + R() * .03]);
  O.push([9.3, 'ruzgar', 0, .34, 1.5, 500, 2600], [10.95, 'parilti', 0, .17], ...[13.42, 13.655, 13.89].map(t => [t, 'tik', .1, .3]), [14.2, 'gonder', .1, .26], [15.6, 'gelen', -.35, .2], [18.45, 'tik', -.2, .22], [19.05, 'ding', .05, .26], [21.15, 'tabak', -.2, .1], [23.1, 'tabak', .15, .17], [23.26, 'tabak', .2, .14], [23.42, 'tabak', .1, .15],
    [23.95, 'telefon', -.35, .13], [26.9, 'gelen', -.3, .18], [29.5, 'tik', -.2, .22], [29.6, 'kagit', -.2, .22], [30.15, 'ding', -.1, .24], [32.2, 'kagit', -.2, .3], [34.2, 'mars', .05, .3], [37.25, 'parilti', 0, .1], [38.45, 'tik', 0, .3], [39.75, 'gelen', -.35, .16], [41, 'odendi', 0, .22], [42.3, 'ruzgar', 0, .22, 2, 900, 260], [44.4, 'kapanis', 0, .26]);
  O.sort((a, b) => a[0] - b[0]);
  let son = -1, sesli = false; const ayar = (p, v, s = .05) => p.setTargetAtTime(v, c.currentTime, s);
  return {
    // her karede: süren seslerin yüksekliği saniyeye bağlıdır, tek seferlikler yalnız oynarken çalar
    kare: (t, oynuyor, acik = true) => {
      const v = oynuyor && acik; if (v !== sesli) { sesli = v; ayar(ana.gain, v ? .9 : 0, .04); }
      if (salon) { const ic = gec(t, 1.5, 3.6) * (1 - gec(t, 42.3, 44.2)), telas = gec(t, 4.2, 6.5) * (1 - gec(t, 9.3, 10.8)); ayar(salon.g, .05 + .3 * ic + .4 * telas, .12); }
      const git = kis((t - 35) / 4) ** 1.9;
      ayar(tava.g, .17 * Math.max(arasi(t, 3, 4.7), arasi(t, 15.9, 17.95), arasi(t, 27, 28.95)));
      const m = arasi(t, 34.45, 39.4, .35) * (1 - kis(git * 1.25)) ** 1.3, d = 46 + 34 * gec(t, 34.9, 36) + 22 * gec(t, 36, 38); ayar(mo.g.gain, .13 * m); ayar(mo.a.frequency, d + Math.sin(t * 21) * 1.6); ayar(mo.b.frequency, d / 2 + Math.sin(t * 17) * .8); ayar(mo.y.frequency, 260 + 420 * gec(t, 35, 36.4) * (1 - git)); ayar(mo.p.pan, kis(git * 1.4) * .85);
      if (v && t > son && t - son < .3) for (const [s, ad, ...a] of O) if (s > son && s <= t) cal[ad](c.currentTime + .005, ...a);
      son = t;
    }
  };
};

// düğmeye bağlı, tembel kurulan sürüm
export const sesli = dugme => {
  let c, s, acik = false, uyku, t0 = 0, o0 = false;
  const yaz = () => { dugme.setAttribute('aria-pressed', acik); dugme.querySelector('span').textContent = acik ? 'Sesi kapat' : 'Sesi aç'; };
  const kare = (t, o) => { t0 = t; if (!s) { o0 = o; return; } if (acik && o && c.state !== 'running') c.resume(); if (o !== o0) { clearTimeout(uyku); if (!o) uyku = setTimeout(() => c.suspend(), t >= 46.9 ? 1500 : 300); } o0 = o; s.kare(t, o, acik); };
  dugme.onclick = () => { acik = !acik; try { if (!c) { c = new (window.AudioContext || window.webkitAudioContext)(); s = sesKur(c, fetch(new URL('lokanta.mp3?v=1', import.meta.url)).then(y => { if (!y.ok) throw new Error(y.status); return y.arrayBuffer(); })); } if (acik) { clearTimeout(uyku); c.resume(); } } catch (h) { console.warn('Ses açılamadı', h); acik = false; } yaz(); kare(t0, o0); };
  yaz(); return { kare };
};
