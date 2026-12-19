window.ABR = window.ABR || {};

const isFileProtocol = window.location.protocol === "file:";
const basePath = window.ABR_BASE_PATH || "";

window.ABR.getCategoryUrl = function getCategoryUrl(slug) {
  return isFileProtocol ? `${basePath}paket/${slug}/index.html` : `/paket/${slug}/`;
};

window.ABR.getAssetUrl = function getAssetUrl(assetPath) {
  return isFileProtocol ? `${basePath}${assetPath}` : `/${assetPath}`;
};

window.ABR.getPaketTourUrl = function getPaketTourUrl() {
  return isFileProtocol ? `${basePath}paket/tour/index.html` : "/paket/tour/";
};

window.ABR.getBlogUrl = function getBlogUrl() {
  return isFileProtocol ? `${basePath}blog/index.html` : "/blog";
};

window.ABR.getAboutUrl = function getAboutUrl() {
  return isFileProtocol ? `${basePath}tentang/index.html` : "/tentang";
};

window.ABR.getOpsiMenuUrl = function getOpsiMenuUrl() {
  return isFileProtocol ? `${basePath}opsi-menu/index.html` : "/opsi-menu";
};

window.ABR.getContactUrl = function getContactUrl() {
  return isFileProtocol ? `${basePath}contact/index.html` : "/contact";
};

window.ABR.getHomeUrl = function getHomeUrl(hash = "") {
  const base = isFileProtocol ? `${basePath}index.html` : "/";
  return hash ? `${base}${hash}` : base;
};

window.ABR.CONFIG = {
  brand: {
    prefix: "ABR",
    accent: "TOUR",
    href: window.ABR.getHomeUrl(),
    logoSrc: window.ABR.getAssetUrl("assets/logo-abr.jpg"),
    logoAlt: "Logo ABR Tour & Travel"
  },
  promoBanner: {
    storageKey: "abr_promo_dismissed_v1",
    badge: "OPEN TRIP 2026",
    text: "Paket Kombo Budaya & Kuliner dan Paket Tour bisa dicicil 3x — Mulai IDR 350rb!",
    ctaLabel: "Tanya Promo",
    ctaHref:
      "https://wa.me/6287715903938?text=Halo%20ABR%20Tour%2C%20saya%20ingin%20tanya%20promo%20Open%20Trip%202026."
  },
  utilityBar: {
    address: "Sukoharjo, Grogol, Ngasinan",
    phoneDisplay: "087715903938",
    phoneTel: "+6287715903938",
    email: "AfdalAbiRaihan7@gmail.com",
    socials: [
      { name: "TikTok", href: window.ABR.getHomeUrl("#app-footer"), icon: "tiktok" },
      { name: "Instagram", href: window.ABR.getHomeUrl("#app-footer"), icon: "instagram" },
      { name: "YouTube", href: window.ABR.getHomeUrl("#app-footer"), icon: "youtube" },
      {
        name: "WhatsApp",
        href: "https://wa.me/6287715903938?text=Halo%20ABR%20Tour%2C%20saya%20ingin%20bertanya%20paket%20wisata.",
        icon: "whatsapp",
        external: true
      }
    ]
  },
  navigation: [
    { label: "Home", href: window.ABR.getHomeUrl(), key: "home" },
    { label: "Blog", href: window.ABR.getBlogUrl(), key: "blog" },
    { label: "Tentang", href: window.ABR.getAboutUrl(), key: "tentang" },
    { label: "Paket Budaya & Kuliner", href: window.ABR.getCategoryUrl("budaya-kuliner"), key: "budaya-kuliner" },
    { label: "Paket Tour", href: window.ABR.getPaketTourUrl(), key: "paket-tour" },
    { label: "Opsi Menu", href: window.ABR.getOpsiMenuUrl(), key: "opsi-menu" },
    {
      label: "Contact Us",
      href: window.ABR.getContactUrl(),
      key: "contact",
      children: [
        { label: "Hubungi Kami", href: window.ABR.getContactUrl() },
        { label: "Customer Service (Live Chat)", href: `${window.ABR.getContactUrl()}#customer-service` },
        {
          label: "WhatsApp CS (087715903938)",
          href: "https://wa.me/6287715903938?text=Halo%20Customer%20Service%20ABR%20Tour%2C%20saya%20butuh%20bantuan.",
          external: true
        }
      ]
    }
  ]
};
