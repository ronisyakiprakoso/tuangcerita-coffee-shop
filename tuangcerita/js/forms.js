/**
 * TuangCerita — forms.js
 * Validasi sisi klien dan pengiriman terformat ke WhatsApp untuk:
 * - Formulir reservasi meja (reservasi.html)
 * - Formulir kontak umum (kontak.html)
 * - Formulir newsletter (kontak.html)
 */

(function () {
  "use strict";

  const utils = window.TCUtils;
  const cfg = window.TCConfig;

  function setError(input, message) {
    if (!input) return;
    const errorEl = document.getElementById(input.id + "-error");
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  }

  function showFeedback(el, type, message) {
    if (!el) return;
    el.hidden = false;
    el.className = "form-feedback form-feedback--" + type;
    el.textContent = message;
  }

  function initReservationForm() {
    const form = document.getElementById("reservation-form");
    if (!form) return;

    const nameEl = document.getElementById("res-name");
    const dateEl = document.getElementById("res-date");
    const timeEl = document.getElementById("res-time");
    const guestsEl = document.getElementById("res-guests");
    const noteEl = document.getElementById("res-note");
    const feedbackEl = document.getElementById("res-feedback");

    // Set tanggal minimum hari ini
    if (dateEl) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateEl.min = yyyy + "-" + mm + "-" + dd;
      if (!dateEl.value) dateEl.value = dateEl.min;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      let valid = true;

      const name = (nameEl && nameEl.value.trim()) || "";
      const date = (dateEl && dateEl.value) || "";
      const time = (timeEl && timeEl.value) || "";
      const guests = Number(guestsEl && guestsEl.value) || 0;
      const note = (noteEl && noteEl.value.trim()) || "";

      if (name.length < 2) {
        setError(nameEl, "Masukkan nama lengkap minimal 2 huruf.");
        valid = false;
      } else {
        setError(nameEl, "");
      }

      if (!date) {
        setError(dateEl, "Pilih tanggal kedatangan.");
        valid = false;
      } else {
        setError(dateEl, "");
      }

      if (!time) {
        setError(timeEl, "Pilih jam kedatangan (00.00–23.59).");
        valid = false;
      } else {
        setError(timeEl, "");
      }

      if (guests < 1 || guests > 20) {
        setError(guestsEl, "Jumlah orang antara 1 sampai 20.");
        valid = false;
      } else {
        setError(guestsEl, "");
      }

      if (!valid) {
        showFeedback(feedbackEl, "error", "Periksa kembali kolom yang ditandai sebelum mengirim.");
        return;
      }

      const lines = [
        "Halo " + cfg.brand.name + ", saya ingin melakukan reservasi meja:",
        "",
        "Nama: " + name,
        "Tanggal: " + date,
        "Jam: " + time + " WIB",
        "Jumlah orang: " + guests + " orang"
      ];
      if (note) lines.push("Catatan: " + note);

      const url = utils.buildWhatsAppUrl(lines.join("\n"));
      showFeedback(
        feedbackEl,
        "success",
        "Data reservasi siap. WhatsApp dibuka untuk konfirmasi dengan tim kami."
      );
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameEl = document.getElementById("contact-name");
    const topicEl = document.getElementById("contact-topic");
    const messageEl = document.getElementById("contact-message");
    const feedbackEl = document.getElementById("contact-feedback");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      let valid = true;

      const name = (nameEl && nameEl.value.trim()) || "";
      const topic = (topicEl && topicEl.value) || "Pertanyaan umum";
      const message = (messageEl && messageEl.value.trim()) || "";

      if (name.length < 2) {
        setError(nameEl, "Masukkan nama Anda.");
        valid = false;
      } else {
        setError(nameEl, "");
      }

      if (message.length < 10) {
        setError(messageEl, "Tuliskan pesan minimal 10 karakter.");
        valid = false;
      } else {
        setError(messageEl, "");
      }

      if (!valid) {
        showFeedback(feedbackEl, "error", "Lengkapi kolom nama dan pesan terlebih dahulu.");
        return;
      }

      const lines = [
        "Halo " + cfg.brand.name + ",",
        "Topik: " + topic,
        "Nama: " + name,
        "",
        message
      ];

      showFeedback(
        feedbackEl,
        "success",
        "Pesan siap dikirim. WhatsApp dibuka agar Anda bisa melanjutkan percakapan."
      );
      window.open(utils.buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
    });
  }

  function initNewsletterForm() {
    const form = document.getElementById("newsletter-form");
    if (!form) return;

    const emailEl = document.getElementById("newsletter-email");
    const feedbackEl = document.getElementById("newsletter-feedback");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = (emailEl && emailEl.value.trim()) || "";

      if (!emailPattern.test(email)) {
        setError(emailEl, "Masukkan alamat email yang valid (contoh: nama@domain.com).");
        showFeedback(feedbackEl, "error", "Alamat email belum valid.");
        return;
      }

      setError(emailEl, "");
      if (window.TCUI) {
        window.TCUI.safeSetStorage("tuangcerita_newsletter_email", email);
      }
      showFeedback(
        feedbackEl,
        "success",
        "Terima kasih! Alamat " + email + " tercatat untuk info jadwal acara dan promo bulanan."
      );
      form.reset();
    });
  }

  function init() {
    initReservationForm();
    initContactForm();
    initNewsletterForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
