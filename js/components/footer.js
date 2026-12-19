window.ABR = window.ABR || {};

window.ABR.initFooter = function initFooter() {
  const mount = document.getElementById("app-footer");
  const config = window.ABR.CONFIG;
  if (!mount || !config) return;

  const { utilityBar } = config;
  const homeUrl = window.ABR.getHomeUrl;
  const catUrl = window.ABR.getCategoryUrl;
  const waHref = `https://wa.me/6287715903938?text=${encodeURIComponent(
    "Halo ABR Tour, saya ingin bertanya tentang paket Open Trip."
  )}`;

  mount.innerHTML = `
    <div class="bg-brand-navy text-white border-t border-white/10">
      <div class="max-w-6xl mx-auto px-6 py-14 footer-grid">
        <div>
          <a href="${homeUrl()}" class="font-serif text-2xl tracking-wide text-white inline-block mb-3">
            ABR <span class="text-brand-orange">TOUR</span>
          </a>
          <p class="text-sm text-white/75 leading-relaxed mb-4">
            Biro perjalanan wisata berdiri sejak 2023 di Surakarta &amp; Sukoharjo, Jawa Tengah. Melayani Open Trip, Private Trip, Dokumentasi Wisata, hingga Rental Mobil + Driver.
          </p>
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/80">
            <span class="w-1.5 h-1.5 rounded-full bg-[#25D366]"></span>
            <span>Layanan Harian &bull; 08.00 &ndash; 21.00 WIB</span>
          </div>
        </div>

        <div>
          <h3 class="font-serif text-lg text-white mb-3">Paket Wisata</h3>
          <ul class="space-y-2 text-sm text-white/80">
            <li><a href="${homeUrl()}" class="hover:text-brand-orange transition-colors">Beranda</a></li>
            <li><a href="${window.ABR.getPaketTourUrl ? window.ABR.getPaketTourUrl() : catUrl("tour")}" class="hover:text-brand-orange transition-colors">Paket Tour</a></li>
            <li><a href="${catUrl("gunung-alam")}" class="hover:text-brand-orange transition-colors">Paket Gunung &amp; Alam</a></li>
            <li><a href="${catUrl("tour-sepeda-alam")}" class="hover:text-brand-orange transition-colors">Paket Tour Sepeda Alam</a></li>
            <li><a href="${catUrl("foto-dokumentasi")}" class="hover:text-brand-orange transition-colors">Paket Foto Dokumentasi</a></li>
            <li><a href="${catUrl("budaya-kuliner")}" class="hover:text-brand-orange transition-colors">Paket Budaya &amp; Kuliner</a></li>
          </ul>
        </div>

        <div>
          <h3 class="font-serif text-lg text-white mb-3">Navigasi Cepat</h3>
          <ul class="space-y-2 text-sm text-white/80">
            <li><a href="${window.ABR.getAboutUrl ? window.ABR.getAboutUrl() : homeUrl("#kenapa-abr")}" class="hover:text-brand-orange transition-colors">Tentang ABR Tour</a></li>
            <li><a href="${window.ABR.getBlogUrl ? window.ABR.getBlogUrl() : homeUrl("#paket-open-trip")}" class="hover:text-brand-orange transition-colors">Blog &amp; Panduan Wisata</a></li>
            <li><a href="${window.ABR.getOpsiMenuUrl ? window.ABR.getOpsiMenuUrl() : homeUrl("#kategori-layanan")}" class="hover:text-brand-orange transition-colors">Opsi Menu &amp; Katalog</a></li>
            <li><a href="${homeUrl("#paket-open-trip")}" class="hover:text-brand-orange transition-colors">Open Trip Pilihan</a></li>
            <li><a href="${homeUrl("#kenapa-abr")}" class="hover:text-brand-orange transition-colors">Kenapa Pilih Kami</a></li>
            <li><a href="${homeUrl("#tim-kami")}" class="hover:text-brand-orange transition-colors">Tim Kami</a></li>
            <li><a href="${window.ABR.getContactUrl ? window.ABR.getContactUrl() : homeUrl("#contact-us")}" class="hover:text-brand-orange transition-colors">Contact Us &amp; Customer Service</a></li>
            <li>
              <button
                type="button"
                id="footer-open-cart"
                class="text-brand-gold hover:text-brand-orange font-semibold transition-colors cursor-pointer"
              >
                Buka Keranjang Belanja &rarr;
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="font-serif text-lg text-white mb-3">Kontak &amp; Customer Service</h3>
          <ul class="space-y-2.5 text-sm text-white/80">
            <li>
              <span class="block text-xs text-white/50">Alamat Kantor</span>
              <span>${utilityBar.address}, Jawa Tengah</span>
            </li>
            <li>
              <span class="block text-xs text-white/50">WhatsApp Booking &amp; Customer Service</span>
              <a
                href="${waHref}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 font-semibold text-brand-gold hover:text-brand-orange transition-colors"
              >
                <span>087715903938</span>
              </a>
            </li>
            <li>
              <span class="block text-xs text-white/50">Telepon Kantor</span>
              <a href="tel:${utilityBar.phoneTel}" class="hover:text-brand-orange transition-colors">
                ${utilityBar.phoneDisplay}
              </a>
            </li>
            <li>
              <span class="block text-xs text-white/50">Email</span>
              <a href="mailto:${utilityBar.email}" class="hover:text-brand-orange transition-colors">
                ${utilityBar.email}
              </a>
            </li>
          </ul>

          <a
            href="${waHref}"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-brand-navy font-cta text-xs font-bold uppercase tracking-wide transition-colors"
          >
            Chat WhatsApp 087715903938
          </a>
        </div>
      </div>

      <div class="border-t border-white/10">
        <div class="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/65">
          <p>&copy; 2026 ABR Tour &amp; Travel. Berdiri sejak 2023 di Surakarta &amp; Sukoharjo.</p>
          <p>WhatsApp Resmi: <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="text-brand-gold hover:underline">087715903938</a></p>
        </div>
      </div>
    </div>

    <!-- Floating WhatsApp Button -->
    <a
      href="${waHref}"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp ABR Tour 087715903938"
      title="Chat WhatsApp 087715903938"
      class="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white shadow-xl inline-flex items-center justify-center transition-transform hover:scale-105"
    >
      <svg width="28" height="28" class="w-7 h-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.81 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.38-5.16-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.23.57.35.08.13.08.73-.16 1.41z"/>
      </svg>
    </a>
  `;

  const footerCartBtn = document.getElementById("footer-open-cart");
  if (footerCartBtn) {
    footerCartBtn.addEventListener("click", () => {
      if (window.ABR.openCartDrawer) window.ABR.openCartDrawer();
    });
  }
};
