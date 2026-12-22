// Film binanın sinemasında açıldıysa (iframe) kendi menüsü gizlenir, tam ekran düğmesi gelir, Esc salona döndürür.
if (window.frameElement) {
  document.documentElement.classList.add('perdede'); const h = ad => window.frameElement.dispatchEvent(new CustomEvent(ad)), b = document.createElement('button');
  b.id = 'tam'; b.type = 'button'; b.setAttribute('aria-label', 'Tam ekran'); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>'; b.onclick = () => h('tam'); document.querySelector('.kumanda').append(b);
  addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopImmediatePropagation(); if (!parent.document.fullscreenElement) h('kapat'); } }, true);
}
