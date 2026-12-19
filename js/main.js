document.addEventListener("DOMContentLoaded", () => {
  if (window.ABR && typeof window.ABR.initAnnouncementBar === "function") {
    window.ABR.initAnnouncementBar();
  }
  if (window.ABR && typeof window.ABR.initHeader === "function") {
    window.ABR.initHeader();
  }
  if (window.ABR && typeof window.ABR.initHero === "function") {
    window.ABR.initHero();
  }
  if (window.ABR && typeof window.ABR.initCart === "function") {
    window.ABR.initCart();
  }
  if (window.ABR && typeof window.ABR.initDetailModal === "function") {
    window.ABR.initDetailModal();
  }

  const pageKey = document.body.dataset.pageKey;
  if (document.body.dataset.categorySlug) {
    if (window.ABR && typeof window.ABR.initCategoryPage === "function") {
      window.ABR.initCategoryPage();
    }
  } else if (pageKey === "tentang") {
    if (window.ABR && typeof window.ABR.initAboutPage === "function") {
      window.ABR.initAboutPage();
    }
  } else if (pageKey === "blog") {
    if (window.ABR && typeof window.ABR.initBlogPage === "function") {
      window.ABR.initBlogPage();
    }
  } else if (pageKey === "paket-tour") {
    if (window.ABR && typeof window.ABR.initPaketTourPage === "function") {
      window.ABR.initPaketTourPage();
    }
  } else if (pageKey === "opsi-menu") {
    if (window.ABR && typeof window.ABR.initOpsiMenuPage === "function") {
      window.ABR.initOpsiMenuPage();
    }
  } else if (pageKey === "contact") {
    if (window.ABR && typeof window.ABR.initContactPage === "function") {
      window.ABR.initContactPage();
    }
  } else if (window.ABR && typeof window.ABR.initLandingSections === "function") {
    window.ABR.initLandingSections();
  }

  if (window.ABR && typeof window.ABR.initComplaintSection === "function") {
    window.ABR.initComplaintSection();
  }

  if (window.ABR && typeof window.ABR.initFooter === "function") {
    window.ABR.initFooter();
  }
});
