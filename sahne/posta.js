// "Bana yaz" formu. Gönder'e basılınca sahneye haber verir, posta arabası yola çıkar.
const ADRES = 'https://form.fatihkayaci.com/mesaj';   // formu alan servis (portfolio-form); boşken araba yine gider, sonunda mesaj e-postayla yollanır
const f = document.querySelector('form.mektup'), yolda = document.querySelector('.yolda'), durum = yolda.querySelector('.durum'), yeni = yolda.querySelector('.yeniden'), uyari = f.querySelector('.uyari'), dugme = f.querySelector('.btn');
const mail = yolda.querySelector('.maille'), soyle = s => { uyari.textContent = s; uyari.hidden = !s; };
const yolla = async v => {
  if (!ADRES) return;
  const c = await fetch(ADRES, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) }); if (!c.ok) throw new Error(c.status);
};
f.addEventListener('submit', async e => {
  e.preventDefault(); soyle(''); const v = Object.fromEntries(new FormData(f)); if (v.site) return; delete v.site;
  for (const a of f.querySelectorAll('[aria-invalid]')) a.removeAttribute('aria-invalid');
  const eksik = [...f.querySelectorAll('[required]')].find(a => !a.value.trim() || !a.checkValidity());
  if (eksik) { eksik.setAttribute('aria-invalid', 'true'); soyle({ ad: 'Adını yaz.', eposta: 'E-posta adresini kontrol et, cevabı oraya yazacağım.', mesaj: 'Mesajını yaz.' }[eksik.name]); eksik.focus(); return; }
  dugme.disabled = true; dugme.textContent = 'Gönderiliyor';
  try { await yolla(v); } catch { soyle('Gönderilemedi. Yazdıkların duruyor; yeniden dene ya da info@fatihkayaci.com adresine yaz.'); return; } finally { dugme.disabled = false; dugme.textContent = 'Gönder'; }
  const ad = v.ad.trim().split(/\s+/)[0], bitti = () => { mail.hidden = !!ADRES; durum.textContent = !ADRES ? `Postacı eve vardı, teşekkürler ${ad}. Form yakında doğrudan bana bağlanacak, şimdilik mesajını e-postayla gönder.` : `Mektubun geldi, teşekkürler ${ad}. Cevabı ${v.eposta} adresine yazacağım.`; yeni.hidden = false; };
  mail.href = `mailto:info@fatihkayaci.com?subject=${encodeURIComponent('Siteden: ' + v.ad)}&body=${encodeURIComponent(v.mesaj)}`; mail.hidden = true;
  f.hidden = true; yolda.hidden = false; yeni.hidden = true; durum.textContent = 'Postacı yola çıktı.'; yolda.focus({ preventScroll: true }); f.reset();
  const h = { bitti }; dispatchEvent(new CustomEvent('mektup', { detail: h })); if (!h.alindi) bitti();
});
yeni.addEventListener('click', () => { dispatchEvent(new Event('mektup-bastan')); yolda.hidden = true; f.hidden = false; f.querySelector('input').focus({ preventScroll: true }); });

// teknik taraftaki bir kararın altından gelindiyse (?karar=…) mesaj hangi karar için yazıldığıyla başlar
const karar = new URLSearchParams(location.search).get('karar'), mesaj = f.querySelector('[name=mesaj]');
if (karar && !mesaj.value) mesaj.value = `“${karar.slice(0, 160)}” kararı için:\n`;
