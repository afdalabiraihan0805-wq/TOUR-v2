window.ABR = window.ABR || {};

window.ABR.initLandingSections = function initLandingSections() {
  const data = window.ABR.LANDING_DATA;
  if (!data) return;

  // 1. CATEGORY SHOWCASE (QUICK DISCOVER -> PINDAH KE /paket/...)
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

  // 1B. VIDEO PRODUK 3 DESTINASI (DI ANTARA SECTION DESTINASI DI TENGAH HOME)
  const homeVideoMount = document.getElementById("home-video-showcase");
  if (homeVideoMount && window.ABR.renderVideoShowcase) {
    homeVideoMount.innerHTML = `<div class="max-w-6xl mx-auto px-4 sm:px-6"><div id="home-video-inner"></div></div>`;
    const inner = document.getElementById("home-video-inner");
    if (inner) {
      window.ABR.renderVideoShowcase(inner, {
        variant: "wide",
        headingLabel: "VIDEO PRODUK DESTINASI • 20 DETIK"
      });
    }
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

  // 4. TIM KAMI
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

  // 5. CONTACT US + CUSTOMER SERVICE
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
  const quickTopics = contact.csQuickTopics || [];
  const waDirectHref = `https://wa.me/6287715903938?text=${encodeURIComponent(
    "Halo Customer Service ABR Tour, saya ingin berkonsultasi mengenai paket wisata."
  )}`;

  const headingHtml = withBackdrop
    ? `
      <div class="text-center max-w-2xl mx-auto mb-10">
        <p class="text-xs font-bold uppercase tracking-widest text-brand-gold mb-2">
          Konsultasi &amp; Customer Service
        </p>
        <h2 class="font-serif text-3xl sm:text-5xl text-white mb-4">
          Contact Us &amp; Customer Service
        </h2>
        <span class="block w-16 h-1 bg-brand-orange rounded mx-auto mb-4"></span>
        <p class="text-white/85 font-light text-base">
          Hubungi Customer Service kami untuk bantuan jadwal Open Trip, pembayaran/cicilan 3x, reschedule, Private Trip, atau sewa armada.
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
              <p class="text-sm text-slate-600 mb-5">
                Customer Service aktif setiap hari melayani Open Trip, Private Trip, Foto Dokumentasi, dan Rental Mobil + Driver.
              </p>

              <ul class="space-y-4 text-sm mb-6">
                <li>
                  <span class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Alamat Kantor</span>
                  <span class="font-medium text-brand-navy">${utilityBar.address}, Jawa Tengah</span>
                </li>
                <li>
                  <span class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">WhatsApp Customer Service &amp; Booking</span>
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
                  <span class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Jam Operasional CS</span>
                  <span class="font-medium text-brand-navy">${contact.hours}</span>
                </li>
              </ul>

              <!-- Live Customer Service Widget -->
              <div ${withBackdrop ? 'id="customer-service"' : 'id="cs-widget-box"'} class="cs-box mb-5">
                <div class="cs-header">
                  <div class="flex items-center gap-2">
                    <span class="cs-status-dot"></span>
                    <div>
                      <p class="text-xs font-bold leading-none">Customer Service ABR Tour</p>
                      <p class="text-[11px] text-white/75 mt-1">Online &bull; Respon cepat &plusmn; 5 menit</p>
                    </div>
                  </div>
                  <a
                    id="cs-direct-wa-link"
                    href="${waDirectHref}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-2.5 py-1 rounded bg-[#25D366] text-brand-navy text-[11px] font-bold uppercase tracking-wide"
                  >
                    WA CS
                  </a>
                </div>

                <div id="cs-messages" class="cs-messages" aria-live="polite">
                  <div class="cs-msg cs-msg--bot">
                    Halo! Selamat datang di <strong>Customer Service ABR Tour</strong>. Pilih topik bantuan di bawah atau ketik pertanyaan Anda.
                  </div>
                </div>

                <div class="p-3 bg-white border-t border-slate-200 space-y-2.5">
                  <div class="flex flex-wrap gap-1.5">
                    ${quickTopics
                      .map(
                        (topic, idx) => `
                          <button
                            type="button"
                            data-cs-topic="${idx}"
                            class="cs-quick-btn"
                          >
                            ${topic.label}
                          </button>
                        `
                      )
                      .join("")}
                  </div>

                  <form id="cs-chat-form" class="flex gap-2">
                    <input
                      id="cs-chat-input"
                      type="text"
                      placeholder="Tanya Customer Service..."
                      aria-label="Tanya Customer Service"
                      class="contact-input"
                    />
                    <button
                      type="submit"
                      class="px-4 py-2 rounded-lg bg-brand-navy hover:bg-brand-orange text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer shrink-0"
                    >
                      Kirim
                    </button>
                  </form>
                </div>
              </div>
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
                Chat CS WhatsApp
              </a>
            </div>
          </div>

          <form id="contact-quick-form" class="p-6 sm:p-7 flex flex-col gap-4" novalidate>
            <div>
              <h3 class="font-serif text-2xl text-brand-navy mb-1">Form Bantuan &amp; Rencana Trip</h3>
              <p class="text-sm text-slate-600">Butuh bantuan Customer Service atau custom itinerary? Isi form berikut untuk terhubung langsung ke WhatsApp resmi 087715903938.</p>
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
                <label for="contact-service" class="contact-label">Topik / Jenis Layanan</label>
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
              <label for="contact-notes" class="contact-label">Pesan / Pertanyaan untuk Customer Service</label>
              <textarea
                id="contact-notes"
                name="notes"
                rows="3"
                placeholder="Contoh: Saya ingin tanya jadwal Bromo / reschedule / custom private trip untuk rombongan kantor."
                class="contact-input"
              ></textarea>
            </div>

            <p id="contact-form-feedback" class="text-xs font-medium hidden" role="status" aria-live="polite"></p>

            <button
              type="submit"
              class="w-full py-3.5 px-6 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-sm font-bold uppercase tracking-wide shadow transition-colors cursor-pointer"
            >
              Hubungi Customer Service via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  `;

  // Bind Live Customer Service Chat Widget
  const csMessagesEl = document.getElementById("cs-messages");
  const csForm = document.getElementById("cs-chat-form");
  const csInput = document.getElementById("cs-chat-input");
  const csDirectWa = document.getElementById("cs-direct-wa-link");

  const getCsAutoReply = (text) => {
    const q = text.toLowerCase();
    if (q.includes("cicil") || q.includes("dp") || q.includes("bayar") || q.includes("harga")) {
      return quickTopics[1]?.reply || "Pembayaran bisa menggunakan DP awal dan cicilan 3x sebelum H-7 melalui CS WhatsApp 087715903938.";
    }
    if (q.includes("reschedule") || q.includes("ubah") || q.includes("batal") || q.includes("cancel") || q.includes("komplain")) {
      return quickTopics[2]?.reply || "Tim Customer Service kami membantu reschedule jadwal minimal H-7 sebelum keberangkatan.";
    }
    if (q.includes("mobil") || q.includes("sewa") || q.includes("armada") || q.includes("private") || q.includes("jemput")) {
      return quickTopics[3]?.reply || "Kami melayani Private Trip custom & sewa Avanza/Innova/Hiace + driver dari Solo, Jogja, Surabaya & Malang.";
    }
    if (q.includes("jadwal") || q.includes("open trip") || q.includes("bromo") || q.includes("dieng") || q.includes("bali") || q.includes("lombok") || q.includes("bajo") || q.includes("raja")) {
      return quickTopics[0]?.reply || "Open Trip Bromo & Dieng rutin setiap akhir pekan; Bali, Lombok, Labuan Bajo & Raja Ampat tersedia jadwal mingguan/bulanan.";
    }
    return "Terima kasih telah menghubungi Customer Service ABR Tour! Pesan Anda siap dibantu oleh admin resmi kami di WhatsApp 087715903938 (klik tombol WA CS di atas).";
  };

  const appendCsExchange = (userText, botReply) => {
    if (!csMessagesEl) return;
    const uDiv = document.createElement("div");
    uDiv.className = "cs-msg cs-msg--user";
    uDiv.textContent = userText;
    csMessagesEl.appendChild(uDiv);

    const bDiv = document.createElement("div");
    bDiv.className = "cs-msg cs-msg--bot";
    bDiv.textContent = botReply;
    csMessagesEl.appendChild(bDiv);

    csMessagesEl.scrollTop = csMessagesEl.scrollHeight;

    if (csDirectWa) {
      csDirectWa.href = `https://wa.me/6287715903938?text=${encodeURIComponent(
        `Halo CS ABR Tour, saya ingin melanjutkan konsultasi: "${userText}"`
      )}`;
    }
  };

  contactMount.querySelectorAll("[data-cs-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = quickTopics[Number(btn.dataset.csTopic)];
      if (topic) appendCsExchange(topic.prompt, topic.reply);
    });
  });

  if (csForm && csInput) {
    csForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = csInput.value.trim();
      if (!val) return;
      appendCsExchange(val, getCsAutoReply(val));
      csInput.value = "";
    });
  }

  // Bind Contact Consultation Form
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
        "Halo Customer Service ABR Tour & Travel, saya ingin konsultasi:",
        `- Nama: ${name}`,
        phone ? `- No. WA: ${phone}` : null,
        `- Topik / Layanan: ${service}`,
        `- Jumlah Peserta: ${pax} orang`,
        date ? `- Perkiraan Tanggal: ${date}` : null,
        notes ? `- Catatan: ${notes}` : null
      ].filter(Boolean);

      const waUrl = `https://wa.me/6287715903938?text=${encodeURIComponent(lines.join("\n"))}`;
      if (feedback) {
        feedback.textContent = "Membuka Customer Service WhatsApp resmi ABR Tour (087715903938)...";
        feedback.className = "text-xs font-medium text-emerald-600";
      }
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
};
