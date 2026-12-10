window.ABR = window.ABR || {};

window.ABR.initLandingSections = function initLandingSections() {
  const data = window.ABR.LANDING_DATA;
  if (!data) return;

  // 1. BAGIAN LAYANAN — CATEGORY SHOWCASE (QUICK DISCOVER -> PINDAH KE /paket/...)
  const featuresMount = document.getElementById("features-grid");
  if (featuresMount) {
    featuresMount.innerHTML = data.features
      .map((cat) => {
        const targetUrl = window.ABR.getCategoryUrl(cat.slug);
        return `
          <a
            href="${targetUrl}"
            class="category-showcase-card group flex flex-col text-center p-4 rounded-2xl border border-slate-100 bg-white hover:border-brand-orange/40 hover:shadow-md transition-all"
          >
            <div class="relative aspect-[3/2] overflow-hidden rounded-xl mb-4 bg-slate-100">
              <img
                src="${cat.image}"
                alt="${cat.alt}"
                loading="lazy"
                class="category-showcase-img w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span class="category-showcase-pill">
                ${cat.packageCount || "6 Paket"} &bull; ${cat.startingPrice || ""}
              </span>
            </div>
            <span class="inline-block self-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide mb-2 bg-brand-periwinkle/15 text-brand-periwinkle">
              ${cat.tag}
            </span>
            <h3 class="font-serif text-lg text-brand-navy mb-2">${cat.title}</h3>
            <p class="text-[14.5px] font-light text-brand-ink leading-relaxed mb-4 flex-1">${cat.description}</p>
            <span class="category-showcase-cta inline-block w-full py-2.5 px-3 rounded-lg bg-brand-navy group-hover:bg-brand-orange text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors">
              LIHAT PAKET PRODUK
            </span>
          </a>
        `;
      })
      .join("");
  }

  // 2. BAGIAN OPEN TRIP UTAMA (6 PRODUK)
  const tripMount = document.getElementById("open-trip-grid");
  if (tripMount && window.ABR.renderProductGrid) {
    window.ABR.renderProductGrid(tripMount, data.openTrips);
  }

  // 3. KENAPA PILIH ABR TOUR
  const whyMount = document.getElementById("why-choose-grid");
  if (whyMount) {
    whyMount.innerHTML = data.whyChooseUs
      .map(
        (item) => `
          <article class="why-choose-card bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-brand-orange/60 transition-all">
            <div class="flex items-center justify-between mb-3">
              <span class="inline-block font-serif text-3xl text-brand-gold">${item.number}</span>
              <span class="text-[11px] font-cta uppercase tracking-wider text-white/50">ABR Standard</span>
            </div>
            <h3 class="font-serif text-xl text-white mb-2">${item.title}</h3>
            <p class="text-sm text-white/80 leading-relaxed">${item.description}</p>
          </article>
        `
      )
      .join("");

    if (!document.getElementById("why-choose-cta")) {
      const waConsultHref = `https://wa.me/6287715903938?text=${encodeURIComponent(
        "Halo ABR Tour, saya ingin konsultasi paket Open Trip / Private Trip."
      )}`;
      const ctaBar = document.createElement("div");
      ctaBar.id = "why-choose-cta";
      ctaBar.className =
        "why-cta-bar mt-8 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4";
      ctaBar.innerHTML = `
        <div class="text-center sm:text-left">
          <p class="font-serif text-xl text-white mb-1">Siap Berangkat Bersama ABR Tour?</p>
          <p class="text-sm text-white/75">Tersedia Open Trip &amp; Private Trip fleksibel dengan opsi cicilan 3x dan dokumentasi lengkap.</p>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href="#paket-open-trip"
            class="px-5 py-2.5 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors"
          >
            Lihat Open Trip
          </a>
          <a
            href="${waConsultHref}"
            target="_blank"
            rel="noopener noreferrer"
            class="px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-brand-navy font-cta text-xs font-bold uppercase tracking-wide transition-colors"
          >
            Konsultasi WhatsApp
          </a>
        </div>
      `;
      whyMount.parentNode.appendChild(ctaBar);
    }
  }

  // 5. TIM KAMI (SECTION 6A)
  const teamMount = document.getElementById("team-grid");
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

  // 6. CONTACT US & FORM KONSULTASI WHATSAPP (SECTION 6B)
  const contactMount = document.getElementById("contact-mount");
  if (contactMount && window.ABR.renderContactPanel) {
    window.ABR.renderContactPanel(contactMount, { withBackdrop: true });
  }
};

