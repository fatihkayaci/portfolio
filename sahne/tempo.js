// Telefonda çizim temposu: kamera kımıldarken akıcı (en çok 60 kare), sahne sakinken 30 kare.
// Gölge ayrı ve seyrek yenilenir. Telefon yine de zorlanırsa kademe kademe çözünürlük ve gölge iner.
// Ana sayfa (teknik/kaynak.js) ve bina içleri (ic-ortak.js) kullanır; masaüstü bu yoldan geçmez.
const KADEME = [[1.6, 1024], [1.35, 1024], [1.15, 512], [1, 512]];   // [en çok piksel oranı, gölge haritası]

// isik: gölge veren ışığı döndürür · uygula: piksel oranı değişince tuvali yeniden boyutlar
export const telTempo = (isik, uygula) => {
  let k = 0, son = 0, bas = 0, golgeSon = 0, once = false, top = 0, say = 0, ilk = 0, kilit = false;
  const golgeBoy = () => { const g = isik()?.shadow, b = KADEME[k][1]; if (!g || g.mapSize.x === b) return; g.mapSize.setScalar(b); g.map?.dispose(); g.map = null; golgeSon = 0; };
  const gec = y => { k = y; golgeBoy(); uygula(); };
  const olc = () => {
    const ort = top / say; top = say = 0; if (kilit || ort <= 21) return;
    ilk ||= ort;
    if (k < KADEME.length - 1) gec(k + 1);
    else { kilit = true; if (ort > ilk * .85) gec(1); }   // düşürmek işe yaramadı (pil tasarrufu 30 karede tutuyor olabilir): boşuna bulanık kalmasın
  };
  return {
    oran: () => KADEME[k][0], golgeBoy,
    // bu kare çizilsin mi? 120 Hz ekranda da 60'ı geçmez
    sira: (ms, hareket) => {
      bas ||= ms; const ara = ms - son; if (ara < (hareket ? 13 : 30)) return false;
      if (ms - bas > 4000 && hareket && once && ara < 200) {   // açılışın kendi yükü sayılmaz
        top += ara; if (++say === 40) olc(); }
      once = hareket; son = ms; return true;
    },
    golge: (ms, hareket) => { if (golgeSon && ms - golgeSon < (hareket ? k > 1 ? 250 : 120 : 60)) return false; golgeSon = ms; return true; },
  };
};

// Malzemeler ilk karede topluca derlenip sayfayı kilitlemesin: tarayıcı arkada derler, bitince çizilir. Uzarsa beklenmez.
export const onDerle = (r, sc, cam) => Promise.race([r.compileAsync(sc, cam), new Promise(f => setTimeout(f, 6000))]).catch(() => {});
export const nefes = ms => new Promise(f => setTimeout(f, ms));
