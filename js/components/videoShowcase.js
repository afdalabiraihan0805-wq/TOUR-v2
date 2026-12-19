window.ABR = window.ABR || {};

(function initVideoShowcaseModule() {
  const TOTAL_DURATION = 20; // Total 20 detik
  const SCENES = [
    {
      id: "open-bromo",
      shortTitle: "Bromo",
      tag: "Bromo - Best Seller",
      title: "Bromo Sunrise",
      location: "Bromo, Jawa Timur",
      durationText: "2 Hari 1 Malam",
      priceText: "IDR 550.000 / org",
      startSec: 0,
      endSec: 7,
      image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=900&q=80",
      caption: "Sunrise Penanjakan, Jeep 4x4, Pasir Berbisik & Kawah Bromo"
    },
    {
      id: "open-dieng",
      shortTitle: "Dieng",
      tag: "Dieng - Negeri di Atas Awan",
      title: "Dieng Plateau",
      location: "Wonosobo, Jawa Tengah",
      durationText: "2 Hari 1 Malam",
      priceText: "IDR 350.000 / org",
      startSec: 7,
      endSec: 14,
      image: "https://images.unsplash.com/photo-1559628233-100c798642d4?auto=format&fit=crop&w=900&q=80",
      caption: "Golden Sunrise Sikunir, Candi Arjuna & Telaga Warna"
    },
    {
      id: "ga-ijen",
      shortTitle: "Ijen",
      tag: "Ijen - Api Biru Langka",
      title: "Kawah Ijen Blue Fire",
      location: "Banyuwangi, Jawa Timur",
      durationText: "2 Hari 1 Malam",
      priceText: "IDR 500.000 / org",
      startSec: 14,
      endSec: 20,
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
      caption: "Fenomena Blue Fire langka dunia & panorama kawah toska"
    }
  ];

  const getSceneIndexAtTime = (sec) => {
    const t = ((sec % TOTAL_DURATION) + TOTAL_DURATION) % TOTAL_DURATION;
    for (let i = 0; i < SCENES.length; i += 1) {
      if (t >= SCENES[i].startSec && t < SCENES[i].endSec) return i;
    }
    return 0;
  };

  const formatTime = (sec) => {
    const s = Math.min(TOTAL_DURATION, Math.max(0, Math.floor(sec)));
    return `00:${String(s).padStart(2, "0")}`;
  };

  window.ABR.renderVideoShowcase = function renderVideoShowcase(mountEl, options = {}) {
    if (!mountEl) return;

    // Clean up any previous animation instance attached to this mount
    if (typeof mountEl._vsCleanup === "function") {
      mountEl._vsCleanup();
    }

    const { variant = "wide", headingLabel = "Highlight Video Produk (20 Detik)" } = options;
    const isCard = variant === "card";
    const instanceId = `vs-${Math.random().toString(36).slice(2, 8)}`;

    const preloadImages = SCENES.map((scene) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = scene.image;
      return img;
    });

    const playlistHtml = SCENES.map(
      (scene, idx) => `
        <button
          type="button"
          data-vs-scene="${idx}"
          class="vs-chapter-btn ${idx === 0 ? "is-active" : ""}"
        >
          <img src="${scene.image}" alt="${scene.title}" class="vs-chapter-thumb" loading="lazy" />
          <div class="vs-chapter-meta">
            <span class="vs-chapter-tag">${scene.tag}</span>
            <span class="vs-chapter-title">${scene.title}</span>
            <span class="vs-chapter-sub">${scene.priceText} &bull; 00:${String(scene.startSec).padStart(2, "0")}–00:${String(scene.endSec).padStart(2, "0")}</span>
          </div>
        </button>
      `
    ).join("");

    if (isCard) {
      // Compact blog-integrated article-style card (fits cleanly inside #blog-grid between Article 1 & 2)
      mountEl.innerHTML = `
        <article class="vs-blog-card bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-shadow">
          <div class="vs-stage vs-stage--card">
            <img id="${instanceId}-fallback-img" src="${SCENES[0].image}" alt="${SCENES[0].title}" class="vs-fallback-img" />
            <video id="${instanceId}-video" class="vs-video-el" autoplay loop muted playsinline aria-label="Video produk 20 detik Bromo Dieng Ijen"></video>
            <div class="vs-stage-scrim"></div>
            <span class="vs-top-pill">VIDEO PRODUK &bull; 20 DETIK</span>
            <button type="button" id="${instanceId}-toggle" class="vs-play-pill" aria-label="Play atau jeda video">
              Jeda
            </button>
            <div class="vs-stage-caption">
              <span id="${instanceId}-tag" class="vs-scene-badge">${SCENES[0].tag}</span>
              <p id="${instanceId}-title" class="vs-stage-title">${SCENES[0].title}</p>
            </div>
            <div class="vs-progress-track">
              <div id="${instanceId}-progress" class="vs-progress-fill"></div>
            </div>
          </div>

          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <p class="text-xs text-slate-500 mb-2">
                Autoplay &bull; Loop <span id="${instanceId}-clock">00:00 / 00:20</span>
              </p>
              <h2 class="font-serif text-xl text-brand-navy leading-snug mb-2">
                Highlight 3 Trip Favorit: Bromo, Dieng &amp; Ijen
              </h2>
              <p id="${instanceId}-caption" class="text-sm text-slate-600 leading-relaxed mb-3">
                ${SCENES[0].caption}
              </p>
              <div class="flex flex-wrap gap-1.5 mb-4">
                ${SCENES.map(
                  (s, idx) => `
                    <button
                      type="button"
                      data-vs-scene="${idx}"
                      class="vs-mini-pill ${idx === 0 ? "is-active" : ""}"
                    >
                      ${s.tag}
                    </button>
                  `
                ).join("")}
              </div>
            </div>

            <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                id="${instanceId}-book"
                class="px-4 py-2 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-cta text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
              >
                Booking Sekarang
              </button>
              <button
                type="button"
                id="${instanceId}-detail"
                class="text-xs font-semibold text-brand-navy hover:text-brand-orange transition-colors cursor-pointer"
              >
                Detail Paket &rarr;
              </button>
            </div>
          </div>
        </article>
      `;
    } else {
      // Wide showcase panel for Home (between destination sections) and Opsi Menu (inside catalog)
      mountEl.innerHTML = `
        <div class="vs-wide-card">
          <div class="vs-wide-grid">
            <div class="vs-stage vs-stage--wide">
              <img id="${instanceId}-fallback-img" src="${SCENES[0].image}" alt="${SCENES[0].title}" class="vs-fallback-img" />
              <video id="${instanceId}-video" class="vs-video-el" autoplay loop muted playsinline aria-label="Video showcase 3 produk wisata ABR Tour total 20 detik"></video>
              <div class="vs-stage-scrim"></div>
              <div class="vs-wide-topbar">
                <span class="vs-top-pill">${headingLabel}</span>
                <span class="vs-loop-pill">Autoplay &bull; Loop</span>
              </div>
              <button type="button" id="${instanceId}-toggle" class="vs-play-pill" aria-label="Play atau jeda video">
                Jeda
              </button>
              <div class="vs-stage-caption">
                <span id="${instanceId}-tag" class="vs-scene-badge">${SCENES[0].tag}</span>
                <h3 id="${instanceId}-title" class="vs-stage-title vs-stage-title--lg">${SCENES[0].title}</h3>
                <p id="${instanceId}-caption" class="vs-stage-sub">${SCENES[0].caption}</p>
              </div>
              <div class="vs-progress-track">
                <div id="${instanceId}-progress" class="vs-progress-fill"></div>
              </div>
            </div>

            <div class="vs-wide-sidebar">
              <div class="vs-sidebar-head">
                <div>
                  <p class="vs-sidebar-eyebrow">Video Showcase 3 Destinasi</p>
                  <h2 class="vs-sidebar-heading">Bromo, Dieng &amp; Kawah Ijen</h2>
                </div>
                <span id="${instanceId}-clock" class="vs-clock-badge">00:00 / 00:20</span>
              </div>

              <div class="vs-chapter-list">
                ${playlistHtml}
              </div>

              <div class="vs-sidebar-actions">
                <button
                  type="button"
                  id="${instanceId}-book"
                  class="vs-book-btn"
                >
                  Booking Sekarang
                </button>
                <a
                  id="${instanceId}-wa"
                  href="https://wa.me/6287715903938?text=${encodeURIComponent(`Halo ABR Tour, saya ingin Booking Sekarang paket ${SCENES[0].title} (${SCENES[0].tag}).`)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="vs-wa-btn"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    const fallbackImgEl = document.getElementById(`${instanceId}-fallback-img`);
    const videoEl = document.getElementById(`${instanceId}-video`);
    const tagEl = document.getElementById(`${instanceId}-tag`);
    const titleEl = document.getElementById(`${instanceId}-title`);
    const captionEl = document.getElementById(`${instanceId}-caption`);
    const clockEl = document.getElementById(`${instanceId}-clock`);
    const progressEl = document.getElementById(`${instanceId}-progress`);
    const toggleBtn = document.getElementById(`${instanceId}-toggle`);
    const bookBtn = document.getElementById(`${instanceId}-book`);
    const detailBtn = document.getElementById(`${instanceId}-detail`);
    const waLink = document.getElementById(`${instanceId}-wa`);

    // Offscreen 1280x720 canvas driving a live 24fps <video autoplay loop muted playsinline> stream
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    let streamAttached = false;

    if (videoEl && typeof canvas.captureStream === "function") {
      try {
        const stream = canvas.captureStream(24);
        videoEl.srcObject = stream;
        videoEl.play().catch(() => {});
        streamAttached = true;
      } catch {
        streamAttached = false;
      }
    }

    let currentTime = 0;
    let lastTimestamp = null;
    let isPlaying = true;
    let activeIdx = -1;
    let rafId = 0;

    const drawCanvasFrame = (sceneIdx, localProgress) => {
      if (!ctx || !streamAttached) return;
      const scene = SCENES[sceneIdx];
      const img = preloadImages[sceneIdx];
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = "#0b132b";
      ctx.fillRect(0, 0, w, h);

      if (img && img.complete && img.naturalWidth > 0) {
        const scale = 1.0 + 0.08 * localProgress;
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = w / h;
        let dw = w * scale;
        let dh = h * scale;
        if (imgAspect > canvasAspect) {
          dw = dh * imgAspect;
        } else {
          dh = dw / imgAspect;
        }
        const dx = (w - dw) / 2;
        const dy = (h - dh) / 2;
        try {
          ctx.drawImage(img, dx, dy, dw, dh);
        } catch {
          // Fallback img element underneath remains visible
        }
      }
    };

    const syncSceneUI = (sceneIdx) => {
      const scene = SCENES[sceneIdx];
      if (!scene) return;
      if (activeIdx !== sceneIdx) {
        activeIdx = sceneIdx;
        if (fallbackImgEl) {
          fallbackImgEl.src = scene.image;
          fallbackImgEl.alt = scene.title;
        }
        if (tagEl) tagEl.textContent = scene.tag;
        if (titleEl) titleEl.textContent = scene.title;
        if (captionEl) captionEl.textContent = scene.caption;
        if (waLink) {
          waLink.href = `https://wa.me/6287715903938?text=${encodeURIComponent(
            `Halo ABR Tour, saya ingin Booking Sekarang paket ${scene.title} (${scene.tag}).`
          )}`;
        }
        mountEl.querySelectorAll("[data-vs-scene]").forEach((btn) => {
          btn.classList.toggle("is-active", Number(btn.dataset.vsScene) === sceneIdx);
        });
      }
    };

    const tick = (now) => {
      if (lastTimestamp === null) lastTimestamp = now;
      const dt = Math.min(0.1, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (isPlaying) {
        currentTime = (currentTime + dt) % TOTAL_DURATION;
      }

      const idx = getSceneIndexAtTime(currentTime);
      const scene = SCENES[idx];
      const segLen = scene.endSec - scene.startSec;
      const localProgress = Math.min(1, Math.max(0, (currentTime - scene.startSec) / segLen));

      syncSceneUI(idx);
      drawCanvasFrame(idx, localProgress);

      if (progressEl) {
        progressEl.style.width = `${((currentTime / TOTAL_DURATION) * 100).toFixed(2)}%`;
      }
      if (clockEl) {
        clockEl.textContent = `${formatTime(currentTime)} / 00:${TOTAL_DURATION}`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    mountEl.querySelectorAll("[data-vs-scene]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.vsScene) || 0;
        const scene = SCENES[idx];
        if (!scene) return;
        currentTime = scene.startSec + 0.05;
        syncSceneUI(idx);
      });
    });

    toggleBtn?.addEventListener("click", () => {
      isPlaying = !isPlaying;
      toggleBtn.textContent = isPlaying ? "Jeda" : "Putar";
      if (videoEl) {
        if (isPlaying) videoEl.play().catch(() => {});
        else videoEl.pause();
      }
    });

    const handleBookingClick = () => {
      const scene = SCENES[activeIdx >= 0 ? activeIdx : 0];
      if (!scene) return;
      if (window.ABR && typeof window.ABR.openDetailModal === "function") {
        window.ABR.openDetailModal(scene.id);
      } else {
        window.open(
          `https://wa.me/6287715903938?text=${encodeURIComponent(
            `Halo ABR Tour, saya ingin Booking Sekarang paket ${scene.title} (${scene.tag}).`
          )}`,
          "_blank",
          "noopener,noreferrer"
        );
      }
    };

    bookBtn?.addEventListener("click", handleBookingClick);
    detailBtn?.addEventListener("click", handleBookingClick);

    mountEl._vsCleanup = () => {
      window.cancelAnimationFrame(rafId);
      if (videoEl && videoEl.srcObject) {
        videoEl.srcObject.getTracks().forEach((track) => track.stop());
        videoEl.srcObject = null;
      }
    };
  };
})();
