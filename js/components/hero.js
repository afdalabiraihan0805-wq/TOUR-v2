window.ABR = window.ABR || {};

window.ABR.initHero = function initHero() {
  const mount = document.getElementById("app-hero");
  const data = window.ABR.LANDING_DATA;
  if (!mount || !data || !data.hero) return;

  const { hero } = data;
  const slides =
    hero.slides && hero.slides.length
      ? hero.slides
      : [
          {
            label: "Indonesia",
            image: hero.bgPrimary,
            alt: "Panorama pegunungan Indonesia",
            subtitle: hero.subtitle
          }
        ];

  const waHref = `https://wa.me/${data.waCheckoutNumber || "6287715903938"}?text=${encodeURIComponent(
    "Halo ABR Tour, saya ingin bertanya tentang paket Open Trip dan Private Trip."
  )}`;

  const slideCount = slides.length;
  const slideWidthPct = 100 / slideCount;

  const slidesHtml = slides
    .map(
      (s, i) => `
        <div
          class="hero-slide relative shrink-0 h-full overflow-hidden flex items-center"
          style="width: ${slideWidthPct}%;"
          data-slide-idx="${i}"
        >
          <img
            src="${s.image}"
            alt="${s.alt}"
            class="hero-slide-img absolute inset-0 w-full h-full object-cover object-center"
          />
          <div class="hero-scrim"></div>
          <div class="hero-zoom-content relative z-10 max-w-6xl mx-auto px-12 sm:px-16 pt-48 sm:pt-52 pb-40 sm:pb-48 lg:pb-52 w-full">
            <div class="max-w-4xl text-center sm:text-left">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-brand-gold text-xs font-semibold tracking-wide mb-4 backdrop-blur-sm">
                <span class="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
                <span>Destinasi Pilihan &bull; ${s.label}</span>
              </div>

              <h1 class="font-serif text-4xl sm:text-5xl lg:text-[68px] leading-[1.12] tracking-wide text-white uppercase drop-shadow-md">
                ${hero.titleLine1}
                <span class="block text-brand-gold mt-1">${hero.titleLine2}</span>
              </h1>

              <p class="mt-4 text-white/90 text-sm sm:text-base font-light max-w-2xl leading-relaxed mx-auto sm:mx-0">
                ${s.subtitle || hero.subtitle}
              </p>

              <p class="mt-5 font-serif text-xl sm:text-3xl lg:text-4xl tracking-wider text-brand-gold uppercase drop-shadow-[0_3px_12px_rgba(1,9,28,0.8)]">
                ${hero.tripTypes}
              </p>

              <div class="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs text-white/95">
                ${hero.highlights
                  .map(
                    (badge) => `
                    <span class="px-3.5 py-1.5 rounded-full bg-black/35 border border-white/20 backdrop-blur-sm">
                      ${badge}
                    </span>
                  `
                  )
                  .join("")}
              </div>

              <div class="mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-3.5">
                <a
                  href="${hero.primaryCtaHref}"
                  class="px-8 py-3.5 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-sm font-bold uppercase tracking-wider shadow-lg transition-all hover:-translate-y-0.5"
                >
                  ${hero.primaryCtaLabel}
                </a>
                <a
                  href="${waHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/35 text-white font-cta text-sm font-semibold uppercase tracking-wide backdrop-blur-sm transition-colors"
                >
                  ${hero.secondaryCtaLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      `
    )
    .join("");

  const dotsHtml = slides
    .map(
      (s, i) => `
        <button
          type="button"
          class="hero-dot ${i === 0 ? "is-active" : ""}"
          aria-label="Slide ${i + 1}: ${s.label}"
          data-dot="${i}"
        ></button>
      `
    )
    .join("");

  mount.innerHTML = `
    <section
      id="home"
      class="hero-banner relative overflow-hidden min-h-[680px] lg:min-h-[760px] flex items-center bg-brand-navy"
    >
      <div class="hero-slider-viewport">
        <div
          id="hero-slider-track"
          class="hero-slider-track"
          style="width: ${slideCount * 100}%;"
        >
          ${slidesHtml}
        </div>
      </div>

      <button type="button" id="hero-prev" aria-label="Slide sebelumnya" class="hero-arrow hero-arrow--prev">
        &#10094;
      </button>
      <button type="button" id="hero-next" aria-label="Slide berikutnya" class="hero-arrow hero-arrow--next">
        &#10095;
      </button>

      <div id="hero-dots" class="hero-dots hero-dots--overlay">${dotsHtml}</div>
    </section>
  `;

  const banner = document.getElementById("home");
  const topShell = document.getElementById("app-top-shell");
  const track = document.getElementById("hero-slider-track");
  const dotsWrap = document.getElementById("hero-dots");

  const syncHeroTopSpacing = () => {
    if (!topShell || !banner) return;
    if (window.scrollY <= 40) {
      const topH = topShell.getBoundingClientRect().height;
      banner.querySelectorAll(".hero-zoom-content").forEach((contentEl) => {
        contentEl.style.paddingTop = `${Math.ceil(topH + 28)}px`;
      });
    }
  };
  syncHeroTopSpacing();
  window.addEventListener("resize", syncHeroTopSpacing);

  let activeIndex = 0;
  let autoTimer = null;

  const goToSlide = (idx) => {
    activeIndex = (idx + slideCount) % slideCount;
    if (track) {
      track.style.transform = `translate3d(-${(activeIndex * 100) / slideCount}%, 0, 0)`;
    }
    if (dotsWrap) {
      dotsWrap.querySelectorAll("[data-dot]").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === activeIndex);
      });
    }
  };

  const resetAutoSlide = () => {
    if (autoTimer) window.clearInterval(autoTimer);
    if (slideCount > 1) {
      autoTimer = window.setInterval(() => goToSlide(activeIndex + 1), 4000);
    }
  };

  document.getElementById("hero-prev")?.addEventListener("click", () => {
    goToSlide(activeIndex - 1);
    resetAutoSlide();
  });
  document.getElementById("hero-next")?.addEventListener("click", () => {
    goToSlide(activeIndex + 1);
    resetAutoSlide();
  });
  dotsWrap?.querySelectorAll("[data-dot]").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.dot));
      resetAutoSlide();
    });
  });

  goToSlide(0);
  resetAutoSlide();
};
