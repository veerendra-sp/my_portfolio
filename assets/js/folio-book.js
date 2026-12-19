/* ============================================================================
   INTERACTIVE 3D ARCHIVAL FOLIO BOOK (Meng To Sketchbook × Folvra Pattern)
   ----------------------------------------------------------------------------
   Features:
   - Tactile 3D book cover & multi-spread pages (CSS 3D preserve-3d)
   - Live pointer/touch drag-to-open & page-curl hand gesture physics
   - Animated hand-swipe gesture guide on the closed cover
   - Spread 1: Developer Dossier (personal details) + Skills & Featured Work
   - Spread 2: SIH 2026 Certificate Details + Interactive Magnifying Loupe
   - Responsive single-page swipe mode on narrow mobile viewports
   ============================================================================ */

(function () {
  "use strict";

  const cfg = window.PORTFOLIO_CONFIG;
  const stage = document.getElementById("folio-stage");
  if (!cfg || !stage || (cfg.folio && cfg.folio.enabled === false)) {
    if (stage) stage.style.display = "none";
    return;
  }

  const folioCfg = cfg.folio || {};
  const hero = cfg.hero || {};
  const about = cfg.about || {};
  const skills = cfg.skills || { categories: [] };
  const education = cfg.education || { items: [] };
  const projects = cfg.projects || { items: [] };
  const certs = (cfg.certifications && cfg.certifications.items) || [];
  const primaryCert = certs[0] || {};
  const contact = cfg.contact || {};

  const TOTAL_SPREADS = 2; // 0 = Closed Cover, 1 = Profile & Work, 2 = SIH 2026 Certificate
  let currentSpread = 0;
  let mobilePage = 0; // 0..4 on narrow screens
  const TOTAL_MOBILE_PAGES = 5;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isMobileLayout() {
    return window.innerWidth <= 768;
  }

  // Hand gesture SVG icon (animated swipe cue)
  const HAND_SVG = `
    <svg class="folio-hand-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M21 18V8.5a2.5 2.5 0 0 1 5 0V20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M26 17.5V11a2.5 2.5 0 0 1 5 0v9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M31 18.5V13.5a2.5 2.5 0 0 1 5 0V27c0 7.5-5.5 13-12.5 13-4.6 0-8.6-2.4-11.2-6.2l-4.5-6.6a2.4 2.4 0 0 1 .7-3.4 2.5 2.5 0 0 1 3.4.6l3.1 4V14.5a2.5 2.5 0 0 1 5 0V20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const LOUPE_SVG = `
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      <line x1="11" y1="8" x2="11" y2="14"></line>
      <line x1="8" y1="11" x2="14" y2="11"></line>
    </svg>`;

  const EXTERNAL_SVG = `
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>`;

  // --------------------------------------------------------------------------
  // PAGE CONTENT BUILDERS
  // --------------------------------------------------------------------------
  function buildCoverFrontHtml() {
    return `
      <div class="folio-cover-surface">
        <div class="folio-cover-frame">
          <div class="folio-cover-top">
            <span class="folio-mono-tag">${esc(folioCfg.coverEdition || "EDITION 2026 • SHIVAMOGGA")}</span>
            <span class="folio-seal" aria-hidden="true">${esc(hero.initials || "VSP")}</span>
          </div>
          <div class="folio-cover-center">
            <p class="folio-cover-kicker">${esc(hero.fullName || "Veerendra S P.")}</p>
            <h3 class="folio-cover-title">${esc(folioCfg.coverTitle || "Archival Folio")}</h3>
            <p class="folio-cover-sub">${esc(folioCfg.coverSubtitle || "Profile, Selected Work & SIH 2026 Certificate")}</p>
          </div>
          <div class="folio-gesture-prompt" aria-hidden="true">
            <div class="folio-gesture-track">
              <span class="folio-gesture-arrow">←</span>
              <span class="folio-gesture-hand">${HAND_SVG}</span>
            </div>
            <span class="folio-gesture-label">Drag or tap cover to open book</span>
          </div>
        </div>
      </div>
    `;
  }

  function buildProfilePageHtml() {
    const eduItems = (education.items || [])
      .slice(0, 2)
      .map(
        (ed) => `
        <div class="folio-mini-row">
          <div class="folio-mini-title">${esc(ed.degree)}</div>
          <div class="folio-mini-sub">${esc(ed.institution)} • ${esc(ed.period)}</div>
        </div>`
      )
      .join("");

    const socialLinks = (hero.socials || [])
      .map(
        (s) =>
          `<a class="folio-link-chip" href="${esc(s.url)}" ${
            s.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'
          }>${esc(s.name)}</a>`
      )
      .join("");

    const resumeBtn =
      hero.primaryCta && hero.primaryCta.href
        ? `<a class="folio-link-chip folio-link-chip-solid" href="${esc(hero.primaryCta.href)}" ${
            hero.primaryCta.download ? "download" : ""
          }>${esc(hero.primaryCta.label || "Resume")}</a>`
        : "";

    return `
      <div class="folio-paper-page folio-page-left">
        <div class="folio-page-head">
          <span class="folio-mono-tag">01 / DOSSIER</span>
          <span class="folio-mono-tag">${esc(contact.location || "")}</span>
        </div>

        <div class="folio-profile-hero">
          ${
            hero.profileImage
              ? `<img class="folio-avatar" src="${esc(hero.profileImage)}" alt="${esc(hero.fullName)}" />`
              : `<div class="folio-avatar-monogram">${esc(hero.initials || "VSP")}</div>`
          }
          <div>
            <h4 class="folio-serif-heading">${esc(hero.fullName || "Veerendra S P.")}</h4>
            <p class="folio-role-line">${esc(about.focus || "Web Development & Python AI/ML")}</p>
            <p class="folio-availability">${esc(hero.availabilityBadge || "")}</p>
          </div>
        </div>

        <p class="folio-body-copy">${esc(hero.tagline || "")}</p>

        <div class="folio-subblock">
          <span class="folio-mono-label">ACADEMIC RECORD</span>
          ${eduItems}
        </div>

        <div class="folio-subblock">
          <span class="folio-mono-label">DIRECT LINKS</span>
          <div class="folio-chip-row">
            ${resumeBtn}
            ${socialLinks}
          </div>
        </div>

        <div class="folio-page-foot">
          <span>Page 01</span>
          <span class="folio-turn-cue">← Swipe right edge</span>
        </div>
      </div>
    `;
  }

  function buildWorkPageHtml() {
    const stackItems = (skills.categories || [])
      .map(
        (cat) => `
        <div class="folio-stack-group">
          <span class="folio-mono-label">${esc(cat.title)}</span>
          <div class="folio-chip-row">
            ${(cat.items || []).map((i) => `<span class="folio-paper-chip">${esc(i.name)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    const projectItems = (projects.items || [])
      .slice(0, 2)
      .map(
        (pr) => `
        <div class="folio-mini-row">
          <div class="folio-mini-title">${esc(pr.title)}</div>
          <div class="folio-mini-sub">${esc((pr.technologies || []).join(" · "))}</div>
        </div>`
      )
      .join("");

    return `
      <div class="folio-paper-page folio-page-right">
        <div class="folio-page-head">
          <span class="folio-mono-tag">02 / CRAFT &amp; WORK</span>
          <span class="folio-mono-tag">MITRA SOFTWARES</span>
        </div>

        <h4 class="folio-serif-heading">Skills &amp; Engineering Highlights</h4>
        <p class="folio-body-copy">${esc((about.paragraphs && about.paragraphs[1]) || "")}</p>

        <div class="folio-stack-grid">
          ${stackItems}
        </div>

        <div class="folio-subblock">
          <span class="folio-mono-label">FEATURED PROJECTS</span>
          ${projectItems}
        </div>

        <div class="folio-page-foot">
          <span class="folio-turn-cue-strong">Drag page left for SIH 2026 Certificate →</span>
          <span>Page 02</span>
        </div>
      </div>
    `;
  }

  function buildCertDetailsPageHtml() {
    const certSkills = (primaryCert.skills || [])
      .map((sk) => `<span class="folio-paper-chip">${esc(sk)}</span>`)
      .join("");
    const previewHref = primaryCert.previewUrl || primaryCert.imageOrPdfUrl || "";

    return `
      <div class="folio-paper-page folio-page-left">
        <div class="folio-page-head">
          <span class="folio-mono-tag">03 / CREDENTIAL</span>
          <span class="folio-mono-tag">${esc(primaryCert.date || "September 17, 2026")}</span>
        </div>

        <h4 class="folio-serif-heading">${esc(primaryCert.title || "Smart India Hackathon 2026 — Certificate of Participation")}</h4>
        <p class="folio-body-copy">${esc(primaryCert.issuer || "")}</p>

        ${
          certSkills
            ? `
          <div class="folio-subblock">
            <span class="folio-mono-label">KEY HIGHLIGHTS</span>
            <div class="folio-chip-row">${certSkills}</div>
          </div>`
            : ""
        }

        <div class="folio-subblock">
          <span class="folio-mono-label">INSPECT PLATE</span>
          <p class="folio-muted-note">Move or drag the magnifying lens over the certificate on the facing page to inspect seals and signatures up close.</p>
          ${
            previewHref
              ? `<div class="folio-cert-cta-row">
                  <a class="folio-preview-btn" href="${esc(previewHref)}" target="_blank" rel="noopener noreferrer">
                    ${EXTERNAL_SVG}
                    <span>Preview Link</span>
                  </a>
                </div>`
              : ""
          }
        </div>

        <div class="folio-page-foot">
          <span>Page 03</span>
          <span class="folio-turn-cue">← Swipe back to profile</span>
        </div>
      </div>
    `;
  }

  function buildCertPlatePageHtml() {
    const imgSrc = primaryCert.imageOrPdfUrl || "";
    const title = primaryCert.title || "Smart India Hackathon 2026 — Certificate of Participation";

    return `
      <div class="folio-paper-page folio-page-right">
        <div class="folio-page-head">
          <span class="folio-mono-tag">04 / CERTIFICATE PLATE</span>
          <button type="button" class="folio-loupe-toggle active" data-folio-loupe-toggle aria-pressed="true" title="Toggle magnifying glass">
            ${LOUPE_SVG}
            <span>Loupe ON</span>
          </button>
        </div>

        <div class="folio-cert-plate" data-folio-plate data-img="${esc(imgSrc)}" title="Move cursor or drag to magnify certificate">
          ${
            imgSrc
              ? `<img src="${esc(imgSrc)}" alt="${esc(title)}" draggable="false" />`
              : `<div class="folio-muted-note">No certificate image configured.</div>`
          }
          <div class="folio-loupe" data-folio-loupe aria-hidden="true"></div>
        </div>

        <div class="folio-plate-caption">
          <span>${esc(title)}</span>
          <button type="button" class="folio-text-link" data-folio-open-modal>Enlarge View ↗</button>
        </div>

        <div class="folio-page-foot">
          <span class="folio-turn-cue">Hover / drag plate to zoom 2.2×</span>
          <span>Page 04</span>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // RENDER STAGE & WIRE 3D INTERACTIONS
  // --------------------------------------------------------------------------
  stage.innerHTML = `
    <div class="folio-header-bar">
      <div class="folio-badge-pill">
        <span class="folio-badge-dot"></span>
        <span>Interactive Archival Folio</span>
      </div>
      <p class="folio-hint-text">Use a swipe / drag gesture (or click) to open the book, browse my details, and inspect the SIH 2026 certificate.</p>
    </div>

    <div class="folio-desk">
      <div class="folio-book-tilt" id="folio-book-tilt">
        <div class="folio-book" id="folio-book" data-spread="0">
          <div class="folio-spine-shadow" aria-hidden="true"></div>

          <!-- Stationary Right Backboard (Spread 2 Right: Certificate Plate + Loupe) -->
          <div class="folio-backboard" id="folio-backboard">
            ${buildCertPlatePageHtml()}
          </div>

          <!-- Leaf 1: Right of Spread 1 (Skills & Work) / Left of Spread 2 (SIH Details) -->
          <div class="folio-leaf" id="folio-leaf-1" data-leaf="1">
            <div class="folio-face folio-face-front">
              ${buildWorkPageHtml()}
              <div class="folio-curl-sheen" aria-hidden="true"></div>
            </div>
            <div class="folio-face folio-face-back">
              ${buildCertDetailsPageHtml()}
              <div class="folio-curl-sheen" aria-hidden="true"></div>
            </div>
          </div>

          <!-- Leaf 0: Front Cover / Left of Spread 1 (My Details) -->
          <div class="folio-leaf" id="folio-leaf-0" data-leaf="0">
            <div class="folio-face folio-face-front">
              ${buildCoverFrontHtml()}
              <div class="folio-curl-sheen" aria-hidden="true"></div>
            </div>
            <div class="folio-face folio-face-back">
              ${buildProfilePageHtml()}
              <div class="folio-curl-sheen" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile Single-Page Swipe View -->
      <div class="folio-mobile-deck" id="folio-mobile-deck" aria-label="Interactive Folio Pages">
        <div class="folio-mobile-slide" data-slide="0">${buildCoverFrontHtml()}</div>
        <div class="folio-mobile-slide" data-slide="1">${buildProfilePageHtml()}</div>
        <div class="folio-mobile-slide" data-slide="2">${buildWorkPageHtml()}</div>
        <div class="folio-mobile-slide" data-slide="3">${buildCertDetailsPageHtml()}</div>
        <div class="folio-mobile-slide" data-slide="4">${buildCertPlatePageHtml()}</div>
      </div>
    </div>

    <div class="folio-controls">
      <button type="button" class="btn btn-secondary btn-sm" id="folio-prev-btn">← Prev</button>

      <div class="folio-tabs" role="tablist" aria-label="Book spread shortcuts">
        <button type="button" class="folio-tab active" data-target-spread="0" data-target-mobile="0">Cover</button>
        <button type="button" class="folio-tab" data-target-spread="1" data-target-mobile="1">My Details</button>
        <button type="button" class="folio-tab" data-target-spread="2" data-target-mobile="3">SIH 2026 Certificate</button>
      </div>

      <button type="button" class="btn btn-primary btn-sm" id="folio-next-btn">Open Book →</button>
    </div>
  `;

  const book = document.getElementById("folio-book");
  const tilt = document.getElementById("folio-book-tilt");
  const leaf0 = document.getElementById("folio-leaf-0");
  const leaf1 = document.getElementById("folio-leaf-1");
  const backboard = document.getElementById("folio-backboard");
  const prevBtn = document.getElementById("folio-prev-btn");
  const nextBtn = document.getElementById("folio-next-btn");
  const tabs = Array.from(stage.querySelectorAll(".folio-tab"));
  const mobileDeck = document.getElementById("folio-mobile-deck");
  const mobileSlides = Array.from(stage.querySelectorAll(".folio-mobile-slide"));

  function syncBookVisuals() {
    book.setAttribute("data-spread", String(currentSpread));

    // Reset inline drag transforms and let CSS transitions snap smoothly
    leaf0.style.transform = currentSpread >= 1 ? "rotateY(-180deg)" : "rotateY(0deg)";
    leaf1.style.transform = currentSpread >= 2 ? "rotateY(-180deg)" : "rotateY(0deg)";
    leaf0.classList.toggle("is-flipped", currentSpread >= 1);
    leaf1.classList.toggle("is-flipped", currentSpread >= 2);

    // Layer ordering so flipped and unflipped stacks never clip
    if (currentSpread === 0) {
      leaf0.style.zIndex = "30";
      leaf1.style.zIndex = "20";
      backboard.style.zIndex = "10";
    } else if (currentSpread === 1) {
      leaf0.style.zIndex = "15";
      leaf1.style.zIndex = "30";
      backboard.style.zIndex = "10";
    } else {
      leaf0.style.zIndex = "10";
      leaf1.style.zIndex = "25";
      backboard.style.zIndex = "20";
    }

    // Mobile slides
    mobileSlides.forEach((slide, idx) => {
      slide.classList.toggle("active", idx === mobilePage);
    });

    // Controls & Tab sync
    if (isMobileLayout()) {
      prevBtn.disabled = mobilePage === 0;
      nextBtn.disabled = mobilePage === TOTAL_MOBILE_PAGES - 1;
      nextBtn.textContent = mobilePage === 0 ? "Open Book →" : mobilePage === TOTAL_MOBILE_PAGES - 1 ? "End" : "Next →";
      tabs.forEach((tab) => {
        const mTarget = Number(tab.dataset.targetMobile);
        const active =
          (mTarget === 0 && mobilePage === 0) ||
          (mTarget === 1 && (mobilePage === 1 || mobilePage === 2)) ||
          (mTarget === 3 && (mobilePage === 3 || mobilePage === 4));
        tab.classList.toggle("active", active);
      });
    } else {
      prevBtn.disabled = currentSpread === 0;
      nextBtn.disabled = currentSpread === TOTAL_SPREADS;
      nextBtn.textContent =
        currentSpread === 0
          ? "Open Book →"
          : currentSpread === TOTAL_SPREADS
          ? "Close ↺"
          : "Next Page →";
      if (currentSpread === TOTAL_SPREADS) {
        nextBtn.disabled = false;
      }
      tabs.forEach((tab) => {
        tab.classList.toggle("active", Number(tab.dataset.targetSpread) === currentSpread);
      });
    }
  }

  function goToSpread(next) {
    currentSpread = Math.max(0, Math.min(TOTAL_SPREADS, next));
    syncBookVisuals();
  }

  function goToMobilePage(next) {
    mobilePage = Math.max(0, Math.min(TOTAL_MOBILE_PAGES - 1, next));
    syncBookVisuals();
  }

  prevBtn.addEventListener("click", () => {
    if (isMobileLayout()) goToMobilePage(mobilePage - 1);
    else goToSpread(currentSpread - 1);
  });

  nextBtn.addEventListener("click", () => {
    if (isMobileLayout()) {
      goToMobilePage(mobilePage + 1);
    } else if (currentSpread === TOTAL_SPREADS) {
      goToSpread(0);
    } else {
      goToSpread(currentSpread + 1);
    }
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (isMobileLayout()) goToMobilePage(Number(tab.dataset.targetMobile));
      else goToSpread(Number(tab.dataset.targetSpread));
    });
  });

  // --------------------------------------------------------------------------
  // LIVE DRAG / SWIPE HAND GESTURE PHYSICS (Desktop 3D Book)
  // --------------------------------------------------------------------------
  let dragState = null;

  function pickDraggableLeaf(target) {
    // Do not hijack clicks on links, buttons, or the magnifying plate
    if (target.closest("a, button:not(.folio-cover-surface), [data-folio-plate]")) {
      return null;
    }

    const leafEl = target.closest(".folio-leaf");
    if (leafEl) {
      const idx = Number(leafEl.dataset.leaf);
      // Forward turn if unflipped & matches currentSpread; backward turn if flipped & idx === currentSpread - 1
      if (idx === currentSpread) return { leaf: leafEl, idx, dir: "forward" };
      if (idx === currentSpread - 1) return { leaf: leafEl, idx, dir: "backward" };
    }

    // Clicking on the backboard right page turns leaf 1 back if on spread 2? Only via left page or controls.
    return null;
  }

  book.addEventListener("pointerdown", (e) => {
    if (isMobileLayout() || e.button !== 0) return;
    const picked = pickDraggableLeaf(e.target);
    if (!picked) return;

    const bookRect = book.getBoundingClientRect();
    const halfWidth = Math.max(160, bookRect.width * 0.5);

    dragState = {
      ...picked,
      startX: e.clientX,
      startTime: performance.now(),
      moved: false,
      progress: picked.dir === "forward" ? 0 : 1,
      halfWidth,
    };

    picked.leaf.classList.add("is-dragging");
    picked.leaf.style.zIndex = "50";
    try {
      book.setPointerCapture(e.pointerId);
    } catch {}
  });

  book.addEventListener("pointermove", (e) => {
    if (dragState) {
      const dx = e.clientX - dragState.startX;
      if (Math.abs(dx) > 5) dragState.moved = true;

      let p;
      if (dragState.dir === "forward") {
        // Dragging left (negative dx) opens from 0 -> 1
        p = Math.max(0, Math.min(1, -dx / dragState.halfWidth));
      } else {
        // Dragging right (positive dx) closes from 1 -> 0
        p = Math.max(0, Math.min(1, 1 - dx / dragState.halfWidth));
      }
      dragState.progress = p;
      const deg = -180 * p;
      dragState.leaf.style.transform = `rotateY(${deg.toFixed(2)}deg)`;
      const sheen = Math.sin(p * Math.PI) * 0.32;
      dragState.leaf.style.setProperty("--curl-alpha", sheen.toFixed(3));
      return;
    }

    // Subtle Meng-To-style pointer tilt on desktop hover
    if (!isMobileLayout() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = tilt.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      const ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      tilt.style.transform = `rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4.5).toFixed(2)}deg)`;
    }
  });

  function finishDrag(e) {
    if (!dragState) return;
    const state = dragState;
    dragState = null;
    state.leaf.classList.remove("is-dragging");
    state.leaf.style.removeProperty("--curl-alpha");
    try {
      book.releasePointerCapture(e.pointerId);
    } catch {}

    if (!state.moved) {
      // Simple click/tap toggles the page cleanly
      if (state.dir === "forward") goToSpread(currentSpread + 1);
      else goToSpread(currentSpread - 1);
      return;
    }

    const elapsed = Math.max(1, performance.now() - state.startTime);
    const dx = e.clientX - state.startX;
    const velocity = Math.abs(dx) / elapsed;
    const fastSwipe = velocity > 0.45;

    if (state.dir === "forward") {
      if (state.progress > 0.25 || (fastSwipe && dx < -20)) goToSpread(currentSpread + 1);
      else syncBookVisuals();
    } else {
      if (state.progress < 0.75 || (fastSwipe && dx > 20)) goToSpread(currentSpread - 1);
      else syncBookVisuals();
    }
  }

  book.addEventListener("pointerup", finishDrag);
  book.addEventListener("pointercancel", finishDrag);
  book.addEventListener("pointerleave", () => {
    tilt.style.transform = "";
  });

  // Mobile Touch Swipe Hand Gesture
  let mobileSwipeStartX = 0;
  let mobileSwipeStartY = 0;
  mobileDeck.addEventListener(
    "touchstart",
    (e) => {
      if (!e.touches.length || e.target.closest("[data-folio-plate]")) return;
      mobileSwipeStartX = e.touches[0].clientX;
      mobileSwipeStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  mobileDeck.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches.length || !mobileSwipeStartX) return;
      const dx = e.changedTouches[0].clientX - mobileSwipeStartX;
      const dy = e.changedTouches[0].clientY - mobileSwipeStartY;
      mobileSwipeStartX = 0;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) goToMobilePage(mobilePage + 1);
        else goToMobilePage(mobilePage - 1);
      }
    },
    { passive: true }
  );

  // Tap on mobile cover slide opens page 1
  const mobileCoverSlide = mobileDeck.querySelector('[data-slide="0"]');
  if (mobileCoverSlide) {
    mobileCoverSlide.addEventListener("click", () => goToMobilePage(1));
  }

  // Keyboard arrows when folio is focused or hovered
  stage.setAttribute("tabindex", "0");
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      if (isMobileLayout()) goToMobilePage(mobilePage + 1);
      else goToSpread(currentSpread + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (isMobileLayout()) goToMobilePage(mobilePage - 1);
      else goToSpread(currentSpread - 1);
    }
  });

  // --------------------------------------------------------------------------
  // DRAGGABLE MAGNIFYING GLASS LOUPE ON CERTIFICATE PLATE
  // --------------------------------------------------------------------------
  let loupeEnabled = true;
  const ZOOM = 2.2;

  function wirePlates() {
    const plates = stage.querySelectorAll("[data-folio-plate]");
    const toggles = stage.querySelectorAll("[data-folio-loupe-toggle]");
    const modalBtns = stage.querySelectorAll("[data-folio-open-modal]");

    toggles.forEach((btn) => {
      btn.addEventListener("click", () => {
        loupeEnabled = !loupeEnabled;
        toggles.forEach((t) => {
          t.classList.toggle("active", loupeEnabled);
          t.setAttribute("aria-pressed", String(loupeEnabled));
          const span = t.querySelector("span");
          if (span) span.textContent = loupeEnabled ? "Loupe ON" : "Loupe OFF";
        });
        if (!loupeEnabled) {
          stage.querySelectorAll("[data-folio-loupe]").forEach((l) => l.classList.remove("visible"));
        }
      });
    });

    modalBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const previewBtn = document.querySelector(".cert-cover");
        if (previewBtn) previewBtn.click();
      });
    });

    plates.forEach((plate) => {
      const img = plate.querySelector("img");
      const loupe = plate.querySelector("[data-folio-loupe]");
      const src = plate.dataset.img;
      if (!img || !loupe || !src) return;

      loupe.style.backgroundImage = `url("${src}")`;

      const updateLoupe = (clientX, clientY) => {
        if (!loupeEnabled) return;
        const rect = img.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;

        const x = clientX - rect.left;
        const y = clientY - rect.top;
        if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
          loupe.classList.remove("visible");
          return;
        }

        const plateRect = plate.getBoundingClientRect();
        const loupeRadius = loupe.offsetWidth / 2 || 64;
        const left = clientX - plateRect.left - loupeRadius;
        const top = clientY - plateRect.top - loupeRadius;

        loupe.style.left = `${left}px`;
        loupe.style.top = `${top}px`;
        loupe.style.backgroundSize = `${rect.width * ZOOM}px ${rect.height * ZOOM}px`;
        loupe.style.backgroundPosition = `${-(x * ZOOM - loupeRadius)}px ${-(y * ZOOM - loupeRadius)}px`;
        loupe.classList.add("visible");
      };

      plate.addEventListener("pointermove", (e) => updateLoupe(e.clientX, e.clientY));
      plate.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        updateLoupe(e.clientX, e.clientY);
      });
      plate.addEventListener("pointerleave", () => loupe.classList.remove("visible"));
    });
  }

  wirePlates();
  window.addEventListener("resize", syncBookVisuals);
  syncBookVisuals();
})();
