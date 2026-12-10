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
      return `
        <li>
          <a
            href="${item.href}"
            class="py-2 text-[15px] whitespace-nowrap border-b-2 transition-colors ${
              active
                ? "text-white font-medium border-brand-periwinkle"
                : "text-white/90 border-transparent hover:text-white hover:border-brand-periwinkle/80"
            }"
          >
            ${item.label}
          </a>
        </li>
      `;
    })
    .join("");

  const mobileLinksHtml = navigation
    .map((item) => {
      const active = isActive(item);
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
        </li>
      `;
    })
    .join("");

  mount.innerHTML = `
    <nav id="main-navbar" class="py-4 transition-all duration-300" aria-label="Navigasi utama">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <a href="${brand.href}" class="font-serif text-2xl tracking-wide text-white whitespace-nowrap">
          ${brand.prefix} <span class="text-brand-orange">${brand.accent}</span>
        </a>

        <ul class="hidden lg:flex items-center gap-6">
          ${desktopLinksHtml}
        </ul>

        <div class="flex items-center gap-2.5">
          <!-- Cart Icon + Red Badge -->
          <button
            type="button"
            id="cart-toggle-btn"
            aria-label="Buka keranjang belanja"
            aria-controls="cart-drawer"
            aria-expanded="false"
            class="relative w-10 h-10 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 inline-flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <svg width="20" height="20" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span
              id="cart-badge"
              class="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-red-600 text-white text-[11px] font-bold leading-none inline-flex items-center justify-center shadow"
            >
              0
            </span>
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-label="Buka menu navigasi"
            aria-expanded="false"
            aria-controls="mobile-nav-drawer"
            class="lg:hidden w-10 h-10 rounded-lg border border-white/30 inline-flex flex-col items-center justify-center gap-1.5 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span class="w-5 h-0.5 bg-white rounded-full"></span>
            <span class="w-5 h-0.5 bg-white rounded-full"></span>
            <span class="w-5 h-0.5 bg-white rounded-full"></span>
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      <div
        id="mobile-nav-drawer"
        class="hidden lg:hidden mt-3 bg-brand-navy/95 backdrop-blur-md border-t border-white/10 shadow-xl"
        aria-hidden="true"
      >
        <div class="max-w-6xl mx-auto px-6 py-4">
          <ul class="space-y-0.5">
            ${mobileLinksHtml}
          </ul>
          <div class="mt-4 pt-3 flex flex-wrap items-center gap-3 text-xs text-white/80">
            <a
              href="tel:${utilityBar.phoneTel}"
              class="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium"
            >
              Telp: ${utilityBar.phoneDisplay}
            </a>
            <a
              href="https://wa.me/6287715903938?text=Halo%20ABR%20Tour%2C%20saya%20mau%20tanya%20paket%20wisata."
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-2 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold"
            >
              Chat WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  `;

  // Sticky Scroll Behavior
  const topShell = document.getElementById("app-top-shell");
  const announcementWrapper = document.getElementById("announcement-bars-wrapper");
  const mainNavbar = document.getElementById("main-navbar");

  const updateScrollState = () => {
    const scrolled = window.scrollY > 40;
    if (mainNavbar) {
      mainNavbar.classList.toggle("bg-brand-navy/95", scrolled);
      mainNavbar.classList.toggle("backdrop-blur-md", scrolled);
      mainNavbar.classList.toggle("shadow-lg", scrolled);
      mainNavbar.classList.toggle("py-3", scrolled);
      mainNavbar.classList.toggle("py-4", !scrolled);
    }
    if (announcementWrapper) {
      announcementWrapper.classList.toggle("max-h-0", scrolled);
      announcementWrapper.classList.toggle("opacity-0", scrolled);
      announcementWrapper.classList.toggle("pointer-events-none", scrolled);
      announcementWrapper.classList.toggle("max-h-64", !scrolled);
      announcementWrapper.classList.toggle("opacity-100", !scrolled);
    }
    if (topShell) {
      topShell.dataset.sticky = scrolled ? "true" : "false";
    }
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // Mobile Menu Drawer Toggle
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-nav-drawer");

  if (toggleBtn && drawer) {
    const setDrawerState = (open) => {
      drawer.classList.toggle("hidden", !open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
    };

    toggleBtn.addEventListener("click", () => {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setDrawerState(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerState(false));
    });
  }
};
