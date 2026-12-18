import type { CoreValue, OrganizationStatus, TimelineItem } from "@/types";

export const organizationStatus: OrganizationStatus = {
  isVerified: process.env.NEXT_PUBLIC_ORG_STATUS_VERIFIED === "true",
  label:
    process.env.NEXT_PUBLIC_ORG_STATUS_LABEL ||
    "Tahap Pengembangan Identitas & Kepengurusan (Belum Terverifikasi Resmi)",
  disclaimer:
    process.env.NEXT_PUBLIC_ORG_DISCLAIMER ||
    "Website ini merupakan inisiatif pengembangan identitas konsep Himpunan Mahasiswa Kesehatan Masyarakat (HIMAKESMAS) tahun 2026 di lingkungan mahasiswa BINUS University. Organisasi dan situs ini belum mengklaim status entitas resmi sebelum terdapat pengesahan serta izin tertulis yang sesuai.",
};

export const organizationInfo = {
  shortName: "HIMAKESMAS",
  fullName: "Himpunan Mahasiswa Kesehatan Masyarakat",
  contextLine: "Inisiatif Komunitas Mahasiswa Kesehatan Masyarakat · BINUS University",
  year: "2026",
  tagline: "Empowering Health, Inspiring Communities.",
  altTagline: "Sehat Masyarakat, Kuat Masa Depan.",
  heroDescription:
    "Wadah kolaborasi, pengembangan kapasitas akademik, dan kontribusi sosial mahasiswa di bidang kesehatan masyarakat yang profesional, modern, dan berdampak bagi komunitas.",
  aboutSummary:
    "HIMAKESMAS (Himpunan Mahasiswa Kesehatan Masyarakat) merupakan konsep wadah himpunan dan komunitas mahasiswa yang sedang dibangun pada tahun 2026 untuk menghimpun minat keilmuan, kepemimpinan, serta kepedulian mahasiswa terhadap isu kesehatan masyarakat.",
  logoPath: "/logo/himakesmas-logo.svg",
  logoAlt: "Logo Placeholder HIMAKESMAS - Himpunan Mahasiswa Kesehatan Masyarakat",
  contact: {
    campusName: "Syahdan Campus",
    centerName: "Student Creativity Development Center (SCDC)",
    address:
      "Jl. K. H. Syahdan No. 9, Kemanggisan, Palmerah, Jakarta Barat 11480, 1st Floor",
    phone: "021 – 534 – 5830, 535 – 0660",
    fax: "021 – 530 – 0244",
    ext: "Ext. 2162, 2164",
    email: "himakesmas@binus.ac.id",
    instagram: "@HIMAKESMAS_Binus",
    twitter: "@HIMAKESMAS_Binus",
    instagramUrl: "https://student-activity.binus.ac.id/",
    twitterUrl: "https://student-activity.binus.ac.id/",
    gabungBinusUrl:
      "https://gabung.binus.ac.id/?utm_source=binus_website&utm_medium=internal_header&utm_content=student-activity.binus.ac.id&utm_campaign=gabung_binus_link",
    tuitionUrl: "https://gabung.binus.ac.id/tuition-info/",
    scholarshipUrl: "https://binus.ac.id/scholarship/",
  },
};

