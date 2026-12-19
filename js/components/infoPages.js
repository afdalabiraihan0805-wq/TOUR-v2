window.ABR = window.ABR || {};

(function initInfoPagesModule() {
  const mountBannerSpacing = (heroMount) => {
    const banner = heroMount ? heroMount.firstElementChild : null;
    const topShell = document.getElementById("app-top-shell");
    const syncSpacing = () => {
      if (!banner || !topShell) return;
      if (window.scrollY <= 40) {
        const topH = topShell.getBoundingClientRect().height;
        banner.style.paddingTop = `${Math.ceil(topH + 36)}px`;
      }
    };
    syncSpacing();
    window.addEventListener("resize", syncSpacing);
  };

  window.ABR.initAboutPage = function initAboutPage() {
    const data = window.ABR.LANDING_DATA;
    const about = data && data.aboutPage;
    if (!about) return;

    const homeHref = window.ABR.getHomeUrl();
    const heroMount = document.getElementById("about-hero");
    if (heroMount) {
      heroMount.innerHTML = `
        <div class="hero-banner relative overflow-hidden pt-48 sm:pt-52 pb-20 bg-brand-navy text-white">
          <img
            src="${about.heroImage}"
            alt="${about.title}"
            class="hero-slide-img absolute inset-0 w-full h-full object-cover object-center"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-[#01091C]/70 via-[#01091C]/55 to-[#0B132B]/85"></div>
          <div class="hero-zoom-content relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <p class="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-3">
              <a href="${homeHref}" class="hover:underline">Beranda</a>
              <span class="mx-2 text-white/50">/</span>
              <span class="text-white">Tentang Kami</span>
            </p>
            <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
              ${about.title}
            </h1>
            <p class="text-white/90 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed mb-6">
              ${about.subtitle}
            </p>
            <div class="flex flex-wrap items-center justify-center gap-3">
              <a
                href="${window.ABR.getCategoryUrl("gunung-alam")}"
                class="px-6 py-3 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors"
              >
                Jelajahi Paket Wisata
              </a>
              <a
                href="${window.ABR.getContactUrl ? window.ABR.getContactUrl() : `${homeHref}#contact-us`}"
                class="px-6 py-3 rounded-lg bg-white/15 hover:bg-white/20 border border-white/25 text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors"
              >
                Hubungi Customer Service
              </a>
            </div>
          </div>
        </div>
      `;
      mountBannerSpacing(heroMount);
    }

    const statsMount = document.getElementById("about-stats-grid");
    if (statsMount) {
      statsMount.innerHTML = about.stats
        .map(
          (stat) => `
            <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center">
              <p class="font-serif text-3xl text-brand-orange mb-1">${stat.value}</p>
              <p class="text-xs font-semibold uppercase tracking-wide text-slate-600">${stat.label}</p>
            </div>
          `
        )
        .join("");
    }

    const storyMount = document.getElementById("about-story-content");
    if (storyMount) {
      storyMount.innerHTML = `
        <div class="contact-panel-grid bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="relative aspect-[4/3] bg-slate-100 overflow-hidden">
            <img
              src="${about.storyImage}"
              alt="Perjalanan wisata ABR Tour & Travel Nusantara"
              class="w-full h-full object-cover object-center"
            />
          </div>
          <div class="p-6 sm:p-7 flex flex-col justify-center gap-4">
            <span class="text-xs font-bold uppercase tracking-widest text-brand-periwinkle">Cerita ABR Tour</span>
            <h2 class="font-serif text-3xl text-brand-navy">Menjelajahi Nusantara dengan Hati Tenang</h2>
            ${about.storyParagraphs
              .map((p) => `<p class="text-sm text-slate-600 leading-relaxed">${p}</p>`)
              .join("")}
            <div class="pt-4 border-t border-slate-100">
              <h3 class="font-serif text-lg text-brand-navy mb-2">Visi &amp; Komitmen Kami</h3>
              <p class="text-sm text-brand-ink font-medium mb-3">${about.vision}</p>
              <ul class="space-y-1.5 text-sm text-slate-600">
                ${about.missions
                  .map(
                    (m) => `
                      <li class="flex items-start gap-2">
                        <span class="text-emerald-600 font-bold">&#10003;</span>
                        <span>${m}</span>
                      </li>
                    `
                  )
                  .join("")}
              </ul>
            </div>
          </div>
        </div>
      `;
    }

    const teamMount = document.getElementById("about-team-grid");
    if (teamMount && Array.isArray(data.teamMembers)) {
      teamMount.innerHTML = data.teamMembers
        .map(
          (member) => `
            <article class="team-card bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div class="team-photo-wrap relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="${member.image}"
                  alt="${member.alt}"
                  loading="lazy"
                  class="team-photo w-full h-full object-cover object-center"
                />
                <span class="category-showcase-pill">${member.experience}</span>
              </div>
              <div class="p-6 flex-1 flex flex-col">
                <span class="text-[11px] font-cta font-bold uppercase tracking-wider text-brand-periwinkle mb-1">
                  ${member.role}
                </span>
                <h3 class="font-serif text-xl text-brand-navy mb-2">${member.name}</h3>
                <p class="text-sm text-slate-600 leading-relaxed">${member.bio}</p>
              </div>
            </article>
          `
        )
        .join("");
    }
  };

  window.ABR.initBlogPage = function initBlogPage() {
    const data = window.ABR.LANDING_DATA;
    const posts = (data && data.blogPosts) || [];
    if (!posts.length) return;

    const homeHref = window.ABR.getHomeUrl();
    const heroMount = document.getElementById("blog-hero");
    if (heroMount) {
      heroMount.innerHTML = `
        <div class="hero-banner relative overflow-hidden pt-48 sm:pt-52 pb-20 bg-brand-navy text-white">
          <img
            src="${posts[2].image}"
            alt="Blog Wisata ABR Tour Indonesia"
            class="hero-slide-img absolute inset-0 w-full h-full object-cover object-center"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-[#01091C]/70 via-[#01091C]/55 to-[#0B132B]/85"></div>
          <div class="hero-zoom-content relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <p class="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-3">
              <a href="${homeHref}" class="hover:underline">Beranda</a>
              <span class="mx-2 text-white/50">/</span>
              <span class="text-white">Blog &amp; Panduan Wisata</span>
            </p>
            <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
              Blog &amp; Jurnal Wisata ABR Tour
            </h1>
            <p class="text-white/90 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
              Tips perjalanan, panduan itinerary Open Trip Nusantara, rekomendasi jalur gowes, hingga inspirasi kuliner dan dokumentasi liburan.
            </p>
          </div>
        </div>
      `;
      mountBannerSpacing(heroMount);
    }

    const filterMount = document.getElementById("blog-filters");
    const gridMount = document.getElementById("blog-grid");
    const categories = ["Semua", ...new Set(posts.map((p) => p.category))];
    let activeCategory = "Semua";

    const openArticleModal = (post) => {
      const modalMount = document.getElementById("blog-reader-modal");
      if (!modalMount || !post) return;
      const pkgUrl = window.ABR.getCategoryUrl(post.categorySlug);
      modalMount.innerHTML = `
        <div id="blog-modal-backdrop" class="fixed inset-0 bg-black/65 z-[110] flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
            class="bg-white text-brand-ink rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
          >
            <div class="relative aspect-[16/9] bg-slate-100">
              <img src="${post.image}" alt="${post.title}" class="w-full h-full object-cover" />
              <button
                type="button"
                id="blog-modal-close"
                aria-label="Tutup artikel"
                class="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white text-xl flex items-center justify-center cursor-pointer"
              >
                &times;
              </button>
              <span class="category-showcase-pill">${post.category}</span>
            </div>
            <div class="p-6 sm:p-7">
              <p class="text-xs text-slate-500 mb-2">${post.date} &bull; ${post.readTime} &bull; Oleh ${post.author}</p>
              <h2 id="blog-modal-title" class="font-serif text-2xl sm:text-3xl text-brand-navy mb-4">${post.title}</h2>
              <div class="space-y-3 text-sm text-slate-700 leading-relaxed mb-6">
                ${post.content.map((para) => `<p>${para}</p>`).join("")}
              </div>
              <div class="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="${pkgUrl}"
                  class="px-5 py-2.5 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  Lihat Paket ${post.category} &rarr;
                </a>
                <button
                  type="button"
                  id="blog-modal-close-bottom"
                  class="px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      const onEsc = (e) => {
        if (e.key === "Escape") closeModal();
      };
      const closeModal = () => {
        modalMount.innerHTML = "";
        document.removeEventListener("keydown", onEsc);
      };
      document.addEventListener("keydown", onEsc);
      document.getElementById("blog-modal-close")?.addEventListener("click", closeModal);
      document.getElementById("blog-modal-close-bottom")?.addEventListener("click", closeModal);
      document.getElementById("blog-modal-backdrop")?.addEventListener("click", (e) => {
        if (e.target.id === "blog-modal-backdrop") closeModal();
      });
    };

    const renderPosts = () => {
      if (filterMount) {
        filterMount.innerHTML = categories
          .map(
            (cat) => `
              <button
                type="button"
                data-blog-cat="${cat}"
                class="category-tab-pill cursor-pointer ${activeCategory === cat ? "is-active" : ""}"
              >
                ${cat}
              </button>
            `
          )
          .join("");
        filterMount.querySelectorAll("[data-blog-cat]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeCategory = btn.dataset.blogCat || "Semua";
            renderPosts();
          });
        });
      }

      if (!gridMount) return;
      const filtered =
        activeCategory === "Semua" ? posts : posts.filter((p) => p.category === activeCategory);

      gridMount.innerHTML = filtered
        .map(
          (post) => `
            <article class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-shadow">
              <div class="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src="${post.image}"
                  alt="${post.title}"
                  loading="lazy"
                  class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span class="category-showcase-pill">${post.category}</span>
              </div>
              <div class="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p class="text-xs text-slate-500 mb-2">${post.date} &bull; ${post.readTime}</p>
                  <h2 class="font-serif text-xl text-brand-navy leading-snug mb-2">${post.title}</h2>
                  <p class="text-sm text-slate-600 leading-relaxed mb-4">${post.excerpt}</p>
                </div>
                <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    data-read-post="${post.id}"
                    class="px-4 py-2 rounded-lg bg-brand-navy hover:bg-brand-orange text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
                  >
                    Baca Artikel
                  </button>
                  <a
                    href="${window.ABR.getCategoryUrl(post.categorySlug)}"
                    class="text-xs font-semibold text-brand-orange hover:underline"
                  >
                    Lihat Paket &rarr;
                  </a>
                </div>
              </div>
            </article>
          `
        )
        .join("");

      gridMount.querySelectorAll("[data-read-post]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const post = posts.find((p) => p.id === btn.dataset.readPost);
          if (post) openArticleModal(post);
        });
      });

      // Selipkan video produk 20 detik di dalam daftar artikel Blog, antara artikel ke-1 dan ke-2
      if (window.ABR.renderVideoShowcase && gridMount.children.length > 0) {
        const videoSlot = document.createElement("div");
        videoSlot.id = "blog-inline-video";
        const secondArticle = gridMount.children[1] || null;
        gridMount.insertBefore(videoSlot, secondArticle);
        window.ABR.renderVideoShowcase(videoSlot, { variant: "card" });
      }
    };

    renderPosts();
  };

  window.ABR.initOpsiMenuPage = function initOpsiMenuPage() {
    const data = window.ABR.LANDING_DATA;
    if (!data || !data.categoryPages) return;

    const homeHref = window.ABR.getHomeUrl();
    const heroMount = document.getElementById("opsi-menu-hero");
    if (heroMount) {
      heroMount.innerHTML = `
        <div class="hero-banner relative overflow-hidden pt-48 sm:pt-52 pb-20 bg-brand-navy text-white">
          <img
            src="${data.hero.bgFallback || data.hero.bgPrimary}"
            alt="Opsi Menu & Katalog Lengkap ABR Tour"
            class="hero-slide-img absolute inset-0 w-full h-full object-cover object-center"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-[#01091C]/70 via-[#01091C]/55 to-[#0B132B]/85"></div>
          <div class="hero-zoom-content relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <p class="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-3">
              <a href="${homeHref}" class="hover:underline">Beranda</a>
              <span class="mx-2 text-white/50">/</span>
              <span class="text-white">Opsi Menu &amp; Katalog</span>
            </p>
            <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
              Opsi Menu &amp; Katalog Lengkap
            </h1>
            <p class="text-white/90 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
              Jelajahi seluruh 24 paket wisata dari 4 kategori, layanan Rental Mobil + Driver, serta Paket Budaya &amp; Kuliner dan Paket Tour dengan cicilan 3x.
            </p>
          </div>
        </div>
      `;
      mountBannerSpacing(heroMount);
    }

    const categories = Object.entries(data.categoryPages).map(([slug, cfg]) => ({
      slug,
      title: cfg.title,
      products: cfg.products.map((p) => ({ ...p, categorySlug: slug, categoryTitle: cfg.title }))
    }));
    const allProducts = categories.flatMap((c) => c.products);

    const filterMount = document.getElementById("opsi-menu-filters");
    const gridMount = document.getElementById("opsi-menu-grid");
    const searchInput = document.getElementById("opsi-search-input");
    const sortSelect = document.getElementById("opsi-sort-select");
    const countEl = document.getElementById("opsi-result-count");
    let activeSlug = "all";

    const renderCatalog = () => {
      if (filterMount) {
        const tabs = [{ slug: "all", title: "Semua Paket (24)" }, ...categories];
        filterMount.innerHTML = tabs
          .map(
            (t) => `
              <button
                type="button"
                data-opsi-cat="${t.slug}"
                class="category-tab-pill cursor-pointer ${activeSlug === t.slug ? "is-active" : ""}"
              >
                ${t.title}
              </button>
            `
          )
          .join("");
        filterMount.querySelectorAll("[data-opsi-cat]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeSlug = btn.dataset.opsiCat || "all";
            renderCatalog();
          });
        });
      }

      if (!gridMount || !window.ABR.renderProductGrid) return;
      const q = (searchInput?.value || "").trim().toLowerCase();
      const sortBy = sortSelect?.value || "default";

      let items = allProducts.filter((item) => {
        if (activeSlug !== "all" && item.categorySlug !== activeSlug) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          (item.shortDesc || "").toLowerCase().includes(q)
        );
      });

      if (sortBy === "price-asc") {
        items = [...items].sort((a, b) => a.price - b.price);
      } else if (sortBy === "price-desc") {
        items = [...items].sort((a, b) => b.price - a.price);
      }

      if (countEl) {
        countEl.textContent = `Menampilkan ${items.length} dari ${allProducts.length} paket`;
      }

      if (items.length === 0) {
        gridMount.innerHTML = `
          <div class="category-empty-state">
            <p class="font-serif text-2xl text-brand-navy mb-2">Paket tidak ditemukan</p>
            <p class="text-sm text-slate-600 mb-4">Coba ubah kata kunci pencarian atau pilih kategori Semua Paket.</p>
            <button
              type="button"
              id="opsi-reset-filter"
              class="px-5 py-2.5 rounded-lg bg-brand-navy hover:bg-brand-orange text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        `;
        document.getElementById("opsi-reset-filter")?.addEventListener("click", () => {
          activeSlug = "all";
          if (searchInput) searchInput.value = "";
          renderCatalog();
        });
        return;
      }

      window.ABR.renderProductGrid(gridMount, items);

      // Selipkan video produk 20 detik langsung di dalam daftar isi Opsi Menu
      if (window.ABR.renderVideoShowcase) {
        const opsiVideoSlot = document.createElement("div");
        opsiVideoSlot.id = "opsi-inline-video";
        opsiVideoSlot.className = "vs-opsi-span-row";
        const afterFirstRow = gridMount.children[3] || null;
        gridMount.insertBefore(opsiVideoSlot, afterFirstRow);
        window.ABR.renderVideoShowcase(opsiVideoSlot, {
          variant: "wide",
          headingLabel: "VIDEO SHOWCASE PAKET PILIHAN • 20 DETIK"
        });
      }
    };

    if (searchInput) searchInput.addEventListener("input", renderCatalog);
    if (sortSelect) sortSelect.addEventListener("change", renderCatalog);
    renderCatalog();

    const fleetMount = document.getElementById("rental-fleet-grid");
    if (fleetMount && Array.isArray(data.rentalFleet)) {
      fleetMount.innerHTML = data.rentalFleet
        .map((fleet) => {
          const waHref = `https://wa.me/6287715903938?text=${encodeURIComponent(
            `Halo ABR Tour, saya ingin tanya ketersediaan sewa armada: ${fleet.name} (${fleet.price}).`
          )}`;
          return `
            <article class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-periwinkle/15 text-brand-periwinkle">
                    ${fleet.capacity}
                  </span>
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-orange/15 text-brand-orange">
                    ${fleet.badge}
                  </span>
                </div>
                <h3 class="font-serif text-xl text-brand-navy mb-2">${fleet.name}</h3>
                <p class="text-sm text-slate-600 leading-relaxed mb-4">${fleet.includes}</p>
              </div>
              <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <p class="font-bold text-brand-navy text-sm">${fleet.price}</p>
                <a
                  href="${waHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-brand-navy font-cta text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  Pesan Armada
                </a>
              </div>
            </article>
          `;
        })
        .join("");
    }
  };

  window.ABR.initContactPage = function initContactPage() {
    const data = window.ABR.LANDING_DATA;
    const homeHref = window.ABR.getHomeUrl();

    const heroMount = document.getElementById("contact-page-hero");
    if (heroMount && data && data.contactSection) {
      heroMount.innerHTML = `
        <div class="hero-banner relative overflow-hidden pt-48 sm:pt-52 pb-20 bg-brand-navy text-white">
          <img
            src="${data.contactSection.backdropImage}"
            alt="Hubungi ABR Tour & Travel Customer Service"
            class="hero-slide-img absolute inset-0 w-full h-full object-cover object-center"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-[#01091C]/70 via-[#01091C]/55 to-[#0B132B]/85"></div>
          <div class="hero-zoom-content relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <p class="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-3">
              <a href="${homeHref}" class="hover:underline">Beranda</a>
              <span class="mx-2 text-white/50">/</span>
              <span class="text-white">Contact Us &amp; Customer Service</span>
            </p>
            <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
              Hubungi Customer Service ABR Tour
            </h1>
            <p class="text-white/90 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
              Layanan Customer Service aktif setiap hari (08.00 – 21.00 WIB) untuk konsultasi jadwal Open Trip, Private Trip, reschedule, sewa mobil + driver, maupun konfirmasi pembayaran di WhatsApp 087715903938.
            </p>
          </div>
        </div>
      `;
      mountBannerSpacing(heroMount);
    }

    const panelMount = document.getElementById("contact-page-mount");
    if (panelMount && !document.getElementById("customer-service")) {
      const waCsHref = `https://wa.me/6287715903938?text=${encodeURIComponent(
        "Halo Customer Service ABR Tour, saya butuh bantuan terkait paket wisata."
      )}`;
      const csHub = document.createElement("div");
      csHub.id = "customer-service";
      csHub.className = "max-w-6xl mx-auto px-4 sm:px-6 mb-10";
      csHub.innerHTML = `
        <div class="text-center max-w-2xl mx-auto mb-8">
          <p class="text-xs font-bold uppercase tracking-widest text-brand-periwinkle mb-2">
            Layanan Pelanggan Resmi
          </p>
          <h2 class="font-serif text-3xl sm:text-4xl text-brand-navy mb-3">
            Customer Service ABR Tour &amp; Travel
          </h2>
          <p class="text-sm text-slate-600">
            Pilih kanal bantuan Customer Service di bawah ini untuk respon cepat jadwal trip, pembayaran cicilan 3x, reschedule, maupun custom private trip.
          </p>
        </div>

        <div id="cs-channels-grid">
          <article class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between gap-4">
            <div>
              <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50/60 text-emerald-800 border border-emerald-200 mb-3">
                Live Helpdesk Website
              </span>
              <h3 class="font-serif text-xl text-brand-navy mb-2">Live Chat Customer Service</h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                Tanyakan jadwal keberangkatan, sistem DP/cicilan 3x, atau reschedule langsung dari widget chat di bawah.
              </p>
            </div>
            <button
              type="button"
              id="focus-cs-chat-btn"
              class="w-full py-2.5 px-4 rounded-lg bg-brand-navy hover:bg-brand-orange text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
            >
              Mulai Chat Customer Service
            </button>
          </article>

          <article class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between gap-4">
            <div>
              <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-orange/15 text-brand-orange mb-3">
                Fast Response &bull; 08.00 &ndash; 21.00 WIB
              </span>
              <h3 class="font-serif text-xl text-brand-navy mb-2">WhatsApp Customer Service</h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                Terhubung langsung dengan admin CS resmi kami di <strong>087715903938</strong> untuk konfirmasi booking &amp; konsultasi paket.
              </p>
            </div>
            <a
              href="${waCsHref}"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full py-2.5 px-4 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-brand-navy font-cta text-xs font-bold uppercase tracking-wide text-center transition-colors"
            >
              Chat CS 087715903938
            </a>
          </article>

          <article class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between gap-4">
            <div>
              <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-periwinkle/15 text-brand-periwinkle mb-3">
                Kantor Solo &amp; Sukoharjo
              </span>
              <h3 class="font-serif text-xl text-brand-navy mb-2">Telepon &amp; Email CS Resmi</h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                Hubungi <strong>087715903938</strong> atau email <strong>AfdalAbiRaihan7@gmail.com</strong> untuk penawaran corporate &amp; rombongan.
              </p>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <a
                href="tel:+6287715903938"
                class="py-2.5 px-3 rounded-lg border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white font-cta text-xs font-bold uppercase tracking-wide text-center transition-colors"
              >
                Telepon CS
              </a>
              <a
                href="mailto:AfdalAbiRaihan7@gmail.com"
                class="py-2.5 px-3 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-xs font-bold uppercase tracking-wide text-center transition-colors"
              >
                Email CS
              </a>
            </div>
          </article>
        </div>
      `;
      panelMount.parentNode.insertBefore(csHub, panelMount);
    }

    if (panelMount && window.ABR.renderContactPanel) {
      window.ABR.renderContactPanel(panelMount, { withBackdrop: false });
    }

    document.getElementById("focus-cs-chat-btn")?.addEventListener("click", () => {
      const input = document.getElementById("cs-chat-input");
      if (input) {
        input.scrollIntoView({ behavior: "smooth", block: "center" });
        input.focus();
      }
    });

    const faqMount = document.getElementById("contact-faq-list");
    if (faqMount && data && Array.isArray(data.faqItems)) {
      faqMount.innerHTML = data.faqItems
        .map(
          (item, idx) => `
            <div class="faq-item bg-white rounded-xl border border-slate-200 overflow-hidden">
              <button
                type="button"
                class="faq-btn w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                aria-expanded="${idx === 0 ? "true" : "false"}"
                data-faq-idx="${idx}"
              >
                <span class="font-serif text-lg text-brand-navy">${item.question}</span>
                <span class="faq-icon text-brand-orange font-bold text-xl shrink-0">${idx === 0 ? "−" : "+"}</span>
              </button>
              <div class="faq-answer px-4 sm:px-5 pb-4 text-sm text-slate-600 leading-relaxed ${idx === 0 ? "" : "hidden"}">
                ${item.answer}
              </div>
            </div>
          `
        )
        .join("");

      faqMount.querySelectorAll(".faq-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const itemEl = btn.closest(".faq-item");
          const ans = itemEl?.querySelector(".faq-answer");
          const icon = btn.querySelector(".faq-icon");
          if (!ans) return;
          const isHidden = ans.classList.contains("hidden");
          ans.classList.toggle("hidden", !isHidden);
          btn.setAttribute("aria-expanded", String(isHidden));
          if (icon) icon.textContent = isHidden ? "−" : "+";
        });
      });
    }
  };

  window.ABR.initPaketTourPage = function initPaketTourPage() {
    const data = window.ABR.LANDING_DATA;
    if (!data || !data.categoryPages) return;

    const homeHref = window.ABR.getHomeUrl();
    const heroMount = document.getElementById("paket-tour-hero");
    if (heroMount) {
      heroMount.innerHTML = `
        <div class="hero-banner relative overflow-hidden pt-48 sm:pt-52 pb-20 bg-brand-navy text-white">
          <img
            src="${data.hero.bgPrimary}"
            alt="Paket Tour Open Trip & Private Trip ABR Tour"
            class="hero-slide-img absolute inset-0 w-full h-full object-cover object-center"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-[#01091C]/70 via-[#01091C]/55 to-[#0B132B]/85"></div>
          <div class="hero-zoom-content relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <p class="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-3">
              <a href="${homeHref}" class="hover:underline">Beranda</a>
              <span class="mx-2 text-white/50">/</span>
              <span class="text-white">Paket Tour</span>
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
              Paket Tour
            </h1>
            <p class="text-white/90 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
              Pilihan lengkap Paket Tour Open Trip &amp; Private Trip Nusantara: Bromo, Dieng, Ijen, Rinjani, Labuan Bajo, Bali, Lombok, Raja Ampat, hingga wisata sepeda alam.
            </p>
          </div>
        </div>
      `;
      mountBannerSpacing(heroMount);
    }

    const groups = [
      {
        slug: "open-trip",
        title: "Open Trip Pilihan",
        products: data.openTrips || []
      },
      {
        slug: "gunung-alam",
        title: "Gunung & Alam",
        products: (data.categoryPages["gunung-alam"] && data.categoryPages["gunung-alam"].products) || []
      },
      {
        slug: "tour-sepeda-alam",
        title: "Tour Sepeda Alam",
        products: (data.categoryPages["tour-sepeda-alam"] && data.categoryPages["tour-sepeda-alam"].products) || []
      },
      {
        slug: "budaya-kuliner",
        title: "Budaya & Kuliner",
        products: (data.categoryPages["budaya-kuliner"] && data.categoryPages["budaya-kuliner"].products) || []
      }
    ];

    const seen = new Set();
    const allTours = [];
    groups.forEach((g) => {
      g.products.forEach((p) => {
        const tagged = { ...p, groupSlug: g.slug };
        const key = p.title.trim().toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          allTours.push(tagged);
        }
      });
    });

    const filterMount = document.getElementById("paket-tour-filters");
    const gridMount = document.getElementById("paket-tour-grid");
    const searchInput = document.getElementById("paket-tour-search");
    const sortSelect = document.getElementById("paket-tour-sort");
    const countEl = document.getElementById("paket-tour-count");
    let activeGroup = "all";

    const renderTours = () => {
      if (filterMount) {
        const tabs = [{ slug: "all", title: `Semua Paket Tour (${allTours.length})` }, ...groups];
        filterMount.innerHTML = tabs
          .map(
            (t) => `
              <button
                type="button"
                data-tour-group="${t.slug}"
                class="category-tab-pill cursor-pointer ${activeGroup === t.slug ? "is-active" : ""}"
              >
                ${t.title}
              </button>
            `
          )
          .join("");
        filterMount.querySelectorAll("[data-tour-group]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeGroup = btn.dataset.tourGroup || "all";
            renderTours();
          });
        });
      }

      if (!gridMount || !window.ABR.renderProductGrid) return;
      const q = (searchInput?.value || "").trim().toLowerCase();
      const sortBy = sortSelect?.value || "default";

      let sourceList =
        activeGroup === "all"
          ? allTours
          : (groups.find((g) => g.slug === activeGroup)?.products || []);

      let items = sourceList.filter((item) => {
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          (item.shortDesc || "").toLowerCase().includes(q)
        );
      });

      if (sortBy === "price-asc") {
        items = [...items].sort((a, b) => a.price - b.price);
      } else if (sortBy === "price-desc") {
        items = [...items].sort((a, b) => b.price - a.price);
      }

      if (countEl) {
        countEl.textContent = `Menampilkan ${items.length} Paket Tour`;
      }

      if (items.length === 0) {
        gridMount.innerHTML = `
          <div class="category-empty-state">
            <p class="font-serif text-2xl text-brand-navy mb-2">Paket tour tidak ditemukan</p>
            <p class="text-sm text-slate-600 mb-4">Coba kata kunci lain atau tampilkan kembali seluruh Paket Tour.</p>
            <button
              type="button"
              id="paket-tour-reset"
              class="px-5 py-2.5 rounded-lg bg-brand-navy hover:bg-brand-orange text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
            >
              Tampilkan Semua Paket Tour
            </button>
          </div>
        `;
        document.getElementById("paket-tour-reset")?.addEventListener("click", () => {
          activeGroup = "all";
          if (searchInput) searchInput.value = "";
          renderTours();
        });
        return;
      }

      window.ABR.renderProductGrid(gridMount, items);
    };

    if (searchInput) searchInput.addEventListener("input", renderTours);
    if (sortSelect) sortSelect.addEventListener("change", renderTours);
    renderTours();
  };
})();
