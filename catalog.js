/* REA Store - catálogo: búsqueda, categorías, orden. */
(function () {
  const { PRODUCTS, AREAS } = window.REA;
  const ui = window.REAui;

  // Las categorías son las áreas de investigación de data.js, las mismas de
  // las tarjetas de la portada, que enlazan aquí con ?area=<key>.
  const T = window.T;
  const CATEGORIES = [{ key: 'all', label: T('All'), test: () => true }]
    .concat((AREAS || []).map((a) => ({ key: a.key, label: T(a.label), test: (p) => a.slugs.indexOf(p.slug) >= 0 })));

  // ---------- Hero: producto destacado (2026-12-31) ----------
  /* El destacado es la primera línea de PROMOS (data.js): producto,
     presentación, precio y fecha salen de ahí, así que el hero cambia solo
     cuando cambia la promo. Vencida la fecha se va la etiqueta de oferta, pero
     el precio sigue siendo el que se cobra (ver PROMOS), y el bloque queda como
     «Destacado» hasta que se borre la línea. Sin línea, o si el producto no
     tiene video, vuelve el hero anterior: los 4 viales a todo el ancho. */
  const R = window.REA;
  const U = window.U;
  const ES = window.REAi18n.lang === 'es';
  const money = (n) => (n % 1 === 0 ? String(n) : n.toFixed(2));
  // Un <video> insertado con innerHTML no arranca solo: se le pide play() a
  // mano, y si el navegador lo bloquea (bajo consumo, ahorro de datos) arranca
  // con el primer toque, clic o desplazamiento. Igual que en la ficha.
  const playVideo = (v) => {
    v.muted = true;
    const r = v.play();
    if (r && r.catch) r.catch(() => {
      const evs = ['touchstart', 'click', 'scroll'];
      const go = () => { v.play().catch(() => {}); evs.forEach((ev) => window.removeEventListener(ev, go)); };
      evs.forEach((ev) => window.addEventListener(ev, go, { passive: true }));
    });
  };
  (function hero() {
    const card = document.getElementById('catHero');
    const featEl = document.getElementById('catFeat');
    const artEl = document.getElementById('catHeroArt');
    if (!card || !featEl || !artEl) return;
    const promo = (R.PROMOS || [])[0];
    const p = promo && PRODUCTS.find((x) => x.slug === promo.slug);
    const s = p && p.sizes.find((z) => z.label === promo.size);

    if (!p || !s || !p.video) {
      card.classList.remove('is-feat');
      featEl.remove();
      artEl.remove();
      card.insertAdjacentHTML('afterbegin', `<video class="catalog-hero-video" src="assets/catalog-hero-full.mp4" poster="assets/catalog-hero-full.jpg"
        width="2000" height="1000" muted autoplay loop playsinline preload="auto" aria-hidden="true"></video>`);
      playVideo(card.querySelector('.catalog-hero-video'));
      return;
    }

    const name = `${ES ? R.nameEs(p) : p.name} ${p.mg}`;
    const ficha = U('product/' + p.slug + '/');
    // El enlace del video repite al del nombre: fuera del orden de tabulación.
    artEl.innerHTML = `<a href="${ficha}" aria-hidden="true" tabindex="-1">
      <video class="catalog-hero-clip" src="${p.video}" poster="${p.videoPoster || ''}" width="864" height="1080"
        muted loop playsinline preload="metadata"></video></a>`;
    // Bucle sin pausa: seamlessLoop (app.js) releva dos videos y se ocupa de
    // reanudar al volver a la pestaña.
    const clip = artEl.querySelector('video');
    playVideo(clip);
    window.REAui.seamlessLoop(clip);

    // El texto se repinta al cambiar de región: el producto puede estar
    // agotado en esa bodega, y entonces no se anuncia un precio.
    function paint() {
      const live = s.promoEnd && R.promoEndsAt(s) > new Date();
      const day = live ? new Date(s.promoEnd + 'T12:00:00Z').toLocaleDateString(ES ? 'es' : 'en-US', { day: 'numeric', month: 'long', timeZone: 'UTC' }) : '';
      const lote = R.batchFor(p.slug, p.mg);
      const what = T(s.label).toLowerCase() + (live && s.promoPct ? ` · ${T('{pct}% off', { pct: s.promoPct })}` : '');
      featEl.innerHTML = `
        <span class="mono-tag">${live ? T('Offer through {date}', { date: day }) : T('Featured')}</span>
        <h2><a href="${ficha}">${name}</a></h2>
        <p class="catalog-feat-desc">${R.descriptor(p, ES)}</p>
        <p class="catalog-feat-price">${p.outOfStock ? `<b>${T('Out of stock')}</b>`
          : `<b>$${money(s.price)}</b>${s.list ? ` <s class="was">$${money(s.list)}</s>` : ''} <span>${what}</span>`}</p>
        <div class="catalog-feat-cta">
          <a class="btn btn-primary" href="${ficha}">${T('View {name}', { name })}</a>
          ${lote ? `<a class="catalog-feat-link" href="${U('verify/')}?batch=${encodeURIComponent(lote.code)}">${T('View certificate for batch {code}', { code: lote.code })}</a>` : ''}
        </div>`;
    }
    paint();
    window.addEventListener('rea-country-change', paint);
  })();

  const grid = document.getElementById('catGrid');
  const listEl = document.getElementById('catList');
  const searchEl = document.getElementById('catSearch');
  const sortEl = document.getElementById('catSort');
  const countEl = document.getElementById('catCount');
  const emptyEl = document.getElementById('catEmpty');

  const fromUrl = new URLSearchParams(location.search).get('area');
  let state = { cat: CATEGORIES.some((c) => c.key === fromUrl) ? fromUrl : 'all', q: '', sort: 'name' };

  // Solo se ofrece un filtro si cambia algo: "Blends 0" era un callejón sin
  // salida y "Compounds 22" repetía a "All 22". Si no queda ninguno, fuera el bloque.
  const total = PRODUCTS.length;
  const useful = CATEGORIES.filter((c) => {
    const n = PRODUCTS.filter(c.test).length;
    return c.key === 'all' || (n > 0 && n < total);
  });
  // Miniatura de cada categoría: en móvil la lista es una fila deslizable de
  // fotos (las mismas de las tarjetas de áreas de la portada); en escritorio
  // la barra lateral la oculta y sigue siendo una lista de texto.
  const thumb = (key) => key === 'all' ? 'assets/hero-molecule-tall.webp'
    : key === 'supplies' ? 'assets/products/bac-water.jpg'
    : `assets/areas/${key}.webp`;
  if (useful.length > 1) {
    listEl.innerHTML = useful.map((c) => {
      const n = PRODUCTS.filter(c.test).length;
      return `<li><button data-cat="${c.key}" class="${c.key === state.cat ? 'active' : ''}"${c.key === state.cat ? ' aria-pressed="true"' : ' aria-pressed="false"'}>`
        + `<img class="cat-thumb" src="${thumb(c.key)}" alt="" width="72" height="72" loading="lazy" decoding="async">`
        + `<span class="cat-name">${c.label}</span> <span class="cat-n">${n}</span></button></li>`;
    }).join('');
  } else {
    listEl.hidden = true;
    const head = listEl.previousElementSibling;
    if (head) head.hidden = true;
  }

  function apply() {
    const cat = CATEGORIES.find((c) => c.key === state.cat);
    let rows = PRODUCTS.filter(cat.test);
    if (state.q) {
      const q = state.q.toLowerCase();
      // `alias` guarda el nombre científico de los productos que se venden con
      // nombre comercial: quien llega buscando ese término lo sigue encontrando,
      // sin que aparezca en ninguna parte de la página.
      rows = rows.filter((p) => p.name.toLowerCase().includes(q)
        || (p.cas || '').toLowerCase().includes(q)
        || (p.alias || '').toLowerCase().includes(q));
    }
    // Lo agotado va al final en cualquier orden; a igual nombre se respeta el
    // orden de data.js, que va de menor a mayor tamaño.
    const idx = (p) => PRODUCTS.indexOf(p);
    rows.sort((a, b) => {
      if (!!a.outOfStock !== !!b.outOfStock) return a.outOfStock ? 1 : -1;
      if (state.sort === 'price-asc') return a.from - b.from;
      if (state.sort === 'price-desc') return b.from - a.from;
      return a.name.localeCompare(b.name) || idx(a) - idx(b);
    });

    grid.innerHTML = rows.map(ui.productCard).join('');
    countEl.textContent = rows.length === 1
      ? T('{n} product', { n: rows.length })
      : T('{n} products', { n: rows.length });
    emptyEl.hidden = rows.length > 0;
  }

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    state.cat = btn.getAttribute('data-cat');
    listEl.querySelectorAll('button').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    // La URL refleja el filtro, para poder compartirla o volver atrás a ella.
    const url = new URL(location.href);
    if (state.cat === 'all') url.searchParams.delete('area'); else url.searchParams.set('area', state.cat);
    history.replaceState(null, '', url);
    apply();
  });
  searchEl.addEventListener('input', () => { state.q = searchEl.value.trim(); apply(); });
  // Otra bodega, otras existencias: hay que repintar para que los agotados de
  // ese país se marquen como tales.
  window.addEventListener('rea-country-change', apply);
  sortEl.addEventListener('change', () => { state.sort = sortEl.value; apply(); });

  ui.wireAddButtons(grid);
  apply();
})();
