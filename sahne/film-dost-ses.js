// "Dost" filminin sesi. Efektleri sahne/film-leyla-ses.js üretir; anlatım tek ses dosyasından cümle cümle çalınır. Zaman çizelgesi dışarıdan gelir.
import { sesKur } from './film-leyla-ses.js';
// anlatim: { url, cumle: [[filmdeki saniye, dosyada baş, dosyada son], ...] }. Dosya ancak ses açılınca iner. anlatim yoksa yalnız efektler çalar.
export const sesli = (dugme, olaylar, sure, anlatim) => {
  let c, s, efekt, konusma, ses, iniyor, acik = false, uyku, t0 = 0, o0 = false, calan = null, kisik = false; const kayit = [];   // kayit: denetim için, [ne oldu, cümle, film saniyesi, dosya saniyesi, ses saati]
  const yaz = () => { dugme.setAttribute('aria-pressed', acik); dugme.setAttribute('aria-label', acik ? 'Sesi kapat' : 'Sesi aç'); dugme.querySelector('span').textContent = acik ? 'Sesi kapat' : 'Sesi aç'; };
  const sus = t => { if (!calan) return; const { d, g, i } = calan, w = c.currentTime; calan = null; g.gain.cancelScheduledValues(w); g.gain.setTargetAtTime(0, w, .012); d.stop(w + .08); kayit.push(['sus', i, t, 0, w]); };
  const basla = (i, t) => { const [a, b, e] = anlatim.cumle[i], k = Math.max(0, t - a), d = c.createBufferSource(), g = c.createGain(), w = c.currentTime + .01; d.buffer = ses; g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(1, w + (k > .05 ? .03 : .004)); d.connect(g).connect(konusma); d.start(w, b + k, Math.max(.01, e + .12 - b - k)); calan = { d, g, i, w, k }; d.onended = () => { if (calan?.d === d) calan = null; }; kayit.push(['bas', i, t, b + k, w]); };
  const konus = (t, o) => {
    if (!anlatim) return;
    const i = anlatim.cumle.findIndex(([a, b, e]) => t >= a && t < a + e - b), v = o && acik && ses && c.state === 'running' && i >= 0;
    if (v !== kisik) { kisik = v; efekt.gain.setTargetAtTime(v ? .3 : 1, c.currentTime, v ? .06 : .25); }   // konuşurken efektler kısılır
    if (!o || !acik) return sus(t); if (!v) { if (calan && Math.abs(t - anlatim.cumle[calan.i][0] - calan.k - (c.currentTime - calan.w)) > .3) sus(t); return; }
    if (calan && (calan.i !== i || Math.abs(calan.k + c.currentTime - calan.w - (t - anlatim.cumle[i][0])) > .15)) sus(t); if (!calan) basla(i, t);   // sarıldıysa ya da film takıldıysa cümlenin o yerinden sürer
  };
  const kare = (t, o) => { t0 = t; if (!s) { o0 = o; return; } if (acik && o && c.state !== 'running') c.resume(); if (o !== o0) { clearTimeout(uyku); if (!o) uyku = setTimeout(() => c.suspend(), t >= sure - .1 ? 2200 : 300); } o0 = o; s.kare(t, o, acik); konus(t, o); };
  const indir = () => !anlatim ? Promise.resolve() : iniyor ||= fetch(anlatim.url).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(b => c.decodeAudioData(b)).then(b => { ses = b; }).catch(h => { console.warn('Anlatım yüklenemedi, film efektlerle sürüyor', h); iniyor = null; });
  const ac = v => {
    if (v !== acik) { acik = v; try { if (!c) { c = new (window.AudioContext || window.webkitAudioContext)(); efekt = c.createGain(); konusma = c.createGain(); konusma.gain.value = 1.1; efekt.connect(c.destination); konusma.connect(c.destination); s = sesKur(new Proxy(c, { get: (o, k) => k === 'destination' ? efekt : typeof o[k] === 'function' ? o[k].bind(o) : o[k] }), olaylar); } if (acik) { clearTimeout(uyku); c.resume(); } } catch (h) { console.warn('Ses açılamadı', h); acik = false; } yaz(); kare(t0, o0); }
    return acik ? indir() : Promise.resolve();
  };
  dugme.onclick = () => ac(!acik); yaz(); return { kare, ac, kayit, durum: () => ({ acik, hazir: !!ses, saat: c?.state, calan: calan?.i ?? -1, efekt: efekt?.gain.value }) };
};
