/*
 * DATA PROFIL KALURAHAN PURWOBINANGUN
 *
 * File ini berisi seluruh data profil desa: teks, angka, daftar, dan tautan halaman.
 * Sumber data: situs resmi kalurahan, https://www.purwobinangun.desa.id
 *
 * Foto: simpan file foto di folder public/images/ lalu isi setiap path gambar
 * dengan "/images/<nama-file>". Contoh: image: "/images/turgo-fajar.jpg".
 * Foto bersumber dari Wikimedia Commons; daftar kredit foto ada di bagian footer halaman.
 */

export type ProgramIcon =
  | "Sprout"
  | "BookOpen"
  | "HeartPulse"
  | "Droplets"
  | "Store"
  | "Recycle"
  | "Laptop"
  | "Map"
  | "Users"
  | "Leaf";

export interface NavItem {
  label: string;
  href: string;
}

export interface Unit {
  name: string;
  theme: string;
  period: string;
  desa: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Hero {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  image: string;
  partners: string[];
}

export interface Profil {
  image: string;
  geografis: {
    title: string;
    description: string;
    stats: Stat[];
    source: string;
    sourceUrl: string;
  };
  potensi: {
    title: string;
    description: string;
    items: string[];
    note: string;
  };
  umkm: {
    title: string;
    description: string;
    items: string[];
    note: string;
    statusLabel: string;
  };
  permasalahan: {
    title: string;
    description: string;
    items: string[];
  };
}

export interface Milestone {
  id: string;
  /** Year or range shown on the timeline axis. */
  year: string;
  /** Numeric position on the axis. */
  at: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  stats: Stat[];
  source: string;
}

export interface PopulasiPoint {
  year: number;
  jiwa: number;
  source: string;
}

export interface Alur {
  milestones: Milestone[];
  /** Official population counts (BPS & Dukcapil Sleman) for the growth graph. */
  populasi: PopulasiPoint[];
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface Program {
  title: string;
  klaster: string;
  description: string;
  icon: ProgramIcon;
  /** Id of a verified pin in src/data/wilayah.ts; the map flies there when the item is clicked. */
  pointId?: string;
  /** Where the potensi is, shown when there is no verified pin. */
  lokasi?: string;
}

export interface Member {
  name: string;
  prodi: string;
  jiwa: number;
}

export interface Klaster {
  name: string;
  tagline: string;
  members: Member[];
}

export interface Tim {
  image: string;
  klaster: Klaster[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Faq {
  tabs: {
    tentang: string;
    kegiatan: string;
    kontak: string;
  };
  tentang: FaqItem[];
  kegiatan: FaqItem[];
  kontak: FaqItem[];
  contact: {
    title: string;
    description: string;
    button: string;
    initials: string[];
  };
}

export interface Post {
  id: string;
  tag: string;
  date: string;
  /** Short title shown on the card; the full official title opens the article body. */
  headline: string;
  title: string;
  author: string;
  url: string;
  summary: string;
  image: string;
  paragraphs: string[];
}

export interface Footer {
  image: string;
  headline: string;
  instagram: string;
  maps: string;
  email: string;
  tiktok: string;
  youtube: string;
}

export interface SectionHeading {
  heading: string;
  subheading?: string;
}

export interface Content {
  unit: Unit;
  nav: NavItem[];
  hero: Hero;
  sectionHeadings: {
    profil: SectionHeading;
    alur: SectionHeading;
    program: SectionHeading;
    tim: SectionHeading;
    kabar: SectionHeading;
    faq: SectionHeading;
  };
  profil: Profil;
  alur: Alur;
  programs: Program[];
  tim: Tim;
  faq: Faq;
  posts: Post[];
  footer: Footer;
}

export const content: Content = {
  unit: {
    name: "Kalurahan Purwobinangun",
    theme: "Profil Desa",
    period: "Pakem · Sleman · DIY",
    desa: "Purwobinangun",
    kecamatan: "Kapanewon Pakem",
    kabupaten: "Sleman",
    provinsi: "Daerah Istimewa Yogyakarta",
  },

  nav: [
    { label: "Profil", href: "#profil" },
    { label: "Potensi", href: "#program" },
    { label: "Padukuhan", href: "#tim" },
    { label: "Kabar", href: "#kabar" },
    { label: "FAQ", href: "#faq" },
  ],

  hero: {
    headline: "Kalurahan Purwobinangun",
    subheadline:
      "Kalurahan di lereng selatan Gunung Merapi, Kapanewon Pakem, Kabupaten Sleman, Daerah Istimewa Yogyakarta.",
    ctaLabel: "Jelajahi Potensi Desa",
    image: "/images/turgo-fajar.jpg",
    partners: ["Kapanewon Pakem", "Pemerintah Kabupaten Sleman", "BUMKaL Purwobinangun", "Taman Nasional Gunung Merapi"],
  },

  sectionHeadings: {
    profil: {
      heading: "Profil Desa",
      subheading: "Gambaran singkat Kalurahan Purwobinangun di lereng selatan Gunung Merapi.",
    },
    alur: {
      heading: "Sejarah & Perkembangan",
      subheading: "dari blengketan 1948 hingga hari ini",
    },
    program: {
      heading: "Potensi & Produk Desa",
    },
    tim: {
      heading: "16 Padukuhan",
      subheading: "Kalurahan Purwobinangun terdiri dari 16 padukuhan dengan total 9.608 jiwa penduduk.",
    },
    kabar: {
      heading: "Kabar Desa",
    },
    faq: {
      heading: "Tanya Jawab",
      subheading: "Jawaban singkat seputar Kalurahan Purwobinangun.",
    },
  },

  profil: {
    image: "/images/tngm-turgo-plawangan.jpg",
    geografis: {
      title: "Kependudukan",
      description:
        "Kalurahan Purwobinangun berada di wilayah Kapanewon Pakem, Kabupaten Sleman, dengan penduduk yang tersebar di 16 padukuhan.",
      stats: [
        { label: "Jumlah penduduk", value: "9.608 jiwa" },
        { label: "Kepala keluarga", value: "3.018 KK" },
        { label: "Padukuhan", value: "16" },
        { label: "Laki-laki / perempuan", value: "4.751 / 4.857" },
      ],
      source: "Data Wilayah Kalurahan Purwobinangun (diakses 30 November 2026)",
      sourceUrl: "https://www.purwobinangun.desa.id/data-wilayah",
    },
    potensi: {
      title: "Potensi Unggulan",
      description:
        "Pertanian, budidaya ikan, dan wisata alam menjadi potensi utama yang dikembangkan bersama warga.",
      items: [
        "Padi varietas Sembada Merah dari Kelompok Tani Makmur, Kadilobo",
        "Jahe dari KWT Bumi Lestari, Sembung",
        "Wisata alam Bukit Turgo",
      ],
      note: "Sumber: purwobinangun.desa.id",
    },
    umkm: {
      title: "UMKM & Ekonomi Desa",
      description:
        "Warga mengolah hasil desa menjadi produk makanan dan oleh-oleh yang dipasarkan melalui Lapak Desa.",
      items: [
        "Olahan salak: wajik, olsa, bakpia, dan salak pie",
        "Telur asin dan abon ayam",
        "Jahe instan",
      ],
      note: "Sumber: Lapak Desa Purwobinangun",
      statusLabel: "Lapak Desa aktif",
    },
    permasalahan: {
      title: "Visi & Misi",
      description:
        "Terwujudnya Purwobinangun yang Lebih Sejahtera, Berbasis Semangat Kemandirian, Keadilan, dan Pembangunan Berkelanjutan.",
      items: [
        "Menjaga nilai agama dan toleransi",
        "Melestarikan seni, adat, budaya, dan desa wisata",
        "Pertumbuhan ekonomi lewat SDM, SDA, dan jejaring ekonomi",
      ],
    },
  },

  alur: {
    milestones: [
      {
        id: "1945",
        year: "1945",
        at: 1945,
        title: "Empat kalurahan lama",
        description:
          "Wilayah Purwobinangun masih terbagi menjadi empat kalurahan: Girihardja, Tawanghardja, Tjepet, dan Sembung, bagian dari 16 kalurahan di Kapanewon Pakem.",
        image: "/images/merapi-kaliurang.jpg",
        imageAlt: "Gunung Merapi dilihat dari lereng selatan",
        stats: [
          { label: "Kalurahan di Pakem", value: "16" },
          { label: "Cikal bakal Purwobinangun", value: "4 kalurahan" },
        ],
        source: "Sejarah Kalurahan Purwobinangun, purwobinangun.desa.id",
      },
      {
        id: "1948",
        year: "1946–1948",
        at: 1948,
        title: "Blengketan melahirkan Purwobinangun",
        description:
          "Pada masa revolusi fisik, kalurahan di Pakem digabung (blengketan) hingga tuntas lewat Maklumat No. 5 Tahun 1948. Empat kalurahan lama menjadi satu: Kalurahan Purwobinangun.",
        image: "/images/turgo-kali-boyong.jpg",
        imageAlt: "Bukit Turgo dan Plawangan dilihat dari Kali Boyong",
        stats: [
          { label: "Kalurahan di Pakem", value: "16 → 5" },
          { label: "Penggabungan", value: "4 → 1" },
        ],
        source: "Sejarah Kalurahan Purwobinangun, purwobinangun.desa.id",
      },
      {
        id: "1948-1980",
        year: "1948–1980",
        at: 1964,
        title: "Lurah pertama",
        description:
          "C. Soesilowinarto memimpin Purwobinangun selama 32 tahun, masa jabatan terpanjang dalam sejarah kalurahan.",
        image: "/images/tngm-hutan.jpg",
        imageAlt: "Hutan di lereng Gunung Merapi",
        stats: [
          { label: "Masa jabatan", value: "32 tahun" },
          { label: "Lurah & penjabat sejak 1948", value: "11 periode" },
        ],
        source: "Periodisasi Lurah Purwobinangun, purwobinangun.desa.id",
      },
      {
        id: "2013",
        year: "2013",
        at: 2013,
        title: "R. Heri Suasana menjadi lurah",
        description:
          "Dilantik dengan SK Bupati Sleman tanggal 6 November 2013, lalu terpilih kembali untuk periode 2020–2026 dan diperpanjang dua tahun pada 2024.",
        image: "/images/kabar-2.jpg",
        imageAlt: "Lurah Purwobinangun menerima GISA Award 2026",
        stats: [
          { label: "Periode", value: "2013–2019, 2020–sekarang" },
          { label: "Luas wilayah", value: "13,48 km²" },
        ],
        source: "Profil Lurah, purwobinangun.desa.id; BPS Kecamatan Pakem Dalam Angka 2021",
      },
      {
        id: "2018-2025",
        year: "2018–2025",
        at: 2021,
        title: "Penduduk terus bertambah",
        description:
          "Jumlah penduduk naik dari 9.462 jiwa (2018) menjadi 9.929 jiwa (2025), dengan kepadatan sekitar 710 jiwa per km² pada 2021.",
        image: "/images/kabar-3.jpg",
        imageAlt: "Panen padi Sembada Merah di Kadilobo",
        stats: [
          { label: "Pertumbuhan 2018–2025", value: "+4,9%" },
          { label: "Kepadatan (2021)", value: "710 jiwa/km²" },
        ],
        source: "Dukcapil Sleman (Data Agregat Kependudukan); BPS Sleman",
      },
      {
        id: "2026",
        year: "2026",
        at: 2026,
        title: "Purwobinangun hari ini",
        description:
          "Enam belas padukuhan, Juara 2 GISA Award Kabupaten Sleman untuk pelayanan administrasi kependudukan, dan Juara 1 voli Kapanewon Cup.",
        image: "/images/turgo-fajar.jpg",
        imageAlt: "Fajar di puncak Bukit Turgo",
        stats: [
          { label: "Jumlah penduduk", value: "9.608 jiwa" },
          { label: "Kepala keluarga", value: "3.018 KK" },
        ],
        source: "Data Wilayah Kalurahan Purwobinangun; Kabar Desa, purwobinangun.desa.id",
      },
    ],
    populasi: [
      { year: 2018, jiwa: 9462, source: "Dukcapil Sleman, Semester I 2018" },
      { year: 2020, jiwa: 9459, source: "BPS, Kecamatan Pakem Dalam Angka 2021" },
      { year: 2021, jiwa: 9574, source: "BPS, Kecamatan Pakem Dalam Angka 2022" },
      { year: 2022, jiwa: 9615, source: "Dukcapil Sleman, Semester II 2022" },
      { year: 2023, jiwa: 9723, source: "Dukcapil Sleman, Semester I 2023" },
      { year: 2025, jiwa: 9929, source: "Dukcapil Sleman, Semester II 2025" },
    ],
    ctaPrimary: "Lihat Potensi",
    ctaSecondary: "Kabar Terbaru",
  },

  programs: [
    {
      title: "Padi Sembada Merah",
      lokasi: "Padukuhan Kadilobo",
      klaster: "Pertanian",
      description: "Padi varietas Sembada Merah dibudidayakan oleh Kelompok Tani Makmur di Kadilobo.",
      icon: "Sprout",
    },
    {
      title: "Jahe KWT Bumi Lestari",
      lokasi: "Padukuhan Sembung",
      klaster: "Pertanian",
      description: "Budidaya jahe oleh Kelompok Wanita Tani Bumi Lestari di Sembung.",
      icon: "Leaf",
    },
    {
      title: "Budidaya Ikan",
      lokasi: "Kalurahan Purwobinangun",
      klaster: "Perikanan",
      description: "Pelatihan pakan dan bibit ikan bagi warga yang digelar pada tahun 2026.",
      icon: "Droplets",
    },
    {
      title: "Olahan Salak",
      pointId: "kantor",
      klaster: "UMKM",
      description: "Wajik salak, olsa salak, bakpia salak, dan salak pie dari usaha warga.",
      icon: "Store",
    },
    {
      title: "Telur Asin & Abon Ayam",
      pointId: "kantor",
      klaster: "UMKM",
      description: "Produk rumahan telur asin dan abon ayam yang tersedia di Lapak Desa.",
      icon: "Store",
    },
    {
      title: "Jahe Instan",
      pointId: "kantor", lokasi: "Padukuhan Kardangan",
      klaster: "UMKM",
      description: "Jahe instan dari padukuhan Kardangan yang dipasarkan lewat Lapak Desa.",
      icon: "Leaf",
    },
    {
      title: "Bukit Turgo",
      pointId: "turgo",
      klaster: "Wisata",
      description: "Panorama Gunung Merapi dan matahari terbit yang bisa dinikmati dari Bukit Turgo.",
      icon: "Map",
    },
    {
      title: "Taman Nasional Gunung Merapi",
      pointId: "turgo",
      klaster: "Wisata",
      description: "Kawasan taman nasional di sekitar Gunung Merapi yang berada dekat dengan kalurahan.",
      icon: "Leaf",
    },
    {
      title: "Kesenian Jathilan",
      lokasi: "Padukuhan Kadilobo",
      klaster: "Budaya",
      description: "Kesenian jathilan sebagai bagian dari upaya melestarikan seni dan budaya desa.",
      icon: "Users",
    },
    {
      title: "BUMKaL",
      pointId: "kantor",
      klaster: "Ekonomi",
      description: "Badan Usaha Milik Kalurahan sebagai wadah usaha ekonomi desa.",
      icon: "Store",
    },
  ],

  tim: {
    image: "/images/tngm-hutan.jpg",
    klaster: [
      {
        name: "Padukuhan 1–6",
        tagline: "Total 4.321 jiwa",
        members: [
          { name: "Kadilobo", prodi: "549 jiwa", jiwa: 549 },
          { name: "Beneran", prodi: "636 jiwa", jiwa: 636 },
          { name: "Kemiri", prodi: "684 jiwa", jiwa: 684 },
          { name: "Karanggeneng", prodi: "446 jiwa", jiwa: 446 },
          { name: "Ngepring", prodi: "1.009 jiwa", jiwa: 1009 },
          { name: "Sembung", prodi: "997 jiwa", jiwa: 997 },
        ],
      },
      {
        name: "Padukuhan 7–11",
        tagline: "Total 2.830 jiwa",
        members: [
          { name: "Turgo", prodi: "916 jiwa", jiwa: 916 },
          { name: "Jamblangan", prodi: "552 jiwa", jiwa: 552 },
          { name: "Potro", prodi: "345 jiwa", jiwa: 345 },
          { name: "Wringin", prodi: "421 jiwa", jiwa: 421 },
          { name: "Watuadeg", prodi: "596 jiwa", jiwa: 596 },
        ],
      },
      {
        name: "Padukuhan 12–16",
        tagline: "Total 2.457 jiwa",
        members: [
          { name: "Ngelosari", prodi: "410 jiwa", jiwa: 410 },
          { name: "Kardangan", prodi: "668 jiwa", jiwa: 668 },
          { name: "Bunder", prodi: "361 jiwa", jiwa: 361 },
          { name: "Gatep", prodi: "335 jiwa", jiwa: 335 },
          { name: "Tawangrejo", prodi: "683 jiwa", jiwa: 683 },
        ],
      },
    ],
  },

  faq: {
    tabs: {
      tentang: "Tentang Desa",
      kegiatan: "Potensi & Wisata",
      kontak: "Layanan & Kontak",
    },
    tentang: [
      {
        question: "Di mana lokasi Kalurahan Purwobinangun?",
        answer:
          "Kalurahan Purwobinangun berada di Kapanewon Pakem, Kabupaten Sleman, Daerah Istimewa Yogyakarta, di lereng selatan Gunung Merapi.",
      },
      {
        question: "Bagaimana sejarah Purwobinangun?",
        answer:
          "Pada masa revolusi fisik, sekitar tahun 1946 hingga 1948, kalurahan lama digabung dalam proses blengketan. Purwobinangun dibentuk dari empat kalurahan, yaitu Girihardja, Tawanghardja, Tjepet, dan Sembung.",
      },
      {
        question: "Apa visi kalurahan?",
        answer:
          "Visi kalurahan periode 2021–2028 adalah terwujudnya Purwobinangun yang lebih sejahtera, berbasis semangat kemandirian, keadilan, dan pembangunan berkelanjutan.",
      },
      {
        question: "Berapa jumlah penduduk dan padukuhannya?",
        answer:
          "Jumlah penduduk 9.608 jiwa (4.751 laki-laki dan 4.857 perempuan) dengan 3.018 kepala keluarga, yang tersebar di 16 padukuhan.",
      },
      {
        question: "Siapa pimpinan kalurahan saat ini?",
        answer: "Lurah Purwobinangun saat ini adalah R. Heri Suasana, dengan Carik Fathuddin Sutanto, SS.",
      },
    ],
    kegiatan: [
      {
        question: "Apa saja potensi pertanian dan perikanan desa?",
        answer:
          "Padi varietas Sembada Merah dikelola oleh Kelompok Tani Makmur di Kadilobo, jahe dikembangkan oleh KWT Bumi Lestari di Sembung, dan budidaya ikan juga terus dikembangkan lewat pelatihan pakan dan bibit.",
      },
      {
        question: "Produk UMKM apa saja yang ada di desa?",
        answer:
          "Warga memproduksi olahan salak (wajik salak, olsa salak, bakpia salak, dan salak pie), telur asin, abon ayam, jahe instan, serta jenang dan jadah tempe. Produk-produk ini dapat dilihat di Lapak Desa melalui purwobinangun.desa.id/lapak.",
      },
      {
        question: "Apa daya tarik Bukit Turgo?",
        answer:
          "Bukit Turgo menawarkan panorama Gunung Merapi dan matahari terbit. Kawasan ini berdekatan dengan Taman Nasional Gunung Merapi.",
      },
      {
        question: "Apakah ada kesenian khas desa?",
        answer:
          "Kesenian jathilan menjadi salah satu kesenian yang dilestarikan di kalurahan sebagai bagian dari budaya desa.",
      },
    ],
    kontak: [
      {
        question: "Di mana kantor kalurahan?",
        answer:
          "Kantor Kalurahan Purwobinangun berada di Jl. Pakem–Turi KM 4, Watuadeg, Purwobinangun. Lokasi dapat dibuka melalui tautan peta di halaman ini.",
      },
      {
        question: "Bagaimana cara menghubungi kantor kalurahan?",
        answer:
          "Hubungi telepon 0274896920 atau email Purwobinangun@slemankab.go.id. Untuk layanan cepat, tersedia juga WhatsApp di +62 895-1494-7444.",
      },
      {
        question: "Di mana saya bisa melihat kabar terbaru desa?",
        answer:
          "Kabar terbaru dapat dilihat di bagian Kabar Desa pada halaman ini, dan di akun Instagram, YouTube, serta Facebook kalurahan.",
      },
    ],
    contact: {
      title: "Ada pertanyaan? Hubungi kantor kalurahan",
      description: "Kantor kalurahan siap membantu pertanyaan seputar layanan dan kegiatan di Purwobinangun.",
      button: "Hubungi Kami",
      initials: ["P", "B", "N"],
    },
  },

  posts: [
    {
      id: "juara-voli",
      tag: "Olahraga",
      date: "30 November 2026",
      headline: "Juara 1 Voli Kapanewon Cup 2026",
      title: "Kalurahan Purwobinangun Juara 1 Kapanewon Cup Cabang Olahraga Voli",
      author: "Administrator",
      url: "https://www.purwobinangun.desa.id/artikel/2026/11/30/kalurahan-purwobinangun-juara-1-kapanewon-cup-cabang-olahraga-voli",
      summary: "Kalurahan Purwobinangun meraih juara 1 pada Kapanewon Cup cabang voli.",
      image: "/images/kabar-1.jpg",
      paragraphs: [
        "PURWOBINANGUN (30/11)—Di Bulan November 2026 telah dilaksanakan Lomba Kapanewon Cup Cabang Olahraga Voli dengan peserta dari Kalurahan Purwobinangun, Candibinangun, Harjobinangun, Pakembinangun dan Hargobinangun.",
        "Pertandingan Bola Voli ini dilaksanakan pada Sabtu 28 November 2026 s/d Minggu 29 November 2026 di Lapangan Voli Kalidadap Harjobinangun, Kapanewon Pakem, Provinsi D.I. Yogyakarta.",
        "Hasil Klasemen Kapanewon Cup 2026 Cabang Olahraga Bola Voli Juara I diraih oleh Kalurahan Purwobinangun, Juara II diraih oleh Kalurahan Harjobinangun, Juara III diraih oleh Kalurahan Candibinangun, dan Juara IV diraih oleh Kalurahan Hargobinangun.",
        "Pemerintah Kalurahan Purwobinangun menyampaikan ucapan selamat dan apresiasi yang setinggi-tingginya kepada Tim Voli Purwobinangun yang telah mengharukan nama Kalurahan Purwobinangun di tingkat Kapanewon Pekem.",
        "Semoga prestasi ini menjadi kotivasi bagi generasi muda Purwobinangun untuk terus aktif, berprestasi, dan menjunjung tinggi sportivitas dalam bidang olahraga.",
      ],
    },
    {
      id: "gisa-award",
      tag: "Penghargaan",
      date: "04 November 2026",
      headline: "Juara 2 GISA Award Sleman 2026",
      title: "Kalurahan Purwobinangun Raih Juara 2 GISA Award Kabupaten Sleman Tahun 2026 Tingkat Kalurahan Wilayah B",
      author: "Administrator",
      url: "https://www.purwobinangun.desa.id/artikel/2026/11/4/kalurahan-purwobinangun-raih-juara-2-gisa-award-kabupaten-sleman-tahun-2026-tingkat-kalurahan-wilayah-b",
      summary: "Purwobinangun meraih juara 2 GISA Award Kabupaten Sleman 2026 pada kategori Tingkat Kalurahan Wilayah B.",
      image: "/images/kabar-2.jpg",
      paragraphs: [
        "PURWOBINANGUN (4/11)— Pemerintah Kalurahan Purwobinangun pada Rabu, 04 November 2026 menerima “Penghargaan GISA Award Kabupaten Sleman Tahun 2026”, yang diselenggarakan oleh Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil) Kabupaten Sleman di Crystal Lotus Hotel pada pukul 08.00 WIB.",
        "Kalurahan Purwobinangun berhasil meraih Juara 2 Lomba Gerakan Indonesia Sadar Administrasi Kependudukan  (GISA) Award Kabupaten Sleman Tahun 2026 Tingkat Kalurahan Wilayah B. Penghargaan tersebut diterima langsung oleh Lurah Purwobinangun (Bapak R. Heri Suasana) , didampingi oleh Kaur Tata Laksana Purwobinangun (Bapak Teguh Kurniawan, S.Pi).",
        "Penghargaan ini merupakan bentuk apresiasi atas komitmen dan kinerja Kalurahan Purwobinangun dalam meningkatkan kesadaran masyarakat akan pentingnya administrasi kependudukan, seperti kepemilikan dokumen kependudukan, tertib pencatatan sipil, pemanfaatan data kependudukan, serta inovasi pelayanan adminduk bagi warga.",
        "Dengan adanya penghargaan ini, diharapkan kualitas pelayanan administrasi kependudukan di kalurahan dapat meningkat, cepat mudah, dan tepat sasaran.",
      ],
    },
    {
      id: "panen-padi",
      tag: "Pertanian",
      date: "15 September 2026",
      headline: "Panen Padi Sembada Merah di Kadilobo",
      title: "Panen Padi Sembada Merah Kelompok Tani Makmur Kadilobo",
      author: "Administrator",
      url: "https://www.purwobinangun.desa.id/artikel/2026/9/15/panen-padi-sembada-merah-kelompok-tani-makmur-kadilobo",
      summary: "Kelompok Tani Makmur Kadilobo menggelar panen padi varietas Sembada Merah.",
      image: "/images/kabar-3.jpg",
      paragraphs: [
        "PURWOBINANGUN (15/9)— Kelompok Tani Makmur Kadilobo Purwobinangun Pakem menyelenggarakan Kegiatan Panen Padi Sembada Merah pada Selasa, 15 September 2026. Kegiatan ini dimulai pada Pukul 08.00 WIB. Lokasi pelaksanaan panen berada di Bulak Kelompok Tani Makmur (Kadilobo Purwobinangun, Pakem) dengan lahan + 5 ha, dengan perkiraan prediksi hasil panen gabah kering sebanyak 7 Ton/Ha.",
        "Acara ini dihadiri oleh Kepala Dinas Pertanian, Pangan, dan Perikanan Kabupaten Sleman (Ibu Liem Astuti, SP. M.SI ; Panewu Pakem (Diwakili oleh Ibu Istinah, Staf Jawatan Kemakmuran Kapanewon Pakem), Lurah Purwobinangun (Bapak R. Heri Suasana), Ulu-ulu Purwobinangun ( Bapak Warsono, S.Pd) , Dukuh Kadilobo (Bapak Tri Sutikna), Babinsa & Bhabinkamtibmas Purwobinangun, BP4 Pakem (Bapak Budiman) , Kelompok Tani Makmur Kadilobo.",
        "Acara ini merupakan kegiatan dari Dinas Pertanian, Pangan, dan Perikanan Kabupaten Sleman. Dengan adanya kegiatan ini, diharapkan dapat meningkatkan motivasi dan semangat para Petani untuk terus meningkatkan produktivitas terutama di bidang sektor pertanian di Wilayah Padukuhan Kadilobo dan sekitarnya.",
      ],
    },
  ],

  footer: {
    image: "/images/turgo-erupsi.jpg",
    headline: "Sampai Jumpa di Purwobinangun",
    instagram: "https://www.instagram.com/purwobinangun",
    maps: "https://www.google.com/maps/search/?api=1&query=-7.649142,110.392261",
    email: "Purwobinangun@slemankab.go.id",
    tiktok: "https://www.facebook.com/purwobinangun",
    youtube: "https://www.youtube.com/@kalurahanpurwobinangun_off1827",
  },
};
