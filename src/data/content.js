// Semua isi website ada di file ini. Ubah teks di sini tanpa perlu menyentuh komponen.
// Setiap teks dua bahasa ditulis sebagai { id: '...', en: '...' }.

export const profile = {
  name: "Alya Gustiani Nur 'Afifah",
  shortName: 'Alya',
  initials: 'AG',
  photo: 'images/profil/foto-formal.webp',
  photoCasual: 'images/profil/foto-santai.webp',
  roles: ['Software Engineer', 'Business Analyst', 'Quality Assurance'],
  location: { id: 'Cimahi, Jawa Barat', en: 'Cimahi, West Java, Indonesia' },
  email: 'gnaalya@gmail.com',
  phone: '+62 889-0512-6629',
  whatsapp: 'https://wa.me/6288905126629',
  github: 'https://github.com/alyagustiani',
  linkedin: 'https://www.linkedin.com/in/alya-gustiani-nur-afifah-39b24a241',
  cv: {
    id: 'cv/CV_Alya_Gustiani_Nur_Afifah_ID.pdf',
    en: 'cv/CV_Alya_Gustiani_Nur_Afifah_EN.pdf',
  },
  tagline: {
    id: 'Saya menggali kebutuhan bisnis, ikut membangun sistemnya, lalu memastikan semuanya berjalan sebelum dirilis.',
    en: 'I dig into business needs, help build the system, and make sure it works before release.',
  },
  summary: {
    id: 'Lulusan D3 Teknik Informatika Politeknik Negeri Bandung (IPK 3,43/4,00), kini Junior Software Engineer di Nusantara Sakti Group, dengan pengalaman setahun sebagai Business Analyst untuk HRIS berbasis Odoo (34 modul). Terampil dalam requirement gathering dan dokumentasi BRD/FRD/SRS, berpengalaman mengembangkan web (Laravel, PostgreSQL, WordPress), serta bersertifikat Junior Software Quality Assurance.',
    en: 'Informatics Engineering fresh graduate (Politeknik Negeri Bandung, GPA 3.43/4.00) and Junior Software Engineer at Nusantara Sakti Group, with one year of Business Analyst experience on an Odoo-based HRIS covering 34 modules. Skilled in requirement gathering and BRD/FRD/SRS documentation, with web development experience (Laravel, PostgreSQL, WordPress) and a Junior Software Quality Assurance certification.',
  },
}

