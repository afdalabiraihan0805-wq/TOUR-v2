window.ABR = window.ABR || {};

window.ABR.initHeader = function initHeader() {
  const mount = document.getElementById("app-header");
  const config = window.ABR.CONFIG;
  if (!mount || !config) return;

  const { brand, utilityBar } = config;
  const navigation =
    typeof window.ABR_NAV_OVERRIDE === "function"
      ? window.ABR_NAV_OVERRIDE(config.navigation)
      : config.navigation;
  const currentPath = window.location.pathname.toLowerCase();
  const currentSlug = document.body.dataset.categorySlug || "";
  const currentPageKey = document.body.dataset.pageKey || "";

  const isActive = (item) => {
    if (currentSlug) {
      return item.key === currentSlug;
    }
    if (currentPageKey) {
      return item.key === currentPageKey;
    }
    return item.key === "home" && (currentPath === "/" || currentPath.endsWith("/index.html") || currentPath.endsWith("index.html"));
  };

  const desktopLinksHtml = navigation
    .map((item) => {
      const active = isActive(item);
      const hasChildren = Array.isArray(item.children) && item.children.length > 0;
      const linkClass = `py-2 text-[15px] whitespace-nowrap border-b-2 transition-colors inline-flex items-center gap-1 ${
        active
          ? "text-white font-medium border-brand-periwinkle"
          : "text-white/90 border-transparent hover:text-white hover:border-brand-periwinkle/80"
      }`;

      if (!hasChildren) {
        return `
          <li>
            <a href="${item.href}" class="${linkClass}">${item.label}</a>
          </li>
        `;
      }

      const subHtml = item.children
        .map(
          (sub) => `
            <a
              href="${sub.href}"
              ${sub.external ? 'target="_blank" rel="noopener noreferrer"' : ""}
              class="nav-dropdown-item"
            >
              ${sub.label}
            </a>
          `
        )
        .join("");

      return `
        <li class="nav-dropdown-parent relative">
          <a href="${item.href}" class="${linkClass}" aria-haspopup="true">
            <span>${item.label}</span>
            <span class="text-[11px] opacity-80" aria-hidden="true">&#9662;</span>
          </a>
          <div class="nav-dropdown-menu" role="menu">
            ${subHtml}
          </div>
        </li>
      `;
    })
    .join("");

  const mobileLinksHtml = navigation
    .map((item) => {
      const active = isActive(item);
      const subLinks = Array.isArray(item.children)
        ? `<ul class="pl-3 space-y-0.5 border-b border-white/10 pb-2">${item.children
            .map(
              (sub) => `
                <li>
                  <a
                    href="${sub.href}"
                    ${sub.external ? 'target="_blank" rel="noopener noreferrer"' : ""}
                    class="block py-2 text-[13px] text-white/80 hover:text-brand-gold transition-colors"
                  >
                    &rsaquo; ${sub.label}
                  </a>
                </li>
              `
            )
            .join("")}</ul>`
        : "";

      return `
        <li>
          <a
            href="${item.href}"
            class="block py-2.5 text-[15px] border-b border-white/10 transition-colors ${
              active ? "text-brand-gold font-semibold" : "text-white/90 hover:text-brand-orange"
            }"
          >
            ${item.label}
          </a>
          ${subLinks}
        </li>
      `;
    })
    .join("");

  mount.innerHTML = `
    <nav id="main-navbar" class="py-4 transition-all duration-300" aria-label="Navigasi utama">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <a href="${brand.href}" class="brand-logo-link font-serif text-2xl tracking-wide text-white whitespace-nowrap">
          <span class="brand-logo-frame">
            <img
              src="${brand.logoSrc}"
              alt="${brand.logoAlt || "Logo ABR Tour"}"
              width="40"
              height="40"
              class="brand-logo-img"
            />
          </span>
          <span class="brand-logo-text">${brand.prefix} <span class="text-brand-orange">${brand.accent}</span></span>
        </a>

        <ul class="hidden lg:flex items-center gap-6">
          ${desktopLinksHtml}
        </ul>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            id="open-cart-btn"
            aria-label="Buka keranjang belanja"
            class="relative inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-brand-orange border border-white/20 text-white transition-colors cursor-pointer"
          >
            <svg width="20" height="20" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-8 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
            </svg>
            <span
              id="cart-badge"
              class="hidden absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-red-600 text-white text-[11px] font-bold flex items-center justify-center shadow"
            >
              0
            </span>
          </button>

          <button
            type="button"
            id="mobile-menu-btn"
            aria-label="Buka menu navigasi"
            aria-expanded="false"
            aria-controls="mobile-nav-drawer"
            class="lg:hidden inline-flex flex-col justify-center items-center w-10 h-10 rounded-lg border border-white/25 bg-black/15 text-white gap-1.5 cursor-pointer"
          >
            <span class="w-5 h-0.5 bg-white rounded"></span>
            <span class="w-5 h-0.5 bg-white rounded"></span>
            <span class="w-5 h-0.5 bg-white rounded"></span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        aria-hidden="true"
        class="hidden lg:hidden bg-brand-navy/95 border-t border-white/15 px-6 pb-4 pt-1"
      >
        <ul class="space-y-0.5">${mobileLinksHtml}</ul>
        <div class="pt-3 mt-3 border-t border-white/10 text-xs text-white/75 space-y-1.5">
          <p>${utilityBar.address}</p>
          <p>Tel: <a href="tel:${utilityBar.phoneTel}" class="text-brand-gold font-medium">${utilityBar.phoneDisplay}</a></p>
          <a
            href="https://wa.me/6287715903938?text=Halo%20ABR%20Tour%2C%20saya%20mau%20tanya%20paket%20wisata."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-block mt-2 px-4 py-2 rounded-lg bg-brand-orange text-white font-semibold uppercase tracking-wide"
          >
            Chat WhatsApp
          </a>
        </div>
      </div>
    </nav>
  `;

  const topShell = document.getElementById("app-top-shell");
  const utilityBarEl = document.getElementById("utility-bar");
  const navbar = document.getElementById("main-navbar");

  const syncStickyHeader = () => {
    const isScrolled = window.scrollY > 40;
    if (topShell) {
      topShell.classList.toggle("bg-brand-navy/95", isScrolled);
      topShell.classList.toggle("backdrop-blur-md", isScrolled);
      topShell.classList.toggle("shadow-lg", isScrolled);
    }
    if (utilityBarEl) {
      utilityBarEl.classList.toggle("max-h-0", isScrolled);
      utilityBarEl.classList.toggle("opacity-0", isScrolled);
    }
    if (navbar) {
      navbar.classList.toggle("py-3", isScrolled);
      navbar.classList.toggle("py-4", !isScrolled);
    }
  };

  window.addEventListener("scroll", syncStickyHeader, { passive: true });
  syncStickyHeader();

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const isHidden = mobileDrawer.classList.contains("hidden");
      mobileDrawer.classList.toggle("hidden", !isHidden);
      mobileBtn.setAttribute("aria-expanded", String(isHidden));
      mobileDrawer.setAttribute("aria-hidden", String(!isHidden));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.add("hidden");
        mobileBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  const cartBtn = document.getElementById("open-cart-btn");
  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      if (window.ABR && typeof window.ABR.openCartDrawer === "function") {
        window.ABR.openCartDrawer();
      }
    });
  }
};
