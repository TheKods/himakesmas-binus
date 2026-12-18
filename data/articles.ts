import type { Article, ArticleCategory } from "@/types";

export const articleCategories: ArticleCategory[] = [
  "Public Health",
  "Education",
  "Research",
  "Community Service",
  "Organization News",
];

export const articles: Article[] = [
  {
    slug: "peran-generasi-muda-dalam-literasi-kesehatan-masyarakat",
    title: "Peran Generasi Muda dalam Memperkuat Literasi Kesehatan Masyarakat",
    category: "Public Health",
    publishedAt: "2026 (Contoh Publikasi)",
    readTime: "4 menit baca",
    author: "Tim Redaksi HIMAKESMAS (Contoh)",
    summary:
      "Bagaimana mahasiswa kesehatan masyarakat dapat menjembatani informasi ilmiah agar mudah dipahami dan diterapkan dalam kehidupan sehari-hari.",
    thumbnail: "/images/article-public-health.svg",
    thumbnailAlt: "Ilustrasi artikel literasi kesehatan masyarakat",
    featured: true,
    isSample: true,
    sampleLabel: "Contoh Artikel",
    externalUrl:
      "https://student.binus.ac.id/2026/12/mengenal-diskriminasi-terhadap-penyandang-disabilitas-dan-cara-mewujudkan-kampus-inklusif/",
    externalLabel: "Artikel BINUS Student",
    content: [
      "Artikel ini merupakan contoh konten redaksi untuk memperlihatkan struktur halaman publikasi HIMAKESMAS sebelum artikel asli diterbitkan.",
      "Literasi kesehatan masyarakat menjadi fondasi penting dalam mendorong perilaku hidup bersih, pencegahan penyakit tidak menular, serta kesiapsiagaan komunitas menghadapi isu kesehatan lingkungan. Tanpa komunikasi yang jelas, hasil kajian ilmiah sering kali sulit menjangkau masyarakat luas.",
      "Mahasiswa kesehatan masyarakat memiliki posisi strategis sebagai komunikator yang adaptif. Melalui pendekatan edukasi digital, diskusi publik, serta kolaborasi bersama komunitas, pesan kesehatan dapat disampaikan secara akurat, empatik, dan berbasis bukti.",
      "Ke depan, kanal News & Articles HIMAKESMAS diharapkan menjadi ruang berbagi tulisan reflektif, ringkasan riset, serta pembaruan program edukasi yang kredibel.",
    ],
  },
  {
    slug: "membangun-budaya-riset-dan-diskusi-ilmiah-mahasiswa",
    title: "Membangun Budaya Riset dan Diskusi Ilmiah di Lingkungan Mahasiswa",
    category: "Research",
    publishedAt: "2026 (Contoh Publikasi)",
    readTime: "3 menit baca",
    author: "Divisi Akademik & Keilmuan (Contoh)",
    summary:
      "Langkah awal menumbuhkan kebiasaan membaca jurnal, menganalisis data epidemiologi dasar, dan berdiskusi secara terstruktur.",
    thumbnail: "/images/article-research.svg",
    thumbnailAlt: "Ilustrasi artikel budaya riset mahasiswa",
    isSample: true,
    sampleLabel: "Contoh Artikel",
    externalUrl: "https://binus.ac.id/category/research/",
    externalLabel: "Riset BINUS University",
    content: [
      "Tulisan ini adalah contoh artikel untuk kategori Research dan dapat diganti dengan publikasi ilmiah mahasiswa setelah tersedia.",
      "Budaya riset tidak selalu dimulai dari penelitian berskala besar. Mahasiswa dapat memulainya dari kelompok belajar rutin, bedah artikel jurnal kesehatan masyarakat, serta latihan merumuskan pertanyaan penelitian yang relevan dengan persoalan di sekitar kampus dan kota.",
      "Melalui pendampingan sejawat dan diskusi terbuka, mahasiswa terlatih untuk berpikir kritis, memverifikasi sumber data, serta menyusun rekomendasi berbasis bukti yang bermanfaat bagi masyarakat.",
    ],
  },
  {
    slug: "prinsip-edukasi-kesehatan-yang-inklusif-dan-mudah-dipahami",
    title: "Prinsip Edukasi Kesehatan yang Inklusif dan Mudah Dipahami Publik",
    category: "Education",
    publishedAt: "2026 (Contoh Publikasi)",
    readTime: "4 menit baca",
    author: "Divisi Media & Informasi (Contoh)",
    summary:
      "Mengapa bahasa yang sederhana, visual yang terstruktur, dan verifikasi sumber menentukan keberhasilan kampanye edukasi kesehatan.",
    thumbnail: "/images/article-education.svg",
    thumbnailAlt: "Ilustrasi artikel edukasi kesehatan inklusif",
    isSample: true,
    sampleLabel: "Contoh Artikel",
    externalUrl:
      "https://student.binus.ac.id/2026/11/5d-active-bystander-5-cara-mencegah-kekerasan-tanpa-membahayakan-diri/",
    externalLabel: "Artikel BINUS Student",
    content: [
      "Konten ini disediakan sebagai contoh artikel kategori Education.",
      "Edukasi kesehatan yang efektif bukan sekadar menyampaikan istilah medis, melainkan menerjemahkan pengetahuan ilmiah menjadi langkah praktis yang realistis bagi audiens. Penggunaan struktur visual yang bersih, kontras warna yang ramah mata, dan bahasa yang tidak menghakimi membantu pesan lebih mudah diterima.",
      "Selain itu, setiap materi edukasi perlu mencantumkan rujukan terpercaya agar masyarakat terbiasa membedakan informasi kesehatan yang valid dari mitos yang belum teruji.",
    ],
  },
  {
    slug: "kolaborasi-pengabdian-masyarakat-berbasis-kebutuhan-lokal",
    title: "Merancang Pengabdian Masyarakat Berbasis Pemetaan Kebutuhan Lokal",
    category: "Community Service",
    publishedAt: "2026 (Contoh Publikasi)",
    readTime: "3 menit baca",
    author: "Divisi Pengabdian Masyarakat (Contoh)",
    summary:
      "Pendekatan partisipatif membantu program sosial mahasiswa lebih tepat sasaran dan memberi manfaat jangka panjang bagi warga.",
    thumbnail: "/images/article-community.svg",
    thumbnailAlt: "Ilustrasi artikel pengabdian masyarakat",
    isSample: true,
    sampleLabel: "Contoh Artikel",
    externalUrl: "https://teachforindonesia.org/",
    externalLabel: "Teach For Indonesia BINUS",
    content: [
      "Artikel ini merupakan contoh tulisan pada kategori Community Service.",
      "Program pengabdian masyarakat akan jauh lebih bermakna apabila dirancang bersama warga, bukan hanya untuk warga. Proses mendengarkan kebutuhan setempat, memahami konteks budaya, serta melibatkan tokoh komunitas menjadikan edukasi kesehatan lebih berkelanjutan.",
      "Mahasiswa juga memperoleh pembelajaran berharga tentang empati, komunikasi lintas generasi, dan evaluasi dampak sosial secara nyata.",
    ],
  },
  {
    slug: "tahap-pengembangan-identitas-dan-portal-informasi-himakesmas-2026",
    title: "Tahap Pengembangan Identitas dan Portal Informasi HIMAKESMAS 2026",
    category: "Organization News",
    publishedAt: "2026 (Contoh Publikasi)",
    readTime: "3 menit baca",
    author: "Tim Pemrakarsa HIMAKESMAS (Contoh)",
    summary:
      "Gambaran umum langkah pengembangan identitas visual, struktur kepengurusan awal, dan persiapan portal informasi HIMAKESMAS.",
    thumbnail: "/images/article-org-news.svg",
    thumbnailAlt: "Ilustrasi artikel berita organisasi HIMAKESMAS",
    isSample: true,
    sampleLabel: "Contoh Artikel",
    externalUrl: "https://student-activity.binus.ac.id/",
    externalLabel: "Student Activity BINUS",
    content: [
      "Artikel ini adalah contoh berita organisasi untuk menampilkan format rubrik Organization News.",
      "Pada tahun 2026, HIMAKESMAS berfokus pada penyusunan kerangka identitas, visi dan misi, struktur kepengurusan awal, serta portal web yang transparan dan mudah diperbarui.",
      "Seluruh informasi status organisasi ditampilkan secara terbuka dan dapat diperbarui melalui konfigurasi sistem setelah proses verifikasi serta pengesahan resmi selesai.",
    ],
  },
];
