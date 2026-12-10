window.ABR = window.ABR || {};

window.ABR.initCategoryPage = function initCategoryPage() {
  const slug = document.body.dataset.categorySlug;
  const data = window.ABR.LANDING_DATA;
  if (!slug || !data || !data.categoryPages || !data.categoryPages[slug]) return;

  const category = data.categoryPages[slug];
  const heroMount = document.getElementById("category-hero");
  const gridMount = document.getElementById("category-products-grid");
  const homeHref = window.ABR.getHomeUrl();

  if (heroMount) {
    heroMount.innerHTML = `
      <div class="hero-banner relative overflow-hidden pt-48 sm:pt-52 pb-20 bg-brand-navy text-white">
        <img
          src="${category.heroImage}"
          alt="${category.title}"
          class="hero-slide-img absolute inset-0 w-full h-full object-cover object-center"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-[#01091C]/70 via-[#01091C]/55 to-[#0B132B]/85"></div>
        <div class="hero-zoom-content relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p class="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-3">
            <a href="${homeHref}" class="hover:underline">Beranda</a>
            <span class="mx-2 text-white/50">/</span>
            <span>Paket Wisata</span>
            <span class="mx-2 text-white/50">/</span>
            <span class="text-white">${category.title}</span>
          </p>
          <div class="mb-5">
            <a
              href="${homeHref}"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/15 hover:bg-brand-orange border border-white/25 text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors"
            >
              &larr; Kembali ke Beranda
            </a>
          </div>
          <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            ${category.title}
          </h1>
          <p class="text-white/90 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
            ${category.description}
          </p>
        </div>
      </div>
    `;

    const banner = heroMount.firstElementChild;
    const topShell = document.getElementById("app-top-shell");
    const syncBannerSpacing = () => {
      if (!banner || !topShell) return;
      if (window.scrollY <= 40) {
        const topH = topShell.getBoundingClientRect().height;
        banner.style.paddingTop = `${Math.ceil(topH + 36)}px`;
      }
    };
    syncBannerSpacing();
    window.addEventListener("resize", syncBannerSpacing);
  }

  if (!gridMount || !window.ABR.renderProductGrid) return;

  const container = gridMount.parentNode;
  if (container && !document.getElementById("category-toolbar")) {
    const switcherHtml = (data.features || [])
      .map((cat) => {
        const active = cat.slug === slug;
        const href = window.ABR.getCategoryUrl(cat.slug);
        return `
          <a
            href="${href}"
            class="category-tab-pill ${active ? "is-active" : ""}"
          >
            ${cat.title}
          </a>
        `;
      })
      .join("");

    const toolbar = document.createElement("div");
    toolbar.id = "category-toolbar";
    toolbar.className = "category-toolbar mb-8";
    toolbar.innerHTML = `
      <div class="flex flex-wrap items-center gap-2">
        ${switcherHtml}
      </div>
      <div class="category-controls">
        <input
          id="category-search-input"
          type="search"
          placeholder="Cari paket di kategori ini..."
          aria-label="Cari paket di kategori ini"
          class="category-search-input"
        />
        <select
          id="category-sort-select"
          aria-label="Urutkan paket"
          class="category-select"
        >
          <option value="default">Urutan: Rekomendasi</option>
          <option value="price-asc">Harga: Terendah</option>
          <option value="price-desc">Harga: Tertinggi</option>
        </select>
        <span id="category-result-count" class="text-xs font-semibold text-slate-600 whitespace-nowrap">
          ${category.products.length} Paket Tersedia
        </span>
      </div>
    `;
    container.insertBefore(toolbar, gridMount);
  }

  const renderFiltered = () => {
    const query = (document.getElementById("category-search-input")?.value || "").trim().toLowerCase();
    const sortBy = document.getElementById("category-sort-select")?.value || "default";

    let items = category.products.filter((item) => {
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        (item.shortDesc || "").toLowerCase().includes(query)
      );
    });

    if (sortBy === "price-asc") {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      items = [...items].sort((a, b) => b.price - a.price);
    }

    const countEl = document.getElementById("category-result-count");
    if (countEl) {
      countEl.textContent = `Menampilkan ${items.length} dari ${category.products.length} paket`;
    }

    if (items.length === 0) {
      gridMount.innerHTML = `
        <div class="category-empty-state">
          <p class="font-serif text-2xl text-brand-navy mb-2">Paket tidak ditemukan</p>
          <p class="text-sm text-slate-600 mb-4">Coba kata kunci lain atau tampilkan kembali seluruh ${category.products.length} paket kategori ${category.title}.</p>
          <button
            type="button"
            id="category-reset-search"
            class="px-5 py-2.5 rounded-lg bg-brand-navy hover:bg-brand-orange text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
          >
            Tampilkan Semua Paket
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("category-reset-search");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          const input = document.getElementById("category-search-input");
          if (input) input.value = "";
          renderFiltered();
        });
      }
      return;
    }

    window.ABR.renderProductGrid(gridMount, items);
  };

  const searchInput = document.getElementById("category-search-input");
  const sortSelect = document.getElementById("category-sort-select");
  if (searchInput) searchInput.addEventListener("input", renderFiltered);
  if (sortSelect) sortSelect.addEventListener("change", renderFiltered);

  renderFiltered();

  if (container && !document.getElementById("category-bottom-cta")) {
    const waConsultHref = `https://wa.me/6287715903938?text=${encodeURIComponent(
      `Halo ABR Tour, saya ingin konsultasi private / custom ${category.title}.`
    )}`;
    const bottomCta = document.createElement("div");
    bottomCta.id = "category-bottom-cta";
    bottomCta.className =
      "mt-12 rounded-2xl bg-brand-navy text-white p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4";
    bottomCta.innerHTML = `
      <div class="text-center sm:text-left">
        <p class="text-xs font-bold uppercase tracking-widest text-brand-gold mb-1">Custom Private Trip &amp; Rombongan</p>
        <p class="font-serif text-2xl text-white mb-1">Butuh Jadwal Khusus untuk ${category.title}?</p>
        <p class="text-sm text-white/75">Konsultasikan jumlah peserta, titik jemput Solo/Jogja/Surabaya, dan opsi cicilan langsung dengan tim ABR Tour.</p>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-3 shrink-0">
        <a
          href="${homeHref}"
          class="px-5 py-2.5 rounded-lg border border-white/25 hover:bg-white/10 text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors"
        >
          Beranda
        </a>
        <a
          href="${waConsultHref}"
          target="_blank"
          rel="noopener noreferrer"
          class="px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-brand-navy font-cta text-xs font-bold uppercase tracking-wide transition-colors"
        >
          Tanya via WhatsApp
        </a>
      </div>
    `;
    container.appendChild(bottomCta);
  }
};
