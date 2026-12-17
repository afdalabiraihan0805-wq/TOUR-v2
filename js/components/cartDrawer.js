window.ABR = window.ABR || {};

window.ABR.initCart = function initCart() {
  const STORAGE_KEY = "abr_tour_cart_v1";
  const WA_CHECKOUT =
    (window.ABR.LANDING_DATA && window.ABR.LANDING_DATA.waCheckoutNumber) || "6287715903938";

  const formatIDR = (num) => "IDR " + Number(num || 0).toLocaleString("id-ID");

  const readCart = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  let cartItems = readCart();

  const saveCart = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota issues
    }
  };

  const findProductById = (id) => {
    const data = window.ABR.LANDING_DATA;
    if (!data) return null;
    const pools = [...(data.openTrips || [])];
    if (data.categoryPages) {
      Object.values(data.categoryPages).forEach((cat) => {
        if (Array.isArray(cat.products)) pools.push(...cat.products);
      });
    }
    return pools.find((p) => p.id === id) || null;
  };

  const mount = document.getElementById("app-cart-drawer");
  if (!mount) return;

  mount.innerHTML = `
    <div
      id="cart-backdrop"
      class="hidden fixed inset-0 bg-black/60 z-[100] transition-opacity"
      aria-hidden="true"
    ></div>

    <aside
      id="cart-sidebar"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      class="fixed top-0 right-0 h-full w-full max-w-md bg-white text-brand-ink shadow-2xl z-[120] transform translate-x-full transition-transform duration-300 flex flex-col"
    >
      <div class="bg-brand-navy text-white px-5 py-4 flex items-center justify-between">
        <div>
          <h2 id="cart-drawer-title" class="font-serif text-xl">Keranjang Wisata</h2>
          <p class="text-xs text-white/75">Pesanan tersimpan otomatis di browser Anda</p>
        </div>
        <button
          type="button"
          id="close-cart-btn"
          aria-label="Tutup keranjang"
          class="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange text-white text-xl flex items-center justify-center cursor-pointer"
        >
          &times;
        </button>
      </div>

      <div id="cart-items-body" class="flex-1 overflow-y-auto p-5 space-y-4"></div>

      <div class="border-t border-slate-200 p-5 bg-slate-50 space-y-3">
        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label for="cart-customer-name" class="block text-xs font-semibold text-slate-700 mb-1">
              Nama Pemesan
            </label>
            <input
              id="cart-customer-name"
              type="text"
              placeholder="Nama lengkap..."
              class="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </div>
          <div>
            <label for="cart-trip-date" class="block text-xs font-semibold text-slate-700 mb-1">
              Tanggal Trip
            </label>
            <input
              id="cart-trip-date"
              type="date"
              class="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </div>
        </div>

        <div class="flex items-center justify-between text-base font-bold text-brand-navy pt-1">
          <span>Total Harga</span>
          <span id="cart-total-price">IDR 0</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            id="continue-shopping-btn"
            class="py-3 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
          >
            Lanjut Belanja
          </button>
          <button
            type="button"
            id="checkout-wa-btn"
            class="py-3 px-4 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-brand-navy font-cta text-xs font-bold uppercase tracking-wide shadow transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Checkout via WhatsApp
          </button>
        </div>
      </div>

      <div
        id="cart-toast"
        role="status"
        aria-live="polite"
        class="cart-toast"
        hidden
      ></div>
    </aside>
  `;

  const backdrop = document.getElementById("cart-backdrop");
  const sidebar = document.getElementById("cart-sidebar");
  const closeBtn = document.getElementById("close-cart-btn");
  const continueBtn = document.getElementById("continue-shopping-btn");
  const itemsBody = document.getElementById("cart-items-body");
  const totalEl = document.getElementById("cart-total-price");
  const checkoutBtn = document.getElementById("checkout-wa-btn");
  const nameInput = document.getElementById("cart-customer-name");
  const dateInput = document.getElementById("cart-trip-date");

  const updateBadge = () => {
    const badge = document.getElementById("cart-badge");
    if (!badge) return;
    const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = String(totalCount);
    badge.classList.toggle("hidden", totalCount === 0);
  };

  const renderCart = () => {
    cartItems = cartItems.filter((item) => item && item.qty > 0);
    updateBadge();

    const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    if (totalEl) totalEl.textContent = formatIDR(totalAmount);
    if (checkoutBtn) checkoutBtn.disabled = cartItems.length === 0;

    if (!itemsBody) return;
    if (cartItems.length === 0) {
      itemsBody.innerHTML = `
        <div class="text-center py-12 px-4">
          <p class="font-serif text-xl text-brand-navy mb-2">Keranjang Masih Kosong</p>
          <p class="text-sm text-slate-500">Pilih paket Open Trip atau kategori wisata lalu klik tombol <strong>+ Keranjang</strong>.</p>
        </div>
      `;
      return;
    }

    itemsBody.innerHTML = cartItems
      .map(
        (item) => `
          <div class="flex gap-3 p-3 rounded-xl border border-slate-200 bg-white shadow-sm">
            <img
              src="${item.image}"
              alt="${item.title}"
              class="w-20 h-20 rounded-lg object-cover shrink-0 bg-slate-100"
            />
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <h4 class="font-serif text-base text-brand-navy leading-snug">${item.title}</h4>
                <button
                  type="button"
                  data-cart-remove="${item.id}"
                  aria-label="Hapus ${item.title}"
                  class="text-xs text-red-500 hover:text-red-700 font-semibold cursor-pointer"
                >
                  Hapus
                </button>
              </div>
              <p class="text-xs text-slate-500 mt-0.5">${formatIDR(item.price)} / org</p>
              <div class="flex items-center justify-between mt-2.5">
                <div class="inline-flex items-center border border-slate-300 rounded-md overflow-hidden">
                  <button
                    type="button"
                    data-cart-dec="${item.id}"
                    class="px-2.5 py-1 text-sm font-bold hover:bg-slate-100 cursor-pointer"
                  >-</button>
                  <span class="px-3 py-1 text-xs font-bold">${item.qty}</span>
                  <button
                    type="button"
                    data-cart-inc="${item.id}"
                    class="px-2.5 py-1 text-sm font-bold hover:bg-slate-100 cursor-pointer"
                  >+</button>
                </div>
                <span class="text-sm font-bold text-brand-navy">
                  ${formatIDR(item.price * item.qty)}
                </span>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  };

  const openCartDrawer = () => {
    cartItems = readCart();
    renderCart();
    backdrop?.classList.remove("hidden");
    sidebar?.classList.remove("translate-x-full");
  };

  const closeCartDrawer = () => {
    backdrop?.classList.add("hidden");
    sidebar?.classList.add("translate-x-full");
  };

  const addItem = (trip, qty = 1) => {
    if (!trip) return;
    const existing = cartItems.find((i) => i.id === trip.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cartItems.push({
        id: trip.id,
        title: trip.title,
        price: trip.price,
        image: trip.image,
        qty
      });
    }
    saveCart();
    renderCart();
    const toast = document.getElementById("cart-toast");
    if (toast) {
      toast.textContent = `✓ ${trip.title} (${qty} org) ditambahkan ke keranjang`;
      toast.hidden = false;
      window.clearTimeout(toast._hideTimer);
      toast._hideTimer = window.setTimeout(() => {
        toast.hidden = true;
      }, 2800);
    }
  };

  itemsBody?.addEventListener("click", (e) => {
    const incBtn = e.target.closest("[data-cart-inc]");
    const decBtn = e.target.closest("[data-cart-dec]");
    const remBtn = e.target.closest("[data-cart-remove]");

    if (incBtn) {
      const target = cartItems.find((i) => i.id === incBtn.dataset.cartInc);
      if (target) target.qty += 1;
    } else if (decBtn) {
      const target = cartItems.find((i) => i.id === decBtn.dataset.cartDec);
      if (target) target.qty -= 1;
    } else if (remBtn) {
      cartItems = cartItems.filter((i) => i.id !== remBtn.dataset.cartRemove);
    } else {
      return;
    }
    saveCart();
    renderCart();
  });

  closeBtn?.addEventListener("click", closeCartDrawer);
  continueBtn?.addEventListener("click", closeCartDrawer);
  backdrop?.addEventListener("click", closeCartDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCartDrawer();
  });

  checkoutBtn?.addEventListener("click", () => {
    if (cartItems.length === 0) return;
    const customerName = (nameInput?.value || "").trim() || "Tamu ABR Tour";
    const tripDate = dateInput?.value || "Jadwal terdekat";
    const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

    const lines = cartItems.map(
      (i, idx) =>
        `${idx + 1}. ${i.title} x ${i.qty} org = ${formatIDR(i.price * i.qty)}`
    );

    const msg = [
      "Halo ABR Tour & Travel, saya ingin checkout pesanan paket:",
      "",
      `Nama: ${customerName}`,
      `Tanggal Trip: ${tripDate}`,
      "",
      "Rincian Paket:",
      ...lines,
      "",
      `Total Harga: ${formatIDR(total)}`
    ].join("\n");

    window.open(
      `https://wa.me/${WA_CHECKOUT}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  window.ABR.openCartDrawer = openCartDrawer;
  window.ABR.closeCartDrawer = closeCartDrawer;
  window.ABR.addToCartById = (id, qty = 1) => {
    const prod = findProductById(id);
    if (prod) addItem(prod, qty);
  };
  window.ABR.addToCartItem = addItem;
  window.ABR.refreshCartBadge = updateBadge;

  renderCart();
};
