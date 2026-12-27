/* REA Store - detalle de producto. Lee ?slug= y arma la ficha. */
(function () {
  const { PRODUCTS, batchFor, promoEndsAt } = window.REA;
  const ui = window.REAui;
  const T = window.T;
  const U = window.REAi18n.url;

  // Slug: página estática (data-slug) o fallback /product.html?slug= (shim)
  const slug = document.body.getAttribute('data-slug') || new URLSearchParams(location.search).get('slug');
  const p = PRODUCTS.find((x) => x.slug === slug) || PRODUCTS[0];
  const main = document.getElementById('productMain');

  const money = (n) => '$' + n.toFixed(2);
  // `let`: cambia en vivo cuando llega el stock de stock.php o se cambia de país
  // (ver paintStock al final).
  let oos = !!p.outOfStock;
  // Video de producto: en bucle y sin sonido, como un GIF, y siempre en
  // automático (decisión del dueño, también con "reducir movimiento").
  const videoTag = () => `<video class="pd-video" src="${p.video}" poster="${p.videoPoster}" width="864" height="1080"
    muted autoplay loop playsinline preload="auto"
    aria-label="${T('Video')}: ${p.name} ${p.mg}"></video>`;
  // El atributo autoplay no basta en un <video> insertado por innerHTML: Safari
  // y Chrome a veces no lo arrancan. Se pide play() a mano, y si el navegador lo
  // bloquea (modo de bajo consumo del iPhone, ahorro de datos) arranca con el
  // primer toque, clic o desplazamiento.
  const playVideo = () => {
    const v = document.querySelector('.pd-media-main .pd-video');
    if (!v) return;
    v.muted = true;
    const p2 = v.play();
    if (p2 && p2.catch) p2.catch(() => {
      const go = () => { v.play().catch(() => {}); ['touchstart', 'click', 'scroll'].forEach((ev) => window.removeEventListener(ev, go)); };
      ['touchstart', 'click', 'scroll'].forEach((ev) => window.addEventListener(ev, go, { passive: true }));
    });
  };
  // Anclaje del pack: la referencia honesta es lo que costaría comprar esos
  // mismos vials sueltos. Si hay rebaja general, manda su `list` (precio previo).
  // Con una promo sólo en el vial suelto (PROMOS en data.js) el ancla del pack
  // sigue siendo el precio de lista del vial: el pack no cambió de precio.
  const packUnits = (label) => { const m = /(\d+)\s*vial/i.exec(label); return m ? parseInt(m[1], 10) : 1; };
  const unitPrice = p.sizes[0].promoEnd ? p.sizes[0].list : p.sizes[0].price;
  const refList = (s) => (s.list != null ? s.list : (packUnits(s.label) > 1 ? unitPrice * packUnits(s.label) : null));
  const perVial = (s) => (packUnits(s.label) > 1
    ? window.T('{n} per vial', { n: money(s.price / packUnits(s.label)) }) : '');
  // Regla de los 100: por encima de $100 el ahorro absoluto pesa más que el
  // porcentaje ($35.76 se lee mayor que 8%), y por debajo pasa lo contrario
  // ($2.40 se lee menor que 8%), así que el pack barato conserva el porcentaje.
  // El absoluto sale del mismo ancla honesta que el precio tachado, de modo que
  // no puede desviarse de él ni de `prices.json`.
  const saveAmount = (s) => {
    const r = refList(s);
    if (!r || r <= s.price || s.price < 100) return null;
    return money(r - s.price);
  };
  // La opción que más ahorra se marca como recomendada, pero NO se preselecciona:
  // la entrada barata sigue siendo el vial suelto (compromiso pequeño primero).
  const savedValue = (s) => (refList(s) ? Math.max(0, refList(s) - s.price) : 0);
  // Promo con fecha (PROMOS en data.js): la etiqueta y el contador se apagan solos
  // al vencer, pero el PRECIO sigue hasta que se republique data.js (prices.json
  // manda en el cobro). El fin es el mismo instante para todos: medianoche de Panamá.
  const promoOn = (s) => !!s.promoEnd && new Date() <= promoEndsAt(s);
  const promoSize = p.sizes.find((s) => promoOn(s)) || null;
  // «19 d 04 h 12 min 33 s»: los días desaparecen el último día.
  const promoLeft = (s) => {
    const t = Math.max(0, Math.floor((promoEndsAt(s) - new Date()) / 1000));
    const two = (n) => String(n).padStart(2, '0');
    const d = Math.floor(t / 86400);
    return `${d ? `${d} d ` : ''}${two(Math.floor(t % 86400 / 3600))} h ${two(Math.floor(t % 3600 / 60))} min ${two(t % 60)} s`;
  };
  const promoDate = (s) => new Date(s.promoEnd + 'T12:00:00').toLocaleDateString(esPage ? 'es' : 'en-US', { day: 'numeric', month: 'short' });
  const bestIdx = p.sizes.reduce((best, s, i) => (savedValue(s) > savedValue(p.sizes[best]) ? i : best), 0);
  // Sugerencias: con stock, sin otros tamaños del mismo compuesto y una por nombre.
  const relSeen = new Set([p.name]);
  const related = PRODUCTS.filter((x) => !x.outOfStock && !relSeen.has(x.name) && relSeen.add(x.name)).slice(0, 4);
  // Lote real en registro: la prueba se enseña ANTES de pagar, no después.
  // `purity`, `date` y `lab` son opcionales en data.js y solo se pintan si existen.
  const batch = (typeof batchFor === 'function' && batchFor(p.slug, p.mg)) || null;
  const chev = '<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

  // Meta Pixel: evento ViewContent al ver la ficha de producto
  if (typeof fbq === 'function') {
    fbq('track', 'ViewContent', {
      content_ids: [p.slug], content_name: p.name, content_type: 'product',
      value: p.sizes[0].price, currency: 'USD',
    });
  }
  // GA4: view_item (mismo momento que ViewContent)
  if (typeof gtag === 'function') {
    gtag('event', 'view_item', {
      currency: 'USD', value: p.sizes[0].price,
      items: [{ item_id: p.slug, item_name: p.name, price: p.sizes[0].price }],
    });
  }

  // Embudo propio (panel «Embudo» en Hostinger).
  if (window.REATrack) window.REATrack.step('view_item', { slug: p.slug, value: p.sizes[0].price });

  // ---------- SEO meta (per-product; article.js pattern) ----------
  const SITE = 'https://codexresearchlab.com';
  const url = `${SITE}/product/${p.slug}/`;
  const img = `${SITE}/${p.photo || 'assets/og-default.png'}`;
  const esPage = window.REAi18n.lang === 'es';
  // Mismo nombre y H1 que hornea build-seo.js: si al hidratar se pintara otro,
  // Google (que renderiza JS) vería una ficha distinta de la del HTML crudo.
  const pName = esPage ? window.REA.nameEs(p) : p.name;
  const metaTitle = esPage
    ? `${pName} en Panamá: ${p.mg} y COA | Codex`
    : `${p.name} for research, ${p.mg}/vial | Codex Research`;
  const metaDesc = window.REA.overview(p);
  // Las fichas generadas ya traen su title/description/canonical horneados por
  // build-seo.js; sólo el fallback product.html?slug= necesita que se escriban.
  const baked = !!document.body.dataset.slug;
  if (!baked) document.title = metaTitle;

  const setMeta = (name, val, attr = 'name') => {
    let el = document.querySelector(`meta[${attr}="${name}"]`);
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
    el.setAttribute('content', val);
  };
  if (!baked) {
  setMeta('description', metaDesc);
  setMeta('og:title', metaTitle, 'property');
  setMeta('og:description', metaDesc, 'property');
  setMeta('og:type', 'product', 'property');
  setMeta('og:url', url, 'property');
  setMeta('og:image', img, 'property');
  setMeta('twitter:card', 'summary_large_image');
  let canon = document.querySelector('link[rel="canonical"]');
  if (!canon) { canon = document.createElement('link'); canon.rel = 'canonical'; document.head.appendChild(canon); }
  canon.href = url;
  }

  // ---------- JSON-LD: Product + Offer + Breadcrumbs (escape < ) ----------
  const jsonLd = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');
  const prices = p.sizes.map((s) => s.price);
  const productSchema = {
    '@context': 'https://schema.org', '@type': 'Product',
    name: p.name, description: metaDesc, image: [img], sku: p.slug,
    category: 'Research peptides',
    brand: { '@type': 'Brand', name: 'Codex Research' },
    additionalProperty: [
      ...[['CAS number', p.cas], ['Molecular formula', p.formula], ['Molecular weight', p.weight]]
        .filter(([, v]) => v && v !== 'N/A')
        .map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
    ],
    // Igual que build-seo.js: Offer con el precio del vial suelto.
    offers: {
      '@type': 'Offer', priceCurrency: 'USD',
      price: Math.min(...prices).toFixed(2), url,
      availability: oos ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Catalog', item: `${SITE}/catalog/` },
      { '@type': 'ListItem', position: 3, name: p.name, item: url },
    ],
  };
  // En páginas estáticas el JSON-LD ya viene horneado; solo inyectarlo en el fallback.
  if (!document.body.dataset.slug) {
    [productSchema, breadcrumbSchema].forEach((s) => {
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.textContent = jsonLd(s);
      document.head.appendChild(el);
    });
  }

  main.innerHTML = `
    <div class="container">
      <nav class="breadcrumb">
        <a href="${window.REAi18n.lang === 'es' ? '/es/' : '/'}">${T('Home')}</a> <span>/</span>
        <a href="${U('catalog/')}">${T('Catalog')}</a> <span>/</span>
        <span>${pName}</span>
      </nav>
    </div>

    <section class="section product-detail">
      <div class="container pd-grid">
        <!-- Gallery -->
        <div class="pd-media">
          <div class="pd-media-main">${p.video ? videoTag() : ui.media(p, p.sizes[0].label)}</div>
          ${p.photo2 || p.video ? `<div class="pd-thumbs" id="pdThumbs">
            ${p.video ? `<button type="button" class="pd-thumb pd-thumb-video active" data-video aria-label="${T('Video')}">
              <img src="${p.videoPoster}" alt="" width="864" height="1080" loading="lazy">
            </button>` : ''}
            ${[p.photo, p.photo2].filter(Boolean).map((src, i) => `<button type="button" class="pd-thumb${i === 0 && !p.video ? ' active' : ''}" data-src="${src}" aria-label="${T('Photo')} ${i + 1}">
              <img src="${src}" alt="" width="1400" height="933" loading="lazy">
            </button>`).join('')}
          </div>` : ''}
        </div>

        <!-- Buy -->
        <div class="pd-buy">
          <span class="mono-tag">${T(p.tag)}</span>
          <h1>${esPage ? window.REA.h1Es(p) : window.REA.h1En(p)}</h1>
          <p class="pd-strength">${p.mg} ${T('per vial')}${esPage && window.REA.altNamesEs(p).length ? ` · también como ${window.REA.altNamesEs(p).join(', ')}` : ''}</p>

          ${promoSize ? `<p class="pd-promo" id="pdPromo"${oos ? ' hidden' : ''}>
            <span class="pd-promo-what">${T('{n}% off the single vial', { n: promoSize.promoPct })}</span>
            <span class="pd-promo-when">${T('Ends in')} <b id="pdPromoClock" role="timer">${promoLeft(promoSize)}</b></span>
          </p>` : ''}

          <div class="pd-field">
            <label>${T('Pack')}</label>
            <div class="pd-options pd-packs" id="pdSizes">
              ${p.sizes.map((s, i) => `<button class="pd-opt ${i === 0 ? 'active' : ''}${i === bestIdx && savedValue(s) > 0 ? ' pd-opt-best' : ''}" data-size="${s.label}" data-price="${s.price}">
                ${promoOn(s) ? `<span class="pd-opt-flag">${T('Offer until {d}', { d: promoDate(s) })}</span>` : (i === bestIdx && savedValue(s) > 0 ? `<span class="pd-opt-flag">${T('Best value')}</span>` : '')}
                <span class="pd-opt-label">${T(s.label)}</span>
                <span class="pd-opt-price">${money(s.price)}${refList(s) ? ` <s class="was">${money(refList(s))}</s>` : ''}</span>
                ${perVial(s) ? `<span class="pd-opt-unit">${perVial(s)}</span>` : ''}
                ${saveAmount(s) || s.save ? `<span class="pd-opt-save">${T('Save {n}', { n: saveAmount(s) || s.save })}</span>` : ''}
              </button>`).join('')}
            </div>
          </div>

          <div class="pd-field">
            <label>${T('Quantity')}</label>
            <div class="qty-stepper qty-lg" id="pdQty">
              <button data-q="dec" aria-label="${T('Decrease')}">−</button>
              <span id="pdQtyVal">1</span>
              <button data-q="inc" aria-label="${T('Increase')}">+</button>
            </div>
          </div>

          <div class="pd-price-row">
            <div>
              <span class="pd-price" id="pdPrice">${money(p.sizes[0].price)}</span>
              <span class="pd-price-was" id="pdPriceWas">${refList(p.sizes[0]) ? money(refList(p.sizes[0])) : ''}</span>
              <span class="pd-price-note"><span id="pdPriceUnit">${perVial(p.sizes[0])}</span>${T('One-time payment')}</span>
            </div>
          </div>

          <p class="pd-ship-hint" id="pdShipHint" aria-live="polite"></p>

          <button class="btn btn-primary pd-add" id="pdAdd"${oos ? ' disabled' : ''}>${oos ? T('Out of stock') : T('Add to cart')}</button>
          <p class="pd-oos-alt" id="pdOosAlt">${window.REA.oosAltHtml(p, esPage)}</p>

          <!-- Las tres dudas de compra (¿es real?, ¿llega?, ¿cómo pago?) se
               responden aquí, pegadas al botón, y no más abajo en el FAQ
               (2026-10-19). Sustituye a la tabla .pd-facts del 18-oct: sus filas
               de entrega, pago y lote son ahora la línea del lote y las dos
               primeras preguntas, para no decir lo mismo dos veces seguidas. -->
          <div class="pd-assure">
            <p class="pd-assure-batch">
              <span class="pd-assure-code">${T('Batch')} ${batch ? batch.code : ''}</span>
              ${batch && batch.labKey
                ? `${T('Verified by {lab}', { lab: batch.lab || 'Janoshik' })}${batch.purity ? ` · ${batch.purity}` : ''} · ${T('key')} <a href="https://www.janoshik.com/verify/" target="_blank" rel="noopener">${batch.labKey}</a>`
                : `${T('99% minimum')} (HPLC) · <a href="${U('verify/')}${batch ? '?batch=' + encodeURIComponent(batch.code) : ''}">${T('Check this batch number')}</a>`}
              · <button type="button" class="pd-facts-link" data-coa>${T('View certificate')}</button>
            </p>
            <details class="pd-assure-q">
              <summary>${T('When will it arrive?')}${chev}</summary>
              <p id="pdEtaText"></p>
            </details>
            <details class="pd-assure-q">
              <summary>${T('How do I pay?')}${chev}</summary>
              <p id="pdPayText"></p>
            </details>
            <details class="pd-assure-q">
              <summary>${T('Is it for human use?')}${chev}</summary>
              <p>${T('No. These are research materials for laboratory use only, and we don’t give guidance on dosing or on use in people or animals.')}</p>
            </details>
          </div>

          <p class="pd-note">
            <b>${T('For research use only.')}</b> ${T('All products are intended solely for laboratory research and not for human or animal consumption. By purchasing, you agree to use them in compliance with applicable law.')} ${T('Sold only to adults 21 or older.')}
          </p>
        </div>
      </div>
    </section>

    <!-- Details -->
    <section class="section" style="padding-top:0;">
      <div class="container pd-info-grid">
        <div class="pd-info-main">
          <h2>${T('Description')}</h2>
          <p>${window.REA.overview(p)}</p>

          <h3>${T('Research areas')}</h3>
          <ul class="pd-research">
            ${p.research.map((r) => `<li>${T(r)}</li>`).join('')}
          </ul>
          ${esPage ? `<div class="pd-panama">${window.REA.panamaBlockEs(p)}</div>` : ''}
          ${!esPage && window.REA.usBlockEn && window.REA.usBlockEn(p) ? `<div class="pd-panama pd-us">${window.REA.usBlockEn(p)}</div>` : ''}
          ${esPage && window.REA.fichaExtraEs(p) ? `<div class="pd-panama pd-extra">${window.REA.fichaExtraEs(p)}</div>` : ''}
          ${!esPage && window.REA.fichaExtraEn(p) ? `<div class="pd-panama pd-extra">${window.REA.fichaExtraEn(p)}</div>` : ''}
          ${window.REA.siblingsLine(p, esPage)}
          ${window.REA.labBlock(p, esPage)}
        </div>
        <aside class="pd-info-side">
          <h4>${T('Structure')}</h4>
          <dl class="pd-specs">
            ${p.cas ? `<div><dt>CAS #</dt><dd>${p.cas}</dd></div>` : ''}
            <div><dt>${T('Molecular formula')}</dt><dd>${p.formula}</dd></div>
            <div><dt>${T('Molecular weight')}</dt><dd>${p.weight}</dd></div>
            <div><dt>PubChem ID</dt><dd>${p.pubchem}</dd></div>
          </dl>
        </aside>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section" style="padding-top:0;">
      <div class="container">
        <div class="section-head"><h2>${T('Frequently asked questions')}</h2></div>
        <div class="faq-list" id="pdFaq"></div>
      </div>
    </section>

    <!-- Related -->
    <section class="section" style="padding-top:0;">
      <div class="container">
        <div class="section-head" style="margin-bottom:1.6rem;"><h2>${T('You may also like')}</h2></div>
        <div class="products-grid" id="pdRelated">
          ${related.map(ui.productCard).join('')}
        </div>
      </div>
    </section>

    <!-- Sticky buy bar (mobile only) -->
    <div class="pd-sticky" id="pdSticky">
      <div class="pd-sticky-info">
        <b>${p.name}</b>
        <span id="pdStickyPrice">${money(p.sizes[0].price)}</span>
      </div>
      <button class="btn btn-primary" id="pdStickyAdd"${oos ? ' disabled' : ''}>${oos ? T('Out of stock') : T('Add')}</button>
    </div>

    <!-- COA modal -->
    <div class="coa-backdrop" id="coaBackdrop" hidden></div>
    <div class="coa-modal${batch && batch.coa ? ' coa-modal-wide' : ''}" id="coaModal" role="dialog" aria-modal="true" aria-labelledby="coaTitle" hidden>
      <div class="coa-modal-head">
        <h3 id="coaTitle">${T('Certificate of analysis')}</h3>
        <button class="cart-close" id="coaClose" aria-label="${T('Close')}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="coa-sheet">
        <div class="coa-sheet-head">
          <span class="coa-mark" aria-hidden="true"></span>
          <div>
            <b>${p.name}</b>
            <span class="mono-tag">${batch ? T('Batch') + ' ' + batch.code : p.tag} · ${p.mg}</span>
          </div>
        </div>
        ${batch && batch.coa ? `<a class="coa-img" href="${batch.coa}" target="_blank" rel="noopener">
          <img src="${batch.coa}" alt="${T('Certificate of analysis')} · ${p.name} · ${T('Batch')} ${batch.code}" width="1356" height="2000" fetchpriority="low" decoding="async">
          <span>${T('View the full lab report')}</span>
        </a>` : ''}
        <dl class="coa-rows">
          <div><dt>${T('Method')}</dt><dd>${T('HPLC + mass spectrometry')}</dd></div>
          ${batch && batch.purity ? '' : `<div><dt>${T('Purity spec')}</dt><dd>${T('99% minimum')}</dd></div>`}
          ${batch && batch.purity ? `<div><dt>${T('Purity, this batch')}</dt><dd>${batch.purity}</dd></div>` : ''}
          ${batch && batch.date ? `<div><dt>${T('Analysis date')}</dt><dd>${batch.date}</dd></div>` : ''}
          ${batch && batch.content ? `<div><dt>${T('Measured content')}</dt><dd>${batch.content}</dd></div>` : ''}
          ${batch && batch.lab ? `<div><dt>${T('Laboratory')}</dt><dd>${batch.lab}</dd></div>` : ''}
          ${batch && batch.labKey ? `<div><dt>${T('Lab verification key')}</dt><dd><a href="https://www.janoshik.com/verify/" target="_blank" rel="noopener">${batch.labKey}</a></dd></div>` : ''}
          <div><dt>${T('The certificate reports')}</dt><dd>${T('Purity, identity and quantity')}</dd></div>
        </dl>
        <p class="coa-note">${T('This is the batch currently in stock. Its full certificate is available on request, before you order if you want to see it first.')} <a href="verify/${batch ? '?batch=' + encodeURIComponent(batch.code) : ''}">${T('Check this batch number')}</a>.</p>
        <a class="btn btn-primary coa-cta" href="https://wa.me/${window.REA.WHATSAPP}?text=${encodeURIComponent(T('Hi, I’d like the COA for') + ' ' + p.name + (batch ? ' (' + T('batch') + ' ' + batch.code + ')' : ''))}" target="_blank" rel="noopener">${T('Ask for this batch COA')}</a>
      </div>
    </div>
  `;
  // La vista real ya está: se muestra (ver «Salto de carga» en styles.css).
  main.classList.add('is-ready');

  // Contador de la promo: un tic por segundo. Al llegar a cero se quitan el
  // contador y la etiqueta «Oferta hasta…»; el precio no cambia aquí (ver PROMOS
  // en data.js). Sin aria-live: un lector de pantalla no debe leerlo cada segundo.
  const promoEl = document.getElementById('pdPromo');
  if (promoEl) {
    const clock = document.getElementById('pdPromoClock');
    const tick = () => {
      if (promoOn(promoSize)) { clock.textContent = promoLeft(promoSize); return; }
      clearInterval(timer);
      promoEl.remove();
      const flag = main.querySelector(`.pd-opt[data-size="${promoSize.label}"] .pd-opt-flag`);
      if (flag) flag.remove();
    };
    const timer = setInterval(tick, 1000);
  }

  // ---------- Estado de compra ----------
  let selectedSize = p.sizes[0];
  let qty = 1;
  const priceEl = document.getElementById('pdPrice');
  const qtyValEl = document.getElementById('pdQtyVal');

  const stickyPriceEl = document.getElementById('pdStickyPrice');
  const priceWasEl = document.getElementById('pdPriceWas');
  const priceUnitEl = document.getElementById('pdPriceUnit');
  // Tope en las existencias, contado en VIALES: p.stock son viales y cada pack
  // consume los suyos (2 packs de 10 son 20 viales). Siempre deja pedir 1: si
  // la bodega no alcanza, el pedido se cubre por mayorista (codex-inventario).
  const maxQty = () => (p.stock != null
    ? Math.max(1, Math.floor(p.stock / packUnits(selectedSize.label))) : Infinity);
  function refreshPrice() {
    const total = money(selectedSize.price * qty);
    priceEl.textContent = total;
    stickyPriceEl.textContent = total;
    // Precio de lista tachado: también se multiplica por la cantidad.
    const ref = refList(selectedSize);
    if (priceWasEl) priceWasEl.textContent = ref ? money(ref * qty) : '';
    if (priceUnitEl) priceUnitEl.textContent = perVial(selectedSize);
    priceEl.classList.remove('bump'); void priceEl.offsetWidth; priceEl.classList.add('bump');
    refreshShipHint();
  }

  // Envío gratis visible en la ficha, no solo en el carrito (CRO 2026-11-03):
  // el umbral de Panamá es $100 y el vial típico cuesta $79, así que decir
  // cuánto falta ANTES de añadir empuja a sumar otro vial o el pack. Cuenta lo
  // que ya hay en el carrito más lo seleccionado aquí. Sin envío gratis
  // configurado para el país, la línea no aparece.
  const shipHintEl = document.getElementById('pdShipHint');
  function refreshShipHint() {
    if (!shipHintEl) return;
    const ship = (window.REACountry.config() || {}).shipping || {};
    if (oos || !(ship.freeThreshold > 0)) { shipHintEl.hidden = true; return; }
    const inCart = window.REACart && typeof window.REACart.total === 'function' ? window.REACart.total() : 0;
    const withThis = inCart + selectedSize.price * qty;
    const left = ship.freeThreshold - withThis;
    shipHintEl.hidden = false;
    shipHintEl.classList.toggle('ok', left <= 0);
    shipHintEl.innerHTML = left <= 0
      ? T('This order ships <b>free</b>')
      : T('<b>{n}</b> away from <b>free shipping</b> (orders from {t})', { n: money(left), t: '$' + ship.freeThreshold });
  }
  window.addEventListener('rea-cart-change', refreshShipHint);
  window.addEventListener('rea-country-change', refreshShipHint);
  refreshShipHint();

  document.getElementById('pdSizes').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-size]');
    if (!btn) return;
    // Tomar la presentación real del catálogo, no reconstruirla desde el DOM:
    // así conserva `list` (precio antes de la rebaja) y no se pierde el tachado.
    const label = btn.getAttribute('data-size');
    selectedSize = p.sizes.find((s) => s.label === label) || selectedSize;
    document.querySelectorAll('#pdSizes .pd-opt').forEach((b) => b.classList.toggle('active', b === btn));
    // Al pasar a un pack más grande, la cantidad elegida puede exceder el tope.
    qty = Math.min(qty, maxQty());
    qtyValEl.textContent = qty;
    refreshPrice();
  });

  // Miniaturas: cambian lo que se ve en grande. Con video, el cuadro principal
  // alterna entre el <video> y la foto, así que se repinta en vez de cambiar el src.
  if (p.video) {
    playVideo();
    // Abierta en otra pestaña, arranca cuando la persona llega a verla.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) playVideo(); });
  }
  const thumbs = document.getElementById('pdThumbs');
  if (thumbs) thumbs.addEventListener('click', (e) => {
    const btn = e.target.closest('.pd-thumb');
    if (!btn) return;
    const box = document.querySelector('.pd-media-main');
    if (btn.hasAttribute('data-video')) { box.innerHTML = videoTag(); playVideo(); }
    else if (p.video) box.innerHTML = ui.media({ ...p, photo: btn.dataset.src });
    else {
      const img = box.querySelector('.product-photo');
      if (img) img.src = btn.dataset.src;
    }
    thumbs.querySelectorAll('.pd-thumb').forEach((b) => b.classList.toggle('active', b === btn));
  });

  document.getElementById('pdQty').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-q]');
    if (!btn) return;
    qty = Math.min(maxQty(), Math.max(1, qty + (btn.getAttribute('data-q') === 'inc' ? 1 : -1)));
    qtyValEl.textContent = qty;
    refreshPrice();
  });

  const addToCart = () => { if (oos) return; window.REACart.add(p.slug, selectedSize.label, qty); };
  document.getElementById('pdAdd').addEventListener('click', addToCart);
  document.getElementById('pdStickyAdd').addEventListener('click', addToCart);

  // Entrega y pago según el país seleccionado (se actualiza si cambia). El
  // plazo sale de COUNTRIES[].eta y los métodos de COUNTRIES[].payments: si
  // cambia un país en data.js, la respuesta cambia sola. Lo que se dice de
  // Zelle/Yappy es lo mismo que la pantalla de pedido de cart-page.js.
  const payLine = (id) => {
    const pay = (window.REA.MANUAL_PAY || {})[id] || {};
    if (id === 'crypto') return T('Crypto (USDC or USDT on Ethereum): you pay from your own wallet at checkout.');
    if (id === 'zelle') return pay.to ? T('Zelle: the order confirmation shows where to send the payment.') : T('Zelle: after you place the order we email you the payment details.');
    if (id === 'yappy' && pay.to) return T('Yappy: the order confirmation shows where to send the payment.');
    if (id === 'ach' && pay.to) return T('ACH Express: the order confirmation shows where to send the payment.');
    if (id === 'cash') return T('Cash on delivery: you pay the courier when the order arrives (Panama City only).');
    if (id === 'card') {
      const m = window.REACountry.config().payments.find((x) => x.id === 'card') || {};
      return T('Credit card: after you place the order we email you a secure payment link ({n}% card fee).', { n: Math.round((m.fee || 0) * 100) });
    }
    return '';
  };
  // «Yappy o ACH Express» / «Yappy, ACH Express o Zelle»
  const orList = (names) => (names.length < 2 ? names.join('')
    : T('{a} or {b}', { a: names.slice(0, -1).join(', '), b: names[names.length - 1] }));
  function setEta() {
    const cfg = window.REACountry.config();
    document.getElementById('pdEtaText').textContent = `${T(cfg.eta)} · ${T('sealed packaging')}.`;
    const MP = window.REA.MANUAL_PAY || {};
    // Yappy y ACH Express sin datos publicados se explican igual: una sola frase.
    const byWa = cfg.payments.filter((m) => (m.id === 'yappy' || m.id === 'ach') && !(MP[m.id] || {}).to);
    // Se paga antes del envío con todo lo manual menos el efectivo.
    const prepaid = cfg.payments.filter((m) => m.id === 'zelle' || m.id === 'yappy' || m.id === 'ach' || m.id === 'card');
    const lines = [];
    if (byWa.length) lines.push(T('{methods}: after you place the order we send you the payment details on WhatsApp.',
      { methods: orList(byWa.map((m) => m.label)) }));
    cfg.payments.forEach((m) => { if (byWa.indexOf(m) < 0) lines.push(payLine(m.id)); });
    if (prepaid.length) lines.push(T('With {method}, the order ships once the payment is confirmed.',
      { method: orList(prepaid.map((m) => (m.id === 'card' ? T('credit card') : m.label))) }));
    document.getElementById('pdPayText').textContent = lines.filter(Boolean).join(' ');
  }
  setEta();
  window.addEventListener('rea-country-change', setEta);

  /* Estado agotado en vivo. Cambia al elegir otro país (hay bodegas donde el
     producto no está) y también en CADA carga, cuando stock.php contesta con un
     conteo distinto al publicado en data.js.

     Antes esto hacía location.reload(): como la recarga vuelve a pintar con la
     tabla publicada, la ficha salía «Agotado», se recargaba y, con red lenta,
     podía entrar en bucle (bug del 2026-11-15 con tirzepatida en Panamá).
     Nunca recargar aquí. Si se agrega a la ficha algo más que dependa de
     `oos`, se actualiza en esta función. El tope de cantidad (maxQty) ya lee
     p.stock al vuelo; aquí solo se recorta la cantidad elegida. */
  function paintStock() {
    oos = !!p.outOfStock;
    [['pdAdd', 'Add to cart'], ['pdStickyAdd', 'Add']].forEach(([id, label]) => {
      const b = document.getElementById(id);
      if (!b) return;
      b.disabled = oos;
      b.textContent = oos ? T('Out of stock') : T(label);
    });
    const alt = document.getElementById('pdOosAlt');
    if (alt) alt.innerHTML = window.REA.oosAltHtml(p, esPage);
    const promo = document.getElementById('pdPromo');
    if (promo) promo.hidden = oos;
    const tope = Math.min(qty, maxQty());
    if (tope !== qty) { qty = tope; qtyValEl.textContent = qty; refreshPrice(); }
    else refreshShipHint();
  }
  window.addEventListener('rea-country-change', paintStock);

  // Barra fija: aparece cuando el botón principal sale de vista (móvil)
  const mainAddBtn = document.getElementById('pdAdd');
  const sticky = document.getElementById('pdSticky');
  const io = new IntersectionObserver((entries) => {
    sticky.classList.toggle('show', !entries[0].isIntersecting);
  }, { rootMargin: '0px 0px -40px 0px' });
  io.observe(mainAddBtn);

  // Modal COA
  const coaModal = document.getElementById('coaModal');
  const coaBackdrop = document.getElementById('coaBackdrop');
  const openCoa = () => { coaModal.hidden = false; coaBackdrop.hidden = false; document.body.style.overflow = 'hidden'; };
  const closeCoa = () => { coaModal.hidden = true; coaBackdrop.hidden = true; document.body.style.overflow = ''; };
  // Otros disparadores del mismo modal (badge de la galería, línea de confianza).
  document.addEventListener('click', (e) => { if (e.target.closest('[data-coa]')) openCoa(); });
  document.getElementById('coaClose').addEventListener('click', closeCoa);
  coaBackdrop.addEventListener('click', closeCoa);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCoa(); });

  // FAQ + relacionados
  // El mismo FAQ que build-seo.js hornea en el HTML y en el JSON-LD FAQPage:
  // si aquí se pintara otro, el schema declararía preguntas que nadie ve.
  ui.faqAccordion(document.getElementById('pdFaq'), window.REA[esPage ? 'productFaqEs' : 'productFaq'](p));

  // Enlace al artículo que explica el compuesto. El HTML horneado lo trae, pero
  // este archivo reemplaza el <main> entero al hidratar, así que hay que
  // reponerlo. El slug lo declara build-seo.js en data-article del <body>, para
  // no duplicar aquí el mapa de producto a artículo.
  // data-article trae la ruta ya resuelta (con prefijo /es/ si el artículo está
  // traducido): la ficha no carga el bundle del blog y no puede averiguarlo.
  // data-article2 y data-article2-title: el comparativo del compuesto, cuando
  // lo hay (PRODUCT_COMPARE en build-seo.js). El título ya viene en el idioma de
  // la página.
  const artHref = document.body.dataset.article;
  const art2Href = document.body.dataset.article2;
  if (artHref || art2Href) {
    const host = document.querySelector('.pd-info-main') || main.querySelector('.container') || main;
    const sec = document.createElement('section');
    sec.className = 'pd-related-reading';
    sec.innerHTML = `<h3>${T('Related reading')}</h3>` + (artHref ? `
      <p><a href="${artHref}">${T('Read the research explainer on {name}', { name: p.alias || p.name })}</a></p>` : '');
    if (art2Href) {
      const p2 = document.createElement('p');
      const a2 = document.createElement('a');
      a2.setAttribute('href', art2Href);
      a2.textContent = document.body.dataset.article2Title || '';
      p2.appendChild(a2);
      sec.appendChild(p2);
    }
    host.appendChild(sec);
  }
  // Los otros compuestos de la misma área: mismo párrafo que hornea build-seo.js.
  const areaHtml = window.REA.areaLine(p, esPage);
  if (areaHtml) {
    const host = document.querySelector('.pd-info-main') || main.querySelector('.container') || main;
    host.insertAdjacentHTML('beforeend', areaHtml);
  }
  // Índice de todos los compuestos, al final de la página: el mismo bloque que
  // hornea build-seo.js. La comprobación cubre los minutos en que el navegador
  // tiene este archivo nuevo y un data.js en caché sin la función.
  if (window.REA.compoundIndex) {
    main.insertAdjacentHTML('beforeend',
      `<section class="section cmp-sec"><div class="container">${window.REA.compoundIndex(esPage, p.slug)}</div></section>`);
  }
  ui.wireAddButtons(document.getElementById('pdRelated'));
})();
