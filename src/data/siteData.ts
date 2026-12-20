import heroCafeImg from '../assets/optimized/hero-cafe.webp';
import heroCafeCardImg from '../assets/optimized/hero-cafe-card.webp';
import coffeeBarImg from '../assets/optimized/coffee-bar.webp';
import coffeeBarCardImg from '../assets/optimized/coffee-bar-card.webp';
import kopiSusuImg from '../assets/optimized/kopi-susu.webp';
import kopiSusuCardImg from '../assets/optimized/kopi-susu-card.webp';
import manualBrewImg from '../assets/optimized/manual-brew.webp';
import manualBrewCardImg from '../assets/optimized/manual-brew-card.webp';
import nightWorkspaceImg from '../assets/optimized/night-workspace.webp';
import nightWorkspaceCardImg from '../assets/optimized/night-workspace-card.webp';
import croissantPlateImg from '../assets/optimized/croissant-plate.webp';
import croissantPlateCardImg from '../assets/optimized/croissant-plate-card.webp';

export type PageId =
  | 'index'
  | 'menu'
  | 'tentang'
  | 'galeri'
  | 'acara'
  | 'reservasi'
  | 'kontak'
  | '404';

export type MenuCategory = 'Semua' | 'Kopi' | 'Non-kopi' | 'Makanan' | 'Camilan';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Semua'>;
  price: number;
  description: string;
  tags: string[];
  featured: boolean;
}

export const PHOTOS = {
  heroCafe: heroCafeImg,
  heroCafeCard: heroCafeCardImg,
  coffeeBar: coffeeBarImg,
  coffeeBarCard: coffeeBarCardImg,
  kopiSusu: kopiSusuImg,
  kopiSusuCard: kopiSusuCardImg,
  manualBrew: manualBrewImg,
  manualBrewCard: manualBrewCardImg,
  nightWorkspace: nightWorkspaceImg,
  nightWorkspaceCard: nightWorkspaceCardImg,
  croissantPlate: croissantPlateImg,
  croissantPlateCard: croissantPlateCardImg,
};

