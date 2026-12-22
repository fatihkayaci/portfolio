// İş sayfalarında binanın içi: çizici, kaydırma, kamera ve büyüyen ekran görüntüsü. Sahneler (ic-sophram-kaynak.js …) bunu kullanır.
import * as T from 'three';
import { RoomEnvironment } from 'ortam';
const kis = x => Math.min(1, Math.max(0, x)), yum = k => k * k * (3 - 2 * k), mix = (a, b, k) => a + (b - a) * k;
const V = a => new T.Vector3(...a);

// tıklayınca tam ekran açılan görüntü; betik çalışmazsa bağlantı resmi açar
const buyut = () => {
  const d = document.createElement('dialog'); d.className = 'buyuk'; d.innerHTML = '<div class="kaydir"><img alt=""></div><button type="button" class="kapat">Kapat</button>'; document.body.append(d);
  const r = d.querySelector('img'), kapat = () => d.close(); d.querySelector('.kapat').onclick = kapat; d.onclick = e => { if (e.target !== r) kapat(); };
  document.querySelectorAll('a.buyut').forEach(a => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || !d.showModal) return; e.preventDefault(); const k = a.querySelector('img'); r.src = a.href; r.alt = k.alt; d.setAttribute('aria-label', k.alt); d.showModal(); }));
};

