// fatihkayaci.com/teknik: teknik taraf tek başına sayfa. Mahalledeki "Teknik taraf" düğmesi de geçişten sonra buraya getirir.
import { panoKur, gorunenKay, pr } from './pano.js';
import { yazBagla } from './yaz.js';
import { tanitEkle, hikayeEkle } from './isveren.js';

const kok = document.querySelector('.tk'), alan = kok.querySelector('.tk-alan'), nav = kok.querySelector('.tk-nav');
alan.dataset.surum = 'b';
const { goster, sifirla } = panoKur({ surum: 'b', nav, alan, film: true });
tanitEkle(alan);
yazBagla(kok);

// adres: teknik/#proje-sophram. <base> kök olduğu için "#…" bağlantıları sayfa adresiyle yazılır (yeni sekmede de doğru açılsın)
const YOL = location.pathname, baglantilar = () => kok.querySelectorAll('a[href^="#"]').forEach(a => a.setAttribute('href', YOL + a.getAttribute('href')));
const ac = odakla => {
  const g = decodeURIComponent(location.hash.slice(1)), pid = g.startsWith('proje-') ? g.slice(6) : '';
  if (pid && pr(pid)) { goster('proje', { pid }); hikayeEkle(alan, pid); }
  else goster(['yetkinlikler', 'filmler'].includes(g) ? g : 'genel');
  baglantilar(); kok.scrollTop = 0;
  if (odakla) { const b = alan.querySelector('.gorunum:not([hidden]) h1'); if (b) { b.tabIndex = -1; b.focus({ preventScroll: true }); } }
};
addEventListener('hashchange', () => ac(true));
ac();

addEventListener('keydown', e => {
  if (e.key === 'Escape') return sifirla();
  // odak kaydırılan görünümün dışındaysa tuşlar yine onu kaydırsın
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
  const t = e.key, k = gorunenKay(alan); if (!k || getComputedStyle(k).overflowY === 'visible' || k.contains(e.target)) return;
  if (!['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(t) || (t === ' ' && e.target.closest?.('button, a, input, textarea'))) return;
  e.preventDefault(); const s = k.clientHeight * .85;
  k.scrollBy({ top: { ArrowUp: -60, ArrowDown: 60, PageUp: -s, PageDown: s, ' ': e.shiftKey ? -s : s, Home: -1e6, End: 1e6 }[t] });
});
