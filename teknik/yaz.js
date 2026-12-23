// Kararın altındaki "Bana yaz": mektup formu olduğu yerde açılır, mahalleye dönülmez. Bağlantının kendi adresi (postanedeki form) betik yokken ve is/ sayfalarında çalışır.
const ADRES = 'https://form.fatihkayaci.com/mesaj';   // sahne/posta.js ile aynı servis
const FORM = `<form class="pj-mektup" novalidate>
<label>Adın<input name="ad" autocomplete="name" maxlength="80" required></label>
<label>E-postan<input name="eposta" type="email" autocomplete="email" maxlength="120" required></label>
<label class="genis">Sen nasıl yapardın?<textarea name="mesaj" rows="3" maxlength="3800" required></textarea></label>
<label class="gizli" aria-hidden="true">Boş bırak<input name="site" tabindex="-1" autocomplete="off"></label>
<p class="uyari" role="alert" hidden></p>
<div class="genis pj-md"><button class="pj-gonder">Gönder</button><button type="button" class="pj-vazgec">Vazgeç</button></div>
</form>`;

export function yazBagla(kok) {
  kok.addEventListener('click', e => {
    const a = e.target.closest('a[data-yaz]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const p = a.closest('.pj-yaz'), karar = new URL(a.href).searchParams.get('karar');
    p.hidden = true; p.insertAdjacentHTML('afterend', FORM);
    const f = p.nextElementSibling, uyari = f.querySelector('.uyari'), dugme = f.querySelector('.pj-gonder');
    const soyle = s => { uyari.textContent = s; uyari.hidden = !s; };
    const kapat = () => { f.remove(); p.hidden = false; a.focus({ preventScroll: true }); };
    f.elements.ad.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest' });
    f.querySelector('.pj-vazgec').addEventListener('click', kapat);
    // yazarken ok, Home/End ve boşluk katmanı kaydırmasın; Esc teknik tarafı değil formu kapatsın
    f.addEventListener('keydown', e => { if (e.key !== 'Tab') e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); kapat(); } });
    f.addEventListener('submit', async e => {
      e.preventDefault(); soyle(''); const v = Object.fromEntries(new FormData(f)); if (v.site) return;
      f.querySelectorAll('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid'));
      const eksik = [...f.querySelectorAll('[required]')].find(x => !x.value.trim() || !x.checkValidity());
      if (eksik) { eksik.setAttribute('aria-invalid', 'true'); soyle({ ad: 'Adını yaz.', eposta: 'E-posta adresini kontrol et, cevabı oraya yazacağım.', mesaj: 'Mesajını yaz.' }[eksik.name]); eksik.focus(); return; }
      dugme.disabled = true; dugme.textContent = 'Gönderiliyor';
      try {
        const c = await fetch(ADRES, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ad: v.ad, eposta: v.eposta, mesaj: `“${karar}” kararı için:\n\n${v.mesaj}` }) });
        if (!c.ok) throw new Error(c.status);
      } catch { soyle('Gönderilemedi. Yazdıkların duruyor; yeniden dene ya da info@fatihkayaci.com adresine yaz.'); dugme.disabled = false; dugme.textContent = 'Gönder'; return; }
      const t = document.createElement('p'); t.className = 'pj-yaz'; t.tabIndex = -1; t.setAttribute('role', 'status'); t.textContent = `Mesajın geldi, teşekkürler ${v.ad.trim().split(/\s+/)[0]}. Cevabı ${v.eposta} adresine yazacağım.`;
      f.replaceWith(t); t.focus({ preventScroll: true });
    });
  });
}