export const aboutContent = {
  history: [
    "Inisiatif pembentukan HIMAKESMAS berawal dari kebutuhan ruang kolaborasi mahasiswa yang berfokus pada pengembangan wawasan, diskusi ilmiah, serta aksi edukatif di bidang kesehatan masyarakat.",
    "Berdasarkan informasi awal yang disampaikan pemrakarsa, Maret 2026 merupakan periode peresmian program studi terkait. Informasi tersebut menjadi latar konteks pengembangan konsep komunitas mahasiswa ini dan tidak dimaksudkan sebagai tanggal pengesahan resmi organisasi.",
    "Sepanjang tahun 2026, tim pemrakarsa dan calon pengurus memfokuskan langkah pada perumusan identitas organisasi, penyusunan tata kelola dasar, pemetaan divisi, serta perencanaan program kerja yang terukur sebelum memasuki tahap verifikasi dan pengesahan formal.",
  ],
  background:
    "Tantangan kesehatan masyarakat modern menuntut generasi muda yang tidak hanya memahami teori promotif dan preventif, tetapi juga mampu berkomunikasi lintas disiplin, melakukan riset berbasis data, serta merancang intervensi edukatif yang dekat dengan kebutuhan masyarakat.",
  profile:
    "HIMAKESMAS dirancang sebagai organisasi kemahasiswaan berkarakter akademik, kolaboratif, dan inklusif. Fokus utamanya mencakup penguatan sumber daya mahasiswa, kajian keilmuan, pengabdian masyarakat, kemitraan eksternal, media edukasi kesehatan, pengembangan minat bakat, dan kewirausahaan.",
  objectives: [
    "Menyediakan ruang pembelajaran kolektif dan diskusi terstruktur seputar isu kesehatan masyarakat terkini.",
    "Membina kepemimpinan, integritas, dan tata kelola organisasi mahasiswa yang profesional dan akuntabel.",
    "Mendorong lahirnya inisiatif edukasi kesehatan dan pengabdian masyarakat yang relevan serta berkelanjutan.",
    "Membangun jejaring kerja sama strategis bersama komunitas kesehatan, akademisi, dan pemangku kepentingan terkait.",
  ],
  values: [
    {
      title: "Integritas Akademik",
      description:
        "Menjunjung tinggi kejujuran ilmiah, objektivitas data, dan etika dalam setiap kajian maupun publikasi edukasi kesehatan.",
      icon: "book",
    },
    {
      title: "Kepedulian Sosial",
      description:
        "Menempatkan kebutuhan kesehatan masyarakat sebagai pusat dari setiap gagasan dan program pengabdian.",
      icon: "heart",
    },
    {
      title: "Kolaborasi Inklusif",
      description:
        "Membuka ruang kerja sama lintas bidang, lintas angkatan, dan lintas komunitas untuk memperluas dampak positif.",
      icon: "users",
    },
    {
      title: "Profesionalisme",
      description:
        "Menerapkan standar perencanaan, komunikasi, dan pertanggungjawaban yang rapi dalam menjalankan amanah organisasi.",
      icon: "shield",
    },
    {
      title: "Kepemimpinan Berkelanjutan",
      description:
        "Mempersiapkan kader mahasiswa yang adaptif, visioner, dan siap berkontribusi di ekosistem kesehatan masyarakat.",
      icon: "compass",
    },
    {
      title: "Inovasi Edukatif",
      description:
        "Memanfaatkan media digital dan pendekatan kreatif agar literasi kesehatan mudah dipahami oleh publik luas.",
      icon: "sparkles",
    },
  ] satisfies CoreValue[],
  timeline2026: [
    {
      period: "Awal 2026",
      title: "Inisiasi Gagasan & Pemetaan Kebutuhan",
      description:
        "Diskusi awal antar pemrakarsa mengenai urgensi wadah mahasiswa kesehatan masyarakat serta perumusan arah gerak organisasi.",
    },
    {
      period: "Maret 2026",
      title: "Informasi Peresmian Program Studi (Konteks Awal)",
      description:
        "Berdasarkan informasi yang diberikan pemrakarsa, periode ini menjadi momentum peresmian program studi yang melatarbelakangi penguatan inisiatif komunitas mahasiswa.",
      note: "Catatan: Informasi awal pemrakarsa, bukan tanggal pengesahan resmi organisasi HIMAKESMAS.",
    },
    {
      period: "Kuartal II 2026",
      title: "Penyusunan Identitas, Visi-Misi & Struktur Awal",
      description:
        "Finalisasi rancangan visi, misi, nilai organisasi, pembagian divisi kerja, serta pengembangan prototipe website informasi HIMAKESMAS.",
    },
    {
      period: "Tahap Berikutnya (2026)",
      title: "Verifikasi, Pengesahan & Implementasi Program",
      description:
        "Pelengkapan administrasi, pengajuan verifikasi sesuai ketentuan institusi yang berlaku, pengisian posisi divisi yang belum terisi, serta peluncuran agenda resmi.",
    },
  ] satisfies TimelineItem[],
};

export const visionMissionContent = {
  vision:
    "Menjadi wadah pengembangan kapasitas, kolaborasi, dan kontribusi generasi muda dalam bidang kesehatan masyarakat.",
  missions: [
    {
      number: "01",
      title: "Peningkatan Pengetahuan & Wawasan",
      description:
        "Meningkatkan pengetahuan dan wawasan kesehatan masyarakat.",
    },
    {
      number: "02",
      title: "Budaya Belajar, Diskusi & Penelitian",
      description: "Mendorong budaya belajar, diskusi, dan penelitian.",
    },
    {
      number: "03",
      title: "Kepemimpinan & Profesionalisme",
      description: "Mengembangkan kepemimpinan dan profesionalisme.",
    },
    {
      number: "04",
      title: "Kepedulian Masalah Kesehatan Masyarakat",
      description:
        "Meningkatkan kepedulian terhadap masalah kesehatan masyarakat.",
    },
    {
      number: "05",
      title: "Edukasi & Pengabdian Masyarakat",
      description: "Menginisiasi edukasi dan pengabdian masyarakat.",
    },
    {
      number: "06",
      title: "Kolaborasi Komunitas & Institusi",
      description:
        "Membangun kolaborasi dengan komunitas dan institusi terkait.",
    },
  ],
};
