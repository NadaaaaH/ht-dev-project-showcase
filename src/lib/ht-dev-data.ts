import recircle from "@/assets/ht-recircle.png.asset.json";
import preseden from "@/assets/ht-preseden.png.asset.json";
import facicheck from "@/assets/ht-facicheck.png.asset.json";
import studiLab from "@/assets/ht-studiolab.png.asset.json";
import type { MediaItem } from "@/lib/cloudinary";

export interface PortfolioProject {
  id: string;
  category: { id: string; en: string };
  title: { id: string; en: string };
  desc: { id: string; en: string };
  checks: { id: string[]; en: string[] };
  media: MediaItem[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "tumbuhberbagi",
    category: { id: "Ujian Online", en: "Online Exam" },
    title: { id: "Website Ujian & Pembelajaran Online", en: "Online Exam & Learning Website" },
    desc: {
      id: "Platform ujian simulasi online dengan penilaian otomatis.",
      en: "Online mock-exam platform with automatic scoring.",
    },
    checks: {
      id: [
        "Login multi-role (siswa & admin)",
        "Ujian real-time dengan timer",
        "Dashboard admin & bank soal",
        "Laporan hasil PDF otomatis",
      ],
      en: [
        "Multi-role login (student & admin)",
        "Real-time exams with timer",
        "Admin dashboard & question bank",
        "Automated PDF reports",
      ],
    },
    media: [
      { type: "video", id: "tumbuhberbagi-main" },
      { type: "video", id: "tumbuhberbagi-siswanew" },
      { type: "video", id: "tumbuhberbagi-adminnew" },
    ],
  },
  {
    id: "adil",
    category: { id: "Deteksi AI", en: "AI Detection" },
    title: {
      id: "Website Analisis & Deteksi Berbasis AI",
      en: "AI-Powered Analysis & Detection Website",
    },
    desc: {
      id: "Aplikasi web pendeteksi kemiripan dari teks, PDF, dan gambar.",
      en: "Web app that detects similarity across text, PDFs, and images.",
    },
    checks: {
      id: [
        "Analisis teks (TF-IDF & embedding)",
        "OCR & pengenalan gambar poster",
        "Integrasi AI (Gemini API)",
        "Skor kemiripan instan",
      ],
      en: [
        "Text analysis (TF-IDF & embeddings)",
        "OCR & poster image recognition",
        "AI integration (Gemini API)",
        "Instant similarity score",
      ],
    },
    media: [
      { type: "video", id: "adim-main" },
      { type: "video", id: "adil-fitur" },
    ],
  },
  {
    id: "prokerkita",
    category: { id: "Perencanaan", en: "Planning" },
    title: { id: "Website Perencanaan Interaktif", en: "Interactive Planning Website" },
    desc: {
      id: "Website perencanaan program dengan peta dan grafik interaktif.",
      en: "Planning website with interactive maps and charts.",
    },
    checks: {
      id: [
        "Form input data & anggaran",
        "Peta interaktif dengan filter",
        "Grafik proyeksi dampak",
        "Animasi halus (GSAP)",
      ],
      en: [
        "Data & budget input form",
        "Interactive map with filters",
        "Impact projection charts",
        "Smooth GSAP animations",
      ],
    },
    media: [{ type: "video", id: "prokerkita" }],
  },
  {
    id: "kerjaasyik",
    category: { id: "Pengecek Online", en: "Online Checker" },
    title: {
      id: "Website Pengecek & Kalkulator Online",
      en: "Online Checker & Calculator Website",
    },
    desc: {
      id: "Website pengecekan lowongan dan estimasi gaji.",
      en: "Website for job-posting checks and salary estimates.",
    },
    checks: {
      id: [
        "Pengecekan berbasis indikator risiko",
        "Kalkulator & pembanding gaji",
        "Visual 3D interaktif (Three.js)",
        "UI responsif & animatif",
      ],
      en: [
        "Risk-indicator-based checking",
        "Salary calculator & comparison",
        "Interactive 3D visuals (Three.js)",
        "Responsive, animated UI",
      ],
    },
    media: [{ type: "video", id: "kejasyik" }],
  },
  {
    id: "recircle",
    category: { id: "E-Commerce", en: "E-Commerce" },
    title: { id: "Website E-Commerce Preloved", en: "Preloved E-Commerce Website" },
    desc: {
      id: "Website penjualan untuk aplikasi preloved.",
      en: "Sales website for a preloved marketplace app.",
    },
    checks: {
      id: [
        "Multi-role (admin, penjual, pembeli)",
        "Pembayaran online (Midtrans)",
        "Chat real-time antar pengguna",
        "Dashboard admin & verifikasi penjual",
      ],
      en: [
        "Multi-role (admin, seller, buyer)",
        "Online payments (Midtrans)",
        "Real-time user chat",
        "Admin dashboard & seller verification",
      ],
    },
    media: [{ type: "video", id: "recircle-main" }],
  },
  {
    id: "hadirpay",
    category: { id: "CRM & Akuntansi", en: "CRM & Accounting" },
    title: { id: "Website CRM & Akuntansi HadirPay", en: "HadirPay CRM & Accounting Website" },
    desc: {
      id: "Platform bisnis untuk mengelola pelanggan, transaksi, pencatatan keuangan, dan absensi karyawan dalam satu website.",
      en: "A business platform for managing customers, transactions, financial records, and employee attendance in one website.",
    },
    checks: {
      id: [
        "Pencatatan transaksi dan perhitungan keuangan otomatis",
        "Login multi-role untuk 4 jenis pengguna",
        "Absensi karyawan berbasis lokasi (GPS)",
        "Manajemen data pelanggan dan riwayat transaksi",
        "Dashboard ringkasan bisnis dan laporan keuangan",
      ],
      en: [
        "Automatic transaction recording and financial calculations",
        "Multi-role login for 4 user types",
        "Location-based employee attendance (GPS)",
        "Customer records and transaction history management",
        "Business overview dashboard and financial reports",
      ],
    },
    media: [{ type: "video", id: "hadirpay" }],
  },
];

