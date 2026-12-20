/**
 * TuangCerita — config.js
 * Sumber data tunggal untuk seluruh identitas bisnis, teks utama, promo,
 * acara, ulasan, galeri, FAQ, dan tautan navigasi.
 * Pemilik kafe cukup mengedit file ini tanpa membongkar kode halaman.
 */

(function () {
  "use strict";

  const TCConfig = {
    brand: {
      name: "TuangCerita",
      shortDesc:
        "Kafe kerja 24 jam di Tangerang Kota dengan suasana tenang, lantai beton hangat, biji kopi lokal, dan colokan di setiap meja.",
      concept: "Kafe tempat kerja yang tenang dengan estetika industrial hangat",
      targetAudience: "Mahasiswa dan pekerja remote usia 18–35 tahun",
      foundedYear: 2023,
      siteUrl: "https://tuangcerita.example" // Ganti dengan domain asli saat deploy
    },

    contact: {
      whatsappDisplay: "0896-8193-6591",
      whatsappNumber: "6289681936591",
      instagramHandle: "@Sh1motoki",
      instagramUrl: "https://instagram.com/Sh1motoki",
      email: "Ronisprakoso@gmail.com"
    },

    payment: {
      qrisImage: "assets/img/qris-tuangcerita.png",
      merchantName: "RONI SYAKI PRAKOSO",
      nmid: "ID1026669163044",
      provider: "GoPay Merchant (QRIS / GPN)",
      accepted: "GoPay, BCA, Mandiri, BNI, BRI, dan bank/e-wallet berlogo QRIS"
    },

    location: {
      street: "Jalan Villa Mutiara Pluit",
      city: "Tangerang Kota",
      province: "Banten",
      country: "Indonesia",
      fullAddress: "Jalan Villa Mutiara Pluit, Tangerang Kota, Banten",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Jalan+Villa+Mutiara+Pluit+Tangerang+Kota+Banten",
      landmarkNote: "Dekat akses utama kawasan Villa Mutiara Pluit, mudah dijangkau motor dan mobil."
    },

    hours: {
      label: "Buka 24 jam",
      summary: "Setiap hari, 24 jam",
      detail: "Senin sampai Minggu, pukul 00.00–24.00 WIB",
      schemaOpeningHours: "Mo-Su 00:00-23:59",
      nightNote: "Barista dan dapur camilan tetap siaga penuh saat sesi kerja malam."
    },

    facilities: [
      {
        title: "WiFi stabil 150 Mbps",
        detail: "Dua jalur akses terpisah untuk meeting video dan unggah berkas besar."
      },
      {
        title: "Colokan di setiap meja",
        detail: "Stopkontak terpasang rapi di meja panjang maupun meja sudut dua orang."
      },
      {
        title: "Biji kopi lokal pilihan",
        detail: "Disangrai segar setiap minggu dari petani Gayo, Toraja, dan Flores."
      },
      {
        title: "Area tenang & ruang diskusi",
        detail: "Zonasi meja dipisahkan agar fokus kerja tidak terganggu obrolan kelompok."
      }
    ],

    // Navigasi utama (dipakai identik oleh navbar dan footer di semua halaman)
    navigation: [
      { id: "index", label: "Beranda", href: "index.html" },
      { id: "menu", label: "Menu", href: "menu.html" },
      { id: "tentang", label: "Tentang", href: "tentang.html" },
      { id: "galeri", label: "Galeri", href: "galeri.html" },
      { id: "acara", label: "Acara", href: "acara.html" },
      { id: "kontak", label: "Kontak", href: "kontak.html" }
    ],

    primaryCta: {
      id: "reservasi",
      label: "Reservasi",
      href: "reservasi.html"
    },

    hero: {
      headline: "Ruang kerja tenang, kopi lokal, dan lampu hangat sampai pagi.",
      subheadline:
        "Tempat duduk nyaman untuk menyelesaikan skripsi, sprint kerja remote, atau rapat singkat kapan saja di Jalan Villa Mutiara Pluit.",
      badge: "Buka 24 jam setiap hari",
      primaryBtn: "Lihat Menu",
      secondaryBtn: "Pesan via WhatsApp",
      waPrefill:
        "Halo TuangCerita, saya ingin bertanya tentang menu dan ketersediaan meja hari ini."
    },

    storyTeaser: {
      heading: "Dibangun untuk mereka yang butuh duduk lama tanpa terburu-buru.",
      body:
        "TuangCerita berawal dari kebiasaan para pendirinya mencari kedai kopi yang tetap tenang lewat tengah malam. Kami memadukan dinding beton terbuka, meja baja kokoh, dan cahaya lampu kuning agar mata tidak cepat lelah saat menatap layar.",
      linkLabel: "Baca cerita lengkap",
      linkHref: "tentang.html"
    },

    // Promo mingguan (tampil di index.html dan acara.html)
    promos: [
      {
        id: "paket-fokus-pagi",
        title: "Paket Fokus Pagi",
        schedule: "Senin–Jumat, 07.00–11.00",
        priceLabel: "Rp35.000",
        summary: "Satu Kopi Susu TuangCerita atau Americano Toraja ditambah Croissant Butter hangat.",
        note: "Berlaku makan di tempat dan bawa pulang."
      },
      {
        id: "begadang-produktif",
        title: "Teman Kerja Malam",
        schedule: "Setiap hari, 22.00–04.00",
        priceLabel: "Diskon 15%",
        summary: "Potongan untuk minuman Manual Brew dan camilan hangat bagi pengunjung yang bekerja malam.",
        note: "Cukup tunjukkan laptop atau kartu mahasiswa saat memesan di kasir."
      },
      {
        id: "selasa-non-kopi",
        title: "Selasa Santai Non-Kopi",
        schedule: "Setiap Selasa, seharian",
        priceLabel: "Beli 2 hemat Rp10.000",
        summary: "Bebas pilih kombinasi Matcha Latte Uji, Cokelat Hitam Garut, atau Teh Tarik Rempah.",
        note: "Cocok untuk kerja kelompok atau jeda tanpa kafein."
      }
    ],

    // Acara rutin (dipakai di acara.html)
    events: [
      {
        id: "coworking-night",
        type: "Sesi Kerja Bareng",
        title: "Co-Working Night Tangerang",
        schedule: "Setiap Rabu · 20.00–00.00 WIB",
        location: "Area Meja Panjang Lantai 1",
        fee: "Gratis (cukup pesan 1 minuman)",
        description:
          "Sesi kerja fokus bareng sistem Pomodoro 50 menit kerja dan 10 menit istirahat. Peserta bisa saling tukar umpan balik desain, kode, atau draf tulisan di waktu jeda."
      },
      {
        id: "workshop-latte-art",
        type: "Workshop",
        title: "Dasar Latte Art & Kalibrasi Espresso",
        schedule: "Sabtu minggu ke-2 · 15.00–17.30 WIB",
        location: "Meja Bar Utama",
        fee: "Rp125.000 / peserta (maks. 8 orang)",
        description:
          "Belajar langsung teknik steaming susu, menuang pola hati dan tulip, serta mengenal rasio seduh dasar bersama head barista kami."
      },
      {
        id: "live-music-akustik",
        type: "Musik Akustik",
        title: "Malam Akustik Pelan",
        schedule: "Setiap Jumat · 20.30–22.30 WIB",
        location: "Sudut Teras Industrial",
        fee: "Gratis masuk",
        description:
          "Penampilan gitar dan vokal akustik lokal dengan volume terkendali. Dirancang menemani obrolan santai tanpa mengganggu pengunjung yang masih bekerja di dalam."
      }
    ],

    // Ulasan realistis untuk carousel di index.html
    testimonials: [
      {
        name: "Nadia Putri Rahma",
        role: "Mahasiswa Tingkat Akhir, Tangerang",
        quote:
          "Saya sering revisi bab empat lewat jam 11 malam di sini. Lampunya hangat di mata, WiFi tidak putus saat unggah dokumen, dan tidak pernah merasa dikejar untuk pindah meja."
      },
      {
        name: "Bima Prakarsa",
        role: "Frontend Developer, Kerja Remote",
        quote:
          "Hal paling membantu di TuangCerita adalah colokan yang benar-benar ada di setiap meja. Americano Toraja dan Nasi Goreng Kampungnya jadi andalan setiap sprint akhir pekan."
      },
      {
        name: "Raka Mahendra",
        role: "Desainer UI/UX",
        quote:
          "Suasananya industrial tapi tidak dingin. Musiknya pelan, jarak antar meja cukup lega untuk buka dua perangkat sekaligus, jadi enak buat panggilan klien."
      },
      {
        name: "Siti Khairunnisa",
        role: "Penulis Lepas",
        quote:
          "Kadang tidak ingin minum kopi, jadi Matcha Latte Uji dan Jahe Madu Lemon jadi penyelamat. Buka 24 jam juga memudahkan saat tenggat datang dini hari."
      },
      {
        name: "Dimas Arya Wibowo",
        role: "Mahasiswa Arsitektur",
        quote:
          "Meja panjangnya kokoh buat bentang sketsa dan bawa laptop bareng teman. Pisang Goreng Gula Aren dan Kopi Susu TuangCerita sudah seperti paket wajib."
      },
      {
        name: "Larasati Wulandari",
        role: "Digital Marketer",
        quote:
          "Ikut Co-Working Night hari Rabu ternyata bikin pekerjaan yang numpuk beres semua sebelum tengah malam. Baristanya ramah dan hafal pesanan tanpa ribet."
      }
    ],

    // Data halaman tentang.html
    about: {
      storyParagraphs: [
        "TuangCerita dibuka pada tahun 2023 di Jalan Villa Mutiara Pluit sebagai jawaban atas kebutuhan sederhana warga Tangerang Kota: sebuah kedai kopi yang bisa diandalkan sebagai meja kerja pagi maupun dini hari.",
        "Banyak tempat kerja nyaman tutup terlalu cepat, sementara tempat yang buka 24 jam sering terasa terlalu bising atau minim stopkontak. Karena itu kami merancang ruang dengan akustik sederhana, kursi ergonomis, meja baja lebar, dan pencahayaan kuning hangat.",
        "Semua biji kopi kami bersumber dari sangrai lokal Indonesia. Kami tidak mengejar istilah rumit—cukup memastikan setiap cangkir diseduh dengan takaran konsisten dan harga yang masih masuk akal untuk kantong mahasiswa."
      ],
      values: [
        {
          title: "Tenang untuk berpikir",
          detail: "Volume musik dijaga rendah dan tata letak meja memberi ruang privasi saat bekerja."
        },
        {
          title: "Jujur pada bahan baku",
          detail: "Biji kopi Nusantara yang jelas asal kebunnya dan susu segar tanpa pemanis berlebih."
        },
        {
          title: "Ramah kantong & waktu",
          detail: "Harga transparan dengan fasilitas WiFi cepat serta colokan tanpa biaya tambahan."
        }
      ],
      team: [
        {
          name: "Rendi Saputra",
          role: "Head Barista & Roastery Liaison",
          bio: "Menangani kalibrasi espresso harian dan mencicipi batch baru dari petani lokal sebelum masuk papan menu."
        },
        {
          name: "Alya Kusuma",
          role: "Barista Shift Malam",
          bio: "Penjaga setia sesi begadang. Spesialis manual brew V60 dan selalu siap merekomendasikan minuman tanpa kafein."
        },
        {
          name: "Bagas Darmawan",
          role: "Penanggung Jawab Dapur & Komunitas",
          bio: "Meracik menu makanan hangat untuk jam makan malam sekaligus mengoordinasi sesi Co-Working Night setiap Rabu."
        }
      ],
      beans: [
        {
          origin: "Aceh Gayo",
          process: "Semi-Washed",
          notes: "Gula aren, cokelat hitam, akhir rasa bersih",
          brew: "V60 / Kalita Wave"
        },
        {
          origin: "Toraja Sapan",
          process: "Full-Washed",
          notes: "Rempah ringan, karamel, bodi sedang",
          brew: "Espresso & Americano"
        },
        {
          origin: "Flores Bajawa",
          process: "Honey Process",
          notes: "Kacang panggang, jeruk manis, lembut",
          brew: "Kalita Wave / Cold Brew"
        }
      ],
      brewingMethods: [
        {
          name: "Espresso Base",
          detail: "Rasio 1:2 pada suhu 93°C untuk menghasilkan crema padat yang pas dipadukan susu atau es."
        },
        {
          name: "Manual Brew V60 & Kalita",
          detail: "Tuangan bertahap selama 2 menit 45 detik agar karakter manis alami biji lokal keluar jernih."
        },
        {
          name: "Cold Brew 16 Jam",
          detail: "Direndam air dingin selama 16 jam untuk tingkat keasaman rendah yang ramah di lambung saat bekerja lama."
        }
      ]
    },

    // Galeri (menggunakan foto lokal di assets/img/ yang siap diganti pemilik)
    gallery: [
      {
        id: "ruang-utama",
        title: "Meja Panjang Industrial",
        category: "Interior",
        alt: "Interior TuangCerita dengan dinding beton, rak baja hitam, meja kayu panjang, dan lampu kerja hangat",
        caption: "Meja kerja bersama dengan stopkontak terpasang rapi di sepanjang sisi tengah.",
        theme: "long-table",
        photoSrc: "assets/img/hero-cafe.webp"
      },
      {
        id: "bar-kopi",
        title: "Meja Bar Beton",
        category: "Bar",
        alt: "Barista menyeduh kopi manual di meja bar beton dengan mesin espresso dan lampu gantung kuning",
        caption: "Area racik espresso dan seduh manual dengan pencahayaan hangat terfokus.",
        theme: "coffee-bar",
        photoSrc: "assets/img/coffee-bar.webp"
      },
      {
        id: "sudut-tenang",
        title: "Sudut Fokus 2 Kursi",
        category: "Interior",
        alt: "Sudut kafe malam hari dengan lampu gantung hangat, laptop, headphone, dan colokan di bawah meja",
        caption: "Pilihan meja untuk panggilan video atau kerja malam tanpa distraksi.",
        theme: "quiet-corner",
        photoSrc: "assets/img/night-workspace.webp"
      },
      {
        id: "manual-brew",
        title: "Seduh Manual V60",
        category: "Kopi",
        alt: "Teko leher angsa hitam menuang air panas ke dripper V60 keramik di atas server kaca",
        caption: "Penyeduhan perlahan menggunakan biji Aceh Gayo dan Flores Bajawa.",
        theme: "pour-over",
        photoSrc: "assets/img/manual-brew.webp"
      },
      {
        id: "sesi-malam",
        title: "Kopi Susu Gula Aren",
        category: "Menu",
        alt: "Segelas es kopi susu gula aren berlapis di atas meja baja gelap dengan pencahayaan samping hangat",
        caption: "Espresso double shot Toraja berpadu susu segar dan gula aren cair buatan sendiri.",
        theme: "night-shift",
        photoSrc: "assets/img/kopi-susu.webp"
      },
      {
        id: "menu-andalan",
        title: "Croissant & Cappuccino",
        category: "Menu",
        alt: "Croissant butter hangat di piring keramik gelap bersama secangkir cappuccino di atas nampan baja",
        caption: "Pasangan pagi favorit dari promo Paket Fokus Pagi kami.",
        theme: "signature-cup",
        photoSrc: "assets/img/croissant-plate.webp"
      }
    ],

    // FAQ untuk halaman kontak.html (accordion)
    faq: [
      {
        question: "Seberapa cepat WiFi di TuangCerita?",
        answer:
          "Kami menyediakan koneksi fiber hingga 150 Mbps yang dibagi ke dua jaringan terpisah agar meeting video dan unduhan berat tetap stabil meski ruangan ramai."
      },
      {
        question: "Apakah setiap meja benar-benar memiliki colokan listrik?",
        answer:
          "Ya, setiap meja panjang maupun meja sudut dilengkapi stopkontak yang mudah dijangkau tanpa perlu membawa kabel roll sendiri."
      },
      {
        question: "Bagaimana ketersediaan parkir motor dan mobil?",
        answer:
          "Tersedia area parkir motor langsung di depan kafe dan beberapa slot parkir mobil di sepanjang sisi Jalan Villa Mutiara Pluit yang mudah diakses 24 jam."
      },
      {
        question: "Apakah seluruh menu makanan dan minuman halal?",
        answer:
          "Ya, seluruh bahan makanan, minuman, sirup, dan minyak goreng yang kami gunakan halal serta tidak mengandung alkohol maupun lemak babi."
      },
      {
        question: "Apakah perlu reservasi sebelum datang?",
        answer:
          "Untuk datang sendiri atau berdua tidak wajib reservasi. Jika berencana kerja kelompok 4 orang atau lebih, sebaiknya reservasi lewat halaman Reservasi agar meja besar kami siapkan."
      },
      {
        question: "Metode pembayaran apa saja yang diterima?",
        answer:
          "Kami menerima tunai, QRIS (semua bank dan e-wallet), serta kartu debit maupun transfer bank untuk pemesanan rombongan."
      },
      {
        question: "Benarkah kafe tetap buka 24 jam termasuk akhir pekan dan hari libur?",
        answer:
          "Benar. TuangCerita buka setiap hari selama 24 jam penuh. Jika ada penutupan sementara untuk perawatan listrik atau acara privat, kami umumkan lebih dulu di Instagram @Sh1motoki."
      },
      {
        question: "Apakah ada biaya minimal untuk duduk lama saat malam hari?",
        answer:
          "Tidak ada batas waktu duduk. Kami hanya meminta pengunjung memesan minimal satu minuman atau makanan per orang agar ruang tetap nyaman untuk semua."
      }
    ],

    footer: {
      copyrightNote: "Seluruh hak cipta dilindungi."
    }
  };

  /**
   * Format angka menjadi string Rupiah tanpa desimal (contoh: 24000 -> "Rp24.000").
   */
  function formatRupiah(amount) {
    const num = Number(amount) || 0;
    return "Rp" + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  /**
   * Membuat tautan WhatsApp wa.me siap pakai dengan pesan ter-encode aman.
   */
  function buildWhatsAppUrl(message) {
    const base = "https://wa.me/" + TCConfig.contact.whatsappNumber;
    if (!message) return base;
    return base + "?text=" + encodeURIComponent(message);
  }

  window.TCConfig = TCConfig;
  window.TCUtils = {
    formatRupiah: formatRupiah,
    buildWhatsAppUrl: buildWhatsAppUrl
  };
})();
