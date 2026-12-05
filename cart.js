/* Registro de pasos de la visita (embudo propio) — window.REATrack.step(paso, datos)

   Vive aquí porque cart.js es el primer script propio que cargan TODAS las
   páginas: así el registro existe antes que el header, el carrito o la ficha.

   Cada paso sale por sendBeacon a hooks.codexresearchlab.com/funnel.php y se
   lee en el panel «Embudo». Meta y Analytics reciben casi lo mismo, pero uno
   sólo da conteos sin producto y el otro tarda horas; esto se ve al instante
   y visita por visita.

   Lo que NO sale nunca de aquí: nada de lo que el cliente escribe. De un campo
   se manda cuál fue ('phone'), no su contenido. La visita es un identificador
   al azar guardado en este navegador.

   - ?notrack=1 apaga el registro en este navegador (queda guardado); ?notrack=0
     lo vuelve a encender. Para que las pruebas propias no ensucien el panel.
   - Fuera de codexresearchlab.com no se envía nada, salvo en localhost con
     localStorage['rea-funnel-url'] apuntando a un receptor de pruebas. */
(function () {
  const PROD = 'https://hooks.codexresearchlab.com/funnel.php';
  const SES_KEY = 'rea-ses', VID_KEY = 'rea-vid', OFF_KEY = 'rea-notrack';
  const SES_MIN = 30;   // minutos sin actividad para dar la visita por terminada
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* modo privado */ } };
  const host = location.hostname;
  const local = host === 'localhost' || host === '127.0.0.1';
  const qs = new URLSearchParams(location.search);

  if (qs.has('notrack')) {
    if (qs.get('notrack') === '0') { try { localStorage.removeItem(OFF_KEY); } catch (e) { /* idem */ } }
    else set(OFF_KEY, '1');
  }
  const endpoint = /(^|\.)codexresearchlab\.com$/.test(host) ? PROD : (local ? (get('rea-funnel-url') || '') : '');
  const off = !endpoint || get(OFF_KEY) === '1' || navigator.webdriver === true;

  const rnd = () => {
    const a = new Uint8Array(12);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.from(a, (b) => b.toString(16).padStart(2, '0')).join('');
  };

  // De dónde viene: la etiqueta del anuncio si la trae; si no, el sitio que la mandó.
  function origin() {
    const fb = qs.get('fbclid'), gg = qs.get('gclid');
    let ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { /* referrer raro */ }
    if (ref === host) ref = '';
    return {
      src: (qs.get('utm_source') || (fb ? 'meta' : gg ? 'google-ads' : '')).slice(0, 60),
      medium: (qs.get('utm_medium') || '').slice(0, 40),
      campaign: (qs.get('utm_campaign') || '').slice(0, 80),
      content: (qs.get('utm_content') || '').slice(0, 80),
      ref: ref.slice(0, 80),
      // Huella del clic: si llega otro distinto, es otra visita aunque no hayan pasado 30 min.
      k: [qs.get('utm_source'), qs.get('utm_campaign'), qs.get('utm_content'), (fb || gg || '').slice(-12)]
        .map((x) => x || '').join('|').replace(/^\|+$/, ''),
    };
  }

  let vid = get(VID_KEY);
  if (!/^[a-f0-9]{24}$/.test(vid || '')) { vid = rnd(); set(VID_KEY, vid); }

  function session() {
    let s = null;
    try { s = JSON.parse(get(SES_KEY)); } catch (e) { /* corrupto: se crea otra */ }
    const o = origin();
    const now = Date.now();
    const caduca = !s || !s.id || now - (s.t || 0) > SES_MIN * 60000;
    const otroClic = s && o.k && o.k !== s.k;
    if (caduca || otroClic) s = Object.assign({ id: rnd() }, o);
    s.t = now;
    set(SES_KEY, JSON.stringify(s));
    return s;
  }

  function step(name, d) {
    if (off) return;
    try {
      const s = session();
      const data = new URLSearchParams({
        step: name, sid: s.id, vid: vid, path: location.pathname,
        country: (window.REACountry && window.REACountry.code()) || '',
        lang: (document.documentElement.getAttribute('lang') || 'en').slice(0, 2),
        src: s.src || '', medium: s.medium || '', campaign: s.campaign || '', content: s.content || '', ref: s.ref || '',
      });
      if (d && d.slug) data.set('slug', d.slug);
      if (d && d.detail != null && d.detail !== '') data.set('detail', String(d.detail).slice(0, 120));
      if (d && typeof d.value === 'number' && isFinite(d.value)) data.set('value', d.value.toFixed(2));
      if (navigator.sendBeacon) navigator.sendBeacon(endpoint, data);
      else fetch(endpoint, { method: 'POST', body: data, keepalive: true, mode: 'no-cors' });
    } catch (e) { /* el registro nunca rompe la tienda */ }
  }

  window.REATrack = { step: step, off: off };
  step('page');

  // Irse a WhatsApp también es un paso: es por donde se sale quien no pide en el sitio.
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com"]');
    if (a) step('wa_click');
  }, true);
})();

