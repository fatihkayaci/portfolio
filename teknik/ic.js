// Teknik taraf, pencereden girişin içi: Genel panosu (B). giris-ic.js'in yerine geçer; kaynak.js bunu içe alır.
// Pano pano.js'ten gelir (taslak-pano-b.html ile aynı). Burada adres değiştirilmez: içerideki # bağlantıları
// sayfayı gezdirirse geri tuşu/popstate geçişi kapatırdı; o yüzden tıklamalar yakalanıp görünüm içeride değişir.
// Giriş betiğinin beklediği dışa aktarımlar: hedefler(W, H), sifirla(pid), projeMi(pid), basaOdak().

import { panoKur, pr } from './pano.js';
import { yazBagla } from './yaz.js';
import { tanitEkle, hikayeEkle } from './isveren.js';

const katman = document.querySelector('.tk'), alan = document.querySelector('.tk-alan'), nav = document.querySelector('.tk-nav');
alan.dataset.surum = 'b';   // @scope(.tk) içinde seçiciler kökün altında aranır; o yüzden .tk'ye değil alana
const { goster, sifirla: yakSondur } = panoKur({ surum: 'b', nav, alan, film: true });
tanitEkle(alan);
alan.querySelectorAll('h1').forEach(h => h.tabIndex = -1);

// g: 'genel' | 'yetkinlikler' | 'proje-<id>' (karo, proje sayfasındaki bina şeridi ya da yetkinliklerdeki proje listesi)
let gorunum = 'genel';
const ac = (g, odakla) => { gorunum = g;
  if (g.startsWith('proje-')) { goster('proje', { pid: g.slice(6) }); hikayeEkle(alan, g.slice(6)); } else goster(g);
  katman.scrollTop = 0;   // telefonda katmanın kendisi kayar
  if (odakla) basaOdak(); };   // kaydırma goster'de başa döner
ac('genel');

yazBagla(katman);
// içerideki bağlantılar: #genel, #yetkinlikler, #proje-… görünümü içeride değiştirir (adres değişmez)
katman.addEventListener('click', e => {
  // filme giderken adres bulunduğun ekranı tutsun; geri gelince Genel değil aynı ekran açılır
  if (e.target.closest('a[data-film]')) { const y = gorunum === 'filmler' ? 'filmler' : gorunum.startsWith('proje-') ? gorunum.slice(6) : ''; history.replaceState(history.state, '', location.pathname + '?teknik' + (y ? '=' + y : '')); return; }
  const a = e.target.closest('a[href^="#"]'); if (!a || !katman.contains(a)) return;
  e.preventDefault();
  const h = a.getAttribute('href').slice(1);
  if (h === 'genel' || h === 'yetkinlikler' || h === 'filmler' || h.startsWith('proje-')) ac(h, true);
});
// Esc: giriş betiği dinliyor, doğrudan mahalleye döner (pano üstüne gelmeyle yanar, sabitlenen bir şey yok)

// geçişte ekrandaki kod satırlarının varacağı yerler (görüntüye oranla); k: kalın (büyük başlık)
export function hedefler(W, H) {
  const yuzde = (r, k = 0) => ({ x: r.left / W, y: r.top / H, w: r.width / W, h: r.height / H, k });
  const a = alan.getBoundingClientRect(), metin = e => { const r = document.createRange(); r.selectNodeContents(e.firstChild || e); return r.getClientRects()[0] || e.getBoundingClientRect(); };
  const l = [...alan.querySelectorAll('.gorunum:not([hidden]) :is(h1, .sayilar b, .k-ad, .kat h3, .y.ana)')].filter(e => e.getClientRects().length && e.getBoundingClientRect().top < H).slice(0, 8);
  return { alan: { ...yuzde(a), r: 28 / W, rh: 28 / H }, sat: l.map(e => yuzde(metin(e), e.tagName === 'H1' ? 1 : 0)) };
}
// her girişte ve çıkışta: yananlar söner, Genel açılır (geçişin hedef karesi hep aynı olsun).
// pid verilirse (mahallede bir projenin "Teknik taraf" bağlantısı, ?teknik=sophram) Genel yerine o projenin sayfası açılır.
export const projeMi = pid => pid === 'filmler' || !!(pid && pr(pid));   // ?teknik=filmler: Filmler ekranı
export const sifirla = pid => { yakSondur(); const g = pid === 'filmler' ? pid : projeMi(pid) ? 'proje-' + pid : 'genel'; if (gorunum !== g) ac(g); };
export const basaOdak = () => alan.querySelector('.gorunum:not([hidden]) h1')?.focus({ preventScroll: true });
