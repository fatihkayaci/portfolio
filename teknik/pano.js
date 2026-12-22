import { projeHTML, projeBagla } from './proje.js';

// Genel panosunun ortak parçası: veri, çizim ve etkileşim. Yönlendirme (hangi görünüm açık) dışarıda:
// taslak-pano.js adres çubuğuyla (#yetkinlikler), ic.js pencereden girişin içinde adres değiştirmeden.
// surum "a": yetkinlikler panonun altında; "b": yetkinlikler ayrı görünümde.
// Proje bilgisi ve 55 yetkinlik taslak-duvar.js'ten (o da giris-ic.js'ten) kopyalandı; yalnız dizilişi değişti:
// CV grupları yerine sistemin katmanları. Karo renkleri sahne/mahalle-kaynak.js'teki bina cephelerinden.

// i: karanlık zeminde parlayan ışık rengi (cephe rengi koyu kalan binalarda daha açık tonu)
// durumSinif: canli (yeşil nokta), yapim (sarı nokta); kapali: soluk görünür; navAlt: kısa durum (şu an kullanılmıyor)
// binası biten projelerin sayfası; kartları ve bağlantıları o binanın bodrumuna gider (index.html'deki ?teknik= yönlendirmesiyle birlikte güncellenir)
const BINA = { sophram: 'is/sophram.html', borsa: 'is/borsa.html', leyla: 'is/leyla-pektas.html', sayda: 'is/sayda.html' };
const projeYol = id => BINA[id] ? BINA[id] + '#bodrum' : '#proje-' + id;
export const PROJE = [
  { id: 'sophram', ad: 'Sophram<i>.</i>', duz: 'Sophram', bina: 'sophram', c: '#3f8f68', i: '#6fc39a', durum: 'canlıda', durumSinif: 'canli',
    ne: 'Restoranın masası, mutfağı, kuryesi ve kasası tek sistemde.',
    say: [['819', 'commit'], ['334', 'uç nokta'], ['1.495', 'test tanımı']],
    sayB: [['819', 'commit'], ['334', 'uç nokta'], ['1.495', 'test tanımı'], ['78', 'migration'], ['6', 'SignalR hub']] },
  { id: 'leyla', ad: 'Leyla Pektaş', duz: 'Leyla Pektaş', bina: 'leyla', c: '#edc9bd', i: '#edc9bd', durum: 'canlıda', durumSinif: 'canli',
    ne: 'Protez saç bakım ürünleri için vitrin, panel ve API.',
    say: [['364', 'commit'], ['323', 'uç nokta']], sayB: [['364', 'commit'], ['323', 'uç nokta'], ['335', 'test tanımı'], ['81', 'migration']], durumEk: 'gerçek ödeme' },
  { id: 'borsa', ad: 'Borsa Panel', duz: 'Borsa Panel', bina: 'borsa', c: '#4f7fe0', i: '#7ea2ef', durum: 'yapımı sürüyor', durumSinif: 'yapim',
    ne: 'Hangi kurum hangi hisseyi topluyor, gün gün gösteren panel.',
    say: [['29', 'commit']] },
  { id: 'sayda', ad: 'Sayda <em>İnşaat</em>', duz: 'Sayda İnşaat', bina: 'sayda', c: '#7479c9', i: '#f6b417', durum: 'canlıda', durumSinif: 'canli',
    ne: 'İnşaat şirketinin statik kurumsal sitesi.',
    say: [['62', 'commit']], sayB: [['62', 'commit'], ['33 → 453', 'günlük gösterim']] },
  { id: 'trend', ad: 'Trend<i>Endex</i>', duz: 'TrendEndex', bina: 'cyf', c: '#38bdf8', i: '#38bdf8', durum: 'şimdilik durdu', kapali: true, navAlt: 'şimdilik durdu',
    ne: 'Trendyol satıcılarına kârlılık paneli.',
    say: [['133', 'commit']], sayB: [['133', 'commit'], ['111', 'uç nokta']] },
  { id: 'learn', ad: 'Learning Platform', duz: 'Learning Platform', c: '#fff6e4', i: '#fff6e4', durum: 'öğrenme projesi', ogren: true, navAlt: 'öğrenme projesi',
    ne: 'Dört mikroservis, önlerinde tek kapı.',
    say: [] },
];
export const HARF = { s: 'sophram', l: 'leyla', b: 'borsa', y: 'sayda', t: 'trend', o: 'learn' };