export const projects = [
  {
    name: "ReCircle",
    category: "Web Fullstack",
    orderCategory: "Website Full-Stack",
    title: "Marketplace Barang Preloved",
    description:
      "Marketplace barang preloved berbasis web dengan alur jual-beli yang aman dan mudah.",
    price: "Rp400k",
    image: recircle.url,
    icon: "◉",
    features: ["Auth & Multi-Role", "CRUD Produk", "Cloud Storage", "Responsive UI"],
  },
  {
    name: "Preseden",
    category: "Web Sistem",
    orderCategory: "Website Full-Stack",
    title: "Arsip Riset Putusan Hukum",
    description: "Website rekomendasi dan validasi program KKN berbasis Case-Based Reasoning.",
    price: "Rp400k",
    image: preseden.url,
    icon: "⌘",
    features: ["Case-Based Reasoning", "Rekomendasi program", "Validasi program"],
  },
  {
    name: "FaciCheck",
    category: "Aplikasi Android",
    orderCategory: "Mobile App (Android)",
    title: "Inspeksi Fasilitas Lapangan",
    description: "Website skrining awal Bell's Palsy memakai deteksi wajah dan machine learning.",
    price: "Rp500k",
    image: facicheck.url,
    icon: "✓",
    features: ["Deteksi wajah (MediaPipe)", "Klasifikasi Random Forest", "Hasil skrining instan"],
  },
  {
    name: "Studio Lab",
    category: "AI & UI/UX",
    orderCategory: "UI/UX Design (Figma)",
    title: "Eksperimen Alur Kerja Kreatif",
    description:
      "Konsep dashboard kreatif untuk mengeksplorasi ide dan merancang alur kerja berbasis AI.",
    price: "Custom",
    image: studiLab.url,
    icon: "✳",
    features: ["Alur AI", "Eksplorasi UI", "Dashboard kreatif", "Konsep produk"],
  },
] as const;

export const prices = [
  {
    name: "Website Static",
    price: "Mulai Rp90.000",
    note: "Portofolio, company profile, landing page, undangan digital, website event tanpa server dan backend.",
    points: ["Tampil rapi di HP dan desktop · Siap diterbitkan online"],
    featured: false,
  },
  {
    name: "Website Full-Stack",
    price: "Mulai Rp400.000",
    note: "Sistem web dengan frontend, backend, database, dan konfigurasi deployment.",
    points: ["Fitur seperti login, kelola data, dan dashboard · Source code + Starter Guide"],
    featured: true,
  },
  {
    name: "Mobile App (Android)",
    price: "Mulai Rp700.000",
    note: "Aplikasi Android siap pakai dalam bentuk file installer APK.",
    points: ["Fitur inti sesuai ide · File APK + source code"],
    featured: false,
  },
  {
    name: "UI/UX Design (Figma)",
    price: "Rp15.000–20.000/halaman",
    note: "Satu halaman mencakup Wireframe Lo-Fi dan Desain Hi-Fi.",
    points: ["Desain baru atau redesain · Siap dilanjutkan ke coding"],
    featured: false,
  },
  {
    name: "Paket Eksklusif",
    price: "Custom / Rp2.500.000+",
    note: "Untuk website bisnis inti berskala besar dengan trafik tinggi, banyak pengguna, dan kebutuhan operasional penting.",
    points: ["Rincian biaya disepakati di awal", "Menyesuaikan fitur dan kompleksitas"],
    featured: true,
  },
] as const;

