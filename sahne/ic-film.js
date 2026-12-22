// Binanın içindeki film perdesi ve bodrumdaki okuma penceresi (sayfa tarafı). Film, film/*.html'in kendisidir; bu kutunun içinde açılır.
// gec: ağır film; sayfayı dondurmasın diye tıklanınca, kamera perdeye varınca yüklenir
export const filmPerdesi = (S, { gec } = {}) => {
  const k = document.createElement('div'); k.className = 'film-kap'; k.hidden = true; k.setAttribute('role', 'dialog'); k.setAttribute('aria-modal', 'true'); k.innerHTML = '<p>Film yükleniyor</p><button type="button" class="kapat">Filmi kapat</button>'; document.body.append(k);
  const kapatD = k.querySelector('.kapat'), az = matchMedia('(prefers-reduced-motion:reduce)').matches, film = new Map(); let acik = null, yer = null, odak = null, sira = 0;
  const hazirla = url => { if (film.has(url)) return film.get(url); const f = document.createElement('iframe'); f.title = 'Film'; f.allow = 'fullscreen; autoplay'; f.src = url; f.hidden = true; k.append(f); f.addEventListener('kapat', () => kapat()); f.addEventListener('tam', tam); film.set(url, f); return f; };
  const kucuk = () => { const h = yer?.(), b = k.getBoundingClientRect(); if (!h || !b.width) return 'scale(.9)'; const orta = getComputedStyle(k).translate === 'none' ? 0 : .5, x = k.offsetLeft - k.offsetWidth * orta, y = k.offsetTop - k.offsetHeight * orta; return `translate(${h.x - x}px,${h.y - y}px) scale(${h.w / k.offsetWidth},${h.h / k.offsetHeight})`; };
  // hedef: kameranın perdeye yaklaşacağı yer (ışıklar söner, film perdeyi doldurarak başlar)
  let geliyor = false; const ac = async (url, ad, nereden, hedef) => { if (acik || geliyor) return; if (hedef && !az) { geliyor = true; if (!gec) hazirla(url); document.body.classList.add('film-geliyor'); const g = await S.yaklas(hedef()); geliyor = false; if (!g) return document.body.classList.remove('film-geliyor'); } const f = hazirla(url), s = ++sira; acik = f; yer = nereden; odak = document.activeElement; k.setAttribute('aria-label', ad); for (const o of film.values()) o.hidden = o !== f; k.hidden = false; document.body.classList.add('film-acik'); S.durdur(kapat);
    if (!az) k.animate([{ transform: kucuk(), opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.3,.75,.25,1)' });
    const bas = () => { if (sira !== s || acik !== f) return; const d = f.contentDocument, e = d?.querySelector('.film.hazir'); if (!e) return setTimeout(bas, 100); f.classList.add('geldi'); f.focus(); if (!e.classList.contains('basladi')) d.querySelector('#basla').click(); else if (!e.classList.contains('oynuyor')) d.querySelector('#oynat').click(); }; bas(); };
  function kapat(kaydi) { if (!acik) return; const f = acik, d = f.contentDocument; acik = null; if (d?.querySelector('.film.oynuyor')) d.querySelector('#oynat').click(); if (document.fullscreenElement) document.exitFullscreen(); k.classList.remove('tam'); document.body.classList.remove('film-acik', 'film-geliyor'); S.durdur(null); S.yaklas(null);
    const bitir = () => { if (!acik) k.hidden = true; }; if (az) bitir(); else k.animate([{ transform: 'none', opacity: 1 }, { transform: kucuk(), opacity: 0 }], { duration: 300, easing: 'ease-in', fill: 'none' }).finished.then(bitir, bitir); if (kaydi === true) document.activeElement?.blur(); else odak?.focus?.({ preventScroll: true }); }   // başka kata kaydırıldıysa odak eski kata geri çekmesin
  // tam ekran; tarayıcı izin vermezse (iPhone) kutu sayfanın tamamını kaplar
  function tam() { if (document.fullscreenElement) return document.exitFullscreen(); if (k.classList.contains('tam')) return k.classList.remove('tam'); (k.requestFullscreen ? k.requestFullscreen() : Promise.reject()).catch(() => k.classList.add('tam')); }
  kapatD.onclick = kapat; addEventListener('keydown', e => { if (e.key === 'Escape' && acik && !document.fullscreenElement) kapat(); });
  return { ac, hazirla, kapat, get acik() { return !!acik; } };
};

// uzun metinler: sayfada <details> olarak durur (betik yokken yerinde açılır); betik varken geniş pencerede okunur. tumu(): bütün teknik detaylar tek pencerede
export const okuma = kok => {
  const d = document.createElement('dialog'); d.className = 'oku'; d.innerHTML = '<div class="oku-ic" tabindex="-1"></div><button type="button" class="kapat">Kapat</button>'; document.body.append(d);
  const ic = d.firstChild, l = [...kok.querySelectorAll('details')], tum = kok.querySelector('.tum'); d.querySelector('.kapat').onclick = () => d.close(); d.addEventListener('click', e => { if (e.target === d) d.close(); });
  const goster = (ad, govde) => { if (!d.showModal || d.open) return; const b = document.createElement('h2'); b.textContent = ad; ic.replaceChildren(b, govde); d.setAttribute('aria-label', ad); d.showModal(); ic.scrollTop = 0; ic.focus({ preventScroll: true }); };
  const ac = i => { const e = l[i]; e && goster(e.querySelector('summary b').textContent, e.querySelector('.metin').cloneNode(true)); }, tumu = () => { const k = tum.cloneNode(true); k.removeAttribute('id'); goster('Tüm teknik detaylar', k); };
  l.forEach((e, i) => e.querySelector('summary').addEventListener('click', v => { if (!d.showModal) return; v.preventDefault(); ac(i); })); kok.querySelector('.tumu')?.addEventListener('click', e => { if (!d.showModal) return; e.preventDefault(); tumu(); });
  return { ac, tumu, liste: l, kapat: () => d.close(), get acik() { return d.open; } };
};