export const SITE_CONFIG = {
  brand: {
    name: 'TuangCerita',
    shortDesc:
      'Kafe kerja 24 jam di Tangerang Kota dengan suasana tenang, lantai beton hangat, biji kopi lokal, dan colokan di setiap meja.',
    foundedYear: 2023,
  },
  contact: {
    whatsappDisplay: '0896-8193-6591',
    whatsappNumber: '6289681936591',
    instagramHandle: '@Sh1motoki',
    instagramUrl: 'https://instagram.com/Sh1motoki',
    email: 'Ronisprakoso@gmail.com',
  },
  payment: {
    qrisImage: '/assets/aistudio/image_a9965552.png',
    merchantName: 'RONI SYAKI PRAKOSO',
    nmid: 'ID1026669163044',
    provider: 'GoPay Merchant (QRIS / GPN)',
    accepted: 'GoPay, BCA, Mandiri, BNI, BRI, dan bank/e-wallet berlogo QRIS',
  },
  location: {
    street: 'Jalan Villa Mutiara Pluit',
    city: 'Tangerang Kota',
    province: 'Banten',
    fullAddress: 'Jalan Villa Mutiara Pluit, Tangerang Kota, Banten',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jalan+Villa+Mutiara+Pluit+Tangerang+Kota+Banten',
  },
  hours: {
    summary: 'Setiap hari, 24 jam',
    detail: 'Senin sampai Minggu, 00.00–24.00 WIB',
  },
  navigation: [
    { id: 'index' as PageId, label: 'Beranda' },
    { id: 'menu' as PageId, label: 'Menu' },
    { id: 'tentang' as PageId, label: 'Tentang' },
    { id: 'galeri' as PageId, label: 'Galeri' },
    { id: 'acara' as PageId, label: 'Acara' },
    { id: 'kontak' as PageId, label: 'Kontak' },
  ],
  facilities: [
    {
      title: 'WiFi stabil 150 Mbps',
      detail: 'Dua jalur akses terpisah untuk panggilan video dan unggah berkas besar.',
    },
    {
      title: 'Colokan di setiap meja',
      detail: 'Stopkontak terpasang rapi di meja panjang maupun meja sudut dua orang.',
    },
    {
      title: 'Biji kopi lokal pilihan',
      detail: 'Disangrai segar tiap minggu dari petani Gayo, Toraja, dan Flores Bajawa.',
    },
    {
      title: 'Area tenang & diskusi',
      detail: 'Zonasi meja dipisahkan agar fokus kerja tidak terganggu obrolan kelompok.',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      title: 'Pilih menu atau meja',
      detail:
        'Telusuri 24 pilihan kopi lokal, non-kopi, makanan, dan camilan di halaman Menu, atau tentukan waktu datang di halaman Reservasi.',
    },
    {
      step: '02',
      title: 'Atur catatan di keranjang',
      detail:
        'Tambah atau kurangi jumlah porsi langsung dari keranjang tersimpan otomatis, lalu tambahkan nama dan catatan khusus seperti kurang gula.',
    },
    {
      step: '03',
      title: 'Bayar QRIS & konfirmasi WA',
      detail:
        'Pilih bayar via QRIS (scan/unduh langsung dari keranjang) atau bayar di kasir, lalu kirim ringkasan pesanan terformat ke WhatsApp barista kami.',
    },
  ],
  promos: [
    {
      id: 'paket-fokus-pagi',
      title: 'Paket Fokus Pagi',
      schedule: 'Senin–Jumat, 07.00–11.00',
      priceLabel: 'Rp35.000',
      summary:
        'Satu Kopi Susu TuangCerita atau Americano Toraja ditambah Croissant Butter hangat.',
      note: 'Berlaku makan di tempat dan bawa pulang.',
      image: PHOTOS.croissantPlateCard,
      imageAlt: 'Croissant butter hangat di atas piring gelap dan secangkir cappuccino',
    },
    {
      id: 'begadang-produktif',
      title: 'Teman Kerja Malam',
      schedule: 'Setiap hari, 22.00–04.00',
      priceLabel: 'Diskon 15%',
      summary:
        'Potongan untuk minuman Manual Brew dan camilan hangat bagi pengunjung yang bekerja malam.',
      note: 'Tunjukkan laptop atau kartu mahasiswa saat memesan di kasir.',
      image: PHOTOS.nightWorkspaceCard,
      imageAlt: 'Sudut kerja malam hari dengan lampu gantung hangat di atas meja kayu',
    },
    {
      id: 'selasa-non-kopi',
      title: 'Selasa Santai Non-Kopi',
      schedule: 'Setiap Selasa, seharian',
      priceLabel: 'Hemat Rp10.000',
      summary:
        'Beli dua pilihan Matcha Latte Uji, Cokelat Hitam Garut, atau Teh Tarik Rempah lebih hemat.',
      note: 'Cocok untuk kerja kelompok atau jeda tanpa kafein.',
      image: PHOTOS.kopiSusuCard,
      imageAlt: 'Minuman dingin berlapis di atas meja baja gelap',
    },
  ],
  events: [
    {
      id: 'coworking-night',
      type: 'Sesi Kerja Bareng',
      title: 'Co-Working Night Tangerang',
      schedule: 'Setiap Rabu · 20.00–00.00 WIB',
      location: 'Area Meja Panjang Lantai 1',
      fee: 'Gratis (pesan 1 minuman)',
      description:
        'Sesi kerja fokus bareng sistem Pomodoro 50 menit kerja dan 10 menit istirahat. Peserta bisa saling bertukar masukan desain, kode, atau tulisan saat jeda.',
    },
    {
      id: 'workshop-latte-art',
      type: 'Workshop',
      title: 'Dasar Latte Art & Kalibrasi Espresso',
      schedule: 'Sabtu minggu ke-2 · 15.00–17.30 WIB',
      location: 'Meja Bar Utama',
      fee: 'Rp125.000 / peserta (maks. 8 orang)',
      description:
        'Belajar langsung teknik steaming susu, menuang pola hati dan tulip, serta mengenal rasio seduh dasar bersama head barista kami.',
    },
    {
      id: 'live-music-akustik',
      type: 'Musik Akustik',
      title: 'Malam Akustik Pelan',
      schedule: 'Setiap Jumat · 20.30–22.30 WIB',
      location: 'Sudut Teras Industrial',
      fee: 'Gratis masuk',
      description:
        'Penampilan gitar dan vokal akustik lokal dengan volume terkendali untuk menemani obrolan santai tanpa mengganggu area kerja.',
    },
  ],
  testimonials: [
    {
      name: 'Nadia Putri Rahma',
      role: 'Mahasiswa Tingkat Akhir, Tangerang',
      quote:
        'Saya sering revisi bab empat lewat jam 11 malam di sini. Lampunya hangat di mata, WiFi tidak putus saat unggah dokumen, dan tidak pernah merasa dikejar untuk pindah meja.',
    },
    {
      name: 'Bima Prakarsa',
      role: 'Frontend Developer, Kerja Remote',
      quote:
        'Hal paling membantu di TuangCerita adalah colokan yang benar-benar ada di setiap meja. Americano Toraja dan Nasi Goreng Kampungnya jadi andalan setiap sprint akhir pekan.',
    },
    {
      name: 'Raka Mahendra',
      role: 'Desainer UI/UX',
      quote:
        'Suasananya industrial tapi tidak dingin. Musiknya pelan, jarak antar meja cukup lega untuk buka dua perangkat sekaligus, jadi enak buat panggilan klien.',
    },
    {
      name: 'Siti Khairunnisa',
      role: 'Penulis Lepas',
      quote:
        'Kadang tidak ingin minum kopi, jadi Matcha Latte Uji dan Jahe Madu Lemon jadi penyelamat. Buka 24 jam juga memudahkan saat tenggat datang dini hari.',
    },
    {
      name: 'Dimas Arya Wibowo',
      role: 'Mahasiswa Arsitektur',
      quote:
        'Meja panjangnya kokoh buat bentang sketsa dan bawa laptop bareng teman. Pisang Goreng Gula Aren dan Kopi Susu TuangCerita sudah seperti paket wajib.',
    },
    {
      name: 'Larasati Wulandari',
      role: 'Digital Marketer',
      quote:
        'Ikut Co-Working Night hari Rabu ternyata bikin pekerjaan yang numpuk beres semua sebelum tengah malam. Baristanya ramah dan hafal pesanan tanpa ribet.',
    },
  ],
  about: {
    storyParagraphs: [
      'TuangCerita dibuka pada tahun 2023 di Jalan Villa Mutiara Pluit sebagai jawaban atas kebutuhan sederhana warga Tangerang Kota: sebuah kedai kopi yang bisa diandalkan sebagai meja kerja pagi maupun dini hari.',
      'Banyak tempat kerja nyaman tutup terlalu cepat, sementara tempat yang buka 24 jam sering terasa terlalu bising atau minim stopkontak. Karena itu kami merancang ruang dengan akustik sederhana, kursi ergonomis, meja baja lebar, dan pencahayaan kuning hangat.',
      'Semua biji kopi kami bersumber dari sangrai lokal Indonesia. Kami tidak mengejar istilah rumit—cukup memastikan setiap cangkir diseduh dengan takaran konsisten dan harga yang masih masuk akal untuk kantong mahasiswa.',
    ],
    values: [
      {
        title: 'Tenang untuk berpikir',
        detail: 'Volume musik dijaga rendah dan tata letak meja memberi ruang privasi saat bekerja.',
      },
      {
        title: 'Jujur pada bahan baku',
        detail: 'Biji kopi Nusantara yang jelas asal kebunnya dan susu segar tanpa pemanis berlebih.',
      },
      {
        title: 'Ramah kantong & waktu',
        detail: 'Harga transparan dengan fasilitas WiFi cepat serta colokan tanpa biaya tambahan.',
      },
    ],
    team: [
      {
        name: 'Rendi Saputra',
        role: 'Head Barista & Roastery Liaison',
        bio: 'Menangani kalibrasi espresso harian dan mencicipi batch baru dari petani lokal sebelum masuk papan menu.',
      },
      {
        name: 'Alya Kusuma',
        role: 'Barista Shift Malam',
        bio: 'Penjaga setia sesi begadang. Spesialis manual brew V60 dan selalu siap merekomendasikan minuman tanpa kafein.',
      },
      {
        name: 'Bagas Darmawan',
        role: 'Dapur & Komunitas',
        bio: 'Meracik menu makanan hangat untuk jam makan malam sekaligus mengoordinasi sesi Co-Working Night setiap Rabu.',
      },
    ],
    beans: [
      {
        origin: 'Aceh Gayo',
        process: 'Semi-Washed',
        notes: 'Gula aren, cokelat hitam, akhir rasa bersih',
        brew: 'V60 / Kalita Wave',
      },
      {
        origin: 'Toraja Sapan',
        process: 'Full-Washed',
        notes: 'Rempah ringan, karamel, bodi sedang',
        brew: 'Espresso & Americano',
      },
      {
        origin: 'Flores Bajawa',
        process: 'Honey Process',
        notes: 'Kacang panggang, jeruk manis, lembut',
        brew: 'Kalita Wave / Cold Brew',
      },
    ],
    brewingMethods: [
      {
        name: 'Espresso Base',
        detail: 'Rasio 1:2 pada suhu 93°C untuk crema padat yang pas dipadukan susu atau es.',
      },
      {
        name: 'Manual Brew V60 & Kalita',
        detail: 'Tuangan bertahap selama 2 menit 45 detik agar manis alami biji lokal keluar jernih.',
      },
      {
        name: 'Cold Brew 16 Jam',
        detail: 'Direndam air dingin 16 jam untuk keasaman rendah yang ramah di lambung saat kerja lama.',
      },
    ],
  },
  gallery: [
    {
      id: 'ruang-utama',
      title: 'Meja Panjang Industrial',
      category: 'Interior',
      alt: 'Interior TuangCerita dengan dinding beton, rak baja hitam, meja kayu panjang, dan lampu kerja hangat',
      caption: 'Meja kerja bersama dengan stopkontak terpasang rapi di sepanjang sisi tengah.',
      cardSrc: PHOTOS.heroCafeCard,
      src: PHOTOS.heroCafe,
    },
    {
      id: 'bar-kopi',
      title: 'Meja Bar Beton',
      category: 'Bar',
      alt: 'Barista menyeduh kopi manual di meja bar beton dengan mesin espresso dan lampu gantung kuning',
      caption: 'Area racik espresso dan seduh manual dengan pencahayaan hangat terfokus.',
      cardSrc: PHOTOS.coffeeBarCard,
      src: PHOTOS.coffeeBar,
    },
    {
      id: 'sudut-tenang',
      title: 'Sudut Fokus Malam',
      category: 'Suasana',
      alt: 'Sudut kafe malam hari dengan lampu gantung hangat, laptop, headphone, dan colokan di bawah meja',
      caption: 'Pilihan meja untuk panggilan video atau kerja malam tanpa distraksi.',
      cardSrc: PHOTOS.nightWorkspaceCard,
      src: PHOTOS.nightWorkspace,
    },
    {
      id: 'manual-brew',
      title: 'Seduh Manual V60',
      category: 'Kopi',
      alt: 'Teko leher angsa hitam menuang air panas ke dripper V60 keramik di atas server kaca',
      caption: 'Penyeduhan perlahan menggunakan biji Aceh Gayo dan Flores Bajawa.',
      cardSrc: PHOTOS.manualBrewCard,
      src: PHOTOS.manualBrew,
    },
    {
      id: 'kopi-susu',
      title: 'Kopi Susu Gula Aren',
      category: 'Menu',
      alt: 'Segelas es kopi susu gula aren berlapis di atas meja baja gelap dengan pencahayaan samping hangat',
      caption: 'Espresso double shot Toraja berpadu susu segar dan gula aren cair buatan sendiri.',
      cardSrc: PHOTOS.kopiSusuCard,
      src: PHOTOS.kopiSusu,
    },
    {
      id: 'croissant',
      title: 'Croissant & Cappuccino',
      category: 'Menu',
      alt: 'Croissant butter hangat di piring keramik gelap bersama secangkir cappuccino di atas nampan baja',
      caption: 'Pasangan pagi favorit dari promo Paket Fokus Pagi kami.',
      cardSrc: PHOTOS.croissantPlateCard,
      src: PHOTOS.croissantPlate,
    },
  ],
  faq: [
    {
      question: 'Seberapa cepat WiFi di TuangCerita?',
      answer:
        'Kami menyediakan koneksi fiber hingga 150 Mbps yang dibagi ke dua jaringan terpisah agar meeting video dan unduhan berat tetap stabil meski ruangan ramai.',
    },
    {
      question: 'Apakah setiap meja benar-benar memiliki colokan listrik?',
      answer:
        'Ya, setiap meja panjang maupun meja sudut dilengkapi stopkontak yang mudah dijangkau tanpa perlu membawa kabel roll sendiri.',
    },
    {
      question: 'Bagaimana ketersediaan parkir motor dan mobil?',
      answer:
        'Tersedia area parkir motor langsung di depan kafe dan beberapa slot parkir mobil di sepanjang sisi Jalan Villa Mutiara Pluit yang mudah diakses 24 jam.',
    },
    {
      question: 'Apakah seluruh menu makanan dan minuman halal?',
      answer:
        'Ya, seluruh bahan makanan, minuman, sirup, dan minyak goreng yang kami gunakan halal serta tidak mengandung alkohol maupun lemak babi.',
    },
    {
      question: 'Apakah perlu reservasi sebelum datang?',
      answer:
        'Untuk datang sendiri atau berdua tidak wajib reservasi. Jika berencana kerja kelompok 4 orang atau lebih, sebaiknya reservasi lewat halaman Reservasi agar meja besar kami siapkan.',
    },
    {
      question: 'Metode pembayaran apa saja yang diterima?',
      answer:
        'Kami menerima tunai, QRIS (semua bank dan e-wallet), serta kartu debit maupun transfer bank untuk pemesanan rombongan.',
    },
    {
      question: 'Benarkah kafe tetap buka 24 jam termasuk akhir pekan dan hari libur?',
      answer:
        'Benar. TuangCerita buka setiap hari selama 24 jam penuh. Jika ada penutupan sementara untuk perawatan listrik atau acara privat, kami umumkan lebih dulu di Instagram @Sh1motoki.',
    },
    {
      question: 'Apakah ada biaya minimal untuk duduk lama saat malam hari?',
      answer:
        'Tidak ada batas waktu duduk. Kami hanya meminta pengunjung memesan minimal satu minuman atau makanan per orang agar ruang tetap nyaman untuk semua.',
    },
  ],
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Semua',
  'Kopi',
  'Non-kopi',
  'Makanan',
  'Camilan',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'kopi-susu-tuangcerita',
    name: 'Kopi Susu TuangCerita',
    category: 'Kopi',
    price: 22000,
    description:
      'Espresso double shot dari biji Toraja dipadukan susu segar dan gula aren cair buatan sendiri.',
    tags: ['Terlaris', 'Dingin'],
    featured: true,
  },
  {
    id: 'americano-toraja',
    name: 'Americano Toraja',
    category: 'Kopi',
    price: 20000,
    description:
      'Ekstraksi Toraja Sapan dengan karakter karamel ringan dan akhir rasa bersih. Tersedia panas atau es.',
    tags: ['Terlaris', 'Panas / Dingin'],
    featured: true,
  },
  {
    id: 'manual-brew-v60-gayo',
    name: 'Manual Brew V60 Gayo',
    category: 'Kopi',
    price: 28000,
    description:
      'Seduh manual biji Aceh Gayo semi-washed dengan catatan gula aren dan cokelat hitam lembut.',
    tags: ['Terlaris', 'Panas'],
    featured: true,
  },
  {
    id: 'manual-brew-kalita-flores',
    name: 'Manual Brew Kalita Flores',
    category: 'Kopi',
    price: 29000,
    description:
      'Biji Flores Bajawa proses honey diseduh dengan dripper Kalita menghasilkan rasa manis kacang panggang.',
    tags: ['Panas'],
    featured: false,
  },
  {
    id: 'espresso-double-shot',
    name: 'Espresso Double Shot',
    category: 'Kopi',
    price: 18000,
    description:
      'Dua takar ekstraksi kental biji Toraja dengan crema tebal untuk dorongan fokus cepat.',
    tags: ['Panas'],
    featured: false,
  },
  {
    id: 'cappuccino-oat',
    name: 'Cappuccino Oat',
    category: 'Kopi',
    price: 30000,
    description:
      'Espresso lembut berpadu busa susu oat hangat yang gurih dan ramah di perut.',
    tags: ['Vegetarian', 'Panas'],
    featured: false,
  },
  {
    id: 'es-kopi-pandan',
    name: 'Es Kopi Pandan',
    category: 'Kopi',
    price: 25000,
    description:
      'Paduan kopi susu ringan dengan sirup daun pandan rebus alami yang harum tanpa rasa enek.',
    tags: ['Dingin'],
    featured: false,
  },
  {
    id: 'cold-brew-citrus',
    name: 'Cold Brew Citrus',
    category: 'Kopi',
    price: 27000,
    description:
      'Kopi rendam dingin 16 jam berkeasaman rendah ditambah perasan jeruk nipis dan irisan kulit jeruk.',
    tags: ['Dingin'],
    featured: false,
  },
  {
    id: 'matcha-latte-uji',
    name: 'Matcha Latte Uji',
    category: 'Non-kopi',
    price: 28000,
    description:
      'Bubuk matcha hijau murni tanpa perisa buatan yang dikocok halus bersama susu segar.',
    tags: ['Terlaris', 'Panas / Dingin'],
    featured: true,
  },
  {
    id: 'cokelat-hitam-garut',
    name: 'Cokelat Hitam Garut',
    category: 'Non-kopi',
    price: 25000,
    description:
      'Seduhan kakao lokal 70% dengan rasa pahit-manis seimbang, cocok untuk menemani hujan malam.',
    tags: ['Vegetarian', 'Panas / Dingin'],
    featured: false,
  },
  {
    id: 'teh-tarik-rempah',
    name: 'Teh Tarik Rempah',
    category: 'Non-kopi',
    price: 22000,
    description:
      'Teh hitam seduh pekat bersama susu kental manis tipis dan sentuhan kapulaga serta kayu manis.',
    tags: ['Panas / Dingin'],
    featured: false,
  },
  {
    id: 'lychee-yuzu-tea',
    name: 'Lychee Yuzu Tea',
    category: 'Non-kopi',
    price: 24000,
    description:
      'Teh melati dingin segar dengan potongan buah leci dan selai jeruk yuzu asam manis.',
    tags: ['Vegetarian', 'Dingin'],
    featured: false,
  },
  {
    id: 'chai-latte-hangat',
    name: 'Chai Latte Hangat',
    category: 'Non-kopi',
    price: 26000,
    description:
      'Campuran teh hitam, jahe, cengkeh, dan susu panas berbusa lembut untuk menghangatkan badan.',
    tags: ['Vegetarian', 'Panas'],
    featured: false,
  },
  {
    id: 'jahe-madu-lemon',
    name: 'Jahe Madu Lemon',
    category: 'Non-kopi',
    price: 21000,
    description:
      'Irisan jahe merah bakar diseduh air panas bersama madu murni dan perasan lemon segar.',
    tags: ['Vegetarian', 'Panas'],
    featured: false,
  },
  {
    id: 'nasi-goreng-kampung-tuang',
    name: 'Nasi Goreng Kampung Tuang',
    category: 'Makanan',
    price: 34000,
    description:
      'Nasi goreng bumbu terasi ringan dengan suwiran ayam panggang, telur mata sapi, acar, dan kerupuk.',
    tags: ['Terlaris'],
    featured: true,
  },
  {
    id: 'rice-bowl-ayam-matah',
    name: 'Rice Bowl Ayam Sambal Matah',
    category: 'Makanan',
    price: 35000,
    description:
      'Nasi hangat dengan ayam goreng tepung renyah, sambal matah serai segar, dan telur orak-arik.',
    tags: ['Pedas ringan'],
    featured: false,
  },
  {
    id: 'mie-tek-tek-malam',
    name: 'Mie Tek-Tek Malam',
    category: 'Makanan',
    price: 30000,
    description:
      'Mie kuah kental berbumbu bawang putih dan kemiri, dilengkapi sawi hijau, kol, dan telur rebus.',
    tags: ['Panas'],
    featured: false,
  },
  {
    id: 'pasta-aglio-olio-jamur',
    name: 'Pasta Aglio e Olio Jamur',
    category: 'Makanan',
    price: 36000,
    description:
      'Spaghetti tumis minyak zaitun, bawang putih iris, cabai kering, dan jamur champignon panggang.',
    tags: ['Vegetarian'],
    featured: false,
  },
  {
    id: 'roti-bakar-telur-keju',
    name: 'Roti Bakar Telur Keju',
    category: 'Makanan',
    price: 26000,
    description:
      'Roti tawar tebal panggang mentega isi telur dadar lembut, keju cheddar leleh, dan saus sambal terpisah.',
    tags: ['Vegetarian'],
    featured: false,
  },
  {
    id: 'croissant-butter-hangat',
    name: 'Croissant Butter Hangat',
    category: 'Camilan',
    price: 22000,
    description:
      'Pastry berlapis renyah di luar dan lembut di dalam, dipanggang ulang sesaat sebelum disajikan.',
    tags: ['Terlaris', 'Vegetarian'],
    featured: true,
  },
  {
    id: 'pisang-goreng-gula-aren',
    name: 'Pisang Goreng Gula Aren',
    category: 'Camilan',
    price: 20000,
    description:
      'Pisang kepok manis balut tepung tipis renyah dengan siraman gula aren hangat dan wijen sangrai.',
    tags: ['Vegetarian'],
    featured: false,
  },
  {
    id: 'kentang-goreng-rempah',
    name: 'Kentang Goreng Rempah',
    category: 'Camilan',
    price: 22000,
    description:
      'Kentang potong tebal renyah dengan taburan bawang putih bubuk, paprika asap, dan saus cocolan.',
    tags: ['Vegetarian'],
    featured: false,
  },
  {
    id: 'tahu-lada-garam',
    name: 'Tahu Lada Garam',
    category: 'Camilan',
    price: 19000,
    description:
      'Potongan tahu sutra goreng garing tumis bawang putih cincang, daun bawang, dan lada hitam kasar.',
    tags: ['Vegetarian', 'Pedas ringan'],
    featured: false,
  },
  {
    id: 'brownies-fudge-cokelat',
    name: 'Brownies Fudge Cokelat',
    category: 'Camilan',
    price: 23000,
    description:
      'Potongan brownies padat berkilau dengan rasa cokelat pekat, paling pas disandingkan dengan Americano.',
    tags: ['Vegetarian'],
    featured: false,
  },
];

export function formatRupiah(amount: number): string {
  return 'Rp' + Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
