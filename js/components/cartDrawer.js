window.ABR = window.ABR || {};

window.ABR.initCart = function initCart() {
  const STORAGE_KEY = "abr_tour_cart_v1";
  const WA_CHECKOUT =
    (window.ABR.LANDING_DATA && window.ABR.LANDING_DATA.waCheckoutNumber) || "6287715903938";

  const drawerMount = document.getElementById("app-cart-drawer");
  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const cartBadge = document.getElementById("cart-badge");
  if (!drawerMount) return;

  const formatIDR = (num) => "IDR " + Number(num || 0).toLocaleString("id-ID");

  const readCart = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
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
      // Ignore storage quota errors
    }
  };

  drawerMount.innerHTML = `
    <div
      id="cart-backdrop"
      class="hidden fixed inset-0 z-[110] bg-black/60 backdrop-blur-[1px]"
      aria-hidden="true"
    ></div>

    <aside
      id="cart-drawer"
      class="fixed top-0 right-0 z-[120] h-full w-full max-w-md bg-white text-brand-ink shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      aria-hidden="true"
    >
      <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-brand-navy text-white">
        <div>
          <h2 id="cart-drawer-title" class="font-serif text-xl">Keranjang Trip</h2>
          <p id="cart-count-text" class="text-xs text-white/75">0 paket dipilih</p>
        </div>
        <button
          type="button"
          id="cart-close-btn"
          aria-label="Tutup keranjang"
          class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white text-xl leading-none inline-flex items-center justify-center cursor-pointer"
        >
          &times;
        </button>
      </div>

      <div id="cart-items-list" class="flex-1 overflow-y-auto px-6 py-4 space-y-3"></div>

      <form id="cart-checkout-form" class="border-t border-slate-200 bg-slate-50 px-6 py-4 space-y-3">
        <div class="flex items-center justify-between text-base">
          <span class="font-medium text-slate-600">Total Harga</span>
          <strong id="cart-total-price" class="text-xl text-brand-orangeHover">IDR 0</strong>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <label class="block text-xs font-semibold text-brand-navy">
            Nama Pemesan
            <input
              type="text"
              id="cart-customer-name"
              placeholder="Nama lengkap"
              required
              class="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-normal text-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </label>

          <label class="block text-xs font-semibold text-brand-navy">
            Tanggal Berangkat
            <input
              type="date"
              id="cart-trip-date"
              required
              class="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-normal text-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </label>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            id="cart-continue-btn"
            class="w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-brand-navy font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
          >
            Lanjut Belanja
          </button>
          <button
            type="submit"
            id="cart-checkout-btn"
            class="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] disabled:opacity-50 disabled:cursor-not-allowed text-brand-navy font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
          >
            Checkout via WhatsApp
          </button>
        </div>
      </form>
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
  const drawer = document.getElementById("cart-drawer");
  const closeBtn = document.getElementById("cart-close-btn");
  const continueBtn = document.getElementById("cart-continue-btn");
  const itemsListEl = document.getElementById("cart-items-list");
  const countTextEl = document.getElementById("cart-count-text");
  const totalPriceEl = document.getElementById("cart-total-price");
  const checkoutForm = document.getElementById("cart-checkout-form");
  const checkoutBtn = document.getElementById("cart-checkout-btn");

  const renderCart = () => {
    const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) {
      cartBadge.textContent = String(totalQty);
    }
    if (countTextEl) {
      countTextEl.textContent = `${totalQty} peserta (${cartItems.length} paket)`;
    }
    if (totalPriceEl) {
      totalPriceEl.textContent = formatIDR(totalPrice);
    }
    if (checkoutBtn) {
      checkoutBtn.disabled = cartItems.length === 0;
    }

    if (!itemsListEl) return;

    if (cartItems.length === 0) {
      itemsListEl.innerHTML = `
        <div class="text-center py-12 px-4">
          <p class="font-serif text-xl text-brand-navy mb-2">Keranjang Masih Kosong</p>
          <p class="text-sm text-slate-500">Pilih paket Open Trip favoritmu dan klik tombol Keranjang untuk mulai merencanakan perjalanan.</p>
        </div>
      `;
      return;
    }

    itemsListEl.innerHTML = cartItems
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
                <h3 class="font-serif text-base text-brand-navy leading-snug">${item.title}</h3>
                <button
                  type="button"
                  data-cart-remove="${item.id}"
                  aria-label="Hapus ${item.title}"
                  class="text-xs text-red-600 hover:text-red-700 font-semibold shrink-0 cursor-pointer"
                >
                  Hapus
                </button>
              </div>
              <p class="text-xs text-slate-500 mb-2">${formatIDR(item.price)} / orang</p>
              <div class="flex items-center justify-between gap-2">
                <div class="inline-flex items-center border border-slate-300 rounded-lg overflow-hidden">
                  <button
                    type="button"
                    data-cart-minus="${item.id}"
                    aria-label="Kurangi jumlah ${item.title}"
                    class="w-7 h-7 bg-slate-100 hover:bg-slate-200 text-brand-navy font-bold text-sm cursor-pointer"
                  >&minus;</button>
                  <span class="px-2.5 text-sm font-semibold text-brand-navy">${item.qty}</span>
                  <button
                    type="button"
                    data-cart-plus="${item.id}"
                    aria-label="Tambah jumlah ${item.title}"
                    class="w-7 h-7 bg-slate-100 hover:bg-slate-200 text-brand-navy font-bold text-sm cursor-pointer"
                  >+</button>
                </div>
                <strong class="text-sm text-brand-orangeHover">${formatIDR(item.price * item.qty)}</strong>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    itemsListEl.querySelectorAll("[data-cart-minus]").forEach((btn) => {
      btn.addEventListener("click", () => updateQty(btn.dataset.cartMinus, -1));
    });
    itemsListEl.querySelectorAll("[data-cart-plus]").forEach((btn) => {
      btn.addEventListener("click", () => updateQty(btn.dataset.cartPlus, 1));
    });
    itemsListEl.querySelectorAll("[data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => removeItem(btn.dataset.cartRemove));
    });
  };

  const openCart = () => {
    if (!drawer || !backdrop) return;
    backdrop.classList.remove("hidden");
    drawer.classList.remove("translate-x-full");
    drawer.setAttribute("aria-hidden", "false");
    if (cartToggleBtn) cartToggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeCart = () => {
    if (!drawer || !backdrop) return;
    backdrop.classList.add("hidden");
    drawer.classList.add("translate-x-full");
    drawer.setAttribute("aria-hidden", "true");
    if (cartToggleBtn) cartToggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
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

  const updateQty = (id, delta) => {
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cartItems = cartItems.filter((i) => i.id !== id);
    }
    saveCart();
    renderCart();
  };

  const removeItem = (id) => {
    cartItems = cartItems.filter((i) => i.id !== id);
    saveCart();
    renderCart();
  };

  if (cartToggleBtn) cartToggleBtn.addEventListener("click", openCart);
  if (closeBtn) closeBtn.addEventListener("click", closeCart);
  if (backdrop) backdrop.addEventListener("click", closeCart);
  if (continueBtn) {
    continueBtn.addEventListener("click", () => {
      closeCart();
      const target = document.getElementById("paket-open-trip");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && drawer.getAttribute("aria-hidden") === "false") {
      closeCart();
    }
  });

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (cartItems.length === 0) return;

      const nama = document.getElementById("cart-customer-name").value.trim();
      const tanggal = document.getElementById("cart-trip-date").value;
      const totalPrice = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

      const lines = cartItems.map(
        (i, idx) =>
          `${idx + 1}. ${i.title} (${i.qty} org x ${formatIDR(i.price)}) = ${formatIDR(
            i.price * i.qty
          )}`
      );

      const msg = [
        "Halo ABR Tour, saya ingin checkout paket Open Trip:",
        "",
        ...lines,
        "",
        `Total Harga: *${formatIDR(totalPrice)}*`,
        `Nama Pemesan: ${nama}`,
        `Tanggal Berangkat: ${tanggal}`
      ].join("\n");

      window.open(
        `https://wa.me/${WA_CHECKOUT}?text=${encodeURIComponent(msg)}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  renderCart();

  window.ABR.cart = {
    addItem,
    openCart,
    closeCart,
    getItems: () => [...cartItems]
  };
};
