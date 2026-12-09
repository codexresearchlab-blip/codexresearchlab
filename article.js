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
})();
