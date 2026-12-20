/**
 * TuangCerita — cart.js
 * Merender papan menu dari TC_MENU_ITEMS, filter kategori, pencarian,
 * manajemen keranjang pesanan (tersimpan aman di localStorage), dan
 * pembuatan tautan pesan terformat rapi ke WhatsApp.
 */

(function () {
  "use strict";

  const CART_STORAGE_KEY = "tuangcerita_cart";
  const CART_META_KEY = "tuangcerita_cart_meta";

  const ui = window.TCUI;
  const utils = window.TCUtils;
  const items = window.TC_MENU_ITEMS || [];
  const categories = window.TC_CATEGORIES || ["Semua"];

  let activeCategory = "Semua";
  let searchQuery = "";
  let paymentMethod = "qris";
  let cart = loadCart();
  let customerMeta = loadMeta();

  function loadCart() {
    const raw = ui.safeGetStorage(CART_STORAGE_KEY);
    if (!raw) return {};
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function saveCart() {
    ui.safeSetStorage(CART_STORAGE_KEY, JSON.stringify(cart));
  }

  function loadMeta() {
    const raw = ui.safeGetStorage(CART_META_KEY);
    if (!raw) return { name: "", note: "" };
    try {
      const parsed = JSON.parse(raw);
      return {
        name: typeof parsed.name === "string" ? parsed.name : "",
        note: typeof parsed.note === "string" ? parsed.note : ""
      };
    } catch (_err) {
      return { name: "", note: "" };
    }
  }

  function saveMeta() {
    ui.safeSetStorage(CART_META_KEY, JSON.stringify(customerMeta));
  }

  function findMenuItem(id) {
    return items.find(function (item) {
      return item.id === id;
    });
  }

  function getFilteredItems() {
    const q = searchQuery.trim().toLowerCase();
    return items.filter(function (item) {
      const matchCat = activeCategory === "Semua" || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().indexOf(q) !== -1 ||
        item.description.toLowerCase().indexOf(q) !== -1 ||
        item.tags.some(function (t) {
          return t.toLowerCase().indexOf(q) !== -1;
        });
      return matchCat && matchQuery;
    });
  }

  function renderTabs() {
    const tabsEl = document.getElementById("menu-tabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = categories
      .map(function (cat) {
        const selected = cat === activeCategory;
        return (
          '<button type="button" role="tab" class="menu-tab" data-category="' +
          ui.escapeHtml(cat) +
          '" aria-selected="' +
          String(selected) +
          '">' +
          ui.escapeHtml(cat) +
          "</button>"
        );
      })
      .join("");
  }

  function renderMenuBoard() {
    const boardEl = document.getElementById("menu-board");
    if (!boardEl) return;

    const filtered = getFilteredItems();
    if (!filtered.length) {
      boardEl.innerHTML =
        '<div class="cart-empty">' +
        "<p>Menu yang dicari tidak ditemukan. Coba kata kunci lain atau pilih kategori Semua.</p>" +
        "</div>";
      return;
    }

    const groupOrder =
      activeCategory === "Semua"
        ? categories.filter(function (c) {
            return c !== "Semua";
          })
        : [activeCategory];

    const html = groupOrder
      .map(function (cat) {
        const groupItems = filtered.filter(function (item) {
          return item.category === cat;
        });
        if (!groupItems.length) return "";

        const rows = groupItems
          .map(function (item) {
            const qty = cart[item.id] || 0;
            const tagsLine = item.tags.length
              ? '<span class="meta-line">' +
                item.tags
                  .map(function (tag) {
                    const cls = tag === "Terlaris" ? "stamp stamp--accent" : "text-muted";
                    return '<span class="' + cls + '">' + ui.escapeHtml(tag) + "</span>";
                  })
                  .join('<span class="meta-line__sep" aria-hidden="true">·</span>') +
                "</span>"
              : "";

            const btnLabel = qty > 0 ? "Tambah (" + qty + ")" : "Tambah ke pesanan";

            return (
              '<article class="menu-item">' +
              '<div class="menu-item__info">' +
              '<div class="menu-item__top">' +
              '<h3 class="menu-item__name">' +
              ui.escapeHtml(item.name) +
              "</h3>" +
              tagsLine +
              "</div>" +
              '<p class="menu-item__desc">' +
              ui.escapeHtml(item.description) +
              "</p>" +
              "</div>" +
              '<div class="menu-item__aside">' +
              '<span class="menu-item__price tabular">' +
              utils.formatRupiah(item.price) +
              "</span>" +
              '<button type="button" class="btn btn--subtle btn--sm" data-add-item="' +
              ui.escapeHtml(item.id) +
              '">' +
              ui.escapeHtml(btnLabel) +
              "</button>" +
              "</div>" +
              "</article>"
            );
          })
          .join("");

        return (
          '<section class="menu-board__group" aria-label="' +
          ui.escapeHtml(cat) +
          '">' +
          '<div class="menu-board__heading">' +
          "<h2>" +
          ui.escapeHtml(cat) +
          "</h2>" +
          '<span class="menu-board__count tabular">' +
          groupItems.length +
          " item</span>" +
          "</div>" +
          rows +
          "</section>"
        );
      })
      .join("");

    boardEl.innerHTML = html;
  }

  function calculateCart() {
    const rows = [];
    let totalItems = 0;
    let totalPrice = 0;

    Object.keys(cart).forEach(function (id) {
      const qty = Number(cart[id]) || 0;
      const item = findMenuItem(id);
      if (!item || qty <= 0) return;
      const subtotal = item.price * qty;
      totalItems += qty;
      totalPrice += subtotal;
      rows.push({ item: item, qty: qty, subtotal: subtotal });
    });

    return { rows: rows, totalItems: totalItems, totalPrice: totalPrice };
  }

  function buildWhatsAppOrderMessage(summary) {
    const lines = [
      "Halo " + window.TCConfig.brand.name + ", saya ingin memesan:",
      ""
    ];

    summary.rows.forEach(function (row, idx) {
      lines.push(
        idx +
          1 +
          ". " +
          row.item.name +
          " x" +
          row.qty +
          " — " +
          utils.formatRupiah(row.subtotal)
      );
    });

    lines.push("");
    lines.push("Total: " + utils.formatRupiah(summary.totalPrice));
    if (paymentMethod === "qris" && window.TCConfig.payment) {
      lines.push(
        "Pembayaran: QRIS a.n. " +
          window.TCConfig.payment.merchantName +
          " (bukti transfer akan dilampirkan)"
      );
    } else {
      lines.push("Pembayaran: Bayar di kasir (tunai / QRIS / debit)");
    }
    if (customerMeta.name.trim()) {
      lines.push("Nama: " + customerMeta.name.trim());
    }
    if (customerMeta.note.trim()) {
      lines.push("Catatan: " + customerMeta.note.trim());
    }
    return lines.join("\n");
  }

  function renderCart() {
    const countEl = document.getElementById("cart-count");
    const listEl = document.getElementById("cart-list");
    const totalEl = document.getElementById("cart-total");
    const sendBtn = document.getElementById("cart-send-wa");
    const clearBtn = document.getElementById("cart-clear");

    if (!listEl) return;

    const summary = calculateCart();

    if (countEl) {
      countEl.textContent = summary.totalItems + " item";
    }
    if (totalEl) {
      totalEl.textContent = utils.formatRupiah(summary.totalPrice);
    }
    if (clearBtn) {
      clearBtn.hidden = summary.rows.length === 0;
    }

    if (!summary.rows.length) {
      listEl.innerHTML =
        '<div class="cart-empty">Keranjang masih kosong. Pilih menu di papan sebelah kiri untuk mulai memesan.</div>';
      if (sendBtn) {
        sendBtn.setAttribute("aria-disabled", "true");
        sendBtn.classList.add("btn--subtle");
        sendBtn.classList.remove("btn--primary");
      }
      return;
    }

    listEl.innerHTML = summary.rows
      .map(function (row) {
        return (
          '<div class="cart-row">' +
          '<div class="cart-row__top">' +
          "<span>" +
          ui.escapeHtml(row.item.name) +
          "</span>" +
          '<span class="tabular">' +
          utils.formatRupiah(row.subtotal) +
          "</span>" +
          "</div>" +
          '<div class="cart-row__bottom">' +
          '<span class="text-muted tabular">' +
          utils.formatRupiah(row.item.price) +
          " / porsi</span>" +
          '<div class="qty-control" role="group" aria-label="Atur jumlah ' +
          ui.escapeHtml(row.item.name) +
          '">' +
          '<button type="button" class="qty-control__btn" data-dec-item="' +
          ui.escapeHtml(row.item.id) +
          '" aria-label="Kurangi ' +
          ui.escapeHtml(row.item.name) +
          '">−</button>' +
          '<span class="qty-control__val tabular">' +
          row.qty +
          "</span>" +
          '<button type="button" class="qty-control__btn" data-inc-item="' +
          ui.escapeHtml(row.item.id) +
          '" aria-label="Tambah ' +
          ui.escapeHtml(row.item.name) +
          '">+</button>' +
          "</div>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    if (sendBtn) {
      sendBtn.setAttribute("aria-disabled", "false");
      sendBtn.classList.toggle("btn--primary", paymentMethod === "kasir");
      sendBtn.classList.toggle("btn--subtle", paymentMethod !== "kasir");
    }
  }

  function updateQuantity(id, delta) {
    const next = (Number(cart[id]) || 0) + delta;
    if (next <= 0) {
      delete cart[id];
    } else {
      cart[id] = next;
    }
    saveCart();
    renderMenuBoard();
    renderCart();
  }

  function init() {
    if (!document.getElementById("menu-board")) return;

    const tabsEl = document.getElementById("menu-tabs");
    const searchInput = document.getElementById("menu-search");
    const nameInput = document.getElementById("cart-name");
    const noteInput = document.getElementById("cart-note");
    const sendBtn = document.getElementById("cart-send-wa");
    const qrisBtn = document.getElementById("cart-open-qris");
    const qrisModal = document.getElementById("qris-modal");
    const qrisClose = document.getElementById("qris-close");
    const qrisConfirmWa = document.getElementById("qris-confirm-wa");
    const qrisTotalBox = document.getElementById("qris-total-box");
    const qrisTotalAmount = document.getElementById("qris-total-amount");
    const clearBtn = document.getElementById("cart-clear");
    const feedbackEl = document.getElementById("cart-feedback");

    function updatePayButtons() {
      document.querySelectorAll("[data-pay-method]").forEach(function (btn) {
        const isSelected = btn.getAttribute("data-pay-method") === paymentMethod;
        btn.setAttribute("aria-pressed", String(isSelected));
      });
      if (qrisBtn) {
        qrisBtn.hidden = paymentMethod !== "qris";
      }
      if (sendBtn) {
        sendBtn.classList.toggle("btn--primary", paymentMethod === "kasir");
        sendBtn.classList.toggle("btn--subtle", paymentMethod !== "kasir");
      }
    }

    function openQrisModal() {
      if (!qrisModal) return;
      const summary = calculateCart();
      if (qrisTotalBox && qrisTotalAmount) {
        qrisTotalBox.hidden = summary.totalPrice <= 0;
        qrisTotalAmount.textContent = utils.formatRupiah(summary.totalPrice);
      }
      if (qrisConfirmWa) {
        qrisConfirmWa.hidden = summary.rows.length === 0;
      }
      qrisModal.hidden = false;
      document.body.classList.add("lock-scroll");
      if (qrisClose) qrisClose.focus();
    }

    function closeQrisModal() {
      if (!qrisModal) return;
      qrisModal.hidden = true;
      document.body.classList.remove("lock-scroll");
    }

    function submitOrderToWhatsApp() {
      const summary = calculateCart();
      if (!summary.rows.length) {
        if (feedbackEl) {
          feedbackEl.hidden = false;
          feedbackEl.className = "form-feedback form-feedback--error";
          feedbackEl.textContent = "Pilih minimal satu item menu terlebih dahulu.";
        }
        return;
      }
      if (feedbackEl) feedbackEl.hidden = true;
      const url = utils.buildWhatsAppUrl(buildWhatsAppOrderMessage(summary));
      window.open(url, "_blank", "noopener,noreferrer");
    }

    if (nameInput) nameInput.value = customerMeta.name;
    if (noteInput) noteInput.value = customerMeta.note;

    renderTabs();
    renderMenuBoard();
    renderCart();
    updatePayButtons();

    document.addEventListener("click", function (event) {
      const payBtn = event.target.closest("[data-pay-method]");
      if (payBtn) {
        paymentMethod = payBtn.getAttribute("data-pay-method") || "qris";
        updatePayButtons();
      }
    });

    if (qrisBtn) qrisBtn.addEventListener("click", openQrisModal);
    if (qrisClose) qrisClose.addEventListener("click", closeQrisModal);
    if (qrisConfirmWa) qrisConfirmWa.addEventListener("click", submitOrderToWhatsApp);
    if (qrisModal) {
      qrisModal.addEventListener("click", function (event) {
        if (event.target === qrisModal) closeQrisModal();
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !qrisModal.hidden) closeQrisModal();
      });
    }

    if (tabsEl) {
      tabsEl.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-category]");
        if (!btn) return;
        activeCategory = btn.getAttribute("data-category") || "Semua";
        renderTabs();
        renderMenuBoard();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value || "";
        renderMenuBoard();
      });
    }

    document.addEventListener("click", function (event) {
      const addBtn = event.target.closest("[data-add-item]");
      if (addBtn) {
        const id = addBtn.getAttribute("data-add-item");
        const item = findMenuItem(id);
        updateQuantity(id, 1);
        if (item) ui.showToast(item.name + " ditambahkan ke pesanan.");
        return;
      }

      const incBtn = event.target.closest("[data-inc-item]");
      if (incBtn) {
        updateQuantity(incBtn.getAttribute("data-inc-item"), 1);
        return;
      }

      const decBtn = event.target.closest("[data-dec-item]");
      if (decBtn) {
        updateQuantity(decBtn.getAttribute("data-dec-item"), -1);
      }
    });

    if (nameInput) {
      nameInput.addEventListener("input", function () {
        customerMeta.name = nameInput.value;
        saveMeta();
      });
    }

    if (noteInput) {
      noteInput.addEventListener("input", function () {
        customerMeta.note = noteInput.value;
        saveMeta();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        cart = {};
        saveCart();
        renderMenuBoard();
        renderCart();
        ui.showToast("Keranjang dikosongkan.");
      });
    }

    if (sendBtn) {
      sendBtn.addEventListener("click", function () {
        const summary = calculateCart();
        if (!summary.rows.length) {
          if (feedbackEl) {
            feedbackEl.hidden = false;
            feedbackEl.className = "form-feedback form-feedback--error";
            feedbackEl.textContent = "Pilih minimal satu item menu terlebih dahulu.";
          }
          return;
        }
        if (feedbackEl) {
          feedbackEl.hidden = true;
        }
        const url = utils.buildWhatsAppUrl(buildWhatsAppOrderMessage(summary));
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
