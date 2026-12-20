/**
 * TuangCerita — menu-data.js
 * Data seluruh item menu sebagai array objek terstruktur.
 * Tambah, ubah harga, atau tandai menu unggulan langsung dari sini.
 *
 * Properti tiap item:
 * - id          : pengenal unik (huruf kecil & tanda hubung)
 * - name        : nama menu
 * - category    : "Kopi" | "Non-kopi" | "Makanan" | "Camilan"
 * - price       : harga dalam Rupiah (angka bulat)
 * - description : deskripsi singkat, natural, spesifik
 * - tags        : array label opsional ("Terlaris", "Vegetarian", "Panas", "Dingin", dll.)
 * - featured    : true untuk ditampilkan di menu unggulan index.html (maks. 6 item)
 */

(function () {
  "use strict";

  const TC_CATEGORIES = ["Semua", "Kopi", "Non-kopi", "Makanan", "Camilan"];

  const TC_MENU_ITEMS = [
    /* ----------------------- KATEGORI: KOPI (8 item) ----------------------- */
    {
      id: "kopi-susu-tuangcerita",
      name: "Kopi Susu TuangCerita",
      category: "Kopi",
      price: 22000,
      description:
        "Espresso double shot dari biji Toraja dipadukan susu segar dan gula aren cair buatan sendiri.",
      tags: ["Terlaris", "Dingin"],
      featured: true
    },
    {
      id: "americano-toraja",
      name: "Americano Toraja",
      category: "Kopi",
      price: 20000,
      description:
        "Ekstraksi Toraja Sapan dengan karakter karamel ringan dan akhir rasa bersih. Tersedia panas atau es.",
      tags: ["Terlaris", "Panas / Dingin"],
      featured: true
    },
    {
      id: "manual-brew-v60-gayo",
      name: "Manual Brew V60 Gayo",
      category: "Kopi",
      price: 28000,
      description:
        "Seduh manual biji Aceh Gayo semi-washed dengan catatan gula aren dan cokelat hitam lembut.",
      tags: ["Terlaris", "Panas"],
      featured: true
    },
    {
      id: "manual-brew-kalita-flores",
      name: "Manual Brew Kalita Flores",
      category: "Kopi",
      price: 29000,
      description:
        "Biji Flores Bajawa proses honey diseduh dengan dripper Kalita menghasilkan rasa manis kacang panggang.",
      tags: ["Panas"],
      featured: false
    },
    {
      id: "espresso-double-shot",
      name: "Espresso Double Shot",
      category: "Kopi",
      price: 18000,
      description:
        "Dua takar ekstraksi kental biji Toraja dengan crema tebal untuk dorongan fokus cepat.",
      tags: ["Panas"],
      featured: false
    },
    {
      id: "cappuccino-oat",
      name: "Cappuccino Oat",
      category: "Kopi",
      price: 30000,
      description:
        "Espresso lembut berpadu busa susu oat hangat yang gurih dan ramah di perut.",
      tags: ["Vegetarian", "Panas"],
      featured: false
    },
    {
      id: "es-kopi-pandan",
      name: "Es Kopi Pandan",
      category: "Kopi",
      price: 25000,
      description:
        "Paduan kopi susu ringan dengan sirup daun pandan rebus alami yang harum tanpa rasa enek.",
      tags: ["Dingin"],
      featured: false
    },
    {
      id: "cold-brew-citrus",
      name: "Cold Brew Citrus",
      category: "Kopi",
      price: 27000,
      description:
        "Kopi rendam dingin 16 jam berkeasaman rendah ditambah perasan jeruk nipis dan irisan kulit jeruk.",
      tags: ["Dingin"],
      featured: false
    },

    /* --------------------- KATEGORI: NON-KOPI (6 item) --------------------- */
    {
      id: "matcha-latte-uji",
      name: "Matcha Latte Uji",
      category: "Non-kopi",
      price: 28000,
      description:
        "Bubuk matcha hijau murni tanpa perisa buatan yang dikocok halus bersama susu segar.",
      tags: ["Terlaris", "Panas / Dingin"],
      featured: true
    },
    {
      id: "cokelat-hitam-garut",
      name: "Cokelat Hitam Garut",
      category: "Non-kopi",
      price: 25000,
      description:
        "Seduhan kakao lokal 70% dengan rasa pahit-manis seimbang, cocok untuk menemani hujan malam.",
      tags: ["Vegetarian", "Panas / Dingin"],
      featured: false
    },
    {
      id: "teh-tarik-rempah",
      name: "Teh Tarik Rempah",
      category: "Non-kopi",
      price: 22000,
      description:
        "Teh hitam seduh pekat bersama susu kental manis tipis dan sentuhan kapulaga serta kayu manis.",
      tags: ["Panas / Dingin"],
      featured: false
    },
    {
      id: "lychee-yuzu-tea",
      name: "Lychee Yuzu Tea",
      category: "Non-kopi",
      price: 24000,
      description:
        "Teh melati dingin segar dengan potongan buah leci dan selai jeruk yuzu asam manis.",
      tags: ["Vegetarian", "Dingin"],
      featured: false
    },
    {
      id: "chai-latte-hangat",
      name: "Chai Latte Hangat",
      category: "Non-kopi",
      price: 26000,
      description:
        "Campuran teh hitam, jahe, cengkeh, dan susu panas berbusa lembut untuk menghangatkan badan.",
      tags: ["Vegetarian", "Panas"],
      featured: false
    },
    {
      id: "jahe-madu-lemon",
      name: "Jahe Madu Lemon",
      category: "Non-kopi",
      price: 21000,
      description:
        "Irisan jahe merah bakar diseduh air panas bersama madu murni dan perasan lemon segar.",
      tags: ["Vegetarian", "Panas"],
      featured: false
    },

    /* --------------------- KATEGORI: MAKANAN (5 item) ---------------------- */
    {
      id: "nasi-goreng-kampung-tuang",
      name: "Nasi Goreng Kampung Tuang",
      category: "Makanan",
      price: 34000,
      description:
        "Nasi goreng bumbu terasi ringan dengan suwiran ayam panggang, telur mata sapi, acar, dan kerupuk.",
      tags: ["Terlaris"],
      featured: true
    },
    {
      id: "rice-bowl-ayam-matah",
      name: "Rice Bowl Ayam Sambal Matah",
      category: "Makanan",
      price: 35000,
      description:
        "Nasi hangat dengan ayam goreng tepung renyah, sambal matah serai segar, dan telur orak-arik.",
      tags: ["Pedas ringan"],
      featured: false
    },
    {
      id: "mie-tek-tek-malam",
      name: "Mie Tek-Tek Malam",
      category: "Makanan",
      price: 30000,
      description:
        "Mie kuah kental berbumbu bawang putih dan kemiri, dilengkapi sawi hijau, kol, dan telur rebus.",
      tags: ["Panas"],
      featured: false
    },
    {
      id: "pasta-aglio-olio-jamur",
      name: "Pasta Aglio e Olio Jamur",
      category: "Makanan",
      price: 36000,
      description:
        "Spaghetti tumis minyak zaitun, bawang putih iris, cabai kering, dan jamur champignon panggang.",
      tags: ["Vegetarian"],
      featured: false
    },
    {
      id: "roti-bakar-telur-keju",
      name: "Roti Bakar Telur Keju",
      category: "Makanan",
      price: 26000,
      description:
        "Roti tawar tebal panggang mentega isi telur dadar lembut, keju cheddar leleh, dan saus sambal terpisah.",
      tags: ["Vegetarian"],
      featured: false
    },

    /* --------------------- KATEGORI: CAMILAN (5 item) ---------------------- */
    {
      id: "croissant-butter-hangat",
      name: "Croissant Butter Hangat",
      category: "Camilan",
      price: 22000,
      description:
        "Pastry berlapis renyah di luar dan lembut di dalam, dipanggang ulang sesaat sebelum disajikan.",
      tags: ["Terlaris", "Vegetarian"],
      featured: true
    },
    {
      id: "pisang-goreng-gula-aren",
      name: "Pisang Goreng Gula Aren",
      category: "Camilan",
      price: 20000,
      description:
        "Pisang kepok manis balut tepung tipis renyah dengan siraman gula aren hangat dan wijen sangrai.",
      tags: ["Vegetarian"],
      featured: false
    },
    {
      id: "kentang-goreng-rempah",
      name: "Kentang Goreng Rempah",
      category: "Camilan",
      price: 22000,
      description:
        "Kentang potong tebal renyah dengan taburan bawang putih bubuk, paprika asap, dan saus cocolan.",
      tags: ["Vegetarian"],
      featured: false
    },
    {
      id: "tahu-lada-garam",
      name: "Tahu Lada Garam",
      category: "Camilan",
      price: 19000,
      description:
        "Potongan tahu sutra goreng garing tumis bawang putih cincang, daun bawang, dan lada hitam kasar.",
      tags: ["Vegetarian", "Pedas ringan"],
      featured: false
    },
    {
      id: "brownies-fudge-cokelat",
      name: "Brownies Fudge Cokelat",
      category: "Camilan",
      price: 23000,
      description:
        "Potongan brownies padat berkilau dengan rasa cokelat pekat, paling pas disandingkan dengan Americano.",
      tags: ["Vegetarian"],
      featured: false
    }
  ];

  window.TC_CATEGORIES = TC_CATEGORIES;
  window.TC_MENU_ITEMS = TC_MENU_ITEMS;
})();
