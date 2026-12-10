window.ABR = window.ABR || {};

window.ABR.initDetailModal = function initDetailModal() {
  const mount = document.getElementById("app-detail-modal");
  const data = window.ABR.LANDING_DATA;
  if (!mount || !data) return;

  const waNumber = data.waCheckoutNumber || "6287715903938";
  const formatIDR = (num) => "IDR " + Number(num || 0).toLocaleString("id-ID");

  mount.innerHTML = `
    <div
      id="trip-detail-modal"
      class="hidden fixed inset-0 z-[100] bg-black/65 items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-trip-title"
    >
      <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl text-brand-ink">
        <div class="relative aspect-[16/9] bg-slate-100">
          <img id="modal-trip-img" src="" alt="" class="w-full h-full object-cover" />
          <button
            type="button"
            id="modal-trip-close"
            aria-label="Tutup detail paket"
            class="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white text-2xl leading-none inline-flex items-center justify-center cursor-pointer"
          >
            &times;
          </button>
        </div>

        <div class="p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span id="modal-trip-badge" class="inline-block px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orangeHover text-xs font-semibold"></span>
            <span id="modal-trip-duration" class="text-xs font-semibold text-brand-periwinkle"></span>
          </div>

          <h3 id="modal-trip-title" class="font-serif text-3xl text-brand-navy mb-1"></h3>
          <p id="modal-trip-price" class="text-2xl font-bold text-brand-orangeHover mb-4"></p>
          <p id="modal-trip-summary" class="text-sm text-slate-600 leading-relaxed mb-5"></p>

          <div class="mb-5 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h4 class="text-xs font-bold uppercase tracking-wider text-brand-navy mb-2.5">Itinerary Perjalanan</h4>
            <ul id="modal-trip-itinerary" class="space-y-1.5 text-sm text-slate-700"></ul>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div class="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
              <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">Termasuk</h4>
              <ul id="modal-trip-includes" class="space-y-1.5 text-xs sm:text-sm text-slate-700"></ul>
            </div>
            <div class="p-4 rounded-xl bg-red-50/60 border border-red-200">
              <h4 class="text-xs font-bold uppercase tracking-wider text-red-800 mb-2">Tidak Termasuk</h4>
              <ul id="modal-trip-excludes" class="space-y-1.5 text-xs sm:text-sm text-slate-700"></ul>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-100 border border-slate-200 mb-5">
            <div>
              <span class="block text-xs text-slate-500">Total Estimasi</span>
              <strong id="modal-total-text" class="text-lg text-brand-navy">IDR 0</strong>
            </div>
            <div class="inline-flex items-center gap-3">
              <span class="text-xs font-semibold text-slate-600">Jumlah Peserta:</span>
              <div class="inline-flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
                <button
                  type="button"
                  id="modal-qty-minus"
                  aria-label="Kurangi jumlah peserta"
                  class="w-9 h-9 bg-slate-100 hover:bg-slate-200 text-brand-navy font-bold text-lg cursor-pointer"
                >&minus;</button>
                <span id="modal-qty-value" class="px-4 text-sm font-bold text-brand-navy">1</span>
                <button
                  type="button"
                  id="modal-qty-plus"
                  aria-label="Tambah jumlah peserta"
                  class="w-9 h-9 bg-slate-100 hover:bg-slate-200 text-brand-navy font-bold text-lg cursor-pointer"
                >+</button>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              id="modal-add-cart-btn"
              class="w-full py-3.5 px-5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer"
            >
              Tambah Keranjang
            </button>
            <a
              id="modal-trip-wa"
              href="https://wa.me/${waNumber}"
              target="_blank"
              rel="noopener noreferrer"
              class="block w-full text-center py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-brand-navy font-cta text-sm font-bold uppercase tracking-wide transition-colors"
            >
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  let currentModalTrip = null;
  let modalQty = 1;

  const modal = document.getElementById("trip-detail-modal");
  const modalImg = document.getElementById("modal-trip-img");
  const modalBadge = document.getElementById("modal-trip-badge");
  const modalDuration = document.getElementById("modal-trip-duration");
  const modalTitle = document.getElementById("modal-trip-title");
  const modalPrice = document.getElementById("modal-trip-price");
  const modalSummary = document.getElementById("modal-trip-summary");
  const modalItinerary = document.getElementById("modal-trip-itinerary");
  const modalIncludes = document.getElementById("modal-trip-includes");
  const modalExcludes = document.getElementById("modal-trip-excludes");
  const modalQtyMinus = document.getElementById("modal-qty-minus");
  const modalQtyValue = document.getElementById("modal-qty-value");
  const modalQtyPlus = document.getElementById("modal-qty-plus");
  const modalTotalText = document.getElementById("modal-total-text");
  const modalAddCartBtn = document.getElementById("modal-add-cart-btn");
  const modalWaBtn = document.getElementById("modal-trip-wa");
  const closeBtn = document.getElementById("modal-trip-close");

  const syncModalPriceAndWa = () => {
    if (!currentModalTrip) return;
    modalQtyValue.textContent = String(modalQty);
    const total = currentModalTrip.price * modalQty;
    modalTotalText.textContent = formatIDR(total);

    const msg = [
      `Halo ABR Tour, saya ingin pesan paket *${currentModalTrip.title}*`,
      `Durasi: ${currentModalTrip.duration}`,
      `Jumlah Peserta: ${modalQty} orang`,
      `Total Estimasi: ${formatIDR(total)}`
    ].join("\n");
    modalWaBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
  };

  const openTripModal = (trip) => {
    if (!modal || !trip) return;
    currentModalTrip = trip;
    modalQty = 1;

    modalImg.src = trip.image;
    modalImg.alt = trip.title;
    modalBadge.textContent = trip.location;
    modalDuration.textContent = `Durasi: ${trip.duration}`;
    modalTitle.textContent = trip.title;
    modalPrice.textContent = `${trip.priceDisplay} ${trip.unit}`;
    modalSummary.textContent = trip.summary;

    modalItinerary.innerHTML = trip.itinerary
      .map(
        (step) =>
          `<li class="flex items-start gap-2"><span class="text-brand-periwinkle font-bold">&bull;</span><span>${step}</span></li>`
      )
      .join("");

    modalIncludes.innerHTML = trip.includes
      .map(
        (item) =>
          `<li class="flex items-start gap-2"><span class="text-emerald-600 font-bold">&#10003;</span><span>${item}</span></li>`
      )
      .join("");

    modalExcludes.innerHTML = trip.excludes
      .map(
        (item) =>
          `<li class="flex items-start gap-2"><span class="text-red-500 font-bold">&times;</span><span>${item}</span></li>`
      )
      .join("");

    syncModalPriceAndWa();

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  };

  const closeTripModal = () => {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  };

  modalQtyMinus.addEventListener("click", () => {
    if (modalQty > 1) {
      modalQty -= 1;
      syncModalPriceAndWa();
    }
  });

  modalQtyPlus.addEventListener("click", () => {
    modalQty += 1;
    syncModalPriceAndWa();
  });

  modalAddCartBtn.addEventListener("click", () => {
    if (currentModalTrip && window.ABR.cart) {
      window.ABR.cart.addItem(currentModalTrip, modalQty);
      closeTripModal();
      window.ABR.cart.openCart();
    }
  });

  closeBtn.addEventListener("click", closeTripModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeTripModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeTripModal();
    }
  });

  window.ABR.openTripModal = openTripModal;
};