// [ad, projeler (harf), kanıt, düzey]  a: en çok kullandıklarım, b: eskiden
export const Y = {};
[
  ['C#', 'slbto', "Sophram'da 334, Leyla Pektaş'ta 323 uç nokta", 'a'],
  ['.NET, ASP.NET Core', 'slbto', 'Web API; Sophram .NET 9, ötekiler .NET 10', 'a'],
  ['REST API', 'slbto', "Learning Platform'da servisler birbirini senkron olarak REST ile çağırıyor"],
  ['JWT, refresh token', 'sl', "Token'ın yalnız özeti saklanıyor, her kullanımda yenileniyor"],
  ['LINQ', 'slbto', 'EF Core sorgularımın dili'],
  ['async/await', 'slbto', 'Bütün .NET projelerimde'],
  ['OOP', 'slbto', 'Bütün .NET projelerimde'],
  ['Dependency Injection', 'slbto', 'ASP.NET Core ile her projede'],
  ['Clean Architecture', 'so'],
  ['CQRS, MediatR', 'slto', "Doğrulama MediatR hattında; TrendEndex'te lisans yüzünden kendi hattımı yazdım"],
  ['Mikroservis', 'o', "Learning Platform'da dört servis: Identity, Catalog, Enrollment, Notification"],
  ['YARP API Gateway', 'o', "Learning Platform'da bütün trafik bu kapıdan geçiyor"],
  ['Result pattern', 's', "Sophram'da beklenen hatalar exception değil, sonuç olarak dönüyor"],
  ['DDD', ''],
  ['SOLID', ''],
  ['Tasarım kalıpları', ''],
  ['Repository + Unit of Work', '', "Kullandım; Sophram'da bilerek kaldırdım, DbContext yetiyor", 'b'],
  ['SignalR (WebSocket)', 's', '6 hub: mutfak, masa, kasa, kurye, mesaj, müşteri QR'],
  ['RabbitMQ', 'o', "Learning Platform'da kalıcı kuyruk ve elle onay; Sophram'da ve Katsis'te de kullandım, sonra kaldırdım"],
  ['Arka plan işleri', 'slt', "Sophram'da 8, Leyla Pektaş'ta 9 iş: gün sonu, kuyruk, temizlik"],
  ['Eşzamanlılık (xmin)', 'sl', 'Aynı son ürünü iki kişi alamasın, aynı sipariş ezilmesin'],
  ['Redis', 'o', "Learning Platform'da önbellek ve aynı olayın iki kez işlenmemesi"],
  ['k6', 's', "Sophram'da yük, stres ve duman testleri"],
  ['Serilog, Seq', 'o', "Learning Platform'da servislerin kayıtları"],
  ['PostgreSQL', 'slbto', "Borsa Panel'de 31 milyon satırlık ön hesap tablosu", 'a'],
  ['EF Core, migration', 'slt', "Sophram'da 78, Leyla Pektaş'ta 81 migration", 'a'],
  ['Düz SQL, sorgu iyileştirme', 'b', "Borsa Panel'de kapsayan indekslerle sorgular 20–38 saniyeden 0,2–1,4 saniyeye indi"],
  ['MS SQL Server', ''],
  ['Docker, Docker Compose', 'slbt', 'Dışarıya tek kapı açık, gerisi sunucunun içinde', 'a'],
  ['GitHub Actions', 'slt', "Sophram'da testler geçmezse yayın başlamıyor"],
  ['Linux sunucu', 'slbt', 'Kurulum, yayın ve yedek benim işim'],
  ['nginx, Caddy', 'sbt'],
  ['Apache, .htaccess', 'y', '85 eski adres tek tek yeni sayfalarına yönlendirildi'],
  ['Bunny CDN', 'sl', "Yüklenen görsel küçültülüp WebP'ye çevriliyor"],
  ['Git', 'slbyto', "Bütün projelerim Git'te"],
  ['Microsoft Azure', '', "Sophram'ı bir dönem Azure'da yayınladım, sonra kendi sunucuma aldım", 'b'],
  ['xUnit', 'slt', "Sophram'da 1.495, Leyla Pektaş'ta 335 test tanımı"],
  ['FluentValidation', 'st', "Sophram'da 107 doğrulayıcı"],
  ['AAA kalıbı', ''],
  ['Moq', '', 'Kullandım, sonra testlerden kaldırdım', 'b'],
  ['React', 'slbt', "Sophram'da her rolün kendi ekranı: garson, mutfak, kasa, kurye", 'a'],
  ['Next.js', 'lb', "Leyla Pektaş'ta vitrin ve panel ayrı iki uygulama, 98 sayfa", 'a'],
  ['TypeScript', 'slbty'],
  ['JavaScript', ''],
  ['Tailwind CSS', 'slt'],
  ['Astro', 'y', 'Tamamen statik site, 76 adres'],
  ['Grafikler', 'sbt', "Recharts; Borsa Panel'de yakınlaştırılabilir Chart.js"],
  ['React Native', '', 'Bitirme projem: gerçek zamanlı mobil mesajlaşma uygulaması'],
  ['PHP', 'y', 'İletişim formu, kendi SMTP istemcisiyle'],
  ['MySQL', ''],
  ['Garanti BBVA sanal POS', 'l', 'Canlıda; dönüşte imza ve tutar kontrolü'],
  ['PayTR', 't', 'Aylık abonelik, imzalı bildirim'],
  ['Claude API (tool use)', 't', 'Asistan mağaza verisini araçlarla okuyordu; rakamı model değil, kâr hesabı veriyordu'],
  ['E-posta, SMS', 'slyt', "Leyla Pektaş'ta kuyruktan, yeniden denenerek"],
  ['Trendyol, Matriks API', 'bt', "Borsa Panel'de dakikada 60 istek sınırına uyan toplayıcı"],
].forEach(y => { Y[y[0]] = y; });

