window.ABR = window.ABR || {};

window.ABR.initDetailModal = function initDetailModal() {
  const data = window.ABR.LANDING_DATA;
  const mount = document.getElementById("app-detail-modal");
  if (!mount || !data) return;

  const waNumber = data.waCheckoutNumber || "6287715903938";
  const formatIDR = (num) => "IDR " + Number(num || 0).toLocaleString("id-ID");

  const getAllProducts = () => {
    const list = [...(data.openTrips || [])];
    if (data.categoryPages) {
      Object.values(data.categoryPages).forEach((cat) => {
        if (Array.isArray(cat.products)) list.push(...cat.products);
      });
    }
    return list;
  };

  mount.innerHTML = `
    <div
      id="detail-modal-backdrop"
      class="hidden fixed inset-0 bg-black/65 z-[110] flex items-center justify-center p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-trip-title"
        class="bg-white text-brand-ink rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
      >
        <div class="relative aspect-[16/9] bg-slate-100">
          <img id="modal-trip-img" src="" alt="" class="w-full h-full object-cover" />
          <button
            type="button"
            id="modal-close-btn"
            aria-label="Tutup detail paket"
            class="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white text-xl flex items-center justify-center cursor-pointer"
          >
            &times;
          </button>
          <span
            id="modal-trip-duration"
            class="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-brand-navy/85 text-brand-gold text-xs font-semibold"
          ></span>
        </div>

        <div class="p-6 sm:p-7">
          <p id="modal-trip-location" class="text-xs font-semibold uppercase tracking-wider text-brand-periwinkle mb-1"></p>
          <h3 id="modal-trip-title" class="font-serif text-2xl sm:text-3xl text-brand-navy mb-2"></h3>
          <p id="modal-trip-price" class="text-2xl font-bold text-brand-orange mb-4"></p>
          <p id="modal-trip-desc" class="text-sm text-slate-600 leading-relaxed mb-5"></p>

          <div class="mb-5">
            <h4 class="font-serif text-lg text-brand-navy mb-2">Itinerary Perjalanan</h4>
            <ul id="modal-trip-itinerary" class="space-y-1.5 text-sm text-slate-700"></ul>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div class="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
              <h4 class="font-semibold text-sm text-emerald-800 mb-2">Termasuk (Include)</h4>
              <ul id="modal-trip-included" class="space-y-1 text-xs text-slate-700"></ul>
            </div>
            <div class="p-4 rounded-xl bg-red-50/60 border border-red-200">
              <h4 class="font-semibold text-sm text-red-800 mb-2">Tidak Termasuk (Exclude)</h4>
              <ul id="modal-trip-excluded" class="space-y-1 text-xs text-slate-700"></ul>
            </div>
          </div>

          <div class="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <span class="text-sm font-semibold text-slate-700">Jumlah:</span>
              <div class="inline-flex items-center border border-slate-300 rounded-lg overflow-hidden">
                <button type="button" id="modal-qty-dec" class="px-3 py-1.5 font-bold hover:bg-slate-100 cursor-pointer">-</button>
                <span id="modal-qty-val" class="px-4 py-1.5 text-sm font-bold">1</span>
                <button type="button" id="modal-qty-inc" class="px-3 py-1.5 font-bold hover:bg-slate-100 cursor-pointer">+</button>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                id="modal-add-cart-btn"
                class="px-5 py-3 rounded-lg bg-brand-navy hover:bg-slate-800 text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
              >
                + Tambah Keranjang
              </button>
              <a
                id="modal-wa-btn"
                href="https://wa.me/${waNumber}"
                target="_blank"
                rel="noopener noreferrer"
                class="px-5 py-3 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-brand-navy font-cta text-xs font-bold uppercase tracking-wide text-center transition-colors"
              >
                Pesan via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const backdrop = document.getElementById("detail-modal-backdrop");
  const closeBtn = document.getElementById("modal-close-btn");
  const imgEl = document.getElementById("modal-trip-img");
  const durEl = document.getElementById("modal-trip-duration");
  const locEl = document.getElementById("modal-trip-location");
  const titleEl = document.getElementById("modal-trip-title");
  const priceEl = document.getElementById("modal-trip-price");
  const descEl = document.getElementById("modal-trip-desc");
  const itinEl = document.getElementById("modal-trip-itinerary");
  const incEl = document.getElementById("modal-trip-included");
  const excEl = document.getElementById("modal-trip-excluded");
  const qtyValEl = document.getElementById("modal-qty-val");
  const modalWaBtn = document.getElementById("modal-wa-btn");

  let activeProduct = null;
  let qty = 1;

  const syncModalQty = () => {
    if (qtyValEl) qtyValEl.textContent = String(qty);
    if (activeProduct && modalWaBtn) {
      const subtotal = activeProduct.price * qty;
      const msg = [
        "Halo ABR Tour & Travel, saya ingin memesan:",
        `- Paket: ${activeProduct.title} (${activeProduct.duration})`,
        `- Jumlah: ${qty} orang`,
        `- Estimasi Total: ${formatIDR(subtotal)}`
      ].join("\n");
      modalWaBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
    }
  };

  const openModalById = (id) => {
    const product = getAllProducts().find((p) => p.id === id);
    if (!product) return;
    activeProduct = product;
    qty = 1;

    if (imgEl) {
      imgEl.src = product.image;
      imgEl.alt = product.title;
    }
    if (durEl) durEl.textContent = product.duration;
    if (locEl) locEl.textContent = product.location;
    if (titleEl) titleEl.textContent = product.title;
    if (priceEl) priceEl.textContent = `${formatIDR(product.price)} / org`;
    if (descEl) descEl.textContent = product.description;

    if (itinEl) {
      itinEl.innerHTML = (product.itinerary || [])
        .map(
          (step) => `<li class="flex items-start gap-2"><span class="text-brand-orange font-bold">&bull;</span><span>${step}</span></li>`
        )
        .join("");
    }
    if (incEl) {
      incEl.innerHTML = (product.included || [])
        .map((item) => `<li>&#10003; ${item}</li>`)
        .join("");
    }
    if (excEl) {
      excEl.innerHTML = (product.excluded || [])
        .map((item) => `<li>&times; ${item}</li>`)
        .join("");
    }

    syncModalQty();
    backdrop?.classList.remove("hidden");
  };

  const closeModal = () => {
    backdrop?.classList.add("hidden");
  };

  document.getElementById("modal-qty-dec")?.addEventListener("click", () => {
    if (qty > 1) {
      qty -= 1;
      syncModalQty();
    }
  });
  document.getElementById("modal-qty-inc")?.addEventListener("click", () => {
    qty += 1;
    syncModalQty();
  });

  document.getElementById("modal-add-cart-btn")?.addEventListener("click", () => {
    if (activeProduct && window.ABR.addToCartItem) {
      window.ABR.addToCartItem(activeProduct, qty);
      closeModal();
      if (window.ABR.openCartDrawer) window.ABR.openCartDrawer();
    }
  });

  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  window.ABR.openDetailModal = openModalById;

  window.ABR.renderProductGrid = function renderProductGrid(container, products) {
    if (!container || !Array.isArray(products)) return;

    container.innerHTML = products
      .map(
        (item) => `
          <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col">
            <div class="relative aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src="${item.image}"
                alt="${item.title}"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-navy/85 text-brand-gold text-[11px] font-semibold">
                ${item.duration}
              </span>
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-orange/90 text-white text-[11px] font-bold">
                ${item.location}
              </span>
            </div>

            <div class="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 class="font-serif text-xl text-brand-navy mb-2">${item.title}</h3>
                <p class="text-sm text-slate-600 leading-relaxed mb-4">${item.shortDesc}</p>
              </div>

              <div>
                <p class="text-xl font-bold text-brand-orange mb-4">${formatIDR(item.price)} <span class="text-xs font-normal text-slate-500">/ org</span></p>
                <div class="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    data-detail-id="${item.id}"
                    class="py-2.5 px-3 rounded-lg bg-brand-navy hover:bg-brand-periwinkle text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
                  >
                    LIHAT DETAIL
                  </button>
                  <button
                    type="button"
                    data-add-cart="${item.id}"
                    class="py-2.5 px-3 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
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

    container.querySelectorAll("[data-detail-id]").forEach((btn) => {
      btn.addEventListener("click", () => openModalById(btn.dataset.detailId));
    });

    container.querySelectorAll("[data-add-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.ABR.addToCartById) {
          window.ABR.addToCartById(btn.dataset.addCart, 1);
        }
      });
    });
  };
};
