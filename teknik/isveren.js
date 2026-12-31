// İşveren için eklenenler: Genel'in başında tanıtım ve CV, proje sayfalarında (kararların üstünde) yaptıklarım.
// Hem fatihkayaci.com/teknik (sayfa.js) hem mahalleden geçiş (ic.js) kullanır; ikisi aynı görünsün ki geçişte sıçramasın. Görünüm: isveren.css
const TANITIM = `<section class="is-tanit" aria-label="Kısaca">
 <img src="img/fatih-yuvarlak.webp" width="464" height="464" alt="Fatih Kayacı">
 <div><p class="is-soz">.NET ve React ile ürün geliştiriyorum, bir ekibe katılmak istiyorum.</p>
 <p class="is-alt">Backend ya da full-stack, tam zamanlı. İstanbul’dayım; ofis, hibrit ya da uzaktan.</p></div>
 <div class="is-cv"><a class="is-btn" href="Fatih_Kayaci_CV_TR.pdf" download>CV’mi indir</a><a class="is-btn iki" href="Fatih_Kayaci_CV_EN.pdf" download lang="en">CV in English</a></div>
</section>`;

// Projede yaptıklarım: her hikâyenin bir türü var (Arayüz ya da Backend).
const HIKAYE = {
  sophram: [{ tur: 'Arayüz', baslik: 'Mutfakta bir adım eksildi',
    sorun: 'Mutfak ekranında her ürün önce “Hazırlanıyor”, sonra “Hazır” yapılıyordu. Aradaki adım bana da fazla geliyordu; ekranı mutfakta kullanan biri de tek adıma düşmesini rica etti.',
    yaptim: '“Hazırlanıyor” adımını mutfak ekranından kaldırdım, bekleyen siparişleri tek listede topladım. Sunucudaki kuralı da değiştirdim: bekleyen ürün doğrudan “Hazır”a geçebiliyor.',
    sonuc: 'Mutfak ürün başına iki kez değil, bir kez basıyor.' },
  { tur: 'Backend', baslik: 'Hatayı loglarda aramak yerine panelde görmek',
    sorun: 'Bir kullanıcı hata çıktığını söylediğinde bunu sunucu loglarında aramak zor oluyor. Gerçekten hata mı var, sorun başka yerde mi, anlamak zaman alıyor.',
    yaptim: 'Hataları ve yavaş istekleri gösteren bir panel geliştirdim. Sunucudaki, arka plan işlerindeki ve tarayıcıdaki hatalar aynı yere düşüyor; tekrarlayan hata tek satırda sayısıyla duruyor. Sitenin açık olup olmadığına da UptimeRobot beş dakikada bir bakıyor.',
    sonuc: 'Hatanın nerede çıktığını, hangi isteğin yavaşladığını panelden görüyorum; neyi hızlandıracağıma da oradan bakıyorum.' }],
};
const hikayeHTML = (h, i) => `<section class="is-hikaye" aria-labelledby="is-h${i}">
 <header class="pj-bl"><h2 id="is-h${i}">${h.baslik}</h2><p>${h.tur}</p></header>
 <div class="pj-adimlar d3">${[['Sorun', h.sorun], [h.ekip ? 'Ne yaptık' : 'Ne yaptım', h.yaptim], ['Sonuç', h.sonuc]].map(([a, m], i) => `<div class="pj-adim"><h4><i>${i + 1}</i>${a}</h4><p${i === 2 ? ' class="pj-neden"' : ''}>${m}</p></div>`).join('')}</div>
</section>`;

export const tanitEkle = alan => alan.querySelector('.gorunum.genel').insertAdjacentHTML('afterbegin', TANITIM);
// proje sayfası her açıldığında yeniden çizildiği için goster'den sonra çağrılır
export const hikayeEkle = (alan, pid) => {
  const h = HIKAYE[pid], pj = alan.querySelector('.pj'); if (!h || !pj) return;
  pj.querySelector('.pj-kararlar').insertAdjacentHTML('beforebegin', h.map(hikayeHTML).join(''));
};
