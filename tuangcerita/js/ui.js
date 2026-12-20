/**
 * TuangCerita — ui.js
 * Interaksi antarmuka lintas halaman:
 * - Tema terang/gelap otomatis + pengalih manual (localStorage aman try/catch)
 * - Sinkronisasi navbar dan footer identik di semua halaman + penanda aktif
 * - Menu hamburger mobile dengan aksesibilitas keyboard & focus trap
 * - Accordion (FAQ)
 * - Carousel ulasan (sentuh, klik, panah keyboard)
 * - Lightbox galeri (Esc & panah keyboard)
 * - Notifikasi toast ringan
 */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "tuangcerita_theme";

  /* ------------------------------------------------------------------------
     Utilitas aman
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      // Abaikan jika browser memblokir storage (mode privat/kuota penuh)
    }
  }

  /* ------------------------------------------------------------------------
     1. Tema Terang / Gelap
     ------------------------------------------------------------------------ */
  function getEffectiveTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    if (theme === "dark" || theme === "light") {
      document.documentElement.setAttribute("data-theme", theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    updateThemeButtons();
  }

  function updateThemeButtons() {
    const current = getEffectiveTheme();
    const label = current === "dark" ? "Beralih ke mode terang" : "Beralih ke mode gelap";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.setAttribute("aria-pressed", String(current === "dark"));
    });
  }

  function initTheme() {
    const saved = safeGetStorage(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else {
      updateThemeButtons();
    }

    document.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-theme-toggle]");
      if (!btn) return;
      const next = getEffectiveTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      safeSetStorage(THEME_STORAGE_KEY, next);
    });

    // Ikuti perubahan tema perangkat jika pengguna belum menetapkan pilihan manual
    if (window.matchMedia) {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const onChange = function () {
        const stored = safeGetStorage(THEME_STORAGE_KEY);
        if (stored !== "dark" && stored !== "light") {
          updateThemeButtons();
        }
      };
      if (typeof media.addEventListener === "function") {
        media.addEventListener("change", onChange);
      }
    }
  }

  /* ------------------------------------------------------------------------
     2. Navbar & Footer Identik (di-render dari TCConfig)
     ------------------------------------------------------------------------ */
  function getCurrentPageId() {
    const bodyPage = document.body.getAttribute("data-page");
    if (bodyPage) return bodyPage;
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.replace(/\.html$/i, "") || "index";
  }

  function buildBrandMarkSvg() {
    return (
      '<svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<rect width="32" height="32" rx="4" fill="#1B1E21"/>' +
      '<path d="M8 10h13v9a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-9z" fill="none" stroke="#EAEBE6" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M21 12h2.5a2.5 2.5 0 0 1 0 5H21" fill="none" stroke="#EAEBE6" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M12.5 5.5v3M16.5 4.5v4" stroke="#D99A26" stroke-width="2" stroke-linecap="round"/>' +
      "</svg>"
    );
  }

  function buildThemeToggleSvg() {
    return (
      '<svg class="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
      "</svg>" +
      '<svg class="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="4"/>' +
      '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' +
      "</svg>"
    );
  }

  function renderNavbar() {
    const header = document.querySelector("[data-component='navbar']");
    if (!header || !window.TCConfig) return;

    const cfg = window.TCConfig;
    const currentId = getCurrentPageId();

    const navLinks = cfg.navigation
      .map(function (item) {
        const currentAttr = item.id === currentId ? ' aria-current="page"' : "";
        return (
          '<a class="site-nav__link" href="' +
          escapeHtml(item.href) +
          '"' +
          currentAttr +
          ">" +
          escapeHtml(item.label) +
          "</a>"
        );
      })
      .join("");

    const drawerLinks = cfg.navigation
      .concat([cfg.primaryCta])
      .map(function (item) {
        const isCurrent = item.id === currentId;
        const currentAttr = isCurrent ? ' aria-current="page"' : "";
        const marker = isCurrent ? '<span class="nav-drawer__marker">Aktif</span>' : "";
        return (
          '<a class="nav-drawer__link" href="' +
          escapeHtml(item.href) +
          '"' +
          currentAttr +
          ">" +
          "<span>" +
          escapeHtml(item.label) +
          "</span>" +
          marker +
          "</a>"
        );
      })
      .join("");

    const ctaCurrent = cfg.primaryCta.id === currentId ? ' aria-current="page"' : "";
    const waHref = window.TCUtils
      ? window.TCUtils.buildWhatsAppUrl(cfg.hero.waPrefill)
      : "https://wa.me/" + cfg.contact.whatsappNumber;

    header.className = "site-header";
    header.innerHTML =
      '<div class="container site-header__inner">' +
      '<a class="brand" href="index.html" aria-label="Beranda ' +
      escapeHtml(cfg.brand.name) +
      '">' +
      buildBrandMarkSvg() +
      "<span>" +
      escapeHtml(cfg.brand.name) +
      "</span>" +
      "</a>" +
      '<nav class="site-nav" aria-label="Navigasi utama">' +
      navLinks +
      "</nav>" +
      '<div class="header-actions">' +
      '<button type="button" class="icon-btn" data-theme-toggle aria-label="Beralih ke mode gelap">' +
      buildThemeToggleSvg() +
      "</button>" +
      '<a class="btn btn--primary btn--sm header-actions__cta" href="' +
      escapeHtml(cfg.primaryCta.href) +
      '"' +
      ctaCurrent +
      ">" +
      escapeHtml(cfg.primaryCta.label) +
      "</a>" +
      '<button type="button" class="icon-btn nav-toggle" id="nav-open-btn" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="nav-drawer">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M4 7h16M4 12h16M4 17h16"/>' +
      "</svg>" +
      "</button>" +
      "</div>" +
      "</div>";

    // Render drawer di luar <header> agar backdrop menutupi seluruh layar dengan benar
    let drawer = document.getElementById("nav-drawer");
    if (!drawer) {
      drawer = document.createElement("div");
      drawer.id = "nav-drawer";
      drawer.className = "nav-drawer";
      drawer.setAttribute("role", "dialog");
      drawer.setAttribute("aria-modal", "true");
      drawer.setAttribute("aria-label", "Menu navigasi");
      drawer.setAttribute("hidden", "");
      document.body.appendChild(drawer);
    }

    drawer.innerHTML =
      '<div class="nav-drawer__panel">' +
      '<div class="nav-drawer__top">' +
      '<span class="brand">' +
      buildBrandMarkSvg() +
      "<span>" +
      escapeHtml(cfg.brand.name) +
      "</span>" +
      "</span>" +
      '<button type="button" class="icon-btn" id="nav-close-btn" aria-label="Tutup menu navigasi">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M6 6l12 12M18 6L6 18"/>' +
      "</svg>" +
      "</button>" +
      "</div>" +
      '<nav class="nav-drawer__list" aria-label="Navigasi seluler">' +
      drawerLinks +
      "</nav>" +
      '<div class="nav-drawer__foot">' +
      '<p class="nav-drawer__meta">' +
      escapeHtml(cfg.hours.summary) +
      " · " +
      escapeHtml(cfg.location.city) +
      "</p>" +
      '<a class="btn btn--primary btn--block" href="' +
      escapeHtml(waHref) +
      '" target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>' +
      "</div>" +
      "</div>";
  }

  function renderFooter() {
    const footer = document.querySelector("[data-component='footer']");
    if (!footer || !window.TCConfig) return;

    const cfg = window.TCConfig;
    const currentId = getCurrentPageId();
    const year = new Date().getFullYear();

    const navItems = cfg.navigation
      .concat([cfg.primaryCta])
      .map(function (item) {
        const currentAttr = item.id === currentId ? ' aria-current="page"' : "";
        return (
          '<li><a class="site-footer__link" href="' +
          escapeHtml(item.href) +
          '"' +
          currentAttr +
          ">" +
          escapeHtml(item.label) +
          "</a></li>"
        );
      })
      .join("");

    const waHref = window.TCUtils
      ? window.TCUtils.buildWhatsAppUrl("Halo TuangCerita, saya ingin bertanya lebih lanjut.")
      : "https://wa.me/" + cfg.contact.whatsappNumber;

    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container">' +
      '<div class="site-footer__grid">' +
      "<div>" +
      '<a class="brand" href="index.html">' +
      buildBrandMarkSvg() +
      "<span>" +
      escapeHtml(cfg.brand.name) +
      "</span>" +
      "</a>" +
      '<p class="site-footer__desc">' +
      escapeHtml(cfg.brand.shortDesc) +
      "</p>" +
      "</div>" +
      "<div>" +
      '<h2 class="site-footer__heading">Halaman</h2>' +
      '<ul class="site-footer__list">' +
      navItems +
      "</ul>" +
      "</div>" +
      "<div>" +
      '<h2 class="site-footer__heading">Kontak</h2>' +
      '<ul class="site-footer__list">' +
      '<li><a class="site-footer__link tabular" href="' +
      escapeHtml(waHref) +
      '" target="_blank" rel="noopener noreferrer">WhatsApp ' +
      escapeHtml(cfg.contact.whatsappDisplay) +
      "</a></li>" +
      '<li><a class="site-footer__link" href="' +
      escapeHtml(cfg.contact.instagramUrl) +
      '" target="_blank" rel="noopener noreferrer">Instagram ' +
      escapeHtml(cfg.contact.instagramHandle) +
      "</a></li>" +
      '<li><a class="site-footer__link" href="mailto:' +
      escapeHtml(cfg.contact.email) +
      '">' +
      escapeHtml(cfg.contact.email) +
      "</a></li>" +
      "<li>" +
      escapeHtml(cfg.location.fullAddress) +
      "</li>" +
      "</ul>" +
      "</div>" +
      "<div>" +
      '<h2 class="site-footer__heading">Jam & Fasilitas</h2>' +
      '<ul class="site-footer__list">' +
      "<li>" +
      escapeHtml(cfg.hours.summary) +
      "</li>" +
      "<li>Colokan di setiap meja</li>" +
      "<li>WiFi cepat 150 Mbps</li>" +
      "<li>Biji kopi lokal</li>" +
      "</ul>" +
      "</div>" +
      "</div>" +
      '<div class="site-footer__bottom">' +
      "<span>© " +
      escapeHtml(year) +
      " " +
      escapeHtml(cfg.brand.name) +
      ". " +
      escapeHtml(cfg.footer.copyrightNote) +
      "</span>" +
      "<span>" +
      escapeHtml(cfg.location.street) +
      " · " +
      escapeHtml(cfg.location.city) +
      "</span>" +
      "</div>" +
      "</div>";
  }

  /* ------------------------------------------------------------------------
     3. Drawer Navigasi Mobile (keyboard & focus trap)
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const openBtn = document.getElementById("nav-open-btn");
    const drawer = document.getElementById("nav-drawer");
    const closeBtn = document.getElementById("nav-close-btn");
    if (!openBtn || !drawer || !closeBtn) return;

    let lastFocused = null;

    function getFocusable() {
      return Array.prototype.slice.call(
        drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
    }

    function openDrawer() {
      lastFocused = document.activeElement;
      drawer.hidden = false;
      // Picu reflow agar transisi transform & opacity berjalan mulus
      void drawer.offsetWidth;
      drawer.classList.add("is-open");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("lock-scroll");
      closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("lock-scroll");
      window.setTimeout(function () {
        if (!drawer.classList.contains("is-open")) {
          drawer.hidden = true;
        }
      }, 240);
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);

    drawer.addEventListener("click", function (event) {
      if (event.target === drawer) {
        closeDrawer();
      } else if (event.target.closest(".nav-drawer__link")) {
        closeDrawer();
      }
    });

    drawer.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // Tutup otomatis jika layar dilebarkan ke desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 960 && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Accordion (FAQ)
     ------------------------------------------------------------------------ */
  function initAccordions() {
    document.querySelectorAll("[data-accordion]").forEach(function (root) {
      const triggers = Array.prototype.slice.call(root.querySelectorAll(".accordion__trigger"));
      if (!triggers.length) return;

      triggers.forEach(function (trigger, index) {
        trigger.addEventListener("click", function () {
          const isExpanded = trigger.getAttribute("aria-expanded") === "true";
          const panelId = trigger.getAttribute("aria-controls");
          const panel = panelId ? document.getElementById(panelId) : null;

          // Tutup panel lain dalam grup yang sama agar tetap ringkas
          triggers.forEach(function (other) {
            if (other === trigger) return;
            other.setAttribute("aria-expanded", "false");
            const otherPanelId = other.getAttribute("aria-controls");
            const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
            if (otherPanel) otherPanel.hidden = true;
          });

          trigger.setAttribute("aria-expanded", String(!isExpanded));
          if (panel) panel.hidden = isExpanded;
        });

        trigger.addEventListener("keydown", function (event) {
          let targetIdx = -1;
          if (event.key === "ArrowDown") targetIdx = (index + 1) % triggers.length;
          if (event.key === "ArrowUp") targetIdx = (index - 1 + triggers.length) % triggers.length;
          if (event.key === "Home") targetIdx = 0;
          if (event.key === "End") targetIdx = triggers.length - 1;
          if (targetIdx >= 0) {
            event.preventDefault();
            triggers[targetIdx].focus();
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Carousel Ulasan (sentuh + tombol + panah keyboard)
     ------------------------------------------------------------------------ */
  function initCarousels() {
    document.querySelectorAll("[data-carousel]").forEach(function (root) {
      const viewport = root.querySelector(".carousel__viewport");
      const slides = Array.prototype.slice.call(root.querySelectorAll(".carousel__slide"));
      const prevBtn = root.querySelector("[data-carousel-prev]");
      const nextBtn = root.querySelector("[data-carousel-next]");
      const dotsWrap = root.querySelector(".carousel__dots");
      const liveRegion = root.querySelector("[data-carousel-status]");

      if (!viewport || !slides.length) return;

      let activeIndex = 0;

      function getStepWidth() {
        const first = slides[0];
        const styles = window.getComputedStyle(viewport);
        const gap = parseFloat(styles.columnGap || styles.gap || "24") || 0;
        return first.getBoundingClientRect().width + gap;
      }

      function updateDots() {
        if (!dotsWrap) return;
        const dots = dotsWrap.querySelectorAll(".carousel__dot");
        dots.forEach(function (dot, i) {
          dot.setAttribute("aria-selected", String(i === activeIndex));
        });
        if (liveRegion) {
          liveRegion.textContent = "Menampilkan ulasan " + (activeIndex + 1) + " dari " + slides.length;
        }
      }

      function goToSlide(idx) {
        const clamped = Math.max(0, Math.min(slides.length - 1, idx));
        activeIndex = clamped;
        const target = slides[clamped];
        viewport.scrollTo({
          left: target.offsetLeft - viewport.offsetLeft,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth"
        });
        updateDots();
      }

      // Bangun indikator titik otomatis
      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        slides.forEach(function (_slide, i) {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "carousel__dot";
          dot.setAttribute("role", "tab");
          dot.setAttribute("aria-label", "Lihat ulasan " + (i + 1));
          dot.setAttribute("aria-selected", String(i === 0));
          dot.addEventListener("click", function () {
            goToSlide(i);
          });
          dotsWrap.appendChild(dot);
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          goToSlide(activeIndex === 0 ? slides.length - 1 : activeIndex - 1);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          goToSlide((activeIndex + 1) % slides.length);
        });
      }

      // Dukungan navigasi keyboard kiri/kanan pada area carousel
      root.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goToSlide(activeIndex === 0 ? slides.length - 1 : activeIndex - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          goToSlide((activeIndex + 1) % slides.length);
        }
      });

      // Sinkronisasi indeks saat pengguna menggeser manual
      let scrollTimer = null;
      viewport.addEventListener(
        "scroll",
        function () {
          window.clearTimeout(scrollTimer);
          scrollTimer = window.setTimeout(function () {
            const step = getStepWidth();
            if (step <= 0) return;
            const inferred = Math.round(viewport.scrollLeft / step);
            activeIndex = Math.max(0, Math.min(slides.length - 1, inferred));
            updateDots();
          }, 80);
        },
        { passive: true }
      );
    });
  }

  /* ------------------------------------------------------------------------
     6. Lightbox Galeri (Esc & panah keyboard)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox-item]"));
    const modal = document.getElementById("lightbox");
    if (!triggers.length || !modal) return;

    const mediaBox = modal.querySelector("[data-lightbox-media]");
    const captionEl = modal.querySelector("[data-lightbox-caption]");
    const counterEl = modal.querySelector("[data-lightbox-counter]");
    const closeBtn = modal.querySelector("[data-lightbox-close]");
    const prevBtn = modal.querySelector("[data-lightbox-prev]");
    const nextBtn = modal.querySelector("[data-lightbox-next]");

    let activeIndex = 0;
    let lastTrigger = null;

    function renderSlide(idx) {
      activeIndex = (idx + triggers.length) % triggers.length;
      const item = triggers[activeIndex];
      const visual = item.querySelector("[data-lightbox-source]");
      const caption = item.getAttribute("data-caption") || "";
      const title = item.getAttribute("data-title") || "";

      if (mediaBox && visual) {
        mediaBox.innerHTML = "";
        mediaBox.appendChild(visual.cloneNode(true));
      }
      if (captionEl) {
        captionEl.textContent = title ? title + " — " + caption : caption;
      }
      if (counterEl) {
        counterEl.textContent = activeIndex + 1 + " / " + triggers.length;
      }
    }

    function openLightbox(idx, trigger) {
      lastTrigger = trigger;
      renderSlide(idx);
      modal.hidden = false;
      document.body.classList.add("lock-scroll");
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      modal.hidden = true;
      document.body.classList.remove("lock-scroll");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    triggers.forEach(function (trigger, idx) {
      trigger.addEventListener("click", function () {
        openLightbox(idx, trigger);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        renderSlide(activeIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        renderSlide(activeIndex + 1);
      });
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
      if (modal.hidden) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        renderSlide(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        renderSlide(activeIndex + 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Toast Notifikasi
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(message) {
    let el = document.getElementById("tc-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "tc-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Inisialisasi saat DOM siap
     ------------------------------------------------------------------------ */
  function init() {
    renderNavbar();
    renderFooter();
    initTheme();
    initMobileNav();
    initAccordions();
    initCarousels();
    initLightbox();
  }

  // Jalankan penerapan tema secepat mungkin untuk mencegah kedipan warna
  const initialSaved = safeGetStorage(THEME_STORAGE_KEY);
  if (initialSaved === "dark" || initialSaved === "light") {
    document.documentElement.setAttribute("data-theme", initialSaved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.TCUI = {
    escapeHtml: escapeHtml,
    showToast: showToast,
    safeGetStorage: safeGetStorage,
    safeSetStorage: safeSetStorage,
    initAccordions: initAccordions,
    initCarousels: initCarousels,
    initLightbox: initLightbox
  };
})();