export const projectCategories = prices.map(({ name }) => name);

export const addons = [
  {
    id: "machine-learning",
    name: "Machine Learning / Computer Vision",
    price: "+Rp300.000/fitur",
    note: "Integrasi deteksi objek, klasifikasi, pengenalan gambar, atau rekomendasi.",
  },
  {
    id: "figma",
    name: "Mockup UI/UX Figma",
    badge: "Lo-Fi + Hi-Fi",
    note: "Per halaman",
    options: [
      {
        id: "figma-parallel",
        name: "Tanpa verifikasi",
        price: "+Rp20.000/halaman",
        note: "Desain Figma dan pengembangan berjalan paralel. Semua hasil diserahkan di akhir, revisi dilakukan setelahnya.",
      },
      {
        id: "figma-review",
        name: "Dengan verifikasi",
        price: "+Rp25.000/halaman",
        note: "Alur formal bertahap. Desain Figma disetujui klien dulu sebelum coding dimulai.",
      },
    ],
  },
  {
    id: "system-documents",
    name: "Dokumen Formal Perancangan Sistem",
    note: "Dokumen formal untuk proyek yang butuh perancangan terdokumentasi, terdiri dari SRS/DPPL, Class Diagram, ERD, dan Use Case Diagram.",
    documents: ["SRS/DPPL", "Class Diagram", "ERD", "Use Case Diagram"],
    options: [
      {
        id: "docs-bundle",
        name: "Paket lengkap (4 dokumen)",
        price: "+Rp280.000",
        badge: "Bundle · Hemat Rp20.000",
      },
      { id: "docs-single", name: "Satuan", price: "+Rp75.000/dokumen" },
    ],
    verification: {
      id: "docs-verification",
      name: "Verifikasi bertahap",
      price: "+Rp50.000",
      note: "Dokumen dibuat berurutan dan disetujui klien di tiap tahap sebelum lanjut ke tahap berikutnya (termasuk sebelum coding dimulai).",
    },
  },
  {
    id: "additional-revisions",
    name: "Revisi Tambahan",
    price: "+Rp5.000-25.000/revisi",
    note: "Dipakai jika 3x revisi gratis sudah terpakai atau masa revisi 7 hari sudah lewat, tapi masih ada yang ingin diubah. Biaya mengikuti tingkat kompleksitas.",
  },
] as const;

export const includedBenefits = [
  "Diskon Rp25.000 jika proyek diizinkan tampil sebagai portofolio dan media promosi HT Dev.",
  "Starter Guide PDF tentang alur sistem dan kode, beserta README.md untuk instalasi dan deployment mandiri.",
  "Akses repository GitHub dengan source code yang bersih dan terstruktur.",
  "Bantuan deployment awal melalui layanan free-tier selama sekitar satu bulan.",
  "Tiga kali revisi minor gratis setelah proyek selesai.",
  "Garansi perbaikan bug selama 14 hari setelah serah terima, selama kode belum diubah mandiri.",
] as const;

export const serviceTerms = [
  "Harga paket adalah harga minimum untuk spesifikasi dasar; domain dan hosting berbayar belum termasuk.",
  "Deployment awal memakai layanan free-tier sekitar satu bulan. Biaya perpanjangan dibayar klien dari akun pribadi; HT Dev siap membantu setup.",
  "DP 50% dibayar sebelum pengerjaan dan tidak dapat dikembalikan bila proyek dibatalkan sepihak. Pelunasan 50% dibayar setelah proyek selesai dan revisi ditutup.",
  "Biaya tambahan berdasarkan kompleksitas, jumlah halaman, fitur, dan tenggat disepakati secara transparan sebelum DP.",
  "Sampaikan poin revisi dengan terperinci saat proyek selesai agar penyesuaian tetap sesuai kesepakatan awal.",
  "Kedua pihak menjaga kerahasiaan data, kredensial akun, dan informasi sensitif selama maupun setelah proyek.",
  "Garansi bug 14 hari otomatis gugur apabila klien mengubah kode secara mandiri.",
] as const;