export const ui = {
  nav: {
    about: { id: 'Tentang', en: 'About' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    projects: { id: 'Proyek', en: 'Projects' },
    skills: { id: 'Keahlian', en: 'Skills' },
    education: { id: 'Pendidikan', en: 'Education' },
    contact: { id: 'Kontak', en: 'Contact' },
  },
  hi: { id: 'Halo, saya', en: "Hi, I'm" },
  viewProjects: { id: 'Lihat Proyek', en: 'View Projects' },
  downloadCv: { id: 'Unduh CV', en: 'Download CV' },
  contactMe: { id: 'Hubungi Saya', en: 'Contact Me' },
  aboutTitle: { id: 'Tentang Saya', en: 'About Me' },
  aboutKicker: { id: 'Dari kebutuhan bisnis sampai sistem yang teruji', en: 'From business needs to a tested system' },
  approachTitle: { id: 'Cara saya bekerja', en: 'How I work' },
  servicesTitle: { id: 'Yang bisa saya bantu', en: 'What I can help with' },
  experienceTitle: { id: 'Pengalaman Kerja', en: 'Professional Experience' },
  featuredKicker: { id: 'Proyek unggulan: Fintech', en: 'Featured project: Fintech' },
  featuredCta: { id: 'Lihat studi kasus lengkap', en: 'Read the full case study' },
  videoPending: { id: 'Video demo segera hadir', en: 'Demo video coming soon' },
  workflow: { id: 'Alur penggunaan', en: 'How it works' },
  rules: { id: 'Aturan bisnis utama', en: 'Key business rules' },
  testing: { id: 'Pengujian', en: 'Testing' },
  documents: { id: 'Dokumen yang disusun', en: 'Documents produced' },
  projectsTitle: { id: 'Proyek & Publikasi', en: 'Projects & Publication' },
  projectsKicker: {
    id: 'Klik proyek untuk melihat detail, peran saya, dan dokumentasinya.',
    en: 'Open a project to see the details, my role, and its documentation.',
  },
  allFilter: { id: 'Semua', en: 'All' },
  detail: { id: 'Lihat detail', en: 'View details' },
  myRole: { id: 'Peran saya', en: 'My role' },
  problem: { id: 'Latar belakang', en: 'Background' },
  features: { id: 'Fitur & hasil utama', en: 'Key features & results' },
  tech: { id: 'Teknologi', en: 'Tech stack' },
  gallery: { id: 'Dokumentasi', en: 'Documentation' },
  links: { id: 'Tautan', en: 'Links' },
  close: { id: 'Tutup', en: 'Close' },
  skillsTitle: { id: 'Keahlian', en: 'Core Skills' },
  educationTitle: { id: 'Pendidikan & Sertifikasi', en: 'Education & Certifications' },
  certifications: { id: 'Sertifikasi', en: 'Certifications' },
  orgTitle: { id: 'Kepemimpinan & Organisasi', en: 'Leadership & Activities' },
  languages: { id: 'Bahasa', en: 'Languages' },
  contactTitle: { id: 'Mari terhubung', en: "Let's connect" },
  contactText: {
    id: 'Terbuka untuk peluang sebagai Business Analyst, Software Engineer, atau QA, juga kolaborasi dan diskusi seputar ketiganya.',
    en: 'Open to Business Analyst, Software Engineer, or QA opportunities, as well as collaborations and conversations about them.',
  },
  footer: { id: 'Dibuat dengan React dan Vite.', en: 'Built with React and Vite.' },
  present: { id: 'Sekarang', en: 'Present' },
}

export const stats = [
  { value: '3,43', valueEn: '3.43', label: { id: 'IPK D3 Teknik Informatika', en: 'GPA, D3 Informatics Engineering' } },
  { value: '34', label: { id: 'Modul HRIS Odoo yang dianalisis', en: 'Odoo HRIS modules analyzed' } },
  { value: '4', label: { id: 'Proyek yang didukung sebagai BA', en: 'Projects supported as BA' } },
  { value: '100%', label: { id: 'Kasus uji UAT MosQue lulus (126)', en: 'MosQue UAT test cases passed (126)' } },
]

export const services = [
  {
    icon: 'doc',
    title: { id: 'Analisis Bisnis', en: 'Business Analysis' },
    text: {
      id: 'Menyusun BRD, FRD, SRS, user story, dan product backlog dari hasil diskusi dengan stakeholder.',
      en: 'Writing BRDs, FRDs, SRSs, user stories, and product backlogs from stakeholder discussions.',
    },
  },
  {
    icon: 'code',
    title: { id: 'Pengembangan Web', en: 'Web Development' },
    text: {
      id: 'Membangun aplikasi web dari ujung ke ujung dengan Laravel, PostgreSQL, dan WordPress.',
      en: 'Building end-to-end web applications with Laravel, PostgreSQL, and WordPress.',
    },
  },
  {
    icon: 'check',
    title: { id: 'Quality Assurance', en: 'Quality Assurance & Testing' },
    text: {
      id: 'Menulis test case, black-box testing manual, bug report, dan skenario UAT.',
      en: 'Writing test cases, manual black-box testing, bug reports, and UAT scenarios.',
    },
  },
  {
    icon: 'people',
    title: { id: 'Fasilitasi Stakeholder', en: 'Stakeholder Facilitation' },
    text: {
      id: 'Memimpin pertemuan untuk menyelaraskan kebutuhan bisnis dengan solusi teknis.',
      en: 'Leading meetings to align business needs with technical solutions.',
    },
  },
]

export const approach = [
  {
    title: { id: 'Requirement Gathering', en: 'Requirement Gathering' },
    text: { id: 'Menggali kebutuhan lewat diskusi dengan stakeholder dan pengguna.', en: 'Uncovering needs through stakeholder and user discussions.' },
  },
  {
    title: { id: 'Dokumentasi & Desain', en: 'Documentation & Design' },
    text: { id: 'Menulis BRD/FRD/SRS dan merancang alur sistem.', en: 'Writing BRDs/FRDs/SRSs and designing system flows.' },
  },
  {
    title: { id: 'Pengembangan', en: 'Development' },
    text: { id: 'Membangun sistem bersama developer sesuai kebutuhan yang disepakati.', en: 'Building the system with developers against agreed requirements.' },
  },
  {
    title: { id: 'Uji & Rilis', en: 'Test & Release' },
    text: { id: 'Menjalankan test case, menulis bug report, dan menyiapkan rilis untuk pengguna.', en: 'Running test cases, writing bug reports, and preparing for end users.' },
  },
]

export const experience = [
  {
    role: 'Junior Software Engineer',
    company: 'Nusantara Sakti Group',
    period: { id: 'Okt 2026 – Sekarang', en: 'Oct 2026 – Present' },
    current: true,
    points: {
      id: [
        'Mengembangkan layar K-System untuk alur aset, gedung, perizinan, dan sensus barang.',
        'Menguji perubahan di server lokal dan UAT serta menyusun dokumen skenario UAT.',
        'Mengikuti training K-System 10 sesi, termasuk query SQL serta pelaporan dengan Superset dan BIRT.',
      ],
      en: [
        'Develop K-System (internal enterprise system) screens for asset, building, permit, and census workflows.',
        'Test changes on local and UAT servers and prepare UAT scenario documents.',
        'Completed 10-session K-System training, including SQL queries and reporting with Superset and BIRT.',
      ],
    },
    tags: ['K-System', 'SQL', 'UAT', 'Superset', 'BIRT'],
  },
  {
    role: 'Business Analyst',
    company: 'PT Neural Technologies Indonesia',
    period: { id: 'Jun 2025 – Jun 2026', en: 'Jun 2025 – Jun 2026' },
    points: {
      id: [
        'Menganalisis kebutuhan pengguna HRIS berbasis Odoo dengan siklus hire-to-retire pada 34 modul.',
        'Melakukan requirement gathering bersama stakeholder dan menyusunnya menjadi spesifikasi fungsional.',
        'Memberikan dukungan analisis bisnis untuk empat proyek: NTI Internal, MTI, GAG Nikel, dan ESQ.',
      ],
      en: [
        'Analyzed user requirements for an Odoo-based HRIS covering the hire-to-retire cycle across 34 modules.',
        'Gathered requirements with stakeholders and translated business needs into functional specifications.',
        'Provided business analysis support for four projects: NTI Internal, MTI, GAG Nikel, and ESQ.',
      ],
    },
    tags: ['Odoo', 'HRIS', 'BRD/FRD/SRS', 'BPMN', 'User Stories'],
  },
  {
    role: 'WordPress Developer',
    company: 'Smartek Sistem Indonesia',
    period: { id: 'Jan 2023 – Apr 2023', en: 'Jan 2023 – Apr 2023' },
    points: {
      id: [
        'Membangun dan menerapkan website company profile menggunakan WordPress dan Divi Builder.',
        'Menyesuaikan tema dan plugin untuk website kustom klien di Bali sesuai kebutuhan klien.',
      ],
      en: [
        'Built and deployed a company profile website using WordPress and Divi Builder.',
        'Customized themes and plugins for a custom client website in Bali to meet client requirements.',
      ],
    },
    tags: ['WordPress', 'Divi Builder'],
  },
]

// Kategori dipakai untuk filter di bagian Proyek.
export const categories = [
  { key: 'fintech', label: { id: 'Fintech', en: 'Fintech' } },
  { key: 'web', label: { id: 'Web', en: 'Web' } },
  { key: 'mobile', label: { id: 'Mobile', en: 'Mobile' } },
  { key: 'ba', label: { id: 'Analisis Bisnis', en: 'Business Analysis' } },
]

export const projects = [
  {
    slug: 'mosque',
    featured: true,
    title: { id: 'MosQue: Sistem Keuangan Masjid Luqmanul Hakim', en: 'MosQue: Masjid Luqmanul Hakim Financial System' },
    subtitle: { id: 'Fintech, Tugas Akhir D3, Analisis Bisnis & Pengembangan Web', en: 'Fintech, D3 Final Project, Business Analysis & Web Development' },
    year: '2026',
    categories: ['fintech', 'web', 'ba'],
    cover: null,
    coverStyle: 'mosque',
    // Taruh file video demo di public/videos/mosque-demo.mp4. Selama file belum ada, yang tampil gambar poster.
    video: 'videos/mosque-demo.mp4',
    poster: 'images/mosque/demo-poster.webp',
    summary: {
      id: 'Aplikasi web akuntansi untuk keuangan masjid: pencatatan terpusat, persetujuan transaksi, jurnal sampai buku besar, RBAC, dan laporan keuangan otomatis sesuai ISAK 335.',
      en: 'An accounting web app for mosque finances: centralized recording, transaction approvals, journals through the general ledger, RBAC, and automatic ISAK 335 financial statements.',
    },
    highlights: [
      { value: 'ISAK 335', label: { id: '5 laporan keuangan otomatis', en: '5 automatic financial statements' } },
      { value: 'RBAC', label: { id: 'Hak akses per peran pengurus', en: 'Role-based access per board role' } },
      { value: '126/126', label: { id: 'Kasus uji UAT lulus (100%)', en: 'UAT test cases passed (100%)' } },
    ],
    problem: {
      id: 'Dana Masjid Luqmanul Hakim Polban dikelola beberapa pengurus dan tersimpan di lebih dari satu rekening bank. Setiap pengelola mencatat di catatannya sendiri, belum ada pembagian kewenangan yang tegas, dan laporan ke jamaah baru mencakup sebagian dana. Akibatnya saldo keseluruhan sulit diperoleh cepat, data antarpengurus bisa tidak sesuai, dan jamaah belum melihat pengelolaan dana secara utuh. Padahal UU No. 17 Tahun 2013 Pasal 38 mewajibkan ormas yang menghimpun dana masyarakat membuat laporan sesuai standar akuntansi dan mengumumkannya secara berkala.',
      en: "Masjid Luqmanul Hakim Polban's funds were managed by several board members across more than one bank account. Each manager kept separate records, there was no clear division of authority, and reports to the congregation covered only part of the funds. The overall balance was hard to get quickly, records could disagree, and the congregation could not see the full picture. Indonesian Law No. 17 of 2013, Article 38, requires organizations that collect public funds to report by accounting standards and publish their reports regularly.",
    },
    role: {
      id: 'Dalam tim tiga orang (KoTA 204), saya ikut menggali kebutuhan bersama pengurus DKM, menyusun SRS, SDD, dan panduan pengguna, mengembangkan aplikasi dengan Laravel dan PostgreSQL, serta menguji dan menjalankan UAT. Saya juga penulis pendamping artikel jurnal dari proyek ini.',
      en: 'In a team of three (KoTA 204), I helped gather requirements with the mosque board, wrote the SRS, SDD, and user guides, built the app with Laravel and PostgreSQL, and ran testing and UAT. I also co-authored a journal article from this project.',
    },
    features: {
      id: [
        'Satu basis data terpusat untuk transaksi umum, infak kencleng, transaksi kegiatan khusus, impor mutasi bank, dan aset.',
        'Alur persetujuan transaksi kegiatan dan kencleng: Draft, Menunggu, Disetujui, Ditolak, atau Revisi.',
        'Siklus akuntansi lengkap: jurnal pembuka, jurnal umum otomatis, posting ke buku besar, neraca saldo, jurnal penyesuaian (misalnya penyusutan), jurnal koreksi, dan jurnal penutup.',
        'Laporan keuangan otomatis sesuai ISAK 335: posisi keuangan, penghasilan komprehensif, perubahan aset neto, arus kas, dan catatan atas laporan keuangan.',
        'RBAC yang bisa dikonfigurasi: Administrator, Ketua DKM, Bendahara 1 dan 2, Pengurus Harian Masjid, Panitia Kegiatan Khusus, dan Sekretaris, dengan manajemen menu, peran, dan pengguna.',
        'Chart of Accounts dan kategori transaksi dengan validasi agar akun sesuai kategori ISAK 335, serta penyusutan aset dengan metode garis lurus.',
      ],
      en: [
        'One central database for general transactions, kencleng (donation box) infaq, special event transactions, bank statement imports, and assets.',
        'Approval flow for event and kencleng transactions: Draft, Pending, Approved, Rejected, or Revision.',
        'Full accounting cycle: opening journal, automatic general journal, posting to the general ledger, trial balance, adjusting entries (such as depreciation), correcting entries, and closing entries.',
        'Automatic ISAK 335 financial statements: financial position, comprehensive income, changes in net assets, cash flows, and notes.',
        'Configurable RBAC: Administrator, Chair of the mosque board (DKM), Treasurer 1 and 2, Daily Mosque Board, Special Event Committee, and Secretary, with menu, role, and user management.',
        'Chart of Accounts and transaction categories validated against ISAK 335 account categories, plus straight-line asset depreciation.',
      ],
    },
    workflow: {
      id: [
        'Administrator menyiapkan hak akses, menu, peran, dan akun pengguna.',
        'Bendahara menyiapkan Chart of Accounts, kategori transaksi, kegiatan, dan aset.',
        'Bendahara memposting jurnal pembuka (saldo awal).',
        'Transaksi harian dicatat; sistem membentuk jurnal umum otomatis.',
        'Transaksi kegiatan dan kencleng melewati persetujuan.',
        'Jurnal diposting ke buku besar, satuan atau massal.',
        'Akhir periode: jurnal penyesuaian, koreksi, lalu penutup.',
        'Laporan keuangan ISAK 335 ditampilkan dan diunduh.',
      ],
      en: [
        'The Administrator sets up permissions, menus, roles, and user accounts.',
        'Treasurers set up the Chart of Accounts, transaction categories, events, and assets.',
        'Treasurers post the opening journal (opening balances).',
        'Daily transactions are recorded; the system builds the general journal automatically.',
        'Event and kencleng transactions go through approval.',
        'Journals are posted to the general ledger, one by one or in bulk.',
        'Period end: adjusting, correcting, then closing entries.',
        'ISAK 335 financial statements are shown and downloaded.',
      ],
    },
    rules: {
      id: [
        'Setiap jurnal harus seimbang: total debit sama dengan total kredit dan lebih dari nol.',
        'Transaksi hanya bisa dicatat setelah jurnal pembuka diposting.',
        'Periode yang sudah ditutup terkunci; perbaikan memakai jurnal koreksi di periode berjalan.',
        'Jurnal yang sudah diposting tidak bisa diubah atau dihapus.',
        'Sistem memperingatkan kemungkinan transaksi duplikat.',
      ],
      en: [
        'Every journal must balance: total debit equals total credit and is above zero.',
        'Transactions can only be recorded after the opening journal is posted.',
        'Closed periods are locked; fixes go through correcting entries in the current period.',
        'Posted journals cannot be edited or deleted.',
        'The system warns about likely duplicate transactions.',
      ],
    },
    testing: {
      id: 'Diuji dengan unit testing, integration testing, dan system testing otomatis (PHPUnit), lalu UAT bersama pengguna: 126 kasus uji untuk peran Administrator dan Bendahara 1, semuanya lulus (100%).',
      en: 'Tested with automated unit, integration, and system tests (PHPUnit), then UAT with users: 126 test cases for the Administrator and Treasurer 1 roles, all passed (100%).',
    },
    documents: {
      id: ['Software Requirement Specification (SRS) v1.4', 'Software Design Description (SDD)', 'Laporan Tugas Akhir', 'Panduan Pengguna dan User Guide MosQue', 'Dokumen UAT', 'Artikel jurnal JIP (dalam proses produksi)'],
      en: ['Software Requirement Specification (SRS) v1.4', 'Software Design Description (SDD)', 'Final project report', 'MosQue user guides (Indonesian and English)', 'UAT documents', 'JIP journal article (in production)'],
    },
    tech: ['Laravel 12', 'PHP 8.3', 'PostgreSQL 18', 'Blade', 'Microsoft Azure', 'PHPUnit', 'RBAC', 'ISAK 335'],
    publication: {
      id: 'Penulis pendamping: “Implementasi RBAC dan Standar ISAK 335 pada Sistem Keuangan Masjid”, Jurnal Informatika Polinema (JIP), dalam proses produksi (2026).',
      en: 'Co-author: “Implementasi RBAC dan Standar ISAK 335 pada Sistem Keuangan Masjid,” Jurnal Informatika Polinema (JIP), in production (2026).',
    },
    links: [{ label: 'GitHub', url: 'https://github.com/KoTA-204/mosque-app' }],
    gallery: [
      { src: 'images/mosque/kondisi-saat-ini.webp', caption: { id: 'Kondisi pengelolaan keuangan sebelum MosQue', en: 'How finances were managed before MosQue' } },
      { src: 'images/mosque/rumusan-masalah.webp', caption: { id: 'Rumusan masalah dan dampaknya', en: 'Problem statement and impact' } },
      { src: 'images/mosque/permasalahan-dan-solusi.webp', caption: { id: 'Permasalahan, solusi, dan tujuan', en: 'Problems, solutions, and goals' } },
      { src: 'images/mosque/pemangku-kepentingan.webp', caption: { id: 'Pemangku kepentingan', en: 'Stakeholders' } },
      { src: 'images/mosque/matriks-hak-akses.webp', caption: { id: 'Matriks hak akses (RBAC)', en: 'Access matrix (RBAC)' } },
      { src: 'images/mosque/bp-infak-kencleng.webp', caption: { id: 'Proses bisnis penerimaan infak kencleng', en: 'Business process: kencleng infaq' } },
      { src: 'images/mosque/bp-pencatatan-transaksi.webp', caption: { id: 'Proses bisnis pencatatan transaksi', en: 'Business process: recording transactions' } },
      { src: 'images/mosque/bp-laporan-keuangan.webp', caption: { id: 'Proses bisnis pembuatan laporan keuangan', en: 'Business process: financial statements' } },
      { src: 'images/mosque/domain-model.webp', caption: { id: 'Domain model', en: 'Domain model' } },
      { src: 'images/mosque/use-case.webp', caption: { id: 'Use case diagram', en: 'Use case diagram' } },
      { src: 'images/mosque/erd.webp', caption: { id: 'Entity relationship diagram', en: 'Entity relationship diagram' } },
      { src: 'images/mosque/arsitektur.webp', caption: { id: 'Arsitektur aplikasi', en: 'Application architecture' } },
      { src: 'images/mosque/deployment.webp', caption: { id: 'Deployment diagram', en: 'Deployment diagram' } },
      { src: 'images/mosque/teknologi.webp', caption: { id: 'Teknologi', en: 'Technology' } },
      { src: 'images/mosque/pengujian.webp', caption: { id: 'Hasil pengujian otomatis', en: 'Automated test results' } },
      { src: 'images/mosque/uat.webp', caption: { id: 'Hasil UAT', en: 'UAT results' } },
    ],
  },
  {
    slug: 'grow',
    title: { id: 'GROW: Aplikasi Pencegahan Stunting', en: 'GROW: Stunting Prevention App' },
    subtitle: { id: 'Proyek kuliah, Analisis Produk & Aplikasi Mobile', en: 'Course project, Product Analysis & Mobile App' },
    year: '2025',
    categories: ['mobile', 'ba'],
    cover: 'images/grow/cover.webp',
    summary: {
      id: 'Aplikasi Android untuk memantau tumbuh kembang dan gizi anak, lengkap dengan rekomendasi resep MPASI.',
      en: 'An Android app for tracking child growth and nutrition, with MPASI (complementary food) recipe recommendations.',
    },
    problem: {
      id: 'GROW dirancang untuk membantu orang tua memantau dan mengelola kebutuhan gizi harian anak. Aplikasi menampilkan kondisi gizi anak dan merekomendasikan makanan dalam bentuk resep beserta perkiraan biaya pembuatannya, sehingga orang tua bisa memilih menu sehat sesuai anggaran.',
      en: "GROW helps parents monitor and manage their child's daily nutrition. It shows the child's nutritional status and recommends food as recipes with an estimated cost, so parents can choose healthy meals that fit their budget.",
    },
    role: {
      id: 'Dikerjakan tim tiga orang. Saya menangani analisis produk dan pengembangan aplikasi mobile dengan Kotlin.',
      en: 'Built by a team of three. I handled product analysis and mobile development in Kotlin.',
    },
    features: {
      id: [
        'Monitoring pertumbuhan anak (berat, tinggi, lingkar kepala) dengan grafik WHO untuk usia 0–5 tahun.',
        'Monitoring nutrisi harian ibu dan ASI anak.',
        'Rekomendasi resep MPASI beserta perkiraan harganya.',
        'Analisa stunting dan analisa asupan harian.',
        'Autentikasi pengguna dan beberapa profil anak dalam satu akun.',
        'Dokumentasi analisis: business process, use case, arsitektur, ERD, dan desain UI.',
      ],
      en: [
        'Child growth tracking (weight, height, head circumference) with WHO charts for ages 0–5.',
        "Daily nutrition tracking for the mother and the child's breast milk intake.",
        'MPASI recipe recommendations with estimated cost.',
        'Stunting analysis and daily intake analysis.',
        'User authentication and several child profiles in one account.',
        'Analysis documents: business process, use case, architecture, ERD, and UI design.',
      ],
    },
    tech: ['Kotlin', 'Android Studio', 'Laravel', 'PostgreSQL', 'SQLite', 'GitHub'],
    links: [{ label: 'GitHub', url: 'https://github.com/grow-app-4' }],
    gallery: [
      { src: 'images/grow/cover.webp', caption: { id: 'Sampul presentasi GROW', en: 'GROW presentation cover' } },
      { src: 'images/grow/layar-pertumbuhan.webp', caption: { id: 'Profil anak, tambah data, dan riwayat pertumbuhan', en: 'Child profile, add data, and growth history' } },
      { src: 'images/grow/layar-data-anak.webp', caption: { id: 'Edit data pertumbuhan, grafik WHO, dan tambah anak', en: 'Edit growth data, WHO chart, and add a child' } },
      { src: 'images/grow/fitur.webp', caption: { id: 'Empat fitur utama', en: 'Four main features' } },
      { src: 'images/grow/teknologi.webp', caption: { id: 'Teknologi yang dipakai', en: 'Technology used' } },
      { src: 'images/grow/arsitektur.webp', caption: { id: 'Arsitektur sistem', en: 'System architecture' } },
      { src: 'images/grow/desain-ui.webp', caption: { id: 'Desain UI', en: 'UI design' } },
      { src: 'images/grow/analisa-stunting.webp', caption: { id: 'Hasil implementasi fitur analisa stunting', en: 'Stunting analysis feature' } },
      { src: 'images/grow/asupan-harian.webp', caption: { id: 'Hasil implementasi fitur analisa asupan harian', en: 'Daily intake analysis feature' } },
      { src: 'images/grow/resep-mpasi.webp', caption: { id: 'Hasil implementasi fitur resep MPASI', en: 'MPASI recipe feature' } },
    ],
  },
  {
    slug: 'sarpras',
    title: { id: 'SarPras POLBAN', en: 'SarPras POLBAN' },
    subtitle: { id: 'Proyek kuliah, Platform Web', en: 'Course project, Web Platform' },
    year: '2025',
    categories: ['web'],
    cover: 'images/sarpras/login.webp',
    summary: {
      id: 'Platform web kemahasiswaan Polban untuk pengajuan, peminjaman, dan pemantauan sarana dan prasarana kampus.',
      en: "Polban's student affairs web platform for requesting, booking, and monitoring campus facilities and assets.",
    },
    problem: {
      id: 'Peminjaman sarana dan prasarana kampus sebelumnya melalui birokrasi berbasis kertas. Platform ini memungkinkan mahasiswa mengajukan permohonan dengan cepat secara paperless, serta meningkatkan transparansi dan akuntabilitas proses peminjaman.',
      en: 'Booking campus facilities used to go through paper-based bureaucracy. This platform lets students submit requests quickly and paperlessly, and makes the booking process more transparent and accountable.',
    },
    role: {
      id: 'Saya ikut mengembangkan platform web kampus ini untuk pendataan, peminjaman, dan pemantauan aset.',
      en: 'I helped develop this campus web platform for asset tracking, facility booking, and monitoring.',
    },
    features: {
      id: [
        'Cek ketersediaan tempat berdasarkan lokasi, tanggal, dan slot waktu.',
        'Kalender pengajuan dengan warna status (diproses, ditolak, selesai).',
        'Form pengajuan dengan unggah dokumen sesuai jenis kegiatan.',
        'Alur status: diajukan, direview, direvisi, ditolak, dan selesai, termasuk revisi oleh pengaju.',
        'Reviewer memberi catatan dan menentukan pengajuan diterima, ditolak, atau perlu revisi.',
        'Berita peminjaman acara dengan barcode untuk validasi surat.',
      ],
      en: [
        'Check room availability by location, date, and time slot.',
        'Request calendar with status colors (in process, rejected, completed).',
        'Request form with document uploads based on the activity type.',
        'Status flow: submitted, under review, revision, rejected, and completed, including applicant revisions.',
        'Reviewers add notes and accept, reject, or ask for revisions.',
        'Booking letter with a barcode to validate the document.',
      ],
    },
    tech: ['Web Platform', 'Asset Management'],
    links: [{ label: 'GitHub', url: 'https://github.com/b4-proyek-3/pengajuan-sapras' }],
    gallery: [
      { src: 'images/sarpras/login.webp', caption: { id: 'Halaman login Sistem Informasi Kemahasiswaan Polban', en: 'Polban Student Affairs Information System login' } },
      { src: 'images/sarpras/sampul-panduan.webp', caption: { id: 'Buku panduan pengajuan sarpras', en: 'Facility request user guide' }, portrait: true },
      { src: 'images/sarpras/tentang.webp', caption: { id: 'Tentang aplikasi', en: 'About the app' }, portrait: true },
      { src: 'images/sarpras/login-dan-pencarian.webp', caption: { id: 'Login dan cek ketersediaan tempat', en: 'Login and availability search' }, portrait: true },
      { src: 'images/sarpras/kalender.webp', caption: { id: 'Kalender pengajuan', en: 'Request calendar' }, portrait: true },
      { src: 'images/sarpras/form-pengajuan.webp', caption: { id: 'Form pengajuan', en: 'Request form' }, portrait: true },
      { src: 'images/sarpras/status-pengajuan.webp', caption: { id: 'Status dan detail pengajuan', en: 'Request status and details' }, portrait: true },
      { src: 'images/sarpras/validasi-barcode.webp', caption: { id: 'Berita peminjaman dan validasi barcode', en: 'Booking letter and barcode validation' }, portrait: true },
      { src: 'images/sarpras/panduan-reviewer.webp', caption: { id: 'Panduan reviewer', en: 'Reviewer guide' }, portrait: true },
    ],
  },
  {
    slug: 'daftar-roti',
    title: { id: 'Daftar Roti', en: 'Daftar Roti (Bakery Order List)' },
    subtitle: { id: 'Aplikasi web, Laravel di Vercel', en: 'Web app, Laravel on Vercel' },
    year: '2026',
    categories: ['web'],
    cover: 'images/daftar-roti/dashboard.webp',
    summary: {
      id: 'Aplikasi web (bisa dipasang di HP) pengganti lembar kertas “List Roti” harian untuk 1 dapur produksi dan 3 cabang.',
      en: 'A web app (installable on phones) that replaces the daily paper “bread list” for one production kitchen and three branches.',
    },
    problem: {
      id: 'Dapur produksi menyusun daftar kiriman roti ke cabang Permata, Dustira, dan Unjani di kertas lalu mengirimnya lewat WhatsApp. Aplikasi ini memindahkan alur itu ke web: daftar kiriman, kasir cabang, closing malam, sampai ringkasan untuk pemilik.',
      en: 'The kitchen wrote the daily delivery list for the Permata, Dustira, and Unjani branches on paper and sent it by WhatsApp. This app moves that flow to the web: delivery lists, branch cashier, nightly closing, and an owner dashboard.',
    },
    role: {
      id: 'Proyek pribadi: analisis kebutuhan, desain alur, pengembangan, pengujian, dan deploy.',
      en: 'Personal project: requirements analysis, flow design, development, testing, and deployment.',
    },
    features: {
      id: [
        'Grid produk × cabang seperti kertas aslinya, dengan total otomatis dan isi sekali ketuk dari kemarin, minggu lalu, template, atau saran sistem.',
        'Teks WhatsApp terbentuk otomatis, plus impor teks WA lama yang tetap terbaca meski ada salah ketik kecil.',
        'Kasir cabang: ketuk roti, kalkulator muncul, simpan; tetap tersimpan saat sinyal hilang.',
        'Closing malam yang mencocokkan hitungan sisa dengan catatan kasir.',
        'Ringkasan pemilik: omzet, tren 14 hari, produk terlaris, dan ekspor Excel/CSV.',
        'Hak akses per peran (pemilik, admin produksi, staf cabang) dan 104 test otomatis (449 assertion) lulus.',
      ],
      en: [
        'Product × branch grid like the original paper sheet, with automatic totals and one-tap fill from yesterday, last week, a template, or system suggestions.',
        'WhatsApp text generated automatically, plus import of old WhatsApp lists that tolerates small typos.',
        'Branch cashier: tap a bread, a calculator appears, save; entries are kept when the signal drops.',
        'Nightly closing that matches the leftover count against cashier records.',
        'Owner dashboard: revenue, 14-day trend, best sellers, and Excel/CSV export.',
        'Role-based access (owner, production admin, branch staff) and 104 automated tests (449 assertions) passing.',
      ],
    },
    tech: ['Laravel 13', 'PHP 8.3', 'PostgreSQL (Neon)', 'SQLite/MySQL', 'PWA', 'Vercel'],
    links: [{ label: 'Live demo', url: 'https://daftar-roti.vercel.app/' }],
    gallery: [
      { src: 'images/daftar-roti/dashboard.webp', caption: { id: 'Ringkasan pemilik (laptop)', en: 'Owner dashboard (laptop)' } },
      { src: 'images/daftar-roti/grid-hp.webp', caption: { id: 'Dapur: isi grid di HP', en: 'Kitchen: grid input on phone' }, portrait: true },
      { src: 'images/daftar-roti/daftar-teks-wa.webp', caption: { id: 'Teks WA otomatis', en: 'Automatic WhatsApp text' }, portrait: true },
      { src: 'images/daftar-roti/kasir-hp.webp', caption: { id: 'Kasir: ketuk roti', en: 'Cashier: tap a bread' }, portrait: true },
      { src: 'images/daftar-roti/kasir-kalkulator.webp', caption: { id: 'Kasir: kalkulator', en: 'Cashier: calculator' }, portrait: true },
      { src: 'images/daftar-roti/cabang-hp.webp', caption: { id: 'Cabang: kiriman hari ini', en: "Branch: today's delivery" }, portrait: true },
      { src: 'images/daftar-roti/closing-hp.webp', caption: { id: 'Cabang: closing malam', en: 'Branch: nightly closing' }, portrait: true },
      { src: 'images/daftar-roti/cetak.webp', caption: { id: 'Lembar dapur siap cetak', en: 'Printable kitchen sheet' } },
    ],
  },
  {
    slug: 'justclick-hrms',
    title: { id: 'Employee Journey JustClick HRMS (Odoo)', en: 'JustClick HRMS Employee Journey (Odoo)' },
    subtitle: { id: 'Kerja Praktik di PT Neural Technologies Indonesia, Analisis Bisnis', en: 'Internship at PT Neural Technologies Indonesia, Business Analysis' },
    year: '2025',
    categories: ['ba'],
    cover: null,
    coverStyle: 'journey',
    summary: {
      id: 'Analisis kebutuhan dan pemodelan proses bisnis Employee Journey untuk produk HRMS berbasis Odoo 18.',
      en: 'Requirements analysis and business process modeling of the Employee Journey for an Odoo 18-based HRMS product.',
    },
    problem: {
      id: 'PT NTI bersama PT Valvo Otomasi Indonesia mengembangkan JustClick HRMS berbasis Odoo. Produk ini butuh Employee Journey yang terstruktur agar bisa menampung proses HR klien dari berbagai industri di Indonesia, dari rekrutmen, penilaian kinerja, kompensasi, sampai kepatuhan regulasi ketenagakerjaan.',
      en: "PT NTI and PT Valvo Otomasi Indonesia were building JustClick HRMS on Odoo. The product needed a structured Employee Journey to fit the HR processes of clients across Indonesian industries, from recruitment, performance reviews, and compensation to labor regulation compliance.",
    },
    role: {
      id: 'Sebagai Business Analyst selama 4 bulan kerja praktik (30 Juni – 24 Oktober 2025), saya mengidentifikasi kebutuhan, melakukan fit & gap analysis terhadap Odoo, dan mendokumentasikannya dalam model proses bisnis.',
      en: 'As a Business Analyst during a 4-month internship (30 June – 24 October 2025), I identified requirements, ran a fit & gap analysis against Odoo, and documented the results as business process models.',
    },
    features: {
      id: [
        'Tujuh tahapan Employee Journey: Attract & Onboard, Develop & Grow, Engage & Recognize, Communicate & Collaborate, Listen & Act, Life Events & Wellness, Career & Mobility.',
        'Eksplorasi modul HR Odoo 18 dan fit & gap analysis (Fit, Partial Fit, Gap).',
        '60 user story yang diprioritaskan.',
        '7 diagram BPMN, 7 use case diagram, dan 7 flowchart untuk proses end-to-end.',
        'Requirements gathering lewat diskusi stakeholder internal dan benchmarking praktik industri.',
      ],
      en: [
        'Seven Employee Journey stages: Attract & Onboard, Develop & Grow, Engage & Recognize, Communicate & Collaborate, Listen & Act, Life Events & Wellness, Career & Mobility.',
        'Exploration of Odoo 18 HR modules and a fit & gap analysis (Fit, Partial Fit, Gap).',
        '60 prioritized user stories.',
        '7 BPMN diagrams, 7 use case diagrams, and 7 flowcharts for end-to-end processes.',
        'Requirements gathering through internal stakeholder discussions and industry benchmarking.',
      ],
    },
    tech: ['Odoo 18', 'BPMN', 'Use Case', 'User Stories', 'Draw.io', 'Excel'],
    journey: [
      'Attract & Onboard',
      'Develop & Grow',
      'Engage & Recognize',
      'Communicate & Collaborate',
      'Listen & Act',
      'Life Events & Wellness',
      'Career & Mobility',
    ],
    links: [],
    gallery: [],
  },
]

export const skills = [
  {
    title: { id: 'Analisis Bisnis & QA', en: 'Business Analysis & QA' },
    items: [
      'Requirement Gathering',
      { id: 'Spesifikasi Fungsional', en: 'Functional Specification' },
      'BRD/FRD/SRS',
      { id: 'User Story & Product Backlog', en: 'User Stories & Product Backlog' },
      { id: 'Fasilitasi Stakeholder', en: 'Stakeholder Facilitation' },
      'Test Case',
      'Black-box Testing',
      'Bug Report',
    ],
  },
  {
    title: { id: 'Teknis', en: 'Technical' },
    items: ['Laravel', 'PHP', 'JavaScript', 'React/Next.js', 'Kotlin', 'Python', 'Java', 'PostgreSQL', 'MySQL', 'WordPress (Divi Builder)', 'Odoo'],
  },
  {
    title: { id: 'Tools', en: 'Tools' },
    items: ['Apache Superset', 'BIRT', 'GitHub', 'Jira', 'Trello', 'Figma', 'PowerDesigner'],
  },
]

export const languages = [
  { name: { id: 'Indonesia', en: 'Indonesian' }, level: { id: 'Penutur asli', en: 'Native' } },
  { name: { id: 'Inggris', en: 'English' }, level: { id: 'Menengah', en: 'Intermediate' } },
]

export const education = {
  degree: { id: 'D3 Teknik Informatika', en: 'Diploma (D3) in Informatics Engineering' },
  school: 'Politeknik Negeri Bandung',
  period: { id: 'Agustus 2023 – Agustus 2026', en: 'August 2023 – August 2026' },
  gpa: { id: 'IPK 3,43/4,00', en: 'GPA 3.43/4.00' },
}

export const certifications = [
  { name: 'Junior Software Quality Assurance', year: '2026' },
  { name: 'TOEIC', year: '2026' },
]

export const organizations = [
  {
    role: { id: 'Staf Ahli Departemen Sosial Masyarakat', en: 'Expert Staff, Social Community Department' },
    org: 'BEM KEMA Polban',
    period: { id: 'Apr 2025 – Jan 2026', en: 'Apr 2025 – Jan 2026' },
    text: {
      id: 'Membangun dan mengelola website departemen untuk 2 program mayor dan 4 program minor.',
      en: 'Built and managed the department website covering 2 major and 4 minor programs.',
    },
  },
  {
    role: { id: 'Staf Khusus Manajemen Sumber Daya Manusia', en: 'Special Staff, Human Resource Management' },
    org: 'HIMAKOM Polban',
    period: { id: 'Feb 2025 – Jan 2026', en: 'Feb 2025 – Jan 2026' },
    text: {
      id: 'Mengelola perencanaan sumber daya manusia dan program pengembangan anggota himpunan.',
      en: 'Managed human resource planning and member development programs for the student association.',
    },
  },
  {
    role: { id: 'Project Leader KKN Tematik POLBAN WIDYADANA 2024', en: 'Project Leader, KKN Tematik POLBAN WIDYADANA 2024' },
    org: 'BEM KEMA Polban',
    period: { id: 'Agu 2024', en: 'Aug 2024' },
    text: {
      id: 'Memimpin pengabdian masyarakat (100+ peserta) di Ciwidey, termasuk septic tank untuk 33 keluarga.',
      en: 'Led community service with 100+ participants in Ciwidey, including septic tanks for 33 families.',
    },
  },
]
