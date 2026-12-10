window.ABR = window.ABR || {};

window.ABR.initAnnouncementBar = function initAnnouncementBar() {
  const mount = document.getElementById("app-announcement");
  const config = window.ABR.CONFIG;
  if (!mount || !config) return;

  const { promoBanner, utilityBar } = config;
  const isDismissed = sessionStorage.getItem(promoBanner.storageKey) === "1";

  const ICONS = {
    pin: `<svg width="16" height="16" class="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`,
    phone: `<svg width="16" height="16" class="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`,
    mail: `<svg width="16" height="16" class="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
    tiktok: `<svg width="16" height="16" class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.21 8.21 0 0 0 4.76 1.52V6.89a4.82 4.82 0 0 1-1-.2z"/></svg>`,
    instagram: `<svg width="16" height="16" class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>`,
    youtube: `<svg width="16" height="16" class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81zM10 15V9l5.2 3L10 15z"/></svg>`,
    whatsapp: `<svg width="16" height="16" class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.81 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.38-5.16-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.23.57.35.08.13.08.73-.16 1.41z"/></svg>`
  };

  const socialsHtml = utilityBar.socials
    .map((social) => {
      const targetAttr = social.external ? 'target="_blank" rel="noopener noreferrer"' : "";
      return `
        <a
          href="${social.href}"
          ${targetAttr}
          aria-label="${social.name} ABR Tour"
          title="${social.name}"
          class="text-white/90 hover:text-brand-orange transition-colors"
        >
          ${ICONS[social.icon]}
        </a>
      `;
    })
    .join("");

  mount.innerHTML = `
    <div id="announcement-bars-wrapper" class="transition-all duration-300 overflow-hidden">
      <!-- Tier 1: Closeable Promo Announcement Bar -->
      <div
        id="promo-bar"
        class="${isDismissed ? "hidden" : ""} bg-brand-orange text-white text-xs sm:text-sm"
        role="region"
        aria-label="Pengumuman Promo"
      >
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
          <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2 flex-1 min-w-0">
            <span class="px-2 py-0.5 rounded bg-brand-navy text-brand-gold font-bold text-[11px] tracking-wide uppercase shrink-0">
              ${promoBanner.badge}
            </span>
            <span class="font-medium text-white text-center sm:text-left leading-snug">
              ${promoBanner.text}
            </span>
            <a
              href="${promoBanner.ctaHref}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 font-bold underline underline-offset-2 text-brand-navy hover:text-white transition-colors shrink-0"
            >
              ${promoBanner.ctaLabel} &rarr;
            </a>
          </div>
          <button
            type="button"
            id="promo-close-btn"
            aria-label="Tutup banner promo"
            class="w-6 h-6 rounded-full inline-flex items-center justify-center bg-black/15 hover:bg-black/30 text-white text-base leading-none shrink-0 transition-colors cursor-pointer"
          >
            &times;
          </button>
        </div>
      </div>

      <!-- Tier 2: Top Utility Contact & Social Bar -->
      <div
        id="utility-bar"
        class="hidden md:block bg-brand-slateBar/75 backdrop-blur-sm border-b border-white/10 text-white text-[13px]"
      >
        <div class="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between gap-4">
          <ul class="flex items-center divide-x divide-white/25">
            <li class="pr-3 inline-flex items-center gap-1.5 text-white/90">
              ${ICONS.pin}
              <span>${utilityBar.address}</span>
            </li>
            <li class="px-3">
              <a
                href="tel:${utilityBar.phoneTel}"
                class="inline-flex items-center gap-1.5 text-white/90 hover:text-brand-gold transition-colors"
              >
                ${ICONS.phone}
                <span>${utilityBar.phoneDisplay}</span>
              </a>
            </li>
            <li class="pl-3">
              <a
                href="mailto:${utilityBar.email}"
                class="inline-flex items-center gap-1.5 text-white/90 hover:text-brand-gold transition-colors"
              >
                ${ICONS.mail}
                <span>${utilityBar.email}</span>
              </a>
            </li>
          </ul>

          <div class="flex items-center gap-3.5" aria-label="Media sosial ABR Tour">
            ${socialsHtml}
          </div>
        </div>
      </div>
    </div>
  `;

  const promoBar = document.getElementById("promo-bar");
  const closeBtn = document.getElementById("promo-close-btn");
  if (promoBar && closeBtn) {
    closeBtn.addEventListener("click", () => {
      promoBar.classList.add("hidden");
      sessionStorage.setItem(promoBanner.storageKey, "1");
    });
  }
};