// Sistemin katmanları: ekrandan sunucuya, oradan veriye ve dışarıya; en altta onu ayakta tutanlar.
export const KAT = [
  ['Arayüz', 'ekranlar', ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Grafikler', 'Astro', 'JavaScript', 'React Native']],
  ['API', 'sunucunun kapısı', ['C#', '.NET, ASP.NET Core', 'REST API', 'JWT, refresh token', 'Dependency Injection', 'async/await', 'OOP', 'PHP']],
  ['Mimari', 'kodun içi', ['CQRS, MediatR', 'Clean Architecture', 'Result pattern', 'Mikroservis', 'YARP API Gateway', 'DDD', 'SOLID', 'Tasarım kalıpları', 'Repository + Unit of Work']],
  ['Gerçek zaman', 'beklemeden', ['SignalR (WebSocket)', 'Arka plan işleri', 'RabbitMQ']],
  ['Veri', 'saklama ve sorgu', ['PostgreSQL', 'EF Core, migration', 'LINQ', 'Eşzamanlılık (xmin)', 'Düz SQL, sorgu iyileştirme', 'Redis', 'MS SQL Server', 'MySQL']],
  ['Entegrasyon', 'dış servisler', ['Garanti BBVA sanal POS', 'PayTR', 'Claude API (tool use)', 'Trendyol, Matriks API', 'E-posta, SMS', 'Bunny CDN']],
  ['Altyapı', 'yayın ve ayakta tutmak', ['Docker, Docker Compose', 'Linux sunucu', 'GitHub Actions', 'nginx, Caddy', 'Apache, .htaccess', 'Git', 'Microsoft Azure']],
  ['Test, gözlem', 'bozulmasın, bozulunca görünsün', ['xUnit', 'FluentValidation', 'k6', 'AAA kalıbı', 'Moq', 'Serilog, Seq']],
];
// denetim: 55'in hepsi tam bir kez
{ const hepsi = KAT.flatMap(k => k[2]); const eksik = Object.keys(Y).filter(a => !hepsi.includes(a)); const fazla = hepsi.filter(a => !Y[a]);
  if (hepsi.length !== 55 || eksik.length || fazla.length || new Set(hepsi).size !== 55) console.error('katman dağılımı bozuk', { n: hepsi.length, eksik, fazla }); }

export const pr = id => PROJE.find(p => p.id === id);
export const harfi = id => Object.keys(HARF).find(k => HARF[k] === id);
const kullanir = (ad, pid) => Y[ad][1].includes(harfi(pid));
const projeSayisi = pid => Object.keys(Y).filter(ad => kullanir(ad, pid)).length;   // o projede kullandığım yetkinlik sayısı (veriden)

// ---- çizim
// Sol şerit yalnız bakış açılarını tutar: Genel, Yetkinlikler. Projelere Genel'deki karolardan girilir;
// proje sayfasının üstündeki bina şeridi projeler arasında gezdirir.
// ---- teknik filmler (film/neyle.html): tamamı ya da ?bolum=<id> ile tek proje. Katlar filmdeki tabelalarla aynı: önde arayüz, içeride sunucu, yerin altında veritabanı
const FILM = [
  ['sophram', 9, ['React', 'Tailwind'], ['.NET 9', 'C#', 'MediatR', 'SignalR'], ['PostgreSQL']],
  ['leyla', 7, ['Next.js', 'Tailwind'], ['.NET 10', 'MediatR', 'Garanti BBVA'], ['PostgreSQL']],
  ['borsa', 7, ['Next.js', 'Chart.js'], ['.NET 10', 'Veri toplayıcı'], ['PostgreSQL']],
  ['sayda', 6, ['Astro'], ['PHP form'], []],
];
const filmYol = id => `film/neyle.html${id ? '?bolum=' + id : ''}#oynat`;
const OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.600l11-6.800z"/></svg>';
const filmDugme = id => { const f = FILM.find(x => x[0] === id); return f ? `<a class="fl-d" href="${filmYol(id)}" data-film>${OK}Teknik filmi izle<small>${f[1]} sn</small></a>` : ''; };
const filmlerHTML = () => `<div class="gorunum filmler kay" hidden>
 <header class="fl-ust"><div><h1 class="ark">Neyle yapıldı?</h1><p>Binalar katlarını açıyor: önde arayüz, içeride sunucu, altta veritabanı.</p></div><a class="fl-d buyuk" href="${filmYol()}" data-film>${OK}Hepsini tek filmde izle<small>42 sn</small></a></header>
 <ul class="fl-l">${FILM.map(([id, sn, on, ic, alt]) => { const p = pr(id), kat = (ad, l) => `<div><dt>${ad}</dt><dd>${l.join(', ') || 'Veritabanı yok'}</dd></div>`;
   return `<li style="--i:${p.i}"><a class="fl-k" href="${filmYol(id)}" data-film aria-label="${p.duz}: teknik filmi izle, ${sn} saniye"><img src="teknik/kare-${id}.webp" width="640" height="852" alt=""><span class="fl-b"><span class="fl-ad">${p.duz}</span><span class="fl-o">${OK}${sn} sn</span></span></a>
  <dl>${kat('Önde', on)}${kat('İçeride', ic)}${kat('Altta', alt)}</dl><a class="fl-p" href="${projeYol(id)}">${BINA[id] ? 'Binaya gir' : 'Proje sayfası'}</a></li>`; }).join('')}</ul>
</div>`;

const navHTML = (surum, film) => `<a class="sec" href="#genel" data-g="genel"><span class="n g"></span><span class="ad">Genel</span></a>` +
  (surum === 'b' ? `<a class="sec" href="#yetkinlikler" data-g="yetkinlikler"><span class="n y"></span><span class="ad">Yetkinlikler</span><span class="say">55</span></a>` : '') +
  (film ? `<a class="sec" href="#filmler" data-g="filmler"><span class="n f"></span><span class="ad">Filmler</span><span class="say">${FILM.length}</span></a>` : '');

// proje sayfasının üstünde: Genel'e dönüş ve altı projenin küçük binası (karolardaki görsellerle aynı); açık olan kendi renginde
const kucukBina = p => p.bina ? `<img class="ps-bina" src="img/bina-${p.bina}.webp" alt="">` : '<span class="ps-arsa" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
const seritHTML = pid => `<nav class="ps" aria-label="Projeler"><a class="ps-don" href="#genel"><span aria-hidden="true">←</span> Genel</a>
<ul class="ps-l">${PROJE.map(p => `<li><a class="ps-b ps-${p.id}${p.kapali || p.ogren ? ' soluk' : ''}" href="${projeYol(p.id)}" style="--i:${p.i}"${p.id === pid ? ' aria-current="page"' : ''}>${kucukBina(p)}<span>${p.duz}</span></a></li>`).join('')}</ul></nav>`;

const KUCUK = ['sayda', 'trend', 'learn'];
const karo = (p, b) => { const say = (b && p.sayB) || p.say;
  const durum = `<span class="k-durum${p.durumSinif ? ' ' + p.durumSinif : ''}">${p.durum}${p.durumEk ? ' · ' + p.durumEk : ''}</span>`;
  return `<a class="karo k-${p.id}${KUCUK.includes(p.id) ? ' kucuk' : ''}" href="${projeYol(p.id)}" data-p="${p.id}" aria-label="${p.duz}: proje sayfası">
${KUCUK.includes(p.id) ? '' : `<img class="k-bina" src="img/bina-${p.bina}.webp" alt="">`}
<span class="k-metin">
 <span class="k-bas">${KUCUK.includes(p.id) ? (p.bina ? `<img class="k-bina" src="img/bina-${p.bina}.webp" alt="">` : '<span class="k-arsa" aria-hidden="true"><i></i><i></i><i></i><i></i></span>') : ''}<span class="k-ad ark">${p.ad}</span>
 <span class="k-ne">${p.ne}</span></span>
 <span class="k-alt">${durum}${say.length ? `<span class="k-say">${say.map(([s, a]) => `<span><b>${s}</b>${a}</span>`).join('')}</span>` : ''}</span>
</span>
<span class="k-git" aria-hidden="true">→</span>
</a>`; };

// B'de yetkinlik sayısı üst şeritte ayrı bir geçit: sayıların sağında, yetkinlikler ekranına götürür
const durus = surum => `<header class="durus">
 <h1 class="ark">Sıfırdan canlıya ürün çıkarıp ayakta tutarım.</h1>
 <div class="sayilar">
  <div><b>1.407</b><span>commit</span></div>
  <div><b>6</b><span>proje</span></div>
  ${surum === 'b' ? '' : '<div><b>55</b><span>yetkinlik</span></div>'}
  <div class="odeme"><b>Leyla Pektaş</b><span>canlıda gerçek ödeme alan e-ticaret</span></div>
  ${surum === 'b' ? '<a class="sy" href="#yetkinlikler"><b>55</b><span class="sy-m"><span>yetkinlik</span><small>sistemin katmanlarına göre</small></span><i aria-hidden="true">→</i></a>' : ''}
 </div>
</header>`;

const yBtn = ad => { const y = Y[ad];
  return `<li><button type="button" class="y${y[3] === 'a' ? ' ana' : y[3] === 'b' ? ' esk' : ''}${y[1] ? '' : ' bagsiz'}" data-y="${ad}">${ad}${y[3] === 'b' ? '<small>eskiden</small>' : ''}</button></li>`; };
const kesit = () => `<div class="kesit">${KAT.map(([ad, alt, l]) => `<section class="kat"><h3>${ad}<small>${alt}</small></h3><ul>${l.map(yBtn).join('')}</ul></section>`).join('')}</div>`;
const okuma = `<p class="okuma"><span class="o-ana">Kalın</span> en çok kullandıklarım<span class="ara">·</span><span class="o-nor">düz</span> kullandıklarım<span class="ara">·</span><span class="o-esk">soluk</span> eskiden</p>`;

// sağdaki kutu: üstte değişen kart (yönerge ya da gelinen yetkinliğin kanıtı), altta hep duran listeler.
// "Projelere göre": üstüne gelince o projenin yetkinlikleri yanar, basınca proje sayfası açılır;
// bir yetkinliğe gelince onu kullanan projeler bu listede belirginleşir.
const pjIkon = p => p.bina ? `<img src="img/bina-${p.bina}.webp" alt="">` : '<span class="yk-bos"></span>';
const ipucu = `<p class="yk-l">Okumak için</p><p class="yk-ipucu">Bir yetkinliğe gel: kanıtı burada çıkar, kullandığım projeler aşağıda belirginleşir. Bir projeye gel: orada kullandıklarım yanar; basınca proje sayfası açılır.</p>`;
const sagHTML = () => `<div class="yk-kart">${ipucu}</div>
<p class="yk-l yk-l2"><span>Projelere göre</span><small>yetkinlik</small></p>
<ul class="yk-pj yk-pjs">${PROJE.map(p => `<li data-p="${p.id}"><a href="${projeYol(p.id)}" style="--i:${p.i}"${p.kapali || p.ogren ? ' class="soluk"' : ''}>${pjIkon(p)}<span>${p.duz}</span><b>${projeSayisi(p.id)}</b></a></li>`).join('')}</ul>
<p class="yk-l yk-l2"><span>Katmanlara göre</span><small>yetkinlik</small></p>
<ul class="yk-say">${KAT.map(([ad, , l]) => `<li><span>${ad}</span><b>${l.length}</b></li>`).join('')}</ul>`;
const yetKart = y => `<p class="yk-l">${y[3] === 'a' ? 'En çok kullandıklarımdan' : y[3] === 'b' ? 'Eskiden kullandım' : 'Yetkinlik'}</p>
<h2 class="ark">${y[0]}</h2>
${y[2] ? `<p class="yk-kanit">${y[2]}</p>` : ''}
${y[1] ? '' : `<p class="yk-yok">${y[3] === 'b' ? 'Şu an hiçbir projemde yok.' : 'Tek bir projeye bağlamadım; her işin içinde.'}</p>`}`;

// ---- kurulum: nav ve alan doldurulur, etkileşim bağlanır. Dönen göster(g, {p, y}) görünümü değiştirir.
export function panoKur({ surum, nav, alan, film = false }) {
  nav.innerHTML = navHTML(surum, film);
  if (surum === 'a') {
    alan.innerHTML = `<div class="gorunum genel">${durus(surum)}
<div class="karolar">${PROJE.map(p => karo(p)).join('')}</div>
<div class="kesit-ust"><h2>55 yetkinlik, sistemin katmanlarına göre</h2>${okuma}</div>
${kesit()}
</div>`;
  } else {
    alan.innerHTML = `<div class="gorunum genel kay">${durus(surum)}<div class="karolar">${PROJE.map(p => karo(p, true)).join('')}</div></div>
<div class="gorunum proje" hidden></div>
<div class="gorunum yetk kay" hidden>
 <header class="yk-ust"><h1 class="ark">Yetkinlikler</h1><p class="yk-giris">55 yetkinlik, bir sistemin katmanlarına göre: ekrandan başlayıp veriye ve onu ayakta tutan altyapıya. Birini seç, nerede kullandığım çıkar.</p>${okuma}</header>
 <div class="yk-govde">${kesit()}<aside class="yk-sag">${sagHTML()}</aside></div>
</div>${film ? filmlerHTML() : ''}`;
  }

  const karolar = alan.querySelector('.karolar');
  const sag = () => alan.querySelector('.yk-sag');
  const projeYak = pid => {   // proje → yetkinlikler (A'da panonun altı, B'de yetkinlikler ekranı)
    alan.querySelectorAll('.kesit').forEach(k => {
      k.classList.toggle('pk', !!pid);
      if (pid) k.style.setProperty('--pc', pr(pid).i);
      k.querySelectorAll('.y').forEach(b => b.classList.toggle('yan', !!pid && kullanir(b.dataset.y, pid)));
      k.querySelectorAll('.kat').forEach(s => s.classList.toggle('sonuk', !!pid && !s.querySelector('.y.yan')));
    });
    karolar.querySelectorAll('.karo').forEach(k => k.classList.toggle('etkin', k.dataset.p === pid));
    sag()?.querySelectorAll('.yk-pjs li').forEach(l => l.classList.toggle('etkin', l.dataset.p === pid));
  };
  const yetYak = btn => {   // yetkinlik → karolar (A) ve sağ kutudaki proje listesi (B)
    const ad = btn && btn.dataset.y, harfler = ad ? Y[ad][1] : '';
    alan.querySelectorAll('.y.on').forEach(e => e.classList.remove('on'));
    if (btn) btn.classList.add('on');
    karolar.classList.toggle('yk', !!harfler);   // hiçbir projeye bağlı olmayanlar (DDD, SOLID…) karoları söndürmez
    karolar.querySelectorAll('.karo').forEach(k => k.classList.toggle('yan', !!ad && harfler.includes(harfi(k.dataset.p))));
    const s = sag(); if (!s) return;
    s.querySelector('.yk-kart').innerHTML = ad ? yetKart(Y[ad]) : ipucu;
    const l = s.querySelector('.yk-pjs'); l.classList.toggle('yk', !!harfler);
    l.querySelectorAll('li').forEach(li => li.classList.toggle('yan', !!harfler && harfler.includes(harfi(li.dataset.p))));
  };

  karolar.addEventListener('pointerover', e => { const k = e.target.closest('.karo'); if (k) projeYak(k.dataset.p); });
  karolar.addEventListener('pointerleave', () => projeYak(null));
  karolar.addEventListener('focusin', e => { const k = e.target.closest('.karo'); if (k) projeYak(k.dataset.p); });
  karolar.addEventListener('focusout', () => projeYak(null));
  alan.addEventListener('pointerover', e => {
    if (e.target.closest('.kesit')) yetYak(e.target.closest('.y'));
    const l = e.target.closest('.yk-pjs li'); if (l) projeYak(l.dataset.p);
  });
  alan.querySelectorAll('.kesit').forEach(k => k.addEventListener('pointerleave', () => yetYak(null)));
  alan.addEventListener('click', e => { if (e.target.closest('.kesit')) yetYak(e.target.closest('.y')); });   // dokunmatik: iOS düğmeye odak vermez
  sag()?.addEventListener('pointerleave', () => projeYak(null));
  alan.addEventListener('focusin', e => { const b = e.target.closest('.y'); if (b) yetYak(b); const l = e.target.closest('.yk-pjs li'); if (l) projeYak(l.dataset.p); });
  sag()?.addEventListener('focusout', e => { if (!sag().contains(e.relatedTarget)) projeYak(null); });

  const sifirla = () => { yetYak(null); projeYak(null); };
  // g: 'genel' | 'yetkinlikler' | 'proje'; pid: açılacak proje; p: karoya gelinmiş hâl, y: seçili yetkinlik,
  // ac: proje sayfasında açık gelecek karar/kesit (ekran görüntüsü için)
  const projeK = alan.querySelector('.gorunum.proje');
  const goster = (g, { p, y, pid, ac } = {}) => {
    if (g === 'proje' && (!pr(pid) || !projeK)) g = 'genel';   // A'da proje sayfası yok
    if ((surum !== 'b' && g === 'yetkinlikler') || (!film && g === 'filmler')) g = 'genel';
    if (g === 'proje' && projeK) { projeK.innerHTML = seritHTML(pid) + projeHTML(pr(pid)); projeBagla(projeK, { ac }); if (film) projeK.querySelector('.pj-ne').insertAdjacentHTML('afterend', filmDugme(pid)); }
    else if (projeK) projeK.innerHTML = '';
    const sinif = { genel: 'genel', yetkinlikler: 'yetk', filmler: 'filmler', proje: 'proje' }[g];
    alan.querySelectorAll('.gorunum').forEach(v => { v.hidden = !v.classList.contains(sinif); });
    alan.dataset.g = g; nav.dataset.g = g;
    // proje sayfasında sol şeritte hiçbiri seçili görünmez
    nav.querySelectorAll('.sec').forEach(s => s.toggleAttribute('aria-current', g !== 'proje' && s.dataset.g === g));
    alan.querySelectorAll('.kay').forEach(k => { k.scrollTop = 0; });
    sifirla();
    if (p) projeYak(p);
    if (y) yetYak(alan.querySelector(`.gorunum:not([hidden]) .y[data-y="${CSS.escape(y)}"]`));
  };
  // Kaydıran, açık görünümün kendisi (.kay: Genel, Yetkinlikler, proje sayfasında .pj). Fare onun dışında ama panonun
  // üstündeyse (proje sayfasındaki bina şeridi, kenar boşlukları) tekerlek yine onu kaydırır.
  alan.addEventListener('wheel', e => {
    if (e.ctrlKey || e.target.closest?.('.kay')) return;
    const k = gorunenKay(alan); if (!k || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    e.preventDefault();
    k.scrollBy({ top: e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? k.clientHeight : 1), behavior: 'instant' });
  }, { passive: false });
  return { goster, sifirla };
}
// açık görünümde kaydırılabilir olan (yoksa null)
export const gorunenKay = kok => [...kok.querySelectorAll('.kay')].find(k => k.getClientRects().length && k.scrollHeight > k.clientHeight + 1) || null;
