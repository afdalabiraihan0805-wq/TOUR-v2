window.ABR = window.ABR || {};

window.ABR.initComplaintSection = function initComplaintSection() {
  const mount = document.getElementById("formulir-komplain");
  const data = window.ABR.LANDING_DATA;
  if (!mount || !data) return;

  const formatRp = (num) => "Rp " + Number(num || 0).toLocaleString("id-ID");

  // Collect ALL unique travel packages from LANDING_DATA (openTrips + all 4 categoryPages)
  const CATEGORY_MAP = {
    "open-bromo": ["Wisata Alam"],
    "ga-bromo": ["Wisata Alam"],
    "open-dieng": ["Wisata Alam", "Paket Keluarga"],
    "ga-dieng": ["Wisata Alam", "Paket Keluarga"],
    "ga-ijen": ["Wisata Alam"],
    "ga-prau": ["Wisata Alam"],
    "ga-merbabu": ["Wisata Alam"],
    "ga-rinjani": ["Wisata Alam"],
    "tsa-pantai-bali": ["Wisata Pantai", "Paket Keluarga"],
    "tsa-pinus-jogja": ["Wisata Alam", "Paket Keluarga"],
    "tsa-desa-ubud": ["Wisata Alam", "Paket Keluarga"],
    "tsa-pantai-lombok": ["Wisata Pantai"],
    "tsa-pegunungan-dieng": ["Wisata Alam"],
    "tsa-kota-semarang": ["Wisata Kota", "Paket Keluarga"],
    "fd-reguler": ["Paket Keluarga"],
    "fd-foto-video": ["Paket Keluarga"],
    "fd-foto-drone": ["Wisata Alam", "Paket Keluarga"],
    "fd-prewedding": ["Wisata Alam", "Paket Keluarga"],
    "fd-private-doc": ["Paket Keluarga"],
    "fd-keluarga": ["Paket Keluarga"],
    "open-bali-nusa-penida": ["Wisata Pantai", "Paket Keluarga"],
    "bk-bali-nusa-penida": ["Wisata Pantai", "Paket Keluarga"],
    "open-labuan-bajo": ["Wisata Pantai"],
    "bk-labuan-bajo": ["Wisata Pantai"],
    "open-lombok": ["Wisata Pantai", "Paket Keluarga"],
    "open-raja-ampat": ["Wisata Pantai", "Wisata Alam"],
    "bk-raja-ampat": ["Wisata Pantai", "Wisata Alam"],
    "bk-budaya-jogja": ["Wisata Kota", "Paket Keluarga"],
    "bk-kuliner-lombok": ["Wisata Kota"],
    "bk-bandung": ["Wisata Kota", "Paket Keluarga"]
  };

  const seenTitles = new Set();
  const allPackages = [];
  const rawPool = [];

  if (data.categoryPages) {
    Object.values(data.categoryPages).forEach((cat) => {
      if (Array.isArray(cat.products)) rawPool.push(...cat.products);
    });
  }
  if (Array.isArray(data.openTrips)) {
    rawPool.push(...data.openTrips);
  }

  rawPool.forEach((item) => {
    if (!item || !item.title) return;
    const norm = item.title.trim().toLowerCase();
    if (seenTitles.has(norm)) return;
    seenTitles.add(norm);
    allPackages.push({
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
      categories: CATEGORY_MAP[item.id] || ["Wisata Alam"]
    });
  });

  const TOPICS = [
    "Komplain Tour",
    "Tanya Paket",
    "Saran Layanan",
    "Refund / Reschedule"
  ];

  const FILTERS = [
    "Semua Wisata",
    "Wisata Alam",
    "Wisata Kota",
    "Wisata Pantai",
    "Paket Keluarga"
  ];

  const COMPLAINT_PARTS = [
    {
      label: "Guide & Driver",
      description:
        "Kualitas Guide, Tour Leader & Driver: Keramahan pemandu, keamanan berkendara, dan komunikasi selama trip."
    },
    {
      label: "Transportasi & Penginapan",
      description:
        "Kenyamanan Armada, Jeep & Homestay: Kebersihan kendaraan/kapal, kondisi AC, dan fasilitas penginapan."
    },
    {
      label: "Jadwal & Itinerary",
      description:
        "Ketepatan Waktu & Rute Wisata: Kesesuaian jadwal penjemputan, durasi kunjungan, dan urutan destinasi."
    },
    {
      label: "Pembayaran & Tiket",
      description:
        "Administrasi, DP/Cicilan & Tiket: Kejelasan rincian harga, konfirmasi pembayaran, dan kesiapan tiket masuk."
    }
  ];

  let activeTopic = TOPICS[0];
  let activeFilter = FILTERS[0];
  let selectedIds = [];
  let activePart = COMPLAINT_PARTS[0].label;

  mount.innerHTML = `
    <div class="csf-section">
      <div class="csf-container">
        <div class="csf-card">
          <!-- BAGIAN ATAS CARD -->
          <div class="csf-header">
            <h2 class="csf-title">Formulir Komplain &amp; Layanan Pelanggan</h2>
            <p class="csf-subtitle">
              Setiap laporan tercatat dengan nomor tiket resmi &amp; langsung ditinjau pengelola cabang.
            </p>
            <div class="csf-badge-wrap">
              <span class="csf-guarantee-badge">GARANSI RESPON 1x24 JAM</span>
            </div>
          </div>

          <!-- BAGIAN PILIH TOPIK LAYANAN -->
          <div class="csf-block">
            <p class="csf-label">Pilih Topik Layanan</p>
            <div id="csf-topic-bar" class="csf-topic-bar" role="tablist" aria-label="Pilih Topik Layanan"></div>
          </div>

          <!-- KOTAK FORM 1 -->
          <div class="csf-box">
            <div class="csf-box-head">
              <div class="csf-box-title-wrap">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2.2" aria-hidden="true" class="csf-target-icon">
                  <circle cx="12" cy="12" r="9"></circle>
                  <circle cx="12" cy="12" r="5"></circle>
                  <circle cx="12" cy="12" r="1.5" fill="#DC2626"></circle>
                </svg>
                <span class="csf-box-title">
                  1. Klik Produk yang Ingin Dikomplain (Bisa Pilih Lebih dari Satu)
                </span>
              </div>
              <button type="button" id="csf-clear-btn" class="csf-clear-btn">
                Hapus Pilihan (0)
              </button>
            </div>

            <div id="csf-filter-bar" class="csf-filter-bar"></div>

            <div id="csf-products-grid" class="csf-products-grid" role="group" aria-label="Daftar seluruh paket wisata"></div>

            <div class="csf-selected-row">
              <span id="csf-selected-label" class="csf-selected-label">Produk dipilih (0):</span>
              <div id="csf-selected-pills" class="csf-selected-pills"></div>
            </div>
          </div>

          <!-- KOTAK FORM 2 -->
          <div class="csf-box">
            <p class="csf-box-title csf-box-title--mb">
              2. Pilih Bagian Keluhan (Produk, Pelayanan &amp; Lainnya)
            </p>
            <div id="csf-parts-bar" class="csf-parts-bar"></div>
            <p id="csf-part-desc" class="csf-part-desc"></p>
          </div>

          <!-- FORM DETAIL & SUBMIT TIKET RESMI -->
          <form id="csf-submit-form" class="csf-box csf-submit-box" novalidate>
            <p class="csf-box-title csf-box-title--mb">3. Detail Pelapor &amp; Kronologi Laporan</p>
            <div class="csf-input-row">
              <div>
                <label for="csf-reporter-name" class="csf-field-label">Nama Lengkap *</label>
                <input
                  id="csf-reporter-name"
                  type="text"
                  required
                  placeholder="Contoh: Nadia Putri"
                  class="csf-input"
                />
              </div>
              <div>
                <label for="csf-reporter-wa" class="csf-field-label">Nomor WhatsApp *</label>
                <input
                  id="csf-reporter-wa"
                  type="tel"
                  required
                  placeholder="Contoh: 0812xxxxxxxx"
                  class="csf-input"
                />
              </div>
            </div>
            <div>
              <label for="csf-report-notes" class="csf-field-label">Keterangan / Detail Keluhan atau Pertanyaan *</label>
              <textarea
                id="csf-report-notes"
                rows="3"
                required
                placeholder="Ceritakan kendala, pertanyaan paket, atau pengajuan reschedule Anda secara singkat..."
                class="csf-input"
              ></textarea>
            </div>
            <div id="csf-ticket-result" class="csf-ticket-result hidden" role="status" aria-live="polite"></div>
            <div class="csf-submit-actions">
              <button type="submit" class="csf-submit-btn">
                Kirim Laporan &amp; Catat Nomor Tiket
              </button>
              <button type="button" id="csf-wa-btn" class="csf-wa-btn">
                Kirim ke WhatsApp Pengelola (087715903938)
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  const topicBar = document.getElementById("csf-topic-bar");
  const filterBar = document.getElementById("csf-filter-bar");
  const gridEl = document.getElementById("csf-products-grid");
  const clearBtn = document.getElementById("csf-clear-btn");
  const selectedLabel = document.getElementById("csf-selected-label");
  const selectedPills = document.getElementById("csf-selected-pills");
  const partsBar = document.getElementById("csf-parts-bar");
  const partDescEl = document.getElementById("csf-part-desc");
  const ticketResultEl = document.getElementById("csf-ticket-result");

  const renderTopics = () => {
    if (!topicBar) return;
    topicBar.innerHTML = TOPICS.map(
      (topic) => `
        <button
          type="button"
          role="tab"
          aria-selected="${activeTopic === topic ? "true" : "false"}"
          data-csf-topic="${topic}"
          class="csf-topic-btn ${activeTopic === topic ? "is-active" : ""}"
        >
          ${topic}
        </button>
      `
    ).join("");
  };

  const renderFilters = () => {
    if (!filterBar) return;
    filterBar.innerHTML = FILTERS.map(
      (f) => `
        <button
          type="button"
          data-csf-filter="${f}"
          class="csf-filter-btn ${activeFilter === f ? "is-active" : ""}"
        >
          ${f}
        </button>
      `
    ).join("");
  };

  const renderGrid = () => {
    if (!gridEl) return;
    const items =
      activeFilter === "Semua Wisata"
        ? allPackages
        : allPackages.filter((p) => p.categories.includes(activeFilter));

    gridEl.innerHTML = items
      .map((item) => {
        const checked = selectedIds.includes(item.id);
        return `
          <div
            role="checkbox"
            tabindex="0"
            aria-checked="${checked ? "true" : "false"}"
            data-csf-prod="${item.id}"
            class="csf-prod-card ${checked ? "is-selected" : ""}"
          >
            <img src="${item.image}" alt="${item.title}" loading="lazy" class="csf-prod-img" />
            <div class="csf-prod-info">
              <p class="csf-prod-name">${item.title}</p>
              <p class="csf-prod-price">${formatRp(item.price)}</p>
            </div>
            <span class="csf-checkbox ${checked ? "is-checked" : ""}" aria-hidden="true">
              ${
                checked
                  ? '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="#FFFFFF" stroke-width="2.6"><path d="M3 8.5l3.2 3.2L13 4.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
                  : ""
              }
            </span>
          </div>
        `;
      })
      .join("");
  };

  const renderSelected = () => {
    const count = selectedIds.length;
    if (clearBtn) clearBtn.textContent = `Hapus Pilihan (${count})`;
    if (selectedLabel) selectedLabel.textContent = `Produk dipilih (${count}):`;
    if (!selectedPills) return;

    if (count === 0) {
      selectedPills.innerHTML = `<span class="csf-selected-empty">Belum ada produk wisata dipilih.</span>`;
      return;
    }

    selectedPills.innerHTML = selectedIds
      .map((id) => {
        const prod = allPackages.find((p) => p.id === id);
        if (!prod) return "";
        return `
          <span class="csf-selected-pill">
            <span>${prod.title}</span>
            <button
              type="button"
              data-csf-remove="${prod.id}"
              aria-label="Hapus ${prod.title}"
              class="csf-selected-x"
            >&times;</button>
          </span>
        `;
      })
      .join("");
  };

  const renderParts = () => {
    if (partsBar) {
      partsBar.innerHTML = COMPLAINT_PARTS.map(
        (part) => `
          <button
            type="button"
            data-csf-part="${part.label}"
            class="csf-part-btn ${activePart === part.label ? "is-active" : ""}"
          >
            ${part.label}
          </button>
        `
      ).join("");
    }
    const found = COMPLAINT_PARTS.find((p) => p.label === activePart) || COMPLAINT_PARTS[0];
    if (partDescEl && found) {
      partDescEl.textContent = found.description;
    }
  };

  const toggleProduct = (id) => {
    if (!id) return;
    if (selectedIds.includes(id)) {
      selectedIds = selectedIds.filter((item) => item !== id);
    } else {
      selectedIds = [...selectedIds, id];
    }
    renderGrid();
    renderSelected();
  };

  topicBar?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-csf-topic]");
    if (!btn) return;
    activeTopic = btn.dataset.csfTopic;
    renderTopics();
  });

  filterBar?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-csf-filter]");
    if (!btn) return;
    activeFilter = btn.dataset.csfFilter;
    renderFilters();
    renderGrid();
  });

  gridEl?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-csf-prod]");
    if (card) toggleProduct(card.dataset.csfProd);
  });

  gridEl?.addEventListener("keydown", (e) => {
    if (e.key !== " " && e.key !== "Enter") return;
    const card = e.target.closest("[data-csf-prod]");
    if (!card) return;
    e.preventDefault();
    toggleProduct(card.dataset.csfProd);
  });

  selectedPills?.addEventListener("click", (e) => {
    const xBtn = e.target.closest("[data-csf-remove]");
    if (!xBtn) return;
    selectedIds = selectedIds.filter((id) => id !== xBtn.dataset.csfRemove);
    renderGrid();
    renderSelected();
  });

  clearBtn?.addEventListener("click", () => {
    selectedIds = [];
    renderGrid();
    renderSelected();
  });

  partsBar?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-csf-part]");
    if (!btn) return;
    activePart = btn.dataset.csfPart;
    renderParts();
  });

  const buildReportSummary = () => {
    const name = (document.getElementById("csf-reporter-name")?.value || "").trim();
    const wa = (document.getElementById("csf-reporter-wa")?.value || "").trim();
    const notes = (document.getElementById("csf-report-notes")?.value || "").trim();
    const selectedNames = selectedIds
      .map((id) => allPackages.find((p) => p.id === id)?.title)
      .filter(Boolean);
    return { name, wa, notes, selectedNames };
  };

  document.getElementById("csf-submit-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, wa, notes, selectedNames } = buildReportSummary();
    if (!name || !wa || !notes) {
      if (ticketResultEl) {
        ticketResultEl.textContent = "Mohon lengkapi Nama Lengkap, Nomor WhatsApp, dan Keterangan Laporan.";
        ticketResultEl.className = "csf-ticket-result is-error";
      }
      return;
    }

    const ticketNo = `ABR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const prodsText = selectedNames.length ? selectedNames.join(", ") : "Tidak memilih paket spesifik";
    if (ticketResultEl) {
      ticketResultEl.innerHTML = `
        <strong>Tiket Resmi Tercatat: ${ticketNo}</strong> &mdash; Topik: ${activeTopic} | Bagian: ${activePart} | Produk: ${prodsText}. Pengelola cabang akan merespons maksimal 1x24 jam ke WhatsApp ${wa}.
      `;
      ticketResultEl.className = "csf-ticket-result is-success";
    }
  });

  document.getElementById("csf-wa-btn")?.addEventListener("click", () => {
    const { name, wa, notes, selectedNames } = buildReportSummary();
    const prodsText = selectedNames.length ? selectedNames.join(", ") : "Belum dipilih";
    const lines = [
      "Halo Pengelola / CS ABR Tour, saya mengirim Formulir Layanan Pelanggan:",
      `- Topik Layanan: ${activeTopic}`,
      `- Bagian Keluhan: ${activePart}`,
      `- Paket Wisata: ${prodsText}`,
      name ? `- Nama: ${name}` : null,
      wa ? `- No. WA: ${wa}` : null,
      notes ? `- Detail: ${notes}` : null
    ].filter(Boolean);
    window.open(
      `https://wa.me/6287715903938?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  renderTopics();
  renderFilters();
  renderGrid();
  renderSelected();
  renderParts();
};
