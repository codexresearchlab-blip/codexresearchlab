/* Codex Research - página de artículo.
   El HTML del artículo (portada, cuerpo, preguntas, relacionados, aviso) lo
   hornea build-seo.js y es el definitivo: aquí no se vuelve a pintar nada.
   Hasta el 2026-12-09 este archivo reemplazaba <main> entero con su propia
   plantilla, y las dos se habían separado (la de aquí perdía los enlaces a
   productos de los artículos de clase y de método). Una sola plantilla: la del
   generador. */
(function () {
  const faq = document.getElementById('articleFaq');
  if (faq && window.REAui && window.REAui.faqWire) window.REAui.faqWire(faq);

  /* Lo único que sí cambia tras hornear: si cada vial de la guía se puede comprar.
     El texto horneado es del día del build; cuando stock.php contesta (country.js
     lanza rea-country-change) se vuelve a calcular con las bodegas de ahora. Sin
     respuesta del servidor no se toca: la tabla de data.js es más vieja que el build. */
  const spans = document.querySelectorAll('[data-guide-state]');
  if (!spans.length || !window.REA || !window.REA.guideState) return;
  const es = /^es/i.test(document.documentElement.lang || '');
  window.addEventListener('rea-country-change', () => {
    if (!window.REA.stockIsLive()) return;
    spans.forEach((el) => {
      const p = window.REA.PRODUCTS.find((x) => x.slug === el.dataset.guideState);
      if (p) el.textContent = window.REA.guideState(p, es);
    });
  });
})();
