/* Codex Research - cart page.
   Conversion strategies: free-shipping progress bar, cross-sell ("complete your
   order"), discount codes, trust badges + guarantee, scarcity, social proof,
   sticky order summary with a single prominent checkout CTA. */
(function () {
  const { PRODUCTS, COUPONS, WHATSAPP, SALE = {}, MANUAL_PAY = {} } = window.REA;
  const cart = window.REACart;
  const ui = window.REAui;
  const T = window.T;
  const U = window.REAi18n.url;
  const root = document.getElementById('cartPageRoot');
  if (!root) return;

  // Si account.js no cargó (bloqueador, red), el carrito no puede reventar: se
  // sigue adelante y el servidor decide, que para eso valida él.
  const ACC = window.REAAccount || {
    isIn: () => false, token: () => '', authHeaders: () => ({}), get: () => null,
    open: () => {}, require: (fn) => { fn(); return true; },
    approved: () => true, showStatus: () => {},
  };

  const money = (n) => '$' + n.toFixed(2);
  // Escapa HTML para que ninguna entrada del usuario (código de cupón) se
  // interprete como markup al inyectarla en innerHTML o en un atributo.
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Sólo cupones propios (evita claves del prototipo como "constructor").
  const validCoupon = (c) => Object.prototype.hasOwnProperty.call(COUPONS, c);
  const COUPON_KEY = 'rea-coupon-v1';
  const PAY_KEY = 'rea-payment-v1';
  let coupon = localStorage.getItem(COUPON_KEY) || '';

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // Datos del comprador (contacto + envío); se conservan entre re-renders.
  const buyer = { name: '', email: '', phone: '', address1: '', address2: '', city: '', state: '', postal: '', notes: '' };
  // Datos que ya dio al crear la cuenta: no se piden dos veces.
  function prefillFromAccount() {
    const a = ACC.get();
    if (!a) return false;
    let tocado = false;
    if (!buyer.name && a.name) { buyer.name = a.name; tocado = true; }
    if (!buyer.email && a.email) { buyer.email = a.email; tocado = true; }
    if (!buyer.phone && a.phone) { buyer.phone = a.phone; tocado = true; }
    return tocado;
  }
  prefillFromAccount();

  // Quien se registra DESDE el carrito (el caso normal: intenta comprar, le sale
  // el gate, se registra) tenía el formulario pintado antes de existir la sesión.
  // Sin esto, acaba de escribir su nombre y correo y el checkout se los vuelve a
  // pedir en blanco.
  window.addEventListener('rea-account-change', () => {
    prefillFromAccount();
    render();
  });
  const resetBuyer = () => Object.keys(buyer).forEach((k) => { buyer[k] = ''; });
  /* Dos vistas en la misma página (auditoría CRO 2026-12-03): «carrito» (líneas,
     packs, cross-sell) y «pago» (formulario). Antes iba todo seguido y en móvil
     el botón de pedir quedaba a 2,6 pantallas. La vista de pago se marca con
     #checkout en la URL para que el botón Atrás del teléfono vuelva al carrito
     en vez de sacar al visitante de la página. */
  const CO_HASH = '#checkout';
  let checkoutMode = location.hash === CO_HASH;
  let orderOpen = false;    // resumen del pedido desplegado (móvil, vista de pago)
  let ackChecked = false;   // la casilla 21+ sobrevive a un re-render (cupón, país)
  const isWide = () => window.matchMedia('(min-width: 961px)').matches;
  let placing = false;      // evita doble envío
  let confirmation = null;  // { id, email } tras una orden aceptada
  /* Número de pedido: la hora (lo ordena) y cuatro caracteres al azar, para
     que no se pueda adivinar el de otro cliente. */
  const azar = (n) => {
    const b = new Uint8Array(n);
    (window.crypto || window.msCrypto).getRandomValues(b);
    return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  };
  const orderId = () => 'CR-' + Date.now().toString(36).toUpperCase().slice(-6)
    + parseInt(azar(3), 16).toString(36).toUpperCase().padStart(4, '0').slice(-4);
  /* Llave del pedido: sólo quien la tiene puede volver a guardarlo (el pago en
     cripto lo guarda dos veces). Vive en esta pestaña; si se recarga, sigue. */
  const orderKey = (id) => {
    try {
      const k = sessionStorage.getItem('okey:' + id);
      if (k) return k;
      const n = azar(16);
      sessionStorage.setItem('okey:' + id, n);
      return n;
    } catch (e) {
      orderKey.mem = orderKey.mem || {};
      return orderKey.mem[id] || (orderKey.mem[id] = azar(16));
    }
  };
  // Embudo propio (panel «Embudo»): cada paso del checkout, sin lo que se escribe.
  const track = (step, d) => { if (window.REATrack) window.REATrack.step(step, d); };
  /* Pedido sin terminar (2026-12-26, decisión del dueño): lo que se escribe en
     el formulario de pago se guarda aunque no se pulse «pedir», para poder
     escribirle a quien se quedó a medias. Sale a borrador.php cada vez que
     cambia un campo y se lee en el panel «Sin terminar». Lo dicen el propio
     formulario y la política de privacidad. Sólo sale si la persona tocó el
     formulario en esta visita (los datos de una cuenta que ya rellenan el
     formulario no cuentan). ?notrack=1 también lo apaga; en localhost sólo
     sale con localStorage['rea-draft-url'] apuntando a un receptor de pruebas. */
  const DRAFT_KEY = 'rea-draft';
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const DRAFT_URL = /(^|\.)codexresearchlab\.com$/.test(location.hostname)
    ? 'https://hooks.codexresearchlab.com/borrador.php'
    : (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? (lsGet('rea-draft-url') || '') : '');
  const draftOff = !DRAFT_URL || navigator.webdriver === true || lsGet('rea-notrack') === '1';
  const draftId = () => {
    let d = lsGet(DRAFT_KEY);
    if (!/^[a-f0-9]{24}$/.test(d || '')) {
      d = azar(12);
      try { localStorage.setItem(DRAFT_KEY, d); } catch (e) { draftId.mem = draftId.mem || d; return draftId.mem; }
    }
    return d;
  };
  let draftTouched = false;   // escribió algo en el formulario en esta visita
  let draftSent = false;      // ya salió algo de este intento de compra
  let draftLast = '';         // lo último enviado: lo mismo no sale dos veces
  let draftTimer = null;
  function saveDraft(estado, id) {
    if (draftOff) return;
    const cierra = estado === 'pedido';
    try {
      clearTimeout(draftTimer);
      if (cierra ? !draftSent : !draftTouched) return;
      if (!cierra && !['name', 'email', 'phone', 'address1'].some((k) => (buyer[k] || '').trim())) return;
      const s = compute();
      const cfg = country();
      let ses = {};
      try { ses = JSON.parse(lsGet('rea-ses')) || {}; } catch (e) { /* sin visita guardada */ }
      const data = new URLSearchParams({
        draft: draftId(), estado: cierra ? 'pedido' : '', order_id: cierra ? (id || '') : '',
        name: buyer.name || '', email: buyer.email || '', phone: buyer.phone || '',
        address1: buyer.address1 || '', address2: buyer.address2 || '',
        city: buyer.city || '', state: buyer.state || '', postal: buyer.postal || '', notes: buyer.notes || '',
        country: (cfg && cfg.label) || '', lang: (document.documentElement.getAttribute('lang') || 'en').slice(0, 2),
        payment: currentPayment(),
        items: JSON.stringify(s.lines.map((l) => ({
          slug: l.slug, name: l.name, size: l.size, qty: l.qty, subtotal: l.subtotal,
        }))),
        total: s.total.toFixed(2), coupon: coupon && validCoupon(coupon) ? coupon : '',
        src: ses.src || '', campaign: ses.campaign || '', ref: ses.ref || '', sid: ses.id || '',
      });
      const firma = data.toString();
      if (firma === draftLast) return;
      draftLast = firma;
      draftSent = true;
      if (navigator.sendBeacon) navigator.sendBeacon(DRAFT_URL, data);
      else fetch(DRAFT_URL, { method: 'POST', body: data, keepalive: true, mode: 'no-cors' });
      // Hecho el pedido, el siguiente intento es otro borrador.
      if (cierra) {
        try { localStorage.removeItem(DRAFT_KEY); } catch (e) { /* modo privado */ }
        draftId.mem = ''; draftSent = false; draftTouched = false; draftLast = '';
      }
    } catch (e) { /* nunca romper el checkout por el registro */ }
  }
  // Mientras escribe: sale 2,5 s después de la última tecla, no en cada una.
  const draftSoon = () => { draftTouched = true; clearTimeout(draftTimer); draftTimer = setTimeout(saveDraft, 2500); };
  // Cerrar la pestaña o cambiar de app con un campo a medias no dispara `change`.
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveDraft(); });
  window.addEventListener('pagehide', () => saveDraft());

  const FIELD_KEYS = { coName: 'name', coEmail: 'email', coPhone: 'phone', coAddr1: 'address1', coAddr2: 'address2',
    coCity: 'city', coState: 'state', coPostal: 'postal', coNotes: 'notes', coAck: 'ack' };
  let fieldsSeen = new Set();   // un aviso por campo y por entrada a la vista de pago
  const WA_ICON = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>`;

  const country = () => window.REACountry.config();
  // Método de pago elegido; si no es válido para el país actual, usa el primero
  function currentPayment() {
    const cfg = country();
    const saved = localStorage.getItem(PAY_KEY);
    return cfg.payments.some((p) => p.id === saved) ? saved : cfg.payments[0].id;
  }

  // ---------- Cálculos ----------
  function compute() {
    const ship = country().shipping;
    const lines = cart.detailed();
    const subtotal = lines.reduce((n, l) => n + l.subtotal, 0);
    const c = coupon && validCoupon(coupon) ? COUPONS[coupon] : null;
    let discount = 0;
    // Los descuentos NO se combinan: mientras la rebaja general esté activa,
    // los precios ya vienen rebajados y un código no aplica nada encima.
    // Con packs: false el cupón ignora las líneas de pack («Pack · N vials»).
    // Réplica de quote_order() en quote-lib.php: cambiar los dos a la vez.
    // Tampoco cuenta sobre una presentación con promo propia (PROMOS en data.js),
    // que ya viene rebajada: va por `promoEnd`, no por la fecha, igual que el precio
    // y que `no_coupon` de prices.json, para que navegador y servidor den lo mismo.
    const isPack = (l) => /^pack\b/i.test(l.size);
    const isPromo = (l) => {
      const p = PRODUCTS.find((x) => x.slug === l.slug);
      return !!(p && (p.sizes || []).some((z) => z.label === l.size && z.promoEnd));
    };
    const counts = (l) => !(c && c.packs === false && isPack(l)) && !isPromo(l);
    const base = lines.filter(counts).reduce((n, l) => n + l.subtotal, 0);
    const packsExcluded = !!(c && c.packs === false && lines.some(isPack));
    const promoExcluded = !!(c && c.type === 'percent' && lines.some(isPromo));
    if (c && c.type === 'percent' && !SALE.active) discount = base * (c.value / 100);
    const freeByThreshold = subtotal >= ship.freeThreshold;
    const freeByCoupon = !!(c && c.type === 'freeship');
    const freeShip = subtotal > 0 && (freeByThreshold || freeByCoupon);
    const shipping = subtotal === 0 ? 0 : (freeShip ? 0 : ship.flat);
    const net = Math.max(0, subtotal - discount + shipping);
    // Recargo del método de pago (tarjeta: `fee` en COUNTRIES[].payments). Sólo
    // cuenta en la vista de pago, que es donde el método se ve y se elige: en la
    // vista de carrito el total no depende de un método que aún no se muestra.
    const method = country().payments.find((p) => p.id === currentPayment()) || {};
    const fee = checkoutMode && method.fee && net > 0 ? Math.round(net * method.fee * 100) / 100 : 0;
    const total = net + fee;
    return { lines, subtotal, discount, shipping, freeShip, fee, feePct: fee ? Math.round(method.fee * 100) : 0,
      total, coupon: c, packsExcluded, promoExcluded, hasSingles: lines.some((l) => !isPack(l) && !isPromo(l)) };
  }

  // ---------- Sub-vistas ----------
  function shipProgress(subtotal) {
    const ship = country().shipping;
    if (subtotal >= ship.freeThreshold) {
      return `<div class="ship-progress ok">
        <div class="ship-progress-txt">${T('You’ve unlocked <b>free shipping</b>')}</div>
        <div class="ship-track"><i style="width:100%"></i></div>
      </div>`;
    }
    const pct = Math.min(100, (subtotal / ship.freeThreshold) * 100);
    const left = ship.freeThreshold - subtotal;
    return `<div class="ship-progress">
      <div class="ship-progress-txt">${T('Add <b>{n}</b> more to get <b>free shipping</b>', { n: money(left) })}</div>
      <div class="ship-track"><i style="width:${pct}%"></i></div>
    </div>`;
  }

  function stockNote(stock) {
    if (stock != null && stock < 10) return `<span class="stock-low">${T('Only {n} left', { n: stock })}</span>`;
    return `<span class="stock-ok">${T('In stock')}</span>`;
  }

  /* Propuesta de pack (auditoría CRO 2026-11-04): con 1 o 2 viales sueltos se
     ofrece pasar al pack de 3, con el precio por vial y el ahorro frente a 3
     sueltos. Si el cambio cruza el umbral de envío gratis, se dice. Solo si hay
     existencias para 3 viales: ofrecer lo que no se puede servir sería peor. */
  const PACK3 = 'Pack · 3 vials';
  function packOffer(l, s) {
    if (l.size !== 'Single vial' || l.qty > 2) return '';
    const p = PRODUCTS.find((x) => x.slug === l.slug);
    const pk = p && !p.outOfStock && (p.sizes || []).find((z) => z.label === PACK3);
    if (!pk || (p.stock != null && p.stock < 3)) return '';
    const save = l.unit * 3 - pk.price;
    if (save <= 0) return '';
    const ship = country().shipping;
    const newSub = s.subtotal - l.subtotal + pk.price;
    const unlocks = s.subtotal < ship.freeThreshold && newSub >= ship.freeThreshold;
    return `<button type="button" class="ci-pack" data-act="pack3" data-id="${l.id}">
      <span>${T('Switch to the 3-vial pack: <b>{p}</b> ({v} per vial)', { p: money(pk.price), v: money(pk.price / 3) })}</span>
      <em>${T('{n} less than 3 single vials', { n: money(save) })}${unlocks ? ' · ' + T('and shipping is free') : ''}</em>
    </button>`;
  }

  function itemRow(l, s) {
    return `
      <div class="ci-row">
        <a class="ci-thumb" href="${U('product/' + l.slug + '/')}">${l.photo ? `<img class="product-photo" src="${l.photo}" alt="${l.name}" width="1400" height="933" loading="lazy">` : ui.vial(l.name, l.size)}</a>
        <div class="ci-body">
          <div class="ci-head">
            <div>
              <a class="ci-name" href="${U('product/' + l.slug + '/')}">${l.name}</a>
              <div class="ci-meta">${T(l.size)} · ${stockNote(l.stock)}</div>
            </div>
            <button class="ci-rm" data-act="rm" data-id="${l.id}" aria-label="${T('Remove')} ${l.name}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
          <div class="ci-foot">
            <div class="qty-stepper">
              <button data-act="dec" data-id="${l.id}" aria-label="${T('Decrease')}">−</button>
              <span>${l.qty}</span>
              <button data-act="inc" data-id="${l.id}" aria-label="${T('Increase')}">+</button>
            </div>
            <div class="ci-price">
              <b>${money(l.subtotal)}</b>
              ${l.qty > 1 ? `<span>${money(l.unit)} ${T('each')}</span>` : ''}
            </div>
          </div>
          ${packOffer(l, s)}
        </div>
      </div>`;
  }

  // Zelle (US) y Yappy (PA) son pagos manuales: el pedido se registra aquí y el
  // dinero se manda fuera del sitio. Sin procesador de tarjeta desde el
  // 2026-10-17 (Stripe bloqueó la cuenta).
  // ACH Express y efectivo contra entrega (PA) se suman el 2026-12-03: mismo
  // camino manual. El nombre va en inglés a order.php, como el resto del pedido.
  // Tarjeta (2026-12-20): también manual. El sitio no cobra: el dueño manda el
  // enlace de pago por correo y el total lleva el recargo de `fee`.
  const MANUAL = { zelle: 'Zelle', yappy: 'Yappy', ach: 'ACH Express', cash: 'Cash on delivery', card: 'Credit card' };
  const isManual = (payId) => Object.prototype.hasOwnProperty.call(MANUAL, payId);
  const manualName = (payId) => MANUAL[payId];
  // Nombres cortos de los métodos del país, para decir cómo se paga ANTES del
  // formulario (auditoría CRO 2026-12-03: el método aparecía tras siete campos).
  const payList = (cfg) => cfg.payments.map((p) => esc(T(p.short || p.label))).join(' · ');
  const PA_PROVINCES = ['Panamá', 'Panamá Oeste', 'Colón', 'Coclé', 'Herrera', 'Los Santos', 'Veraguas',
    'Chiriquí', 'Bocas del Toro', 'Darién', 'Guna Yala', 'Emberá-Wounaan', 'Ngäbe-Buglé'];
  // Yappy (PA) sigue por WhatsApp; con Zelle (US) el dueño ve el pedido en
  // orders.php y le escribe al cliente por correo con los datos de pago.
  // Mismo correo de contacto de EE. UU. que la cabecera (layout.js).
  const US_EMAIL = 'codexresearchlab@gmail.com';

  // Texto del botón / nota según el método. Crypto cobra de verdad en este
  // paso; Zelle y Yappy no, y la nota lo tiene que decir.
  const checkoutLabel = (cfg, payId) => {
    if (payId === 'crypto') {
      return { btn: T('Pay with crypto'), icon: '',
        note: T('You’ll pay now from your own wallet. The amount is transferred on-chain when you confirm. Network fees are paid by you.') };
    }
    // El botón dice qué pasa al pulsarlo: «Hacer pedido» a secas no decía cómo
    // ni cuándo se paga, y la barra fija prometía «Ir a pagar».
    const getDetails = T('Order and pay with {method}', { method: manualName(payId) });
    if (payId === 'zelle') {
      return { btn: getDetails, icon: '',
        note: T('No charge happens here. We’ll email you the Zelle payment details, and your order ships once the payment is confirmed.') };
    }
    if (payId === 'cash') {
      return { btn: T('Order and pay cash on delivery'), icon: '',
        note: T('No charge happens here. You pay the courier in cash when the order arrives. Panama City only.') };
    }
    if (payId === 'card') {
      const m = cfg.payments.find((p) => p.id === 'card') || {};
      return { btn: T('Order and pay by card'), icon: '',
        note: T('No charge happens here. We email you a secure payment link for the total, which includes the {n}% card fee. Your order ships once the payment is confirmed.', { n: Math.round((m.fee || 0) * 100) }) };
    }
    const pay = MANUAL_PAY[payId] || {};
    return { btn: pay.to ? T('Place order') : getDetails, icon: '',
      note: pay.to
        ? T('No charge happens here. After you place the order you’ll see how to pay with {method}, and it ships once the payment is confirmed.', { method: manualName(payId) })
        : T('No charge happens here. Right after you order we send you the {method} details on WhatsApp, and it ships once the payment is confirmed.', { method: manualName(payId) }) };
  };

  // Formulario único de checkout (US y Panamá, todos los métodos):
  // contacto + dirección obligatorios → método de pago → pagar.
  function checkoutForm(s, cfg, payId) {
    const isUS = cfg.code === 'US';
    const c = checkoutLabel(cfg, payId);
    // Las notas van plegadas en los dos países: casi nadie las usa y eran un
    // campo más que pasar con el pulgar. Abiertas si ya hay algo escrito.
    const notes = `
          <details class="co-notes" ${buyer.notes ? 'open' : ''}>
            <summary>${T('Add a note')} <em>${T('(optional)')}</em></summary>
            <label class="co-field"><span class="sr-only">${T('Notes')}</span>
              <textarea id="coNotes" maxlength="500" rows="2" placeholder="${T('Anything we should know?')}">${esc(buyer.notes)}</textarea></label>
          </details>`;
    // Panamá: formulario corto (2026-12-03). Sin apto ni código postal —allí no
    // se usan—, la dirección admite un punto de referencia, que es como se
    // reparte, y la provincia es una lista con Panamá ya elegida. EE. UU.
    // conserva los campos de siempre: el ZIP es obligatorio para el envío.
    const paState = PA_PROVINCES.indexOf(buyer.state) >= 0 ? buyer.state : PA_PROVINCES[0];
    const usState = PA_PROVINCES.indexOf(buyer.state) >= 0 ? '' : buyer.state;
    const address = isUS ? `
          <label class="co-field"><span>${T('Address')}</span>
            <input type="text" id="coAddr1" required maxlength="120" autocomplete="address-line1" value="${esc(buyer.address1)}" placeholder="${T('Street and number')}"></label>
          <label class="co-field"><span>${T('Apt, suite, etc.')} <em>${T('(optional)')}</em></span>
            <input type="text" id="coAddr2" maxlength="80" autocomplete="address-line2" value="${esc(buyer.address2)}" placeholder="${T('Optional')}"></label>
          <label class="co-field"><span>${T('City')}</span>
            <input type="text" id="coCity" required maxlength="60" autocomplete="address-level2" value="${esc(buyer.city)}" placeholder="${T('City')}"></label>
          <div class="co-grid">
            <label class="co-field"><span>${T('State')}</span>
              <input type="text" id="coState" required maxlength="60" autocomplete="address-level1" value="${esc(usState)}" placeholder="${T('State')}"></label>
            <label class="co-field"><span>${T('ZIP / Postal')}</span>
              <input type="text" id="coPostal" required maxlength="20" autocomplete="postal-code" value="${esc(buyer.postal)}" placeholder="${T('ZIP code')}"></label>
          </div>` : `
          <label class="co-field"><span>${T('Address or reference point')}</span>
            <input type="text" id="coAddr1" required maxlength="120" autocomplete="street-address" value="${esc(buyer.address1)}" placeholder="${T('Neighborhood, street, building or house')}"></label>
          <div class="co-grid co-grid-keep">
            <label class="co-field"><span>${T('City')}</span>
              <input type="text" id="coCity" required maxlength="60" autocomplete="address-level2" value="${esc(buyer.city)}" placeholder="${T('City')}"></label>
            <label class="co-field"><span>${T('Province')}</span>
              <select id="coState" required autocomplete="address-level1">
                ${PA_PROVINCES.map((pr) => `<option value="${esc(pr)}" ${pr === paState ? 'selected' : ''}>${esc(pr)}</option>`).join('')}
              </select></label>
          </div>`;
    // El método de pago va PRIMERO (2026-12-03): era lo último del formulario y
    // el visitante lo descubría tras dar todos sus datos. Fichas compactas en
    // rejilla de dos columnas; la explicación del elegido, en una línea debajo.
    const chosen = cfg.payments.find((p) => p.id === payId) || cfg.payments[0];
    // Ayuda a mano donde se duda (2026-12-27): de las visitas que entraron a
    // pagar, varias recorrieron los métodos y se fueron, y otras buscaron
    // WhatsApp por su cuenta. Es soporte, no un paso de la compra. En EE. UU.
    // va el correo: el WhatsApp es el número de Panamá.
    const ayuda = isUS
      ? `<p class="co-help">${T('Questions before you order?')} <a href="mailto:${US_EMAIL}">${T('Email us')}</a></p>`
      : `<p class="co-help">${T('Questions before you order?')} <a href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(T('Hi Codex Research, I have a question before placing my order.'))}" target="_blank" rel="noopener">${T('Message us on WhatsApp')}</a></p>`;
    const payFirst = `
        <fieldset class="co-section pay-methods">
          <legend class="co-title">${T('Payment method')} · ${esc(cfg.label)}</legend>
          <div class="pay-grid">
          ${cfg.payments.map((p) => `
            <label class="pay-opt">
              <input type="radio" name="payMethod" value="${esc(p.id)}" ${p.id === payId ? 'checked' : ''}>
              <span class="pay-opt-main">
                ${esc(T(p.short || p.label))}
                ${p.sub ? `<small class="pay-sub">${esc(T(p.sub))}</small>` : ''}
              </span>
            </label>`).join('')}
          </div>
          <p class="pay-hint" id="payHint" ${chosen.hint ? '' : 'hidden'}>${chosen.hint ? esc(T(chosen.hint)) : ''}</p>
          ${cfg.payments.some((p) => p.id === 'crypto') ? `
            <div class="co-field pay-asset" id="coAssetRow" ${payId === 'crypto' ? '' : 'hidden'}>
              <label for="coAsset">${T('Stablecoin')}</label>
              <select id="coAsset">
                <option value="USDC">USDC</option>
                <option value="USDT">USDT</option>
              </select>
              <small class="pay-note">${T('You\'ll pay from your own wallet on Ethereum. Network fees are paid by you.')}</small>
            </div>` : ''}
          ${ayuda}
        </fieldset>`;
    return `
      <form class="checkout-form" id="checkoutForm" novalidate>
        ${payFirst}

        <div class="co-section">
          <span class="co-title">${T('Your details')}</span>
          <label class="co-field"><span>${T('Full name')}</span>
            <input type="text" id="coName" required maxlength="80" autocomplete="name" value="${esc(buyer.name)}" placeholder="${T('First and last name')}"></label>
          <label class="co-field"><span>${isUS ? T('Phone') : T('Phone or WhatsApp')}</span>
            <input type="tel" id="coPhone" required maxlength="40" autocomplete="tel" value="${esc(buyer.phone)}" placeholder="${isUS ? T('Incl. country code') : '6000-0000'}"></label>
          <label class="co-field"><span>${T('Email')}</span>
            <input type="email" id="coEmail" required maxlength="120" autocomplete="email" value="${esc(buyer.email)}" placeholder="${T('you@email.com')}"></label>
          <p class="co-keep">${T('We save what you enter here so we can help you finish your order.')} <a href="privacy/" target="_blank" rel="noopener">${T('Privacy policy')}</a></p>
        </div>

        <div class="co-section">
          <span class="co-title">${T('Shipping address')}</span>
          ${address}
          ${notes}
        </div>

        <label class="co-ack">
          <input type="checkbox" id="coAck" ${ackChecked ? 'checked' : ''}>
          <span>${T('I confirm I am 21 or older and that I am purchasing these products for laboratory research use only. They are not for human or animal consumption.')} <a href="usage/" target="_blank" rel="noopener">${T('Read the usage notice')}</a></span>
        </label>

        <p class="co-msg" id="coMsg" role="alert" hidden></p>
        <button type="submit" class="btn btn-primary sum-checkout" id="coSubmit">${c.icon}${c.btn}</button>
        <p class="sum-note" id="coNote">${c.note}</p>
        <!-- Antes: cuatro sellos con icono y una tarjeta «Codex Guarantee» con
             su emblema. Ahora una nota de texto (2026-10-18). -->
        <p class="sum-trust">${T('Sealed packaging')} · ${T('Batch-verified with COA')}. ${T('Every batch is third-party tested. If your COA doesn’t match, we make it right.')}</p>
      </form>`;
  }

  // Lo que hay escrito en el formulario ahora mismo, sin espacios de sobra.
  const FORM_IDS = { name: 'coName', email: 'coEmail', phone: 'coPhone', address1: 'coAddr1', address2: 'coAddr2',
    city: 'coCity', state: 'coState', postal: 'coPostal', notes: 'coNotes' };
  function formVals() {
    const out = {};
    Object.keys(FORM_IDS).forEach((k) => {
      const el = document.getElementById(FORM_IDS[k]);
      out[k] = (el ? el.value : '').trim();
    });
    return out;
  }
  // El primer dato que falta o no vale, en el orden en que se ven: [id, mensaje],
  // o null si se puede pedir. Una sola regla para «pedir» (que enseña el error)
  // y para la barra fija (que lleva al campo). Dirección 2, notas y el código
  // postal fuera de EE. UU. son opcionales.
  function firstInvalid(b, cfg) {
    if (b.name.length < 2) return ['coName', T('Please enter your full name.')];
    if (b.phone.replace(/\D/g, '').length < 6) return ['coPhone', T('Please enter a valid phone number.')];
    if (b.email.length > 120 || !EMAIL_RE.test(b.email)) return ['coEmail', T('Please enter a valid email address.')];
    if (b.address1.length < 4) return ['coAddr1', T('Please enter your shipping address.')];
    if (b.city.length < 2) return ['coCity', T('Please enter your city.')];
    if (b.state.length < 2) return ['coState', T('Please enter your {region}.', { region: T(cfg.code === 'US' ? 'state' : 'province') })];
    if (cfg.code === 'US' && b.postal.length < 3) return ['coPostal', T('Please enter your ZIP code.')];
    return null;
  }
  /* Barra fija de la vista de pago (2026-12-27). Era el botón de pedir desde el
     primer segundo, y en el teléfono la primera pantalla enseña los métodos y
     ese botón sin un solo campo a la vista: tres de cada cuatro que lo pulsaron
     lo hicieron con el formulario vacío y recibieron un error. Ahora, mientras
     falte un dato, dice «Continuar» y lleva al campo que falta; con todo lleno
     pasa a ser «Pedir y pagar con…». El botón del final del formulario no
     cambia: ése sí valida y dice qué falta. */
  function syncSticky() {
    const b = document.getElementById('cartStickySubmit');
    if (!b || placing) return;
    const c = checkoutLabel(country(), currentPayment());
    b.innerHTML = firstInvalid(formVals(), country()) ? T('Continue') : c.icon + c.btn;
  }
  function stickyGo() {
    const falta = firstInvalid(formVals(), country());
    if (!falta) { placeOrder(); return; }
    track('checkout_next', { detail: FIELD_KEYS[falta[0]] || falta[0] });
    const el = document.getElementById(falta[0]);
    if (!el) return;
    // El foco va dentro del toque para que el teléfono abra el teclado.
    el.focus({ preventScroll: true });
    const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ block: 'center', behavior: calma ? 'auto' : 'smooth' });
  }

  // Actualiza sólo el botón/nota al cambiar de método (sin re-render, conserva lo escrito).
  // La barra fija lleva el mismo botón, así que cambia con él.
  function updateCheckoutButton() {
    const btn = document.getElementById('coSubmit');
    const note = document.getElementById('coNote');
    if (!btn) return;
    const cfg = country();
    const payId = currentPayment();
    const c = checkoutLabel(cfg, payId);
    // El total depende del método (la tarjeta lleva recargo): se repintan los
    // importes sin tocar el formulario.
    const s = compute();
    const rows = document.getElementById('sumRows');
    if (rows) rows.innerHTML = sumRows(s, cfg);
    document.querySelectorAll('[data-total]').forEach((el) => { el.textContent = money(s.total); });
    btn.innerHTML = c.icon + c.btn;
    syncSticky();
    if (note) note.textContent = c.note;
    const hint = document.getElementById('payHint');
    const chosen = cfg.payments.find((p) => p.id === payId) || {};
    if (hint) { hint.textContent = chosen.hint ? T(chosen.hint) : ''; hint.hidden = !chosen.hint; }
  }

  // Pantalla de éxito tras una orden aceptada.
  function confirmationView(c) {
    // Tras un pago crypto el dinero YA se cobró: un texto de "te contactaremos
    // para coordinar el pago" sería falso aquí. Además se le da un canal
    // directo para que no quede sin saber a quién escribir.
    if (c.crypto) {
      const waText = encodeURIComponent(
        'Hi Codex Research, I just paid order ' + c.id + ' with ' + c.asset + '.' +
        // El importe lleva un sello de menos de un centavo (ver crypto-lib.php): se enseña redondeado.
        '\nAmount: $' + Number(c.amount).toFixed(2) +
        '\nTransaction: ' + c.tx
      );
      return `
        <div class="order-success">
          <div class="order-success-mark" aria-hidden="true">✓</div>
          <h2>${T('Payment received')}</h2>
          <p>${T('Thanks! We received your payment for order')} <b>${esc(c.id)}</b> ${T('and verified it on the blockchain. We’re preparing your shipment')}${c.email ? ` ${T('and will email')} <b>${esc(c.email)}</b> ${T('with the tracking details')}` : ''}.</p>
          <p class="order-success-sub">
            ${T('Your receipt:')} <a href="https://etherscan.io/tx/${esc(c.tx)}" target="_blank" rel="noopener">${T('view the transaction')} ↗</a>
          </p>
          <a class="btn btn-primary" href="https://wa.me/${WHATSAPP}?text=${waText}" target="_blank" rel="noopener">${WA_ICON}${T('Message us on WhatsApp')}</a>
          <p class="order-success-sub">${T('Any question about your order, write to us and we’ll reply there.')}</p>
          <a class="btn" href="${U('catalog/')}">${T('Continue shopping')}</a>
        </div>`;
    }
    // Zelle / Yappy: el pedido está registrado pero NO pagado. La pantalla dice
    // cómo pagar y lleva a WhatsApp con el pedido escrito, que es por donde se
    // manda el comprobante.
    const pay = MANUAL_PAY[c.method] || {};
    // Efectivo contra entrega: no hay pago que mandar. Se confirma por WhatsApp
    // para acordar la hora, y se paga al mensajero.
    if (c.method === 'cash') {
      return `
      <div class="order-success">
        <div class="order-success-mark" aria-hidden="true">✓</div>
        <h2>${T('Order received')}</h2>
        <p>${T('Thanks! Your order')} <b>${esc(c.id)}</b> ${T('is registered.')}</p>
        <p>${T('You pay {total} in cash when it arrives. Confirm it on WhatsApp and we’ll tell you the delivery time.', { total: '<b>' + esc(c.total) + '</b>' })}</p>
        <a class="btn btn-primary" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(c.waText)}" target="_blank" rel="noopener">${WA_ICON}${T('Confirm the order on WhatsApp')}</a>
        <p class="order-success-sub">${T('Cash on delivery is available in Panama City only.')}</p>
        <a class="btn" href="${U('catalog/')}">${T('Continue shopping')}</a>
      </div>`;
    }
    // Tarjeta: el enlace de pago llega por correo. En Panamá se ofrece además
    // el WhatsApp de siempre; en EE. UU., el correo de contacto.
    if (c.method === 'card') {
      return `
      <div class="order-success">
        <div class="order-success-mark" aria-hidden="true">✓</div>
        <h2>${T('Order received')}</h2>
        <p>${T('Thanks! Your order')} <b>${esc(c.id)}</b> ${T('is registered. It ships once the payment is confirmed.')}</p>
        <p>${T('We’ll email you at {email} a secure link to pay {total} by card. The total includes the {n}% card fee.', { email: '<b>' + esc(c.email) + '</b>', total: '<b>' + esc(c.total) + '</b>', n: c.feePct })}</p>
        ${c.country === 'PA'
          ? `<a class="btn btn-primary" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(c.waText)}" target="_blank" rel="noopener">${WA_ICON}${T('Message us on WhatsApp')}</a>`
          : ''}
        <p class="order-success-sub">${T('Didn’t get the email? Check your spam folder or write to')} <a href="mailto:${US_EMAIL}">${US_EMAIL}</a>.</p>
        <a class="btn${c.country === 'PA' ? '' : ' btn-primary'}" href="${U('catalog/')}">${T('Continue shopping')}</a>
      </div>`;
    }
    // Zelle sin datos publicados: el dueño escribe por correo. Sin botón de
    // WhatsApp, que es el número de Panamá.
    if (c.method === 'zelle' && !pay.to) {
      return `
      <div class="order-success">
        <div class="order-success-mark" aria-hidden="true">✓</div>
        <h2>${T('Order received')}</h2>
        <p>${T('Thanks! Your order')} <b>${esc(c.id)}</b> ${T('is registered. It ships once the payment is confirmed.')}</p>
        <p>${T('We’ll email you at {email} with the Zelle payment details. The total is {total}.', { email: '<b>' + esc(c.email) + '</b>', total: '<b>' + esc(c.total) + '</b>' })}</p>
        <p class="order-success-sub">${T('Reply to that email with your payment receipt. Questions? Write to')} <a href="mailto:${US_EMAIL}">${US_EMAIL}</a>.</p>
        <a class="btn btn-primary" href="${U('catalog/')}">${T('Continue shopping')}</a>
      </div>`;
    }
    const how = pay.to
      ? `<p>${T('Send {total} by {method} to', { total: '<b>' + esc(c.total) + '</b>', method: esc(c.methodName) })}
          <b>${esc(pay.to)}</b>${pay.name ? ` (${esc(pay.name)})` : ''}${T(', with the order number')} <b>${esc(c.id)}</b> ${T('in the note.')}</p>`
      : `<p>${T('We’ll send you the {method} payment details on WhatsApp. The total is {total}.', { method: esc(c.methodName), total: '<b>' + esc(c.total) + '</b>' })}</p>`;
    return `
      <div class="order-success">
        <div class="order-success-mark" aria-hidden="true">✓</div>
        <h2>${T('Order received')}</h2>
        <p>${T('Thanks! Your order')} <b>${esc(c.id)}</b> ${T('is registered. It ships once the payment is confirmed.')}</p>
        ${how}
        <a class="btn btn-primary" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(c.waText)}" target="_blank" rel="noopener">${WA_ICON}${T('Send the order on WhatsApp')}</a>
        <p class="order-success-sub">${T('Send us the payment receipt in that chat and we’ll confirm your shipment there.')}</p>
        <a class="btn" href="${U('catalog/')}">${T('Continue shopping')}</a>
      </div>`;
  }

  // Importes del resumen. Aparte de summary() porque al cambiar de método de
  // pago se repintan solos (updateCheckoutButton), sin rehacer el formulario.
  function sumRows(s, cfg) {
    return `
            <div class="sum-row"><span>${T('Subtotal')}</span><span>${money(s.subtotal)}</span></div>
            ${s.discount > 0 ? `<div class="sum-row disc"><span>${T('Discount')}</span><span>−${money(s.discount)}</span></div>` : ''}
            <div class="sum-row"><span>${T('Shipping')}</span><span>${s.shipping === 0 ? `<b class="free">${T('Free')}</b>` : money(s.shipping)}</span></div>
            ${s.fee > 0 ? `<div class="sum-row"><span>${T('Card fee ({n}%)', { n: s.feePct })}</span><span>${money(s.fee)}</span></div>` : ''}
            <p class="sum-eta">${T(cfg.eta)}</p>
            <div class="sum-row total"><span>${T('Total')}</span><b>${money(s.total)}</b></div>`;
  }

  function summary(s) {
    const cfg = country();
    const payId = currentPayment();
    const couponMsg = coupon
      ? (validCoupon(coupon)
          ? (SALE.active && COUPONS[coupon].type === 'percent'
              ? `<div class="coupon-msg ok">${T('Code')} <b>${esc(coupon)}</b> ${T('registered · the')} <b>${SALE.percent}% OFF</b> ${T('already applied is a better deal, and discounts don’t stack')} <button data-coupon-remove aria-label="${T('Remove code')}">✕</button></div>`
              : `<div class="coupon-msg ok">${T('Code')} <b>${esc(coupon)}</b> ${T('applied')} · ${esc(T(COUPONS[coupon].label))}${s.packsExcluded ? ' · ' + T('not valid on packs') : ''}${s.promoExcluded ? ' · ' + T('not valid on items already on offer') : ''} <button data-coupon-remove aria-label="${T('Remove code')}">✕</button></div>`)
          : `<div class="coupon-msg err">${T('Code')} “${esc(coupon)}” ${T('is not valid.')}</div>`)
      : '';

    // Cupón + importes: lo mismo en las dos vistas.
    const body = `
          <form class="coupon-row" id="couponForm">
            <input type="text" id="couponInput" placeholder="${T('Discount code')}" aria-label="${T('Discount code')}" value="${coupon && !validCoupon(coupon) ? esc(coupon) : ''}">
            <button type="submit" class="btn btn-ghost">${T('Apply')}</button>
          </form>
          ${couponMsg}
          ${!SALE.active && s.hasSingles && !(coupon && validCoupon(coupon)) ? `<button type="button" class="coupon-hint" data-apply-welcome>${T('First order? Tap to apply')} <b>WELCOME10</b> ${T('for 10% off')}</button>` : ''}

          <div class="sum-rows" id="sumRows">${sumRows(s, cfg)}</div>`;

    // Vista de pago: el pedido queda en una línea («Tu pedido · 2 productos ·
    // $198.00») que se despliega. En escritorio va abierto, a la derecha.
    if (checkoutMode) {
      const n = s.lines.reduce((k, l) => k + l.qty, 0);
      return `
      <aside class="cartpage-aside">
        <details class="summary-card co-order" id="coOrder" ${orderOpen || isWide() ? 'open' : ''}>
          <summary>
            <span>${T('Your order')} · ${n === 1 ? T('1 item') : T('{n} items', { n })}</span>
            <b data-total>${money(s.total)}</b>
          </summary>
          <ul class="co-lines">
            ${s.lines.map((l) => `<li><span>${esc(l.name)} <em>${esc(T(l.size))} × ${l.qty}</em></span><span>${money(l.subtotal)}</span></li>`).join('')}
          </ul>
          <button type="button" class="co-edit" id="coEdit">${T('Edit cart')}</button>
          ${body}
        </details>
      </aside>`;
    }

    return `
      <aside class="cartpage-aside">
        <div class="summary-card">
          <h3>${T('Order summary')}</h3>
          ${body}
          <p class="sum-pay">${T('You pay with')} <b>${payList(cfg)}</b>.${cfg.payments.some((p) => p.id === 'card') ? '' : ' ' + T('No card needed.')}</p>
          <button type="button" class="btn btn-primary sum-checkout" id="goCheckout">${T('Complete order')}</button>
        </div>
      </aside>`;
  }

  /* Recomendaciones del carrito.
     El agua bacteriostática NO se ofrece junto a un péptido, a propósito. La
     FDA, en su carta de aviso a Royal Peptides (24/08/2026), tomó justamente eso
     —vender el diluyente junto al compuesto, con una guía de preparación— como
     prueba de que los productos estaban destinados a uso humano, pese al
     etiquetado de "research use only". El agua sigue en el catálogo; lo que se
     quita es que el sitio empareje las dos cosas por su cuenta. */
  const isWater = (p) => p.slug.indexOf('bac-water') === 0;

  function recommendations(s) {
    const inCart = new Set(cart.items().map((i) => i.slug));
    const ship = country().shipping;
    const gap = Math.max(0, ship.freeThreshold - s.subtotal);
    const hasPeptide = [...inCart].some((sl) => sl.indexOf('bac-water') !== 0);
    // Con un péptido en el carrito, el agua queda fuera de las sugerencias.
    const pool = PRODUCTS.filter((p) => !inCart.has(p.slug) && !p.outOfStock
                                        && !(hasPeptide && isWater(p)));
    const recs = [];
    const push = (p) => { if (p && recs.indexOf(p) < 0 && recs.length < 4) recs.push(p); };

    // 1. Lo que mejor cierra el envío gratis: lo más cercano al faltante, con
    //    preferencia por lo que lo cubre entero (quedarse corto no lo desbloquea).
    if (gap > 0) {
      pool.slice()
        .sort((a, b) => {
          const d = (p) => (p.from >= gap ? p.from - gap : (gap - p.from) * 1.3);
          return d(a) - d(b);
        })
        .slice(0, 2).forEach(push);
    }
    // 2. Se rellena con el resto del catálogo.
    pool.forEach(push);
    return { recs, gap };
  }

  function crossSell(s) {
    const { recs, gap } = recommendations(s);
    if (!recs.length) return '';
    const head = gap > 0
      ? `<h2>${T('Add {n} more, shipping is on us', { n: money(gap) })}</h2><p>${T('These complete your order and unlock free shipping.')}</p>`
      : `<h2>${T('Complete your order')}</h2><p>${T('Frequently added together. Verified and ready to ship.')}</p>`;
    return `
      <section class="cross-sell">
        <div class="section-head" style="margin-bottom:1.4rem;">
          ${head}
        </div>
        <div class="products-grid" id="crossSellGrid">
          ${recs.map(ui.productCard).join('')}
        </div>
      </section>`;
  }


  function emptyState() {
    const popular = PRODUCTS.slice(0, 4);
    return `
      <div class="cart-empty-page">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        <h2>${T('Your cart is empty')}</h2>
        <p>${T('Browse our verified compounds. Every batch ships with its certificate of analysis.')}</p>
        <a class="btn btn-primary" href="${U('catalog/')}">${T('Browse catalog')}</a>
      </div>
      <section class="cross-sell">
        <div class="section-head" style="margin-bottom:1.4rem;"><h2>${T('Popular right now')}</h2></div>
        <div class="products-grid" id="crossSellGrid">
          ${popular.map(ui.productCard).join('')}
        </div>
      </section>
      `;
  }

  // ---------- Render principal ----------
  function render() {
    // Tras una orden aceptada, mostramos la confirmación (el carrito ya se vació).
    const s = compute();
    const inCheckout = !confirmation && checkoutMode && s.lines.length > 0;
    document.body.classList.toggle('co-mode', inCheckout);
    const h1 = document.querySelector('.page-head h1');
    if (h1) {
      if (!h1.dataset.cart) h1.dataset.cart = h1.textContent;
      h1.textContent = inCheckout ? T('Complete your order') : h1.dataset.cart;
    }
    if (confirmation) { root.innerHTML = confirmationView(confirmation); return; }
    if (!s.lines.length) {
      root.innerHTML = emptyState();
    } else if (inCheckout) {
      // Vista de pago: formulario a la izquierda, pedido plegado. Sin cross-sell
      // ni packs: aquí solo queda terminar. La barra fija pide el pedido de
      // verdad, pero sólo cuando el formulario está completo; mientras falte
      // algo dice «Continuar» y lleva al campo que falta (ver syncSticky).
      const cfg = country();
      const c = checkoutLabel(cfg, currentPayment());
      root.innerHTML = `
        <div class="cartpage-grid is-checkout">
          <div class="cartpage-main">
            ${checkoutForm(s, cfg, currentPayment())}
          </div>
          ${summary(s)}
        </div>
        <div class="cart-sticky is-submit" id="cartSticky" hidden>
          <p class="cart-sticky-msg" id="coStickyMsg" role="alert" hidden></p>
          <div class="cart-sticky-total"><span>${T('Total')}</span><b data-total>${money(s.total)}</b></div>
          <button type="button" class="btn btn-primary" id="cartStickySubmit">${c.icon}${c.btn}</button>
        </div>`;
    } else {
      root.innerHTML = `
        <div class="cartpage-grid">
          <div class="cartpage-main">
            ${shipProgress(s.subtotal)}
            <div class="cartpage-items">${s.lines.map((l) => itemRow(l, s)).join('')}</div>
            <a class="cartpage-continue" href="${U('catalog/')}">← ${T('Continue shopping')}</a>
          </div>
          ${summary(s)}
        </div>
        ${crossSell(s)}
        <div class="cart-sticky" id="cartSticky" hidden>
          <p class="cart-sticky-pay">${T('You pay with')} ${payList(country())}</p>
          <div class="cart-sticky-total"><span>${T('Total')}</span><b>${money(s.total)}</b></div>
          <button class="btn btn-primary" id="cartStickyGo">${T('Complete order')}</button>
        </div>`;
    }
    wire();
    syncSticky();
    // Las imágenes recién inyectadas necesitan la clase .loaded o el fade-in
    // (opacity:0) las deja invisibles tras un re-render (cambio de pago, cupón…).
    if (window.REAmotion && window.REAmotion.images) window.REAmotion.images();
  }

  // ---------- Eventos ----------
  function wire() {
    // Items: qty y remove
    const items = root.querySelector('.cartpage-items');
    if (items) {
      items.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const id = btn.getAttribute('data-id');
        const act = btn.getAttribute('data-act');
        const line = cart.detailed().find((l) => l.id === id);
        if (!line) return;
        if (act === 'inc') cart.setQty(id, line.qty + 1);
        if (act === 'dec') cart.setQty(id, line.qty - 1);
        if (act === 'rm') cart.remove(id);
        if (act === 'pack3') { cart.remove(id, { noTrack: true }); cart.add(line.slug, PACK3, 1); }
      });
    }

    // Cupón
    const form = document.getElementById('couponForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('couponInput').value.trim().toUpperCase();
        coupon = code;
        if (code) localStorage.setItem(COUPON_KEY, code); else localStorage.removeItem(COUPON_KEY);
        // Sólo se registra el código si existe: lo que alguien teclee de más no sale de aquí.
        if (code) track('coupon', { detail: validCoupon(code) ? code : 'código no válido' });
        render();
      });
    }
    const rm = root.querySelector('[data-coupon-remove]');
    if (rm) rm.addEventListener('click', () => { coupon = ''; localStorage.removeItem(COUPON_KEY); render(); });
    const applyWelcome = root.querySelector('[data-apply-welcome]');
    if (applyWelcome) applyWelcome.addEventListener('click', () => { coupon = 'WELCOME10'; localStorage.setItem(COUPON_KEY, coupon); track('coupon', { detail: coupon }); render(); });

    // Método de pago: se guarda y sólo actualiza el botón/nota (conserva el formulario).
    root.querySelectorAll('input[name="payMethod"]').forEach((r) => {
      r.addEventListener('change', () => {
        localStorage.setItem(PAY_KEY, r.value);
        track('pay_method', { detail: r.value });
        const row = document.getElementById('coAssetRow');
        if (row) row.hidden = r.value !== 'crypto';
        updateCheckoutButton();
        saveDraft();
      });
    });

    // Checkout unificado: conserva lo escrito y coloca la orden (correo o WhatsApp).
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
      const bind = (id, key) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', () => { buyer[key] = el.value; draftSoon(); syncSticky(); });
        // `change` salta al salir del campo: el embudo anota cuál se llenó y el
        // borrador (saveDraft) guarda con qué.
        el.addEventListener('change', () => {
          buyer[key] = el.value;
          draftTouched = true;
          saveDraft();
          syncSticky();
          if (!el.value.trim() || fieldsSeen.has(key)) return;
          fieldsSeen.add(key);
          track('field', { detail: key });
        });
      };
      bind('coName', 'name'); bind('coEmail', 'email'); bind('coPhone', 'phone');
      bind('coAddr1', 'address1'); bind('coAddr2', 'address2'); bind('coCity', 'city');
      bind('coState', 'state'); bind('coPostal', 'postal'); bind('coNotes', 'notes');
      checkoutForm.addEventListener('submit', (e) => { e.preventDefault(); placeOrder(); });
      const stickyBtn = document.getElementById('cartStickySubmit');
      if (stickyBtn) stickyBtn.addEventListener('click', stickyGo);
    }

    // Paso a la vista de pago (botón del resumen y barra fija) y vuelta al carrito.
    ['goCheckout', 'cartStickyGo'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', enterCheckout);
    });
    const edit = document.getElementById('coEdit');
    if (edit) edit.addEventListener('click', leaveCheckout);
    const order = document.getElementById('coOrder');
    if (order) order.addEventListener('toggle', () => { orderOpen = order.open; });
    const ack = document.getElementById('coAck');
    if (ack) ack.addEventListener('change', () => {
      ackChecked = ack.checked;
      if (ack.checked && !fieldsSeen.has('ack')) { fieldsSeen.add('ack'); track('field', { detail: 'ack' }); }
    });

    // La barra fija repite el botón de pedir, así que también tiene que decir
    // por qué no avanzó: copia el mensaje del formulario, que puede estar fuera
    // de pantalla cuando se pulsa desde arriba.
    const msgEl = document.getElementById('coMsg');
    const stMsg = document.getElementById('coStickyMsg');
    if (msgEl && stMsg && 'MutationObserver' in window) {
      new MutationObserver(() => {
        stMsg.textContent = msgEl.textContent;
        stMsg.hidden = msgEl.hidden;
        stMsg.className = 'cart-sticky-msg' + (/\berr\b/.test(msgEl.className) ? ' err' : '');
      }).observe(msgEl, { attributes: true, childList: true, characterData: true, subtree: true });
    }

    // Barra fija (móvil): se oculta cuando el botón real de la vista ya se ve.
    const sticky = document.getElementById('cartSticky');
    const submit = document.getElementById('coSubmit') || document.getElementById('goCheckout');
    if (sticky && submit && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((en) => { sticky.hidden = en[0].isIntersecting; }, { threshold: 0 });
      io.observe(submit);
    } else if (sticky) {
      sticky.hidden = false;
    }

    // Cross-sell quick-add (sin abrir el drawer; la página se re-renderiza sola)
    const grid = document.getElementById('crossSellGrid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-add]');
        if (!btn) return;
        const p = PRODUCTS.find((x) => x.slug === btn.getAttribute('data-add'));
        if (p) cart.add(p.slug, p.sizes[0].label, 1, { silent: true });
      });
    }
  }

  function enterCheckout() {
    if (checkoutMode) return;
    checkoutMode = true;
    orderOpen = false;
    // Ruta absoluta: las páginas en /es/ llevan <base href="/"> y un '#checkout'
    // suelto se resolvería contra la portada.
    try { history.pushState({ co: 1 }, '', location.pathname + location.search + CO_HASH); } catch (e) { /* sin historial, sigue igual */ }
    // Paso nuevo del embudo, entre InitiateCheckout (ver el carrito) y Lead.
    if (typeof fbq === 'function') fbq('trackCustom', 'CheckoutStart');
    if (typeof gtag === 'function') gtag('event', 'checkout_start');
    fieldsSeen = new Set();
    track('checkout', { detail: currentPayment() });
    render();
    window.scrollTo(0, 0);
  }
  function leaveCheckout() {
    if (!checkoutMode) return;
    // Si se llegó con el botón, Atrás deshace la entrada y popstate repinta.
    if (history.state && history.state.co) { history.back(); return; }
    checkoutMode = false;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* idem */ }
    track('checkout_back');
    render();
    window.scrollTo(0, 0);
  }
  // Tras un pedido aceptado no se vuelve a la vista de pago con Atrás.
  function closeCheckout() {
    checkoutMode = false;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* idem */ }
  }
  window.addEventListener('popstate', () => {
    const m = location.hash === CO_HASH;
    if (m === checkoutMode || confirmation) return;
    checkoutMode = m;
    // Atrás del teléfono o «editar carrito»: los dos pasan por aquí.
    if (m) { fieldsSeen = new Set(); track('checkout', { detail: currentPayment() }); }
    else track('checkout_back');
    render();
    window.scrollTo(0, 0);
  });

  const fireLead = (s) => {
    if (typeof fbq === 'function') fbq('track', 'Lead', { value: s.total, currency: 'USD', content_ids: s.lines.map((l) => l.slug) });
    if (typeof gtag === 'function') gtag('event', 'generate_lead', {
      currency: 'USD', value: s.total,
      items: s.lines.map((l) => ({ item_id: l.slug, item_name: l.name, price: l.unit, quantity: l.qty })),
    });
  };

  // Embudo propio: el pedido y cada línea, para saber qué producto llega al final.
  function trackOrder(s, id, methodName) {
    track('order', { detail: methodName + ' · ' + id, value: s.total });
    s.lines.forEach((l) => track('order_item', { slug: l.slug, detail: String(l.qty), value: l.subtotal }));
  }

  // Registra el uso de un código (para el panel de cupones). Fire-and-forget:
  // no bloquea ni afecta al cliente aunque el contador esté caído.
  const TRACK_URL = 'https://hooks.codexresearchlab.com/track.php';

  // --- Meta CAPI: guarda el pedido + cookies de atribucion para el Purchase
  // server-side que se dispara cuando el pedido se confirma por WhatsApp.
  const CAPI_URL = 'https://hooks.codexresearchlab.com/capi.php';
  function cookie(name) {
    const m = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
    return m ? m.pop() : '';
  }
  function fbcValue() {
    const c = cookie('_fbc');
    if (c) return c;
    const id = new URLSearchParams(location.search).get('fbclid');
    return id ? 'fb.1.' + Date.now() + '.' + id : '';
  }
  function stageForCapi(s, id, cfg) {
    try {
      const data = new URLSearchParams({
        action: 'stage', order_id: id,
        email: buyer.email || '', phone: buyer.phone || '',
        first_name: (buyer.name || '').split(' ')[0] || '',
        city: buyer.city || '', region: buyer.state || '', postal: buyer.postal || '',
        country: (cfg && cfg.code === 'US') ? 'us' : 'pa',
        total: s.total.toFixed(2), currency: 'USD',
        skus: s.lines.map((l) => l.slug).join(','),
        num_items: String(s.lines.reduce((n, l) => n + l.qty, 0)),
        fbp: cookie('_fbp'), fbc: fbcValue(),
        source_url: location.href,
      });
      if (navigator.sendBeacon) navigator.sendBeacon(CAPI_URL, data);
      else fetch(CAPI_URL, { method: 'POST', body: data, keepalive: true, mode: 'no-cors' });
    } catch (e) { /* nunca romper el checkout por el tracking */ }
  }
  // --- Registro del pedido en nuestro servidor.
  // El checkout termina abriendo WhatsApp con el mensaje ya escrito, pero es el
  // cliente quien tiene que darle a "enviar". Si no lo hace, el pedido no
  // existía en ningún lado: nombre, correo, telefono, direccion y carrito se
  // perdian. Esto lo guarda ANTES del salto, asi queda el registro y se le
  // puede escribir aunque nunca haya mandado el mensaje.
  //
  // Fire-and-forget igual que el resto del tracking: pase lo que pase con el
  // servidor, el cliente completa su compra.
  const ORDER_URL = 'https://hooks.codexresearchlab.com/order.php';
  function saveOrder(s, id, cfg, payLabel, status, extraNote, payRef) {
    try {
      const notes = [buyer.notes || '', extraNote || ''].filter(Boolean).join(' · ');
      const data = new URLSearchParams({
        order_id: id, status: status || 'pending', key: orderKey(id), pay_ref: payRef || '',
        name: buyer.name || '', email: buyer.email || '', phone: buyer.phone || '',
        address1: buyer.address1 || '', address2: buyer.address2 || '',
        city: buyer.city || '', state: buyer.state || '', postal: buyer.postal || '',
        notes: notes, country: (cfg && cfg.label) || '', payment: payLabel || '',
        items: JSON.stringify(s.lines.map((l) => ({
          slug: l.slug, name: l.name, size: l.size, qty: l.qty, subtotal: l.subtotal,
        }))),
        subtotal: s.subtotal.toFixed(2), discount: s.discount.toFixed(2), coupon: coupon || '',
        shipping: s.shipping.toFixed(2), total: s.total.toFixed(2),
        source_url: location.href,
        // Para el Purchase que sale al marcar el pedido pagado en orders.php.
        fbp: cookie('_fbp'), fbc: fbcValue(),
      });
      if (navigator.sendBeacon) navigator.sendBeacon(ORDER_URL, data);
      else fetch(ORDER_URL, { method: 'POST', body: data, keepalive: true, mode: 'no-cors' });
    } catch (e) { /* nunca romper el checkout por el registro */ }
  }

  function trackCoupon(s, id, cfg, methodLabel) {
    if (!(coupon && validCoupon(coupon))) return; // sólo códigos válidos
    try {
      const data = new URLSearchParams({
        code: coupon, order_id: id, total: s.total.toFixed(2),
        currency: 'USD', country: cfg.label, method: methodLabel || '',
      });
      if (navigator.sendBeacon) navigator.sendBeacon(TRACK_URL, data);
      else fetch(TRACK_URL, { method: 'POST', body: data, keepalive: true, mode: 'no-cors' });
    } catch (e) { /* nunca romper el checkout por el contador */ }
  }

  // ---------- Pago crypto (stablecoins ERC-20 en Ethereum) ----------
  // El servidor cotiza y verifica en la cadena; aquí sólo se abre la wallet.
  const CRYPTO_API = 'https://hooks.codexresearchlab.com/crypto-pay.php';

  // El SDK pesa varios MB: se carga SÓLO cuando alguien va a pagar con crypto,
  // así el resto de los clientes no descargan nada de esto.
  function loadPaySdk() {
    if (window.REAPay) return Promise.resolve();
    if (loadPaySdk._p) return loadPaySdk._p;
    loadPaySdk._p = new Promise((resolve, reject) => {
      const sc = document.createElement('script');
      // Se sirve desde nuestro backend, no desde GitHub Pages: sus 4 MB hacían
      // que el build de Pages tardara ~25 min y fallara la mitad de las veces.
      sc.src = 'https://hooks.codexresearchlab.com/reown-pay.js';
      sc.async = true;
      sc.onload = () => (window.REAPay ? resolve() : reject(new Error('sdk_unavailable')));
      sc.onerror = () => { loadPaySdk._p = null; reject(new Error('sdk_load_failed')); };
      document.head.appendChild(sc);
    });
    return loadPaySdk._p;
  }

  async function cryptoApi(payload) {
    const r = await fetch(CRYPTO_API, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, ACC.authHeaders()),
      body: JSON.stringify(Object.assign({ account_token: ACC.token() }, payload)),
    });
    let body = {};
    try { body = await r.json(); } catch (e) { /* respuesta no-JSON */ }
    return body;
  }

  // Tras pagar hay que esperar confirmaciones de la red (~12 s por bloque).
  async function cryptoConfirm(intentId, txHash, asset, onWait) {
    for (let i = 0; i < 15; i++) {
      const b = await cryptoApi({ action: 'confirm', intent_id: intentId, tx_hash: txHash, asset, buyer });
      if (b.ok) return b;
      if (!b.pending) throw new Error(b.error || 'not_verified');
      if (onWait) onWait(b.confirmations || 0);
      await new Promise((r) => setTimeout(r, 8000));
    }
    throw new Error('confirmation_timeout');
  }

  const CRYPTO_ERRORS = {
    cuenta_requerida: T('Please create an account or sign in to continue.'),
    sdk_load_failed: T('We couldn’t load the payment module. Check your connection and try again.'),
    sdk_unavailable: T('The payment module didn’t start correctly. Please reload the page.'),
    price_mismatch: T('The order total changed. Please review your cart and try again.'),
    monto_insuficiente: T('The amount received was lower than the order total.'),
    hash_ya_usado: T('That transaction was already used for another order.'),
    cotizacion_expirada: T('The quote expired. Please place the order again.'),
    confirmation_timeout: T('Your payment is still confirming on the network.'),
    producto_agotado: T('One of the items just went out of stock.'),
  };

  async function placeOrder() {
    if (placing) return;
    // Desde el 2026-10-17 no hace falta cuenta para pedir: el gate de
    // investigador aprobado se pidió para Stripe, y sin Stripe se quitó.
    const s = compute();
    const msg = document.getElementById('coMsg');
    const btn = document.getElementById('coSubmit');
    const setErr = (text) => { if (msg) { msg.className = 'co-msg err'; msg.hidden = false; msg.textContent = text; } };
    const focusErr = (id, text) => {
      setErr(text); const el = document.getElementById(id); if (el) el.focus();
      track('error', { detail: FIELD_KEYS[id] || id });
    };
    track('submit', { detail: currentPayment() });
    // Recoger + persistir todos los campos.
    Object.assign(buyer, formVals());
    // Pulsó «pedir»: lo escrito queda guardado aunque la validación lo frene.
    draftTouched = true;
    saveDraft();

    const cfg = country();

    // Validación: contacto + dirección obligatorios (ver firstInvalid).
    if (!s.lines.length) { track('error', { detail: 'cart_empty' }); return setErr(T('Your cart is empty.')); }
    const falta = firstInvalid(buyer, cfg);
    if (falta) return focusErr(falta[0], falta[1]);
    // La casilla de uso en investigación ya no frena el pedido (decisión del
    // dueño, 2026-12-26): un cliente pulsó «pedir» nueve veces sin verla y se
    // fue. Sigue a la vista y el embudo anota quién la marca (paso `field`).

    const payId = currentPayment();
    const payLabel = (cfg.payments.find((p) => p.id === payId) || cfg.payments[0]).label;
    const id = orderId();
    const clean = (v) => String(v == null ? '' : v).replace(/[<>]/g, '').slice(0, 500);
    const cityLine = [buyer.city, buyer.state].map((x) => x.trim()).filter(Boolean).join(', ');
    const addressText = [buyer.address1, buyer.address2, cityLine, buyer.postal, cfg.label]
      .map((x) => clean(x)).filter(Boolean).join('\n');
    const itemsText = s.lines.map((l) => `${l.name} (${l.size}) x${l.qty} - ${money(l.subtotal)}`).join('\n');

    // ---- Ruta Zelle / Yappy: se registra el pedido y se paga fuera del sitio ----
    if (isManual(payId)) {
      placing = true;
      const methodName = manualName(payId);
      const waText =
        'Hi Codex Research, I placed this order and will pay ' +
        (payId === 'cash' ? 'in cash on delivery' : 'with ' + methodName) + ':\n' +
        s.lines.map((l) => `• ${l.name} (${l.size}) x${l.qty} - ${money(l.subtotal)}`).join('\n') +
        `\n\nOrder: ${id}` +
        `\nName: ${clean(buyer.name)}` +
        `\nEmail: ${clean(buyer.email)}` +
        `\nPhone: ${clean(buyer.phone)}` +
        `\nShipping address:\n${addressText}` +
        (buyer.notes ? `\nNotes: ${clean(buyer.notes)}` : '') +
        `\n\nSubtotal: ${money(s.subtotal)}` +
        (s.discount > 0 ? `\nDiscount (${clean(coupon)}): -${money(s.discount)}` : '') +
        `\nShipping: ${s.shipping === 0 ? 'Free' : money(s.shipping)}` +
        (s.fee > 0 ? `\nCard fee (${s.feePct}%): ${money(s.fee)}` : '') +
        `\nTotal: ${money(s.total)}`;

      fireLead(s);
      trackCoupon(s, id, cfg, methodName);
      stageForCapi(s, id, cfg);
      // El recargo no tiene columna propia en el pedido: va dentro del total y
      // se deja escrito en las notas para que el panel diga de dónde sale.
      saveOrder(s, id, cfg, methodName, 'pending',
        s.fee > 0 ? `Recargo por tarjeta ${s.feePct}%: ${money(s.fee)} (incluido en el total) · enviar enlace de pago por correo` : '');
      saveDraft('pedido', id);
      trackOrder(s, id, methodName);
      confirmation = {
        manual: true, method: payId, methodName, id, country: cfg.code, feePct: s.feePct,
        email: clean(buyer.email), total: money(s.total), waText,
      };
      resetBuyer();
      ackChecked = false;
      closeCheckout();
      placing = false;
      cart.detailed().forEach((l) => cart.remove(l.id, { noTrack: true })); // vacía el carrito → render()
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // ---- Ruta Crypto: cobro on-chain, verificado por el servidor ----
    if (payId === 'crypto') {
      placing = true;
      if (msg) msg.hidden = true;
      const assetEl = document.getElementById('coAsset');
      const asset = (assetEl && assetEl.value) || 'USDC';
      const btns = [btn, document.getElementById('cartStickySubmit')].filter(Boolean);
      const setBtn = (t) => btns.forEach((b) => { b.disabled = true; b.textContent = t; });
      const restore = () => { placing = false; btns.forEach((b) => { b.disabled = false; b.textContent = T('Pay with crypto'); }); };
      let txHash = null;

      // Se guarda antes de abrir la wallet: si abandona en ese paso, el pedido
      // igual queda registrado y se le puede dar seguimiento.
      saveOrder(s, id, cfg, 'Crypto ' + asset, 'pending');
      saveDraft('pedido', id);
      trackOrder(s, id, 'Crypto ' + asset);

      try {
        setBtn(T('Preparing payment…'));
        const q = await cryptoApi({
          action: 'quote', country: cfg.code, coupon: coupon || '',
          items: s.lines.map((l) => ({ slug: l.slug, size: l.size, qty: l.qty })),
        });
        // Sólo pasa si el servidor sigue con el gate encendido
        // (`accounts.required` en config.php): entonces se pide entrar.
        if (q.error === 'cuenta_requerida') {
          if (ACC.expire) ACC.expire();
          restore();
          ACC.require(() => placeOrder());
          return;
        }
        if (q.error === 'cuenta_en_revision' || q.error === 'cuenta_rechazada') {
          restore();
          if (ACC.refresh) await ACC.refresh();
          ACC.showStatus();
          return;
        }
        if (!q.ok) throw new Error(q.error || 'quote_failed');
        // El servidor manda sobre el precio; si no coincide con lo que ve el
        // cliente, se detiene en vez de cobrar un importe distinto al mostrado.
        if (Math.abs(Number(q.amount) - s.total) > 0.01) throw new Error('price_mismatch');

        setBtn(T('Opening wallet…'));
        await loadPaySdk();

        setBtn(T('Confirm in your wallet…'));
        const res = await window.REAPay.pay({ asset, amount: Number(q.amount), recipient: q.recipient });
        if (!res.success) throw new Error(res.error || 'cancelled');
        txHash = res.txHash;

        setBtn(T('Verifying payment…'));
        const conf = await cryptoConfirm(q.intent_id, txHash, res.asset, (c) => setBtn(T('Confirming… {n}/3', { n: c })));

        if (typeof fbq === 'function') fbq('track', 'Purchase',
          { value: Number(conf.amount), currency: 'USD', content_ids: s.lines.map((l) => l.slug) },
          { eventID: conf.order_id });
        if (typeof gtag === 'function') gtag('event', 'purchase', {
          transaction_id: conf.order_id, value: Number(conf.amount), currency: 'USD',
          items: s.lines.map((l) => ({ item_id: l.slug, item_name: l.name, price: l.unit, quantity: l.qty })),
        });
        stageForCapi(s, conf.order_id, cfg);
        track('paid', { detail: 'Crypto ' + conf.asset + ' · ' + conf.order_id, value: Number(conf.amount) });
        trackCoupon(s, conf.order_id, cfg, 'Crypto ' + conf.asset);
        // Mismo order_id que el guardado de arriba: actualiza la fila, no la duplica.
        saveOrder(s, id, cfg, 'Crypto ' + conf.asset, 'paid', 'cobro ' + conf.order_id + ' tx ' + txHash, conf.order_id);
        confirmation = {
          id: conf.order_id, email: clean(buyer.email),
          crypto: true, tx: txHash, asset: conf.asset, amount: conf.amount,
        };
        resetBuyer();
        ackChecked = false;
        closeCheckout();
        placing = false;
        cart.detailed().forEach((l) => cart.remove(l.id, { noTrack: true })); // vacía el carrito → render()
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        restore();
        const code = String(err && err.message ? err.message : err);
        track('error', { detail: 'crypto:' + code.replace(/[^a-z0-9_ ]/gi, '').slice(0, 60) });
        if (code === 'cancelled' || /reject|denied|cancel/i.test(code)) {
          if (msg) { msg.className = 'co-msg'; msg.hidden = false; msg.textContent = T('Payment cancelled. Your cart is untouched.'); }
          return;
        }
        // Caso delicado: el dinero YA salió pero no pudimos cerrar la orden.
        // Nunca dejar al cliente sin comprobante: se le muestra el hash y un
        // canal directo para que no pierda ni el pago ni el pedido.
        if (txHash) {
          const waMsg = T('Hi Codex Research, I paid order {id} with {asset} but the site could not confirm it.',
            { id: id, asset: asset }) + '\n' + T('Transaction') + ': ' + txHash + '\n' + T('Total') + ': ' + money(s.total);
          const link = document.createElement('a');
          link.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(waMsg);
          link.target = '_blank'; link.rel = 'noopener'; link.textContent = T('send us the receipt on WhatsApp');
          if (msg) {
            msg.className = 'co-msg err'; msg.hidden = false; msg.textContent = '';
            msg.append(T('Your payment went through, but we couldn’t confirm it automatically') + ' (' +
              (CRYPTO_ERRORS[code] || code) + ') ' + T('Transaction') + ' ' + txHash + '. ' + T('Please') + ' ',
              link, ' ' + T('and we’ll release your order.'));
            msg.scrollIntoView({ block: 'center' });
          }
          return;
        }
        setErr(CRYPTO_ERRORS[code] || T('We couldn’t start the payment. Please try again or contact us.'));
      }
      return;
    }

    // Ningún otro método cobra en este sitio: si llegara aquí, es un estado
    // imposible (país mal configurado) y es mejor decirlo que fingir un pedido.
    track('error', { detail: 'method' });
    setErr(T('That payment method is no longer available. Please choose another one.'));
  }

  // Re-render cuando cambia el carrito (drawer, otra pestaña, quick-add)
  window.addEventListener('rea-cart-change', render);
  // Re-render al cambiar de país: actualiza envío, métodos de pago y campos obligatorios.
  window.addEventListener('rea-country-change', render);
  render();

  // ---------- Meta Pixel: eventos de conversión ----------
  // InitiateCheckout: al llegar a la página de carrito con productos (una vez).
  {
    const s0 = compute();
    if (s0.lines.length) {
      if (typeof fbq === 'function') fbq('track', 'InitiateCheckout', {
        value: s0.total, currency: 'USD',
        num_items: s0.lines.reduce((n, l) => n + l.qty, 0),
        content_ids: s0.lines.map((l) => l.slug),
      });
      if (typeof gtag === 'function') gtag('event', 'begin_checkout', {
        currency: 'USD', value: s0.total,
        items: s0.lines.map((l) => ({ item_id: l.slug, item_name: l.name, price: l.unit, quantity: l.qty })),
      });
      track('cart', { detail: s0.lines.map((l) => l.slug + ' ×' + l.qty).join(', '), value: s0.total });
      // Quien recarga con #checkout en la URL ya está en la vista de pago.
      if (checkoutMode) track('checkout', { detail: currentPayment() });
    }
  }
  // Lead se dispara dentro de placeOrder(); Purchase, al verificarse el cobro en
  // cadena. Zelle y Yappy no disparan Purchase: el pago se confirma a mano.
})();