export const sayfa = ({ yedek, zemin }) => {
  buyut();
  const kutu = document.querySelector('.sahne-kap'), tuval = document.querySelector('#sahne'), olay = document.querySelector('.olay'), azHareket = matchMedia('(prefers-reduced-motion:reduce)').matches, darMi = () => innerWidth / innerHeight < 1.15;
  let r; try { r = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' }); } catch (h) { const i = new Image(); i.src = yedek; i.alt = ''; i.className = 'yedek'; tuval.replaceWith(i); throw h; }   // 3D açılmıyorsa sabit resim
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  const sc = new T.Scene(); sc.background = new T.Color(zemin); sc.fog = new T.Fog(zemin, 60, 130); sc.environment = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .32;
  const cam = new T.PerspectiveCamera(40, 1, .1, 320), bolum = [...document.querySelectorAll('.bolum')];
  let ciz = () => {}, dur = null, ek = { k: 0, yon: 0 };
  return {
    sc, cam, r, dar: darMi(), yenidenCiz: () => ciz(),
    yaklas: h => new Promise(coz => { ek.coz?.(false); if (h) ek.h = h; Object.assign(ek, { yon: h ? 1 : -1, coz }); if (azHareket) { ek.k = ek.yon = 0; ek.coz = null; coz(true); } }),   // kamera duraktan ayrılıp h'ye gider { p, l, f, oy }; null: yerine döner
    durdur: f => { dur = f; },   // film açıkken bina çizilmez; başka kata kaydırılırsa f filmi kapatır
    // Kaydırma yalnız hedef durağı seçer; geçişi ve olayı sayfa kendi hızında oynatır.
    // Komşu durağa: yazı kaybolur, kamera yoldan yürür, varırken yeni yazı gelir. Durak atlanırsa: kısa kararma, doğrudan hedef.
    // q kameranın yeri (0 = binanın önü, 1 = birinci oda, 1.5 = yolun ortası) · b olayı oynayan durak · s olayın saniyesi
    // bitir: duraktan ayrılırken olay geri sarılmaz, hızla sonuna varır ve öyle kalır (tekrar oynatınca yine başa döner)
    // kes: [çekil, dur, gir] saniye; yol ara noktada (binanın kesiti) bekler. kat: durağın katı; asansör panelinden uzak kata basılınca kararma yerine kesitten (KS) geçilir
    // cik: olay toparlanıyor (0-1, yoksa null) · dokun: fareye tepki verenler [{ b, kutu, k }]
    basla({ kare, kapiZ, durak, yazi, hazirla, dokun = [], hava, bitir = false, KS }) {
      const D = durak, SON = D.length - 1, fare = { x: 0, y: 0, sx: 0, sy: 0, px: -9, py: -9, tut: null }, egri = l => new T.CatmullRomCurve3(l.map(V), false, 'centripetal');
      const bacak = D.slice(1).map((d, i) => ({ p: egri([D[i].p, ...(d.ara || []), d.p]), l: egri([D[i].l, ...(d.arabak || []), d.l]), f: [D[i].f, d.f] }));
      const topla = l => l.reduce((a, b) => a + b, 0), kg = (B, y) => { const c = B.kes; if (!c) return yum(y); const T0 = topla(c), z = y * T0; return z < c[0] ? .5 * yum(z / c[0]) : z < c[0] + c[1] ? .5 : .5 + .5 * yum((z - c[0] - c[1]) / c[2]); };
      bacak.forEach((B, i) => { B.kes = D[i + 1].kes; if (B.kes) D[i + 1].sure = topla(B.kes); });
      const uzak = {}, yolu = (a, h) => { const x = Math.min(a, h), z = Math.max(a, h); return z - x === 1 ? bacak[x] : uzak[x + '-' + z] ??= { p: egri([D[x].p, KS.p, D[z].p]), l: egri([D[x].l, KS.l, D[z].l]), f: [D[x].f, D[z].f], kes: KS.kes }; };
      // dış kabuk: durak içeride mi (ic; yazılmamışsa ilk durak dışarıda, ötekiler içeride), yolun neresinde kapıdan geçiliyor
      const icMi = D.map((d, i) => d.ic ?? i > 0), gecK = bacak.map((B, i) => { if (icMi[i] === icMi[i + 1]) return 0; const v = new T.Vector3(); let k = 0; while (k < 1 && (B.p.getPoint(yum(k), v).z > kapiZ) !== icMi[i]) k += .002; return k; });
      const kabuk = (i, y) => { const a = icMi[i], K = gecK[i]; if (i === SON || a === icMi[i + 1]) return { iceride: a, kapiA: +a, ac: +a }; return a ? { iceride: y < K, kapiA: 1 - yum(kis((y - K - .06) / .3)), ac: 1 - kis(y / K) } : { iceride: y >= K, kapiA: yum(kis((y - K * .45) / (K * .4))), ac: kis((y - K) / (1 - K)) }; };
      const poz = { p: new T.Vector3(), l: new T.Vector3(), f: 40 }, soz = bolum.map(e => e.querySelector('.soz')), perdeE = document.createElement('div'); perdeE.className = 'kararma'; kutu.append(perdeE);
      let q = 0, t = 0, son = 0, W, H, n = 0, sonYazi, oran = 9, top = 0, say = 0, elle = false, istek = -1, b = 0, s = 0, cik = null, g = null, perde = 0, itme = 0, serbest = 1, yB = 0, yO = 1, hd = 0, hdT = 0, kayT = 0, kirli = true;

      // ---- kaydırma → durak. Bölüm boyu = ADIM + ekrana sığmayan yazı payı (tas); pay kadar kaydırınca yazı kayar
      let bas = [], tas = [], ADIM = 600;
      const olc = () => {
        const dar = darMi(), boyu = dar ? kutu.offsetHeight / .46 : innerHeight, alan = dar ? boyu - kutu.offsetHeight : boyu; ADIM = boyu * .7;
        tas = soz.map(e => Math.max(0, Math.ceil(e.scrollHeight - alan))); bolum.forEach((e, i) => e.style.height = (i < SON ? ADIM : Math.max(innerHeight, boyu) + 2) + tas[i] + 'px'); bas = bolum.map(e => e.offsetTop - bolum[0].offsetTop);
      };
      const sec = () => { const y = scrollY; let i = 0; while (i < SON && y >= bas[i + 1] - ADIM / 2) i++; if (Math.abs(i - hd) === 1 && Math.abs(y - (bas[Math.max(i, hd)] - ADIM / 2)) < ADIM * .04) return hd; return i; };
      const git = (i, dip) => scrollTo({ top: bas[i] + (dip ? tas[i] : 0), behavior: 'instant' });

      // ---- kenardaki durak göstergesi; bölümlerde kat adı (data-kat) varsa asansör paneli
      const katli = !!bolum[0].dataset.kat, nav = document.createElement('nav'); nav.className = katli ? 'asansor' : 'duraklar'; nav.setAttribute('aria-label', katli ? 'Asansör' : 'Sayfadaki duraklar');
      const nokta = bolum.map((e, i) => { const d = document.createElement('button'); d.type = 'button'; d.innerHTML = '<span></span>'; d.firstChild.textContent = e.dataset.kat || e.querySelector('h1,h2').textContent; if (e.dataset.yer) d.firstChild.append(' ', Object.assign(document.createElement('small'), { textContent: e.dataset.yer })); d.onclick = () => { istek = i; git(i); }; nav.append(d); return d; });
      const isaretle = () => nokta.forEach((d, i) => i === hd ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));

      ciz = () => {
        const G = g?.yol ? g : g?.onceki && !g.cikis ? g.onceki : null; let i = Math.min(SON, Math.floor(q + 1e-6)), hi = Math.min(SON, i + 1), y = i === SON ? 0 : Math.max(0, q - i);
        if (G) { i = Math.min(G.a, G.h); hi = Math.max(G.a, G.h); y = G.a < G.h ? G.u : 1 - G.u; } if (y >= 1) { i = hi; hi = Math.min(SON, i + 1); y = 0; }
        const B = i === SON ? bacak[SON - 1] : yolu(i, hi), k = i === SON ? 1 : kg(B, y); B.p.getPoint(k, poz.p); B.l.getPoint(k, poz.l); poz.f = mix(B.f[0], B.f[1], k);
        if (i === 0 && !azHareket && !elle) poz.p.lerp(poz.l, -.12 * (1 - yum(kis(t / 2.8))) * (1 - k));   // açılışta hafifçe yaklaşır
        if (itme > 0) poz.p.lerp(poz.l, .07 * itme * itme);   // kararmadan çıkarken yerine süzülür
        const kb = kabuk(i, y), dar = darMi(), a = (dar ? 1 : .53) * W / H; const E = yum(ek.k); if (E > 0) { poz.p.lerp(ek.h.pv ??= V(ek.h.p), E); poz.l.lerp(ek.h.lv ??= V(ek.h.l), E); }
        cam.fov = mix(2 * Math.atan(Math.tan(poz.f * Math.PI / 360) * Math.max(1, .92 / a)) * 180 / Math.PI, ek.h?.f || 0, E); cam.aspect = W / H; if (dar) cam.clearViewOffset(); else cam.setViewOffset(W, H, -.2 * W * (1 - E), (ek.h?.oy || 0) * E, W, H);   // sahne tüm genişlikte, ortası sağda
        cam.position.copy(poz.p); cam.lookAt(poz.l); const u = Math.min(14, poz.p.distanceTo(poz.l)) * serbest * (1 - E); cam.translateX(fare.sx * u * .045); cam.translateY(-fare.sy * u * .025); cam.lookAt(poz.l); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
        const ayril = bitir && g && cik !== null, kal = cik === null || ayril ? 1 : 1 - kis(cik * 4);
        kare({ t, b, s: ayril ? mix(s, D[b].son, yum(kis(cik * 2.2))) : s, cik: ayril ? null : cik, kal, ...kb, i, hi, y, cam, yak: E }); if (n++ % (dar ? 3 : 2) === 0 || azHareket || elle) r.shadowMap.needsUpdate = true; r.render(sc, cam);
        const z = g || cik !== null ? '' : (yazi[b].find(o => s >= o[0] && s < o[1]) || [])[2] || ''; if (z !== sonYazi) { sonYazi = z; olay.classList.toggle('gor', !!z); if (z) olay.textContent = z; }
        perdeE.style.opacity = yum(perde);
      };

      // ---- yazı: ekranda hep en çok bir tane; eskisi tamamen kaybolmadan yenisi gelmez
      const yaziKoy = () => soz.forEach((e, j) => { const o = j === yB ? yO : 0, kay = Math.min(tas[j], Math.max(0, scrollY - bas[j])); e.style.opacity = o; e.style.transform = `translateY(${-kay + (azHareket ? 0 : (1 - o) * 16)}px)`; e.classList.toggle('gizli', o < .5); const m = kay > 4 && !darMi() ? `linear-gradient(transparent ${kay + 74}px,#000 ${kay + 104}px)` : ''; if (e.style.maskImage !== m) e.style.maskImage = m; });   // uzun yazı kayarken üstteki menünün altına girmez
      const yaziYurut = dt => { const ist = !g ? b : g.yol ? (g.u > .74 && g.hiz > 0 ? g.h : -1) : g.cikis && perde < .55 ? g.h : -1; if (yB !== ist) { yO -= dt / .2; if (yO <= 0 || yB < 0) { yO = 0; yB = ist; } } else if (yB >= 0) yO = Math.min(1, yO + dt / .28); yaziKoy(); };

      const gecis = (dt, ms) => {
        const h = sec(); if (h !== hd) { hd = h; hdT = ms; isaretle(); }
        if (!g && h !== b) { cik ??= 0; const kat = KS && istek === h && D[b].kat !== undefined && D[h].kat !== undefined && D[b].kat !== D[h].kat; g = (Math.abs(h - b) === 1 || kat) && !azHareket ? { yol: 1, a: b, h, u: 0, hiz: 1, kes: yolu(b, h).kes, sure: yolu(b, h).kes ? topla(yolu(b, h).kes) : D[Math.max(b, h)].sure } : { h, onceki: null }; if (ek.yon > 0 || ek.k > 0) { ek.coz?.(false); ek.coz = null; ek.yon = -1; } } if (g) istek = -1;
        if (g?.yol && h !== g.h) {
          if (h === g.a) g = { ...g, a: g.h, h: g.a, u: 1 - g.u, hiz: -g.hiz };   // vazgeçti: aynı yoldan geri
          else if (g.u < .85 || Math.abs(h - g.h) > 1) g = { h, onceki: g };
        }
        if (g?.yol) {
          g.hiz += (1 - g.hiz) * (1 - Math.exp(-dt * 12)); if (yB < 0 || yB === g.h) { const c = g.kes, z = c && (g.a < g.h ? g.u : 1 - g.u) * g.sure, cb = c && c[1] > .5 && g.a > g.h && z > c[0] && z < c[0] + c[1] ? 9 : 1; g.u = kis(g.u + g.hiz * cb * dt / g.sure); } q = mix(g.a, g.h, g.u);   // uzun bekleme yalnız ileri giderken
          if (g.u >= 1) { q = g.h; if (g.h !== b) { b = g.h; s = 0; cik = null; } else if (bitir) { s = D[b].son; cik = null; } g = null; }
        } else if (g) {
          const o = g.onceki; if (!g.cikis) {
            if (o) { o.hiz *= Math.exp(-dt * 4); o.u = kis(o.u + o.hiz * dt / o.sure); q = mix(o.a, o.h, o.u); }
            perde = Math.min(1, perde + dt / .26); if (perde === 1 && ms - hdT > 90 && (ms - kayT > 110 || ms - hdT > 480)) { q = b = g.h = h; s = azHareket ? D[h].son : 0; cik = null; itme = azHareket ? 0 : 1; g = { h, cikis: 1 }; }
          } else if (h !== g.h) g = { h, onceki: null };
          else { perde = Math.max(0, perde - dt / .5); if (perde === 0) g = null; }
        }
        itme = Math.max(0, itme - dt / .9); serbest += ((g ? 0 : 1) - serbest) * (1 - Math.exp(-dt * (g ? 9 : 2.5)));
        if (cik !== null) { cik += dt / .8; if (cik >= 1) { cik = 1; if (!g) { cik = null; s = 0; } } }
        else if (!g) s = azHareket ? D[b].son : Math.min(D[b].son, s + dt);
      };

      // ---- fare: yalnız gerçek farede; üstüne gelinen tepki verir, tıklayınca olay baştan oynar (o.tik varsa onu yapar)
      const isin = new T.Raycaster(), nk = new T.Vector2();
      const dokunma = dt => {
        let v = null; if (!g && fare.px >= 0) { nk.set(fare.px / W * 2 - 1, 1 - fare.py / H * 2); isin.setFromCamera(nk, cam); v = isin.intersectObjects(dokun.filter(o => o.b.includes(b)).map(o => o.kutu), false)[0]?.object || null; }
        if (v !== fare.tut) { fare.tut = v; document.body.classList.toggle('tut', !!v); } dokun.forEach(o => { o.k += ((o.kutu === v ? 1 : 0) - o.k) * (1 - Math.exp(-dt * 9)); });
      };
      const don = ms => {
        const gecen = Math.max(0, ms - son), dt = Math.min(.1, gecen / 1000); son = ms; if (dur) { if (sec() !== hd) dur(true); return; } if (!azHareket) t += dt;
        if (ek.yon) { ek.k = kis(ek.k + ek.yon * dt / (ek.yon > 0 ? 1.15 : .8)); if (ek.k === (ek.yon > 0 ? 1 : 0)) { ek.yon = 0; const f = ek.coz; ek.coz = null; if (!dur) ciz(); f?.(true); } }
        if (t > 3 && gecen < 200) { top += gecen; if (++say === 60) { if (top / say > 22 && oran > 1) { oran = Math.max(1, r.getPixelRatio() - .25); boy(); } top = say = 0; } }   // cihaz zorlanırsa çözünürlük bir kademe iner
        const g0 = g, b0 = b; gecis(dt, ms); yaziYurut(dt);
        if (azHareket) { if (g || g0 || b !== b0 || kirli) { kirli = false; ciz(); } return; }
        fare.sx += (fare.x - fare.sx) * (1 - Math.exp(-dt * 2.6)); fare.sy += (fare.y - fare.sy) * (1 - Math.exp(-dt * 2.6)); dokunma(dt); ciz();
      };
      const boy = () => { olc(); W = kutu.clientWidth; H = kutu.clientHeight; if (!W || !H) return; r.setPixelRatio(Math.min(devicePixelRatio || 1, darMi() ? 1.6 : 1.75, oran)); r.setSize(W, H, false); kirli = true; ciz(); };
      if (!azHareket) {
        addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; fare.x = e.clientX / innerWidth * 2 - 1; fare.y = e.clientY / innerHeight * 2 - 1; const bos = !e.target.closest?.('a,button,dialog,.soz>*') && e.clientY < H; fare.px = bos ? e.clientX : -9; fare.py = e.clientY; }, { passive: true });
        document.documentElement.addEventListener('pointerleave', () => { fare.x = fare.y = 0; fare.px = -9; });
        addEventListener('pointerup', e => { if (e.pointerType === 'mouse' && e.button === 0 && fare.tut && fare.px >= 0 && !g && cik === null) { const o = dokun.find(o => o.kutu === fare.tut); o.tik ? o.tik() : cik = 0; } });
      }
      const adres = () => { const j = bolum.findIndex(e => e.id && '#' + e.id === location.hash); if (j >= 0) git(j); }; addEventListener('hashchange', adres);   // is/sophram.html#sinema
      addEventListener('scroll', () => { kayT = performance.now(); yaziKoy(); }, { passive: true }); addEventListener('resize', olc);
      // klavyeyle başka durağın bağlantısına gelinirse o durağa git
      addEventListener('focusin', e => { const j = bolum.findIndex(b => b.contains(e.target)); if (j < 0) return; if (j !== sec()) git(j); if (tas[j] && e.target.matches(':focus-visible')) git(j, e.target.offsetTop > soz[j].clientHeight / 2); });
      Promise.all(['900 40px Archivo', '700 60px Fr', '700 40px Dm'].map(f => document.fonts.load(f, 'Şğı'))).catch(() => {}).then(() => {
        const y = scrollY; document.body.classList.add('canli'); document.body.append(nav); hazirla?.(); olc(); scrollTo({ top: y, behavior: 'instant' }); adres();
        W = kutu.clientWidth; H = kutu.clientHeight; elle = true; D.forEach((d, i) => { q = b = i; s = d.son / 2; ciz(); }); elle = false;   // bütün odalar bir kez çizilir, ilk geçiş takılmaz
        hd = q = b = yB = sec(); s = 0; if (azHareket) s = D[b].son; isaretle(); new ResizeObserver(boy).observe(kutu); boy(); yaziKoy(); kutu.classList.add('hazir');
        const dongu = () => { son = performance.now(); r.setAnimationLoop(document.hidden ? null : don); }; dongu(); document.addEventListener('visibilitychange', dongu);
      });
      if (location.hostname === '127.0.0.1') window.IC = { sc, r, cam,   // yalnız yerelde: kareye git, durumu oku
        an: (y, sn) => { r.setAnimationLoop(null); elle = true; q = y; b = Math.round(y); s = sn; t = sn; g = cik = null; ciz(); ciz(); }, cizim: () => r.info.render,
        yer: () => ({ q: +q.toFixed(3), hd, b, s: +s.toFixed(2), tur: g ? g.yol ? 'yol' : 'karar' : '-', perde: +perde.toFixed(2), cik, yazi: soz.map(e => +(+e.style.opacity).toFixed(2)), hava: hava?.() || [], p: cam.position.toArray().map(x => +x.toFixed(2)), tut: !!fare.tut, k: dokun.map(o => +o.k.toFixed(2)) }) };
    },
  };
};
