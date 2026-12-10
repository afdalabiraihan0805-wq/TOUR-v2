window.ABR = window.ABR || {};

window.ABR.initHero = function initHero() {
  const mount = document.getElementById("app-hero");
  const data = window.ABR.LANDING_DATA;
  if (!mount || !data || !data.hero) return;

  const { hero } = data;
  const slides =
    Array.isArray(hero.slides) && hero.slides.length > 0
      ? hero.slides
      : [
          {
            label: "Gunung Bromo, Indonesia",
            image: hero.bgPrimary,
            alt: "Panorama matahari terbit Gunung Bromo Indonesia",
            subtitle: hero.subtitle
          }
        ];

  const waHref = `https://wa.me/${data.waCheckoutNumber || "6287715903938"}?text=${encodeURIComponent(
    "Halo ABR Tour, saya ingin konsultasi paket Open Trip / Private Trip."
  )}`;

  const badgesHtml = (hero.highlights || [])
    .map(
      (item) => `
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-medium text-white/95">
          <span class="w-1.5 h-1.5 rounded-full bg-brand-gold"></span>
          <span>${item}</span>
        </span>
      `
    )
    .join("");

  const slideWidthPct = (100 / slides.length).toFixed(4);
  const slidesHtml = slides
    .map((slide, idx) => {
      const headingTag = idx === 0 ? "h1" : "h2";
      return `
        <div
          class="hero-slide relative overflow-hidden flex items-center justify-center text-center pt-48 sm:pt-52 pb-40 sm:pb-48 lg:pb-52 bg-brand-navy"
          style="width: ${slideWidthPct}%; flex-shrink: 0; min-height: inherit;"
        >
          <img
            src="${slide.image}"
            alt="${slide.alt}"
            data-slide-img="${idx}"
            class="hero-slide-img absolute inset-0 w-full h-full object-cover object-center"
          />
          <div class="hero-scrim" aria-hidden="true"></div>

          <div class="hero-zoom-content relative z-10 max-w-4xl mx-auto px-12 sm:px-16">
            <div class="flex flex-wrap items-center justify-center gap-2 mb-5">
              ${badgesHtml}
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/90 text-white text-xs font-semibold">
                ${slide.label}
              </span>
            </div>

            <${headingTag} class="font-serif text-3xl sm:text-5xl lg:text-[68px] leading-[1.12] tracking-wide text-white drop-shadow-md mb-4">
              ${hero.titleLine1}<br />
              ${hero.titleLine2}
            </${headingTag}>

            <p class="text-white/95 text-sm sm:text-lg font-light max-w-2xl mx-auto mb-4 leading-relaxed">
              ${slide.subtitle}
            </p>

            <p class="font-serif text-xl sm:text-3xl lg:text-4xl tracking-widest text-brand-gold drop-shadow-[0_3px_12px_rgba(1,9,28,0.8)] mb-7">
              ${hero.tripTypes}
            </p>

            <div class="flex flex-wrap items-center justify-center gap-4">
              <a
                href="${hero.primaryCtaHref}"
                class="inline-block px-8 py-4 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-sm font-bold tracking-wider uppercase transition-all hover:-translate-y-0.5 shadow-lg"
              >
                ${hero.primaryCtaLabel}
              </a>
              <a
                href="${waHref}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-block px-7 py-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/35 backdrop-blur-sm text-white font-cta text-sm font-bold tracking-wider uppercase transition-all hover:-translate-y-0.5"
              >
                ${hero.secondaryCtaLabel}
              </a>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const dotsHtml = slides
    .map(
      (slide, idx) => `
        <button
          type="button"
          class="hero-dot ${idx === 0 ? "is-active" : ""}"
          data-slide-dot="${idx}"
          aria-label="Pilih slide ${idx + 1}: ${slide.label}"
        ></button>
      `
    )
    .join("");

  mount.innerHTML = `
    <section
      id="home"
      class="hero-banner relative overflow-hidden min-h-[680px] lg:min-h-[760px] bg-brand-navy"
    >
      <!-- Full-Content Horizontal Slider Track -->
      <div
        id="hero-slider-track"
        class="hero-slider-track"
        style="width: ${slides.length * 100}%; min-height: inherit;"
      >
        ${slidesHtml}
      </div>

      <!-- Prev / Next Slider Controls -->
      <button
        type="button"
        id="hero-prev-btn"
        class="hero-arrow hero-arrow--prev"
        aria-label="Slide sebelumnya"
      >
        &#10094;
      </button>
      <button
        type="button"
        id="hero-next-btn"
        class="hero-arrow hero-arrow--next"
        aria-label="Slide berikutnya"
      >
        &#10095;
      </button>

      <!-- Slider Dots -->
      <div id="hero-dots" class="hero-dots hero-dots--overlay" role="tablist" aria-label="Navigasi slide banner">
        ${dotsHtml}
      </div>
    </section>
  `;

  const heroSection = document.getElementById("home");
  const topShell = document.getElementById("app-top-shell");
  const slideEls = mount.querySelectorAll(".hero-slide");
  const syncHeroSpacing = () => {
    if (!topShell) return;
    if (window.scrollY <= 40) {
      const topH = topShell.getBoundingClientRect().height;
      const padTop = `${Math.ceil(topH + 40)}px`;
      slideEls.forEach((el) => {
        el.style.paddingTop = padTop;
      });
    }
  };
  syncHeroSpacing();
  window.addEventListener("resize", syncHeroSpacing);
  const promoCloseBtn = document.getElementById("promo-close-btn");
  if (promoCloseBtn) {
    promoCloseBtn.addEventListener("click", () => setTimeout(syncHeroSpacing, 50));
  }

  // Fallback for any slide image error
  mount.querySelectorAll("[data-slide-img]").forEach((img) => {
    if (hero.bgFallback) {
      img.addEventListener(
        "error",
        () => {
          if (img.src !== hero.bgFallback) {
            img.src = hero.bgFallback;
          }
        },
        { once: true }
      );
    }
  });

  // Pure Horizontal Slider Autoplay (keeps sliding automatically even when hovered)
  const track = document.getElementById("hero-slider-track");
  const prevBtn = document.getElementById("hero-prev-btn");
  const nextBtn = document.getElementById("hero-next-btn");
  const dotBtns = mount.querySelectorAll("[data-slide-dot]");

  let currentSlide = 0;
  let timerId = null;

  const goToSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    if (track) {
      const shiftPct = (currentSlide * (100 / slides.length)).toFixed(4);
      track.style.transform = `translateX(-${shiftPct}%)`;
    }
    dotBtns.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === currentSlide);
    });
  };

  const startAutoPlay = () => {
    if (slides.length <= 1) return;
    if (timerId !== null) window.clearInterval(timerId);
    timerId = window.setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 4000);
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      startAutoPlay();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      startAutoPlay();
    });
  }
  dotBtns.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.slideDot));
      startAutoPlay();
    });
  });

  startAutoPlay();
};