/* REA Store - carrito compartido
   Estado persistente en localStorage, drawer inyectado, contador en header.
   Funciona en cualquier página que cargue data.js y cart.js.

   API pública (window.REACart):
     add(slug, sizeLabel, qty)  - agrega o suma
     setQty(lineId, qty)        - cambia cantidad (0 = eliminar)
     remove(lineId)
     open() / close()
     items(), count(), total()
*/
(function () {
  const KEY = 'rea-cart-v1';
  const { PRODUCTS, WHATSAPP } = window.REA;

  const AVISO_KEY = 'rea-cart-notice';
  const money = (n) => '$' + n.toFixed(2);
  const lineId = (slug, size) => `${slug}::${size}`;

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY)) || [];
      // Descarta líneas cuyo producto o pack ya no exista (p. ej. cambios de catálogo)
      return raw.filter((i) => {
        const p = findProduct(i.slug);
        return p && !p.outOfStock && p.sizes.some((s) => s.label === i.size);
      });
    } catch { return []; }
  }
  function save(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
    render();
    // Notifica a otras vistas (p. ej. la página de carrito) para re-render
    window.dispatchEvent(new CustomEvent('rea-cart-change'));
  }

  let items = load();

  function findProduct(slug) { return PRODUCTS.find((p) => p.slug === slug); }
  function priceFor(slug, size) {
    const p = findProduct(slug);
    const s = p && p.sizes.find((x) => x.label === size);
    return s ? s.price : 0;
  }

  const count = () => items.reduce((n, i) => n + i.qty, 0);
  const total = () => items.reduce((n, i) => n + i.qty * priceFor(i.slug, i.size), 0);

  // Líneas enriquecidas para la página de carrito
  const detailed = () => items.map((i) => {
    const p = findProduct(i.slug) || {};
    const unit = priceFor(i.slug, i.size);
    return { id: lineId(i.slug, i.size), slug: i.slug, size: i.size, qty: i.qty,
      name: p.name || i.slug, tag: p.tag || '', stock: p.stock, photo: p.photo, unit, subtotal: unit * i.qty };
  });

  function add(slug, size, qty = 1, opts = {}) {
    const prod = findProduct(slug);
    if (prod && prod.outOfStock) return; // no se agregan productos agotados
    const id = lineId(slug, size);
    const existing = items.find((i) => lineId(i.slug, i.size) === id);
    // Nunca dejar en el carrito más unidades de las que hay: con 1 en existencia
    // el cliente no puede terminar pidiendo 3.
    const max = prod && prod.stock != null ? prod.stock : Infinity;
    if (existing) existing.qty = Math.min(max, existing.qty + qty);
    else items.push({ slug, size, qty: Math.min(max, qty) });
    save(items);
    // Meta Pixel: evento de conversión AddToCart. Siempre se emite aquí: desde
    // el 2026-09-19 nada envuelve esta función (el gate de cuenta vive en el
    // checkout), así que este es el único punto que lo cuenta. `opts.noPixel`
    // queda para quien necesite añadir sin registrar conversión (p. ej. restaurar
    // un carrito), no para un paso previo.
    if (typeof fbq === 'function' && prod && !opts.noPixel) {
      fbq('track', 'AddToCart', {
        content_ids: [slug], content_name: prod.name, content_type: 'product',
        value: priceFor(slug, size) * qty, currency: 'USD',
      });
    }
    // GA4: add_to_cart
    if (typeof gtag === 'function' && prod && !opts.noPixel) {
      gtag('event', 'add_to_cart', {
        currency: 'USD', value: priceFor(slug, size) * qty,
        items: [{ item_id: slug, item_name: prod.name, price: priceFor(slug, size), quantity: qty }],
      });
    }
    // Embudo propio: qué producto, en qué presentación y por cuánto.
    if (prod && !opts.noPixel) window.REATrack.step('add_to_cart', { slug, detail: size, value: priceFor(slug, size) * qty });
    if (!opts.silent) open();
  }
  // `opts.noTrack`: vaciar el carrito tras un pedido no es «quitar un producto».
  function setQty(id, qty, opts = {}) {
    const antes = items.find((i) => lineId(i.slug, i.size) === id);
    items = items
      .map((i) => (lineId(i.slug, i.size) === id ? { ...i, qty } : i))
      .filter((i) => i.qty > 0);
    save(items);
    if (antes && qty <= 0 && !opts.noTrack) window.REATrack.step('remove', { slug: antes.slug, detail: antes.size });
  }
  function remove(id, opts) { setQty(id, 0, opts); }

  // ---------- Markup del drawer (inyectado una vez) ----------
  function ensureDom() {
    if (document.getElementById('reaCartRoot')) return;
    const root = document.createElement('div');
    root.id = 'reaCartRoot';
    root.innerHTML = `
      <div class="cart-backdrop" id="cartBackdrop" hidden></div>
      <aside class="cart-drawer" id="cartDrawer" aria-label="${window.T('Shopping cart')}" hidden>
        <header class="cart-drawer-head">
          <h3>${window.T('Your cart')}</h3>
          <button class="cart-close" id="cartClose" aria-label="${window.T('Close cart')}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </header>
        <div class="cart-lines" id="cartLines"></div>
        <footer class="cart-drawer-foot" id="cartFoot"></footer>
      </aside>`;
    document.body.appendChild(root);
    document.getElementById('cartClose').addEventListener('click', close);
    document.getElementById('cartBackdrop').addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

    // Delegación de eventos dentro del drawer
    document.getElementById('cartLines').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const id = btn.getAttribute('data-id');
      const act = btn.getAttribute('data-act');
      const line = items.find((i) => lineId(i.slug, i.size) === id);
      if (!line) return;
      if (act === 'inc') setQty(id, line.qty + 1);
      if (act === 'dec') setQty(id, line.qty - 1);
      if (act === 'rm') remove(id);
    });

    document.getElementById('cartFoot').addEventListener('click', (e) => {
      if (e.target.closest('[data-cart-continue]')) close();
    });
  }

  function open() { ensureDom(); document.getElementById('cartDrawer').hidden = false; document.getElementById('cartBackdrop').hidden = false; document.body.style.overflow = 'hidden'; }
  function close() { const d = document.getElementById('cartDrawer'); if (!d) return; d.hidden = true; document.getElementById('cartBackdrop').hidden = true; document.body.style.overflow = ''; }

  function render() {
    // Contador(es) en el header
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = count();
      el.style.visibility = count() ? 'visible' : 'hidden';
    });

    const linesEl = document.getElementById('cartLines');
    const footEl = document.getElementById('cartFoot');
    if (!linesEl) return;

    if (!items.length) {
      linesEl.innerHTML = `
        <div class="cart-empty">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <p>${window.T('Your cart is empty.')}</p>
          <a class="btn btn-primary" href="${window.U('catalog/')}">${window.T('View catalog')}</a>
        </div>`;
      footEl.innerHTML = '';
      return;
    }

    linesEl.innerHTML = items.map((i) => {
      const p = findProduct(i.slug);
      const id = lineId(i.slug, i.size);
      const unit = priceFor(i.slug, i.size);
      return `
        <div class="cart-line">
          <div class="cart-line-thumb">${p && p.photo ? `<img class="product-photo" src="${p.photo}" alt="${p.name}" loading="lazy">` : vialMini(p ? p.name : i.slug)}</div>
          <div class="cart-line-body">
            <div class="cart-line-top">
              <div>
                <b>${p ? p.name : i.slug}</b>
                <span class="cart-line-size">${window.T(i.size)}</span>
              </div>
              <button class="cart-line-rm" data-act="rm" data-id="${id}" aria-label="${window.T('Remove')}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>
            <div class="cart-line-bottom">
              <div class="qty-stepper">
                <button data-act="dec" data-id="${id}" aria-label="${window.T('Decrease')}">−</button>
                <span>${i.qty}</span>
                <button data-act="inc" data-id="${id}" aria-label="${window.T('Increase')}">+</button>
              </div>
              <b class="cart-line-price">${money(unit * i.qty)}</b>
            </div>
          </div>
        </div>`;
    }).join('');

    // Anticipo de la barra de envío gratis dentro del mini-carrito (según país)
    const ship = window.REACountry.config().shipping;
    const remaining = ship.freeThreshold - total();
    const shipHint = remaining > 0
      ? `<div class="cart-ship-hint">${window.T('Add <b>{n}</b> more for <b>free shipping</b>', { n: money(remaining) })}
           <span class="cart-ship-track"><i style="width:${Math.min(100, (total() / ship.freeThreshold) * 100)}%"></i></span></div>`
      : `<div class="cart-ship-hint ok">${window.T('You’ve unlocked <b>free shipping</b>')}
           <span class="cart-ship-track"><i style="width:100%"></i></span></div>`;

    footEl.innerHTML = `
      ${shipHint}
      <div class="cart-total-row"><span>${window.T('Subtotal')}</span><b>${money(total())}</b></div>
      <a class="btn btn-primary cart-checkout" href="${window.U('cart/')}">${window.T('Checkout')}</a>
      <button class="cart-continue-link" data-cart-continue>${window.T('Continue shopping')}</button>`;

    // Las imágenes recién inyectadas necesitan la clase .loaded o el fade-in
    // (opacity:0) las deja invisibles en el drawer tras cada re-render.
    if (window.REAmotion && window.REAmotion.images) window.REAmotion.images();
  }

  function vialMini(name) {
    return `<div class="vial vial-xs">
      <div class="vial-cap"></div><div class="vial-neck"></div>
      <div class="vial-body"><div class="vial-label"><b>${name}</b></div><div class="vial-powder"></div></div>
    </div>`;
  }

  // Vincular cualquier botón de carrito del header
  function wireHeaderButtons() {
    document.querySelectorAll('[data-cart-open]').forEach((el) => {
      el.addEventListener('click', open);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    ensureDom();
    wireHeaderButtons();
    render();
    avisoPendiente();
  });
  /* El cambio de país altera el umbral de envío gratis del drawer y, desde que
     el stock es por bodega, también puede dejar líneas sin existencias: load()
     las descarta. Descartarlas en silencio sería peor que el problema —el
     cliente vería el carrito vaciarse sin motivo—, así que se nombra lo que se
     quitó y por qué. */
  function avisarDescartes() {
    let crudo = [];
    try { crudo = JSON.parse(localStorage.getItem(KEY)) || []; } catch { return; }
    const fuera = [];
    crudo.forEach((i) => {
      const p = findProduct(i.slug);
      if (p && p.outOfStock && !fuera.includes(p.name)) fuera.push(p.name);
    });
    if (!fuera.length) return;

    // Se persiste el carrito ya limpio: si no, el aviso volvería a salir en
    // cada render mientras las líneas siguieran guardadas.
    save(load());

    const cfg = window.REACountry.config();
    const T = window.T || ((x) => x);
    const texto = fuera.join(', ') + ' ' +
      T('is not available for shipping to') + ' ' + T(cfg.label) + ', ' +
      T('so it was removed from your cart.');

    // La ficha de producto se recarga cuando cambia la disponibilidad, y una
    // recarga se llevaría por delante el aviso justo cuando más falta hace.
    // Se guarda con su hora: si la página vuelve a cargar enseguida, el aviso
    // reaparece; si no, esa copia caduca sola y no molesta en la siguiente visita.
    try { sessionStorage.setItem(AVISO_KEY, JSON.stringify({ texto, ts: Date.now() })); } catch {}
    pintarAviso(texto);
  }

  function pintarAviso(texto) {
    const el = document.createElement('div');
    el.setAttribute('role', 'status');
    el.style.cssText = 'position:fixed;left:50%;bottom:1.2rem;transform:translateX(-50%);z-index:9999;' +
      'max-width:min(92vw,30rem);background:#1f2937;color:#fff;padding:.85rem 1.1rem;border-radius:10px;' +
      'font-size:.88rem;line-height:1.5;box-shadow:0 8px 30px rgba(0,0,0,.35);';
    el.textContent = texto;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 7000);
  }

  function avisoPendiente() {
    let g = null;
    try { g = JSON.parse(sessionStorage.getItem(AVISO_KEY) || 'null'); } catch { return; }
    if (!g) return;
    try { sessionStorage.removeItem(AVISO_KEY); } catch {}
    // Solo si la recarga fue consecuencia del mismo cambio de país.
    if (Date.now() - g.ts < 5000) pintarAviso(g.texto);
  }

  /* Se vuelve a leer lo guardado ANTES de nada: `items` se cargó con la tabla de
     stock publicada, y el stock en vivo (stock.php) llega después con este mismo
     evento. Sin releer, un producto que la foto daba en 0 y que sí hay (BPC-157
     en Panamá, nov-2026) desaparecía del carrito al cambiar de página aunque
     seguía guardado. load() no escribe, así que releer no pierde nada. */
  window.addEventListener('rea-country-change', () => { items = load(); avisarDescartes(); render(); });

  window.REACart = { add, setQty, remove, open, close, items: () => items, detailed, count, total };
})();