window.ABR.renderContactPanel = function renderContactPanel(contactMount, options = {}) {
  const data = window.ABR.LANDING_DATA;
  const config = window.ABR.CONFIG;
  if (!contactMount || !data || !data.contactSection || !config) return;

  const { withBackdrop = true } = options;
  const { utilityBar } = config;
  const contact = data.contactSection;
  const serviceOptions = contact.services
    .map((srv) => `<option value="${srv}">${srv}</option>`)
    .join("");
  const waDirectHref = `https://wa.me/6287715903938?text=${encodeURIComponent(
    "Halo ABR Tour, saya ingin konsultasi mengenai paket wisata."
  )}`;

  const headingHtml = withBackdrop
    ? `
      <div class="text-center max-w-2xl mx-auto mb-10">
        <p class="text-xs font-bold uppercase tracking-widest text-brand-gold mb-2">
          Konsultasi &amp; Booking Cepat
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl text-white mb-4">
          Contact Us
        </h2>
        <span class="block w-16 h-1 bg-brand-orange rounded mx-auto mb-4"></span>
        <p class="text-white/85 font-light text-base">
          Hubungi kami untuk membantu merencanakan perjalanan wisata yang nyaman dan menyenangkan. Untuk informasi paket, pemesanan, atau sewa armada, silakan isi form atau hubungi kontak resmi di bawah.
        </p>
      </div>
    `
    : "";

  const backdropHtml = withBackdrop
    ? `
      <img
        src="${contact.backdropImage}"
        alt="Latar pemandangan alam Nusantara untuk kontak ABR Tour"
        loading="lazy"
        class="contact-backdrop"
      />
      <div class="contact-scrim"></div>
    `
    : "";

  contactMount.innerHTML = `
    ${backdropHtml}
    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
      ${headingHtml}

      <div class="contact-card bg-white text-brand-ink rounded-2xl ${withBackdrop ? "shadow-2xl" : "shadow-sm border border-slate-200"} overflow-hidden">
          <div class="contact-panel-grid">
            <div class="p-6 sm:p-7 bg-slate-50 border-b border-slate-200 flex flex-col justify-between gap-6">
              <div>
                <h3 class="font-serif text-2xl text-brand-navy mb-2">Kantor &amp; Kontak Resmi</h3>
                <p class="text-sm text-slate-600 mb-6">
                  Melayani konsultasi Open Trip, Private Trip, Foto Dokumentasi, dan Rental Mobil + Driver setiap hari.
                </p>

                <ul class="space-y-4 text-sm">
                  <li>
                    <span class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Alamat Kantor</span>
                    <span class="font-medium text-brand-navy">${utilityBar.address}, Jawa Tengah</span>
                  </li>
                  <li>
                    <span class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">WhatsApp Booking &amp; Konsultasi</span>
                    <a
                      href="${waDirectHref}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="font-bold text-emerald-600 hover:underline"
                    >
                      087715903938
                    </a>
                  </li>
                  <li>
                    <span class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Telepon Kantor</span>
                    <a href="tel:${utilityBar.phoneTel}" class="font-medium text-brand-navy hover:text-brand-orange">
                      ${utilityBar.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <span class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Email Resmi</span>
                    <a href="mailto:${utilityBar.email}" class="font-medium text-brand-navy hover:text-brand-orange">
                      ${utilityBar.email}
                    </a>
                  </li>
                  <li>
                    <span class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Jam Operasional</span>
                    <span class="font-medium text-brand-navy">${contact.hours}</span>
                  </li>
                </ul>
              </div>

              <div class="flex flex-wrap gap-3">
                <a
                  href="${contact.mapsUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-4 py-2.5 rounded-lg border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  Lihat di Google Maps
                </a>
                <a
                  href="${waDirectHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-brand-navy font-cta text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  Chat Langsung
                </a>
              </div>
            </div>

            <form id="contact-quick-form" class="p-6 sm:p-7 flex flex-col gap-4" novalidate>
              <div>
                <h3 class="font-serif text-2xl text-brand-navy mb-1">Kirim Rencana Trip</h3>
                <p class="text-sm text-slate-600">Pesan Anda otomatis disusun dan dikirim langsung ke WhatsApp admin ABR Tour.</p>
              </div>

              <div class="contact-form-grid">
                <div>
                  <label for="contact-name" class="contact-label">Nama Lengkap *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Contoh: Budi Santoso"
                    class="contact-input"
                  />
                </div>
                <div>
                  <label for="contact-phone" class="contact-label">Nomor WhatsApp</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="Contoh: 0812xxxxxxxx"
                    class="contact-input"
                  />
                </div>
              </div>

              <div class="contact-form-grid">
                <div>
                  <label for="contact-service" class="contact-label">Jenis Layanan / Paket</label>
                  <select id="contact-service" name="service" class="contact-input">
                    ${serviceOptions}
                  </select>
                </div>
                <div>
                  <label for="contact-pax" class="contact-label">Jumlah Peserta</label>
                  <input
                    id="contact-pax"
                    name="pax"
                    type="number"
                    min="1"
                    value="2"
                    class="contact-input"
                  />
                </div>
              </div>

              <div>
                <label for="contact-date" class="contact-label">Perkiraan Tanggal Berangkat</label>
                <input id="contact-date" name="date" type="date" class="contact-input" />
              </div>

              <div>
                <label for="contact-notes" class="contact-label">Catatan / Destinasi yang Diinginkan</label>
                <textarea
                  id="contact-notes"
                  name="notes"
                  rows="3"
                  placeholder="Contoh: Saya ingin tanya jadwal Bromo / custom private trip untuk rombongan kantor."
                  class="contact-input"
                ></textarea>
              </div>

              <p id="contact-form-feedback" class="text-xs font-medium hidden" role="status" aria-live="polite"></p>

              <button
                type="submit"
                class="w-full py-3.5 px-6 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-sm font-bold uppercase tracking-wide shadow transition-colors cursor-pointer"
              >
                Kirim Konsultasi via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    `;

    const quickForm = document.getElementById("contact-quick-form");
    const feedback = document.getElementById("contact-form-feedback");
    if (quickForm) {
      quickForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = (document.getElementById("contact-name")?.value || "").trim();
        const phone = (document.getElementById("contact-phone")?.value || "").trim();
        const service = (document.getElementById("contact-service")?.value || "").trim();
        const pax = (document.getElementById("contact-pax")?.value || "1").trim();
        const date = (document.getElementById("contact-date")?.value || "").trim();
        const notes = (document.getElementById("contact-notes")?.value || "").trim();

        if (!name) {
          if (feedback) {
            feedback.textContent = "Mohon isi Nama Lengkap Anda terlebih dahulu.";
            feedback.className = "text-xs font-medium text-red-600";
          }
          document.getElementById("contact-name")?.focus();
          return;
        }

        const lines = [
          "Halo ABR Tour & Travel, saya ingin konsultasi trip:",
          `- Nama: ${name}`,
          phone ? `- No. WA: ${phone}` : null,
          `- Layanan/Paket: ${service}`,
          `- Jumlah Peserta: ${pax} orang`,
          date ? `- Perkiraan Tanggal: ${date}` : null,
          notes ? `- Catatan: ${notes}` : null
        ].filter(Boolean);

        const waUrl = `https://wa.me/6287715903938?text=${encodeURIComponent(lines.join("\n"))}`;
        if (feedback) {
          feedback.textContent = "Membuka WhatsApp resmi ABR Tour (087715903938)...";
          feedback.className = "text-xs font-medium text-emerald-600";
        }
        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    }
  };
