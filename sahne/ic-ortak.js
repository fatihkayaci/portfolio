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

// Tıklanabilen yerlerin tek işareti: sarı yuvarlak düğme. oynat: film · arti: okunacak şey · ok: gidilecek yer (don: okun yönü, derece)
const SIMGE = { oynat: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>', arti: '<path d="M12 5v14M5 12h14"/>', ok: '<path d="M5 12h14M13 6l6 6-6 6"/>' };
const isaretYap = o => { const e = document.createElement(o.href ? 'a' : 'button'); if (o.href) e.href = o.href; else e.type = 'button'; e.className = 'isaret' + (o.buyuk ? ' buyuk' : '') + (o.etiket ? ' etiketli' : ''); e.setAttribute('aria-label', o.ad || o.yazi);
  e.innerHTML = `<i><svg viewBox="0 0 24 24" style="rotate:${o.don || 0}deg">${SIMGE[o.tur]}</svg></i><span class="uzun"></span><span class="kisa"></span>${o.etiket ? '<span class="etiket"></span>' : ''}`; if (o.etiket) e.querySelector('.etiket').textContent = o.etiket; e.querySelector('.uzun').textContent = o.yazi; e.querySelector('.kisa').textContent = o.kisa ?? o.yazi; if (o.kisa === '') e.querySelector('.kisa').remove();
  const d = o.d; let f = 0, k = 0; const y = () => { d && (d.zor = !!(f || k)); }; e.onpointerenter = v => { if (v.pointerType === 'mouse') { f = 1; y(); } }; e.onpointerleave = () => { f = 0; y(); }; e.onfocus = () => { k = e.matches(':focus-visible'); y(); }; e.onblur = () => { k = 0; y(); };
  if (o.tik) e.onclick = () => o.tik(); return e; };

import { resimBekle } from './ortak.js';
import { telTempo, onDerle, nefes } from './tempo.js';

resimBekle.doku = true;
export const sayfa = ({ yedek, zemin }) => {
  buyut();
  const kutu = document.querySelector('.sahne-kap'), tuval = document.querySelector('#sahne'), olay = document.querySelector('.olay'), azHareket = matchMedia('(prefers-reduced-motion:reduce)').matches, darMi = () => innerWidth / innerHeight < 1.15;
  let r; try { r = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' }); } catch (h) { document.body.classList.remove('on'); const i = new Image(); i.src = yedek; i.alt = ''; i.className = 'yedek'; tuval.replaceWith(i); throw h; }   // 3D açılmıyorsa sabit resim
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  const sc = new T.Scene(); sc.background = new T.Color(zemin); sc.fog = new T.Fog(zemin, 60, 130); sc.environment = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .32;
  const cam = new T.PerspectiveCamera(40, 1, .1, 320), sirali = [...document.querySelectorAll('.bolum')], bolum = sirali.map((e, i) => [+(e.dataset.sahne ?? i), e]).sort((a, b) => a[0] - b[0]).map(a => a[1]), P = sirali.map(e => bolum.indexOf(e));   // bolum: sahnedeki durak sırası (data-sahne) · P: sayfadaki sıra (kapı katı bodrumdan sonra gelir)
  let ciz = () => {}, dur = null, ek = { k: 0, yon: 0 };
  let kataGitD = () => {}, isitD = () => {};
  return {
    kataGit: h => kataGitD(h), sc, cam, r, dar: darMi(), yenidenCiz: () => isitD(),
    yaklas: h => new Promise(coz => { ek.coz?.(false); if (h) ek.h = h; Object.assign(ek, { yon: h ? 1 : -1, coz }); if (azHareket) { ek.k = ek.yon = 0; ek.coz = null; coz(true); } }),   // kamera duraktan ayrılıp h'ye gider { p, l, f, oy }; null: yerine döner
    durdur: f => { dur = f; },   // film açıkken bina çizilmez; başka kata kaydırılırsa f filmi kapatır
    // Kaydırma yalnız hedef durağı seçer; geçişi ve olayı sayfa kendi hızında oynatır.
    // Komşu durağa: yazı kaybolur, kamera yoldan yürür, varırken yeni yazı gelir. Durak atlanırsa: kısa kararma, doğrudan hedef.
    // q kameranın yeri (0 = binanın önü, 1 = birinci oda, 1.5 = yolun ortası) · b olayı oynayan durak · s olayın saniyesi
    // bitir: duraktan ayrılırken olay geri sarılmaz, hızla sonuna varır ve öyle kalır (tekrar oynatınca yine başa döner)
    // kes: [çekil, dur, gir] saniye; yol ara noktada (binanın kesiti) bekler, ilk seferden sonra kısa durur. Öteki yollar düz: üst/alt kata dikey, aynı katta yana. Uzak kat: kararma
    // katlar: [{ kutu, h, isik }] kesitte tıklanan katlar; h: gidilecek durak, isik(0/1): fare üstünde
    // isaretler: [{ b (durak ya da 'kesit'), tur, yer: [x,y,z], yazi, kisa, d (öne çıkan nesne: dokun ya da katlar öğesi), tik / href, bas (olayın kaçıncı saniyesinde), buyuk }]
    // cik: olay toparlanıyor (0-1, yoksa null) · dokun: fareye tepki verenler [{ b, kutu, k }]
    basla({ kare, kapiZ, durak, yazi, hazirla, dokun = [], katlar = [], isaretler = [], hava, bitir = false }) {
      const D = durak, SON = D.length - 1, fare = { x: 0, y: 0, sx: 0, sy: 0, px: -9, py: -9, tut: null }, egri = l => new T.CatmullRomCurve3(l.map(V), false, 'centripetal');
      const bacak = D.slice(1).map((d, i) => ({ p: egri([D[i].p, ...(d.ara || []), d.p]), l: egri([D[i].l, ...(d.arabak || []), d.l]), f: [D[i].f, d.f] }));
      const topla = l => l.reduce((a, b) => a + b, 0), kg = (B, y) => { const c = B.kes; if (!c) return yum(y); const T0 = topla(c), z = y * T0; return z < c[0] ? .5 * yum(z / c[0]) : z < c[0] + c[1] ? .5 : .5 + .5 * yum((z - c[0] - c[1]) / c[2]); };
      bacak.forEach((B, i) => { B.kes = D[i + 1].kes; if (B.kes) D[i + 1].sure = topla(B.kes); });
      // dış kabuk: durak içeride mi (ic; yazılmamışsa ilk durak dışarıda, ötekiler içeride), yolun neresinde kapıdan geçiliyor
      const icMi = D.map((d, i) => d.ic ?? i > 0), gecK = bacak.map((B, i) => { if (icMi[i] === icMi[i + 1]) return 0; const v = new T.Vector3(); let k = 0; while (k < 1 && (B.p.getPoint(yum(k), v).z > kapiZ) !== icMi[i]) k += .002; return k; });
      const kabuk = (i, y) => { const a = icMi[i], K = gecK[i]; if (i === SON || a === icMi[i + 1]) return { iceride: a, kapiA: +a, ac: +a }; return a ? { iceride: y < K, kapiA: 1 - yum(kis((y - K - .06) / .3)), ac: 1 - kis(y / K) } : { iceride: y >= K, kapiA: yum(kis((y - K * .45) / (K * .4))), ac: kis((y - K) / (1 - K)) }; };
      const poz = { p: new T.Vector3(), l: new T.Vector3(), f: 40 }, soz = bolum.map(e => e.querySelector('.soz')), perdeE = document.createElement('div'); perdeE.className = 'kararma'; kutu.append(perdeE);
      let kes = false, kat = null, oyna = 0, bekle = 0, giris = 0, gordu = false, q = 0, t = 0, son = 0, W, H, n = 0, sonYazi, oran = 9, top = 0, say = 0, elle = false, atla = false, b = 0, s = 0, cik = null, g = null, perde = 0, itme = 0, serbest = 1, yB = 0, yO = 1, hd = 0, hdT = 0, kayT = 0, kirli = true;
      const tempo = telTempo(() => { let l = null; sc.traverse(o => { if (o.isLight && o.castShadow) l ??= o; }); return l; }, () => boy()), hareketli = () => t < 3 || !!g || cik !== null || !!ek.yon || itme > 0;   // telefonda kamera yoldayken akıcı, durunca seyrek

      // ---- kaydırma → durak. Bölüm boyu = ADIM + ekrana sığmayan yazı payı (tas); pay kadar kaydırınca yazı kayar
      kataGitD = h => kataGit(h); let bas = [], tas = [], ADIM = 600, kad = [];   // kad: telefonda odanın kadrajlandığı üst pay; kart kısaysa oda aşağı ortalanır
      const svh = Object.assign(document.createElement('div'), { ariaHidden: 'true' }); svh.style.cssText = 'position:fixed;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none'; document.body.append(svh);
      const dipte = e => { e.classList.toggle('uzun', e.scrollHeight > e.clientHeight + 2); e.classList.toggle('dip', e.scrollTop + e.clientHeight > e.scrollHeight - 12); }; soz.forEach(e => e.addEventListener('scroll', () => dipte(e), { passive: true }));   // telefonda uzun yazı kartın içinde kayar
      const olc = () => {
        const dar = darMi(), boyu = dar ? svh.offsetHeight : innerHeight, alan = boyu; ADIM = boyu * (dar ? .5 : .7); if (dar) soz.forEach(e => e.style.setProperty('--h', e.offsetHeight + 'px')); 
        tas = soz.map(e => dar ? 0 : Math.max(0, Math.ceil(e.scrollHeight - alan))); bolum.forEach((e, i) => e.style.height = (i !== P[SON] ? ADIM : Math.max(innerHeight, boyu) + 2) + tas[i] + 'px'); bas = bolum.map(e => e.offsetTop - sirali[0].offsetTop);
        if (dar) soz.forEach(dipte); if (dar) kad = soz.map(e => Math.max(.46, 1 - (12 + e.offsetHeight) / boyu) + .06);
      };
      const sec = () => { const y = scrollY, e = P.indexOf(hd); let i = 0; while (i < SON && y >= bas[P[i + 1]] - ADIM / 2) i++; if (Math.abs(i - e) === 1 && Math.abs(y - (bas[P[Math.max(i, e)]] - ADIM / 2)) < ADIM * .04) return hd; return P[i]; };
      const git = (i, dip) => scrollTo({ top: bas[i] + (dip ? tas[i] : 0), behavior: 'instant' });

      // ---- kenardaki durak göstergesi; bölümlerde kat adı (data-kat) varsa asansör paneli
      const katli = !!bolum[0].dataset.kat, nav = document.createElement('nav'); nav.className = katli ? 'asansor' : 'duraklar'; nav.setAttribute('aria-label', katli ? 'Asansör' : 'Sayfadaki duraklar');
      const nokta = []; P.forEach(i => { const e = bolum[i]; const d = document.createElement('button'); d.type = 'button'; d.innerHTML = '<span></span>'; d.firstChild.textContent = e.dataset.kat || e.querySelector('h1,h2').textContent; if (e.dataset.yer) d.firstChild.append(' ', Object.assign(document.createElement('small'), { textContent: e.dataset.yer })); d.onclick = () => { git(i); }; nav.append(d); nokta[i] = d; });
      const kataGit = h => { atla = true; git(h); };
      const isaretle = () => nokta.forEach((d, i) => i === hd ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));

      // ---- işaretler: durağa varınca belirir, bir kez parlar, sonra sakin durur
      const isK = document.createElement('div'), isV = new T.Vector3(); isK.className = 'isaretler'; isaretler.forEach(o => { o.v = V(o.yer); o.e = isaretYap(o); isK.append(o.e); }); (document.querySelector('.menu') || kutu).after(isK);
      const isaretKoy = OR => isaretler.forEach(o => {
        const gor = o.b === 'kesit' ? kes || elle && OR > .9 : !g && cik === null && ek.k === 0 && b === o.b && Math.abs(q - b) < .001 && s >= Math.min(o.bas || 0, D[b].son); if (gor !== o.gor) { o.gor = gor; o.e.classList.toggle('gor', gor); if (gor) o.en = Math.max(...[...o.e.querySelectorAll('span')].map(x => x.offsetWidth)); } if (!gor) return;
        isV.copy(o.v).project(cam); const x = (isV.x + 1) / 2 * W, y = (1 - isV.y) / 2 * H; o.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; o.e.classList.toggle('solda', (darMi() ? o.solM : o.solda) || x + 34 + o.en > W - (darMi() ? 50 : 60)); o.e.classList.toggle('ust', (o.d?.k || 0) > .25);
      });

      // ilk kez görünen parça ekran kartına o an yüklenip takılmasın: her şey bir kez, görüntü çıkmadan çizilir (ardından hep ciz() gelir)
      const isit = () => { const l = []; sc.traverse(o => { if (o.isLight) return; l.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; }); cam.updateMatrixWorld(); r.shadowMap.needsUpdate = true; r.render(sc, cam); l.forEach(([o, v, c]) => { o.visible = v; o.frustumCulled = c; }); }; 

      ciz = () => {
        const G = g?.yol ? g : g?.onceki && !g.cikis ? g.onceki : null; let i = Math.min(SON, Math.floor(q + 1e-6)), hi = Math.min(SON, i + 1), y = i === SON ? 0 : Math.max(0, q - i);
        if (G) { i = Math.min(G.a, G.h); hi = Math.max(G.a, G.h); y = G.a < G.h ? G.u : 1 - G.u; } if (y >= 1) { i = hi; hi = Math.min(SON, i + 1); y = 0; }
        const B = i === SON ? bacak[SON - 1] : bacak[i], k = i === SON ? 1 : kg(B, y); kes = !!g?.yol && !!B.kes && Math.abs(k - .5) < .03; B.p.getPoint(k, poz.p); B.l.getPoint(k, poz.l); poz.f = mix(B.f[0], B.f[1], k);
        if (i === 0 && giris) poz.p.lerp(poz.l, .32 * (1 - yum(kis((t - .25) / 1.7))) * (1 - k)); else if (i === 0 && !azHareket && !elle && !darMi()) poz.p.lerp(poz.l, -.12 * (1 - yum(kis(t / 2.8))) * (1 - k));   // açılışta hafifçe yaklaşır
        if (itme > 0) poz.p.lerp(poz.l, .07 * itme * itme);   // kararmadan çıkarken yerine süzülür
        const kb = kabuk(i, y), dar = darMi(), HV = dar ? H * (kad[b] || .52) : H, a = (dar ? 1 : .53) * W / HV; const E = yum(ek.k), OR = D[i + 1]?.orta && y > 0 ? 1 - yum(kis(Math.abs(k - .5) * 2)) : 0; kutu.classList.toggle('ortada', OR > .5); if (E > 0) { poz.p.lerp(ek.h.pv ??= V(ek.h.p), E); poz.l.lerp(ek.h.lv ??= V(ek.h.l), E); }
        cam.fov = mix(2 * Math.atan(Math.tan(poz.f * Math.PI / 360) * Math.max(1, .92 / a)) * 180 / Math.PI, ek.h?.f || 0, E); cam.aspect = W / HV; if (dar) cam.setViewOffset(W, HV, 0, 0, W, H);   /* telefonda oda üst yarıya göre kadrajlanır, sahne kartın arkasından aşağı sürer */ else cam.setViewOffset(W, H, -.2 * W * (1 - E) * (1 - OR), (ek.h?.oy || 0) * E, W, H);   // sahne tüm genişlikte, ortası sağda
        cam.position.copy(poz.p); cam.lookAt(poz.l); const u = Math.min(14, poz.p.distanceTo(poz.l)) * serbest * (1 - E); cam.translateX(fare.sx * u * .045); cam.translateY(-fare.sy * u * .025); cam.lookAt(poz.l); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
        const ayril = bitir && g && cik !== null, kal = cik === null || ayril ? 1 : 1 - kis(cik * 4);
        kare({ t, b, s: ayril ? mix(s, D[b].son, yum(kis(cik * 2.2))) : s, cik: ayril ? null : cik, kal, ...kb, i, hi, y, cam, yak: E }); if (azHareket || elle || (dar ? tempo.golge(son, hareketli()) : n++ % 2 === 0)) r.shadowMap.needsUpdate = true; r.render(sc, cam);
        const z = g || cik !== null ? '' : (yazi[b].find(o => s >= o[0] && s < o[1]) || [])[2] || ''; if (z !== sonYazi) { sonYazi = z; olay.classList.toggle('gor', !!z); if (z) olay.textContent = z; }
        perdeE.style.opacity = yum(perde); isaretKoy(OR);
      };

      // ---- yazı: ekranda hep en çok bir tane; eskisi tamamen kaybolmadan yenisi gelmez
      const yaziKoy = () => soz.forEach((e, j) => { const o = j === yB ? yO : 0, kay = Math.min(tas[j], Math.max(0, scrollY - bas[j])); e.style.opacity = o; e.style.transform = `translateY(${-kay + (azHareket ? 0 : (1 - o) * 16)}px)`; e.classList.toggle('gizli', o < .5); const m = kay > 4 && !darMi() ? `linear-gradient(transparent ${kay + 74}px,#000 ${kay + 104}px)` : ''; if (e.style.maskImage !== m) e.style.maskImage = m; });   // uzun yazı kayarken üstteki menünün altına girmez
      const yaziYurut = dt => { const ist = !g ? b : g.yol ? (g.u > (g.kes && g.h > g.a ? .985 : .74) && g.hiz > 0 ? g.h : -1) : g.cikis && perde < .55 ? g.h : -1; if (yB !== ist) { yO -= dt / (darMi() ? .08 : .2); if (yO <= 0 || yB < 0) { yO = 0; yB = ist; if (ist >= 0 && darMi()) soz[ist].scrollTop = 0; } } else if (yB >= 0) yO = Math.min(1, yO + dt / (darMi() ? .14 : .28)); yaziKoy(); };

      // telefonda kamera odalar arasında yürümez, kesitte beklemez: kısa bir kararmayla oda ve yazısı birlikte değişir (~.3 sn)
      const gecis = (dt, ms) => {
        const h = sec(); if (h !== hd) { hd = h; hdT = ms; isaretle(); }
        if (!g && h !== b) { cik ??= 0; g = Math.abs(h - b) === 1 && !azHareket && !darMi() ? { yol: 1, a: b, h, u: 0, hiz: 1, kes: bacak[Math.min(b, h)].kes, sure: D[Math.max(b, h)].sure } : { h, onceki: null }; if (ek.yon > 0 || ek.k > 0) { ek.coz?.(false); ek.coz = null; ek.yon = -1; } }
        if (g?.yol && h !== g.h) {
          if (h === g.a) g = { ...g, a: g.h, h: g.a, u: 1 - g.u, hiz: -g.hiz };   // vazgeçti: aynı yoldan geri
          else if (g.u < .85 || Math.abs(h - g.h) > 1) g = { h, onceki: g };
        }
        if (g?.yol) {
          g.hiz += (1 - g.hiz) * (1 - Math.exp(-dt * 12)); if (yB < 0 || yB === g.h) { const c = g.kes, z = c && (g.a < g.h ? g.u : 1 - g.u) * g.sure, cb = c && c[1] > .5 && g.a > g.h && z > c[0] && z < c[0] + c[1] ? 9 : !kes ? 1 : atla || gordu ? 6 : kat && (kat.zor || ms - oyna < 900) && bekle < 6 ? 0 : 1; bekle = kes ? bekle + dt : 0; g.u = kis(g.u + g.hiz * cb * dt / g.sure); } q = mix(g.a, g.h, g.u);   // uzun bekleme yalnız ileri giderken
          if (g.u >= 1) { q = g.h; atla = false; if (g.kes) gordu = true; if (g.h !== b) { b = g.h; s = 0; cik = null; } else if (bitir) { s = D[b].son; cik = null; } g = null; }
        } else if (g) {
          const o = g.onceki; if (!g.cikis) {
            if (o) { o.hiz *= Math.exp(-dt * 4); o.u = kis(o.u + o.hiz * dt / o.sure); q = mix(o.a, o.h, o.u); }
            perde = Math.min(1, perde + dt / (darMi() ? .1 : .26)); if (perde === 1 && (darMi() || ms - hdT > 90) && (darMi() || ms - kayT > 110 || ms - hdT > 480)) { q = b = g.h = h; s = azHareket ? D[h].son : 0; cik = null; itme = azHareket || darMi() ? 0 : 1; g = { h, cikis: 1 }; }
          } else if (h !== g.h) g = { h, onceki: null };
          else { perde = Math.max(0, perde - dt / (darMi() ? .18 : .5)); if (perde === 0) g = null; }
        }
        itme = Math.max(0, itme - dt / .9); serbest += ((g ? 0 : 1) - serbest) * (1 - Math.exp(-dt * (g ? 9 : 2.5)));
        if (cik !== null) { cik += dt / .8; if (cik >= 1) { cik = 1; if (!g) { cik = null; s = 0; } } }
        else if (!g) s = azHareket ? D[b].son : Math.min(D[b].son, s + dt);
      };

      // ---- fare: yalnız gerçek farede; üstüne gelinen tepki verir, işaretli olan (o.tik) tıklanır
      const isin = new T.Raycaster(), nk = new T.Vector2();
      const katBul = (x, y) => { nk.set(x / W * 2 - 1, 1 - y / H * 2); isin.setFromCamera(nk, cam); const o = isin.intersectObjects(katlar.map(k => k.kutu), false)[0]?.object; return katlar.find(k => k.kutu === o) || null; };
      const dokunma = dt => {
        const kv = kes ? katlar.find(k => k.zor) || (fare.px >= 0 ? katBul(fare.px, fare.py) : null) : null; if (kv !== kat) { if (kat) { kat.isik(0); kat.k = 0; } kat = kv; if (kat) { kat.isik(1); kat.k = 1; } }
        let v = null; if (!g && fare.px >= 0) { nk.set(fare.px / W * 2 - 1, 1 - fare.py / H * 2); isin.setFromCamera(nk, cam); v = isin.intersectObjects(dokun.filter(o => o.b.includes(b)).map(o => o.kutu), false)[0]?.object || null; }
        if (v !== fare.tut) fare.tut = v; document.body.classList.toggle('tut', !!(kat || v && dokun.find(o => o.kutu === v).tik)); dokun.forEach(o => { o.k += ((o.kutu === v || o.zor ? 1 : 0) - o.k) * (1 - Math.exp(-dt * 9)); });
      };
      const don = ms => {
        if (!azHareket && !dur && darMi() && !tempo.sira(ms, hareketli() || s < D[b].son)) return;
        const gecen = Math.max(0, ms - son), dt = Math.min(.1, gecen / 1000); son = ms; if (dur) { if (sec() !== hd) dur(true); return; } if (!azHareket) t += dt;
        if (ek.yon) { ek.k = kis(ek.k + ek.yon * dt / (ek.yon > 0 ? 1.15 : .8)); if (ek.k === (ek.yon > 0 ? 1 : 0)) { ek.yon = 0; const f = ek.coz; ek.coz = null; if (!dur) ciz(); f?.(true); } }
        if (!darMi() && t > 3 && gecen < 200) { top += gecen; if (++say === 60) { if (top / say > 22 && oran > 1) { oran = Math.max(1, r.getPixelRatio() - .25); boy(); } top = say = 0; } }   // cihaz zorlanırsa çözünürlük bir kademe iner
        const g0 = g, b0 = b; gecis(dt, ms); yaziYurut(dt);
        if (azHareket) { if (g || g0 || b !== b0 || kirli) { kirli = false; ciz(); } return; }
        fare.sx += (fare.x - fare.sx) * (1 - Math.exp(-dt * 2.6)); fare.sy += (fare.y - fare.sy) * (1 - Math.exp(-dt * 2.6)); dokunma(dt); ciz();
      };
      const boy = () => { olc(); W = kutu.clientWidth; H = kutu.clientHeight; if (!W || !H) return; r.setPixelRatio(Math.min(devicePixelRatio || 1, darMi() ? tempo.oran() : Math.min(1.75, oran))); r.setSize(W, H, false); kirli = true; ciz(); };
      if (!azHareket) {
        addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; fare.x = e.clientX / innerWidth * 2 - 1; fare.y = e.clientY / innerHeight * 2 - 1; const bos = !e.target.closest?.('a,button,dialog,.soz>*') && e.clientY < H; fare.px = bos ? e.clientX : -9; fare.py = e.clientY; oyna = performance.now(); { const od = document.activeElement; if (od?.classList.contains('isaret') && !od.contains(e.target)) od.blur(); } /* aynı anda tek nesne öne çıksın */ }, { passive: true });
        addEventListener('click', e => { if (!kes || e.target.closest?.('a,button,dialog')) return; const k = katBul(e.clientX, e.clientY); if (k) kataGit(k.h); });
        document.documentElement.addEventListener('pointerleave', () => { fare.x = fare.y = 0; fare.px = -9; });
        addEventListener('pointerup', e => { if (e.pointerType === 'mouse' && e.button === 0 && fare.tut && fare.px >= 0 && !g && cik === null) { const o = dokun.find(o => o.kutu === fare.tut); o.tik?.(); } });
      }
      const adres = () => { const j = bolum.findIndex(e => e.id && '#' + e.id === location.hash); if (j >= 0) git(j); }; addEventListener('hashchange', adres);   // is/sophram.html#sinema
      addEventListener('scroll', () => { kayT = performance.now(); yaziKoy(); }, { passive: true }); addEventListener('resize', olc);
      // klavyeyle başka durağın bağlantısına gelinirse o durağa git
      // başka sekmeden ya da pencereden dönünce tarayıcı son tıklanan düğmeyi yeniden odaklar; o zaman yerinde kalır
      let eskiOdak = null; addEventListener('blur', () => { eskiOdak = document.activeElement; });
      addEventListener('focusin', e => { const ayni = e.target === eskiOdak; eskiOdak = null; if (ayni) return; const j = bolum.findIndex(b => b.contains(e.target)); if (j < 0) return; if (j !== sec()) git(j); if (tas[j] && e.target.matches(':focus-visible')) git(j, e.target.offsetTop > soz[j].clientHeight / 2); });
      Promise.all(['900 40px Archivo', '700 60px Fr', '700 40px Dm'].map(f => document.fonts.load(f, 'Şğı'))).catch(() => {}).then(async () => {
        resimBekle.doku = false; hazirla?.(); await onDerle(r, sc, cam);
        const y = scrollY; try { giris = !azHareket && (document.prerendering || sessionStorage.getItem('giris') === document.querySelector('main').dataset.is) && !location.hash && y < 9 && !darMi(); sessionStorage.removeItem('giris'); } catch {} document.body.classList.add('canli'); document.body.append(nav); olc(); scrollTo({ top: y, behavior: 'instant' }); adres();
        W = kutu.clientWidth; H = kutu.clientHeight; hd = q = b = yB = sec(); s = 0; if (azHareket) s = D[b].son; isaretle(); new ResizeObserver(boy).observe(kutu); boy(); yaziKoy(); kutu.classList.add('hazir');
        const dongu = () => { son = performance.now(); r.setAnimationLoop(document.hidden ? null : don); }; dongu(); document.addEventListener('visibilitychange', dongu);
        // sayfa ilk odayla açılır; öteki odalar arkada teker teker bir kez çizilir ki ilk geçiş takılmasın (aynı anda gerçek kare de çizildiği için görünmez)
        const bos = async () => { do await nefes(140); while (g || cik !== null || ek.k || dur || document.hidden); }, isindir = f => { const o = [q, b, s, sonYazi]; elle = true; f(); elle = false; [q, b, s] = o; ciz(); };
        const sira = D.map((_, i) => i).filter(i => i !== b); for (const i of sira) { await bos(); isindir(() => { q = b = i; s = D[i].son / 2; ciz(); }); } await bos(); isindir(isit);
        isitD = () => bos().then(() => isindir(isit));   // sonradan inen model
        // mahalleden girilirken sayfa arkada kurulmuş olabilir (teknik/kaynak.js kur): açılana kadar bekler, açılınca ilk kareden başlar
        if (document.prerendering) document.addEventListener('prerenderingchange', () => { try { sessionStorage.removeItem('giris'); } catch {} boy(); dongu(); }, { once: true });
      });
      if (location.hostname === '127.0.0.1') window.IC = { sc, r, cam,   // yalnız yerelde: kareye git, durumu oku
        an: (y, sn) => { r.setAnimationLoop(null); elle = true; q = y; b = Math.round(y); s = sn; t = sn; g = cik = null; ciz(); ciz(); }, cizim: () => r.info.render,
        yer: () => ({ q: +q.toFixed(3), hd, b, s: +s.toFixed(2), tur: g ? g.yol ? 'yol' : 'karar' : '-', perde: +perde.toFixed(2), cik, yazi: soz.map(e => +(+e.style.opacity).toFixed(2)), hava: hava?.() || [], p: cam.position.toArray().map(x => +x.toFixed(2)), tut: !!fare.tut, k: dokun.map(o => +o.k.toFixed(2)) }) };
    },
  };
};