window.ABR.renderProductGrid = function renderProductGrid(mount, products) {
  if (!mount) return;

  mount.innerHTML = products
    .map(
      (trip) => `
        <article class="bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col">
          <div class="relative aspect-[16/10] overflow-hidden bg-slate-100">
            <img
              src="${trip.image}"
              alt="${trip.title}"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
            <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-navy/85 backdrop-blur-sm text-brand-gold text-xs font-semibold">
              ${trip.badge}
            </span>
          </div>

          <div class="p-6 flex flex-col flex-1">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand-periwinkle mb-1">
              ${trip.location} • ${trip.duration}
            </p>
            <h3 class="font-serif text-xl text-brand-navy mb-2">${trip.title}</h3>
            <p class="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
              ${trip.summary}
            </p>

            <div class="pt-4 border-t border-slate-100">
              <div class="mb-3">
                <span class="block text-xs text-slate-500">Harga per orang</span>
                <span class="text-xl font-bold text-brand-orangeHover">${trip.priceDisplay}</span>
                <span class="text-xs text-slate-500">${trip.unit}</span>
              </div>

              <div class="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  data-detail-id="${trip.id}"
                  class="py-2.5 px-3 rounded-lg bg-brand-navy hover:bg-slate-800 text-white font-cta text-xs font-bold tracking-wide uppercase transition-colors cursor-pointer"
                >
                  Lihat Detail
                </button>
                <button
                  type="button"
                  data-add-cart-id="${trip.id}"
                  class="py-2.5 px-3 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-xs font-bold tracking-wide uppercase transition-colors cursor-pointer"
                >
                  + Keranjang
                </button>
              </div>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  mount.querySelectorAll("[data-detail-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const trip = products.find((t) => t.id === btn.dataset.detailId);
      if (trip && window.ABR.openTripModal) {
        window.ABR.openTripModal(trip);
      }
    });
  });

  mount.querySelectorAll("[data-add-cart-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const trip = products.find((t) => t.id === btn.dataset.addCartId);
      if (trip && window.ABR.cart) {
        window.ABR.cart.addItem(trip, 1);
        window.ABR.cart.openCart();
      }
    });
  });
};
