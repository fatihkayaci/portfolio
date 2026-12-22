// Teknik taraf içeriğini (proje.js) iş sayfalarının bodrumuna gerçek yazı olarak basar. Sayfada <!-- bodrum --> ile <!-- /bodrum --> arası üretilir.
// Çalıştır: node teknik/bodrum.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const oku = async f => import('data:text/javascript;charset=utf-8,' + encodeURIComponent(f));
const kok = new URL('..', import.meta.url), al = y => readFileSync(new URL(y, kok), 'utf8');
const pj = 'data:text/javascript;charset=utf-8,' + encodeURIComponent(al('teknik/proje.js')), { bodrumHTML } = await import(pj), { PROJE } = await oku(al('teknik/pano.js').replace(/from '\.\/proje\.js[^']*'/, `from '${pj.replace(/'/g, '%27')}'`));
for (const [id, dosya, sn] of [['sophram', 'is/sophram.html', 9], ['borsa', 'is/borsa.html', 7], ['leyla', 'is/leyla-pektas.html', 7], ['sayda', 'is/sayda.html', 6]]) { const s = al(dosya), y = s.replace(/<!-- bodrum -->[\s\S]*<!-- \/bodrum -->/, () => `<!-- bodrum -->\n${bodrumHTML(PROJE.find(p => p.id === id), sn)}\n<!-- /bodrum -->`); if (!s.includes('<!-- bodrum -->')) throw new Error(dosya + ': işaret yok'); writeFileSync(new URL(dosya, kok), y); console.log(dosya, 'yazıldı'); }
