import type { OrganizationMember } from "@/types";

export const organizationPeriod = "2026";

export const organizationMembers: OrganizationMember[] = [
  {
    id: "ketua-umum",
    name: "Aditya Pratama",
    role: "Ketua Umum",
    division: "Badan Pengurus Harian",
    tier: "executive",
    period: organizationPeriod,
    description:
      "Memimpin arah strategis HIMAKESMAS, mengoordinasikan seluruh divisi, serta mewakili organisasi dalam komunikasi dan kemitraan.",
    image: "/images/avatar-placeholder.svg",
    initials: "AP",
  },
  {
    id: "wakil-ketua-umum",
    name: "Muhammad Rizky",
    role: "Wakil Ketua Umum",
    division: "Badan Pengurus Harian",
    tier: "executive",
    period: organizationPeriod,
    description:
      "Mendampingi Ketua Umum dalam pengawasan internal, harmonisasi antar divisi, serta evaluasi ketercapaian program kerja.",
    image: "/images/members/wakil-ketua-umum.jpeg",
    initials: "MR",
  },
  {
    id: "sekretaris",
    name: "Anindya Putri",
    role: "Sekretaris",
    division: "Badan Pengurus Harian",
    tier: "core",
    period: organizationPeriod,
    description:
      "Mengelola tata persuratan, notulensi rapat, pengarsipan dokumen organisasi, serta ketertiban administrasi kepengurusan.",
    image: "/images/avatar-placeholder.svg",
    initials: "AP",
  },
  {
    id: "bendahara",
    name: "Fajar Alamsyah",
    role: "Bendahara",
    division: "Badan Pengurus Harian",
    tier: "core",
    period: organizationPeriod,
    description:
      "Menyusun perencanaan anggaran, mencatat arus keuangan secara transparan, serta menyusun laporan pertanggungjawaban keuangan.",
    image: "/images/avatar-placeholder.svg",
    initials: "FA",
  },
  {
    id: "divisi-psdm",
    name: "Arya Saputra",
    role: "Kepala Divisi PSDM",
    division: "Pengembangan Sumber Daya Mahasiswa",
    tier: "division",
    period: organizationPeriod,
    description:
      "Merancang kaderisasi, pelatihan kepemimpinan, serta penguatan kapasitas dan solidaritas internal pengurus maupun anggota.",
    image: "/images/avatar-placeholder.svg",
    initials: "AS",
  },
  {
    id: "divisi-akademik",
    name: "Naufal Reza",
    role: "Kepala Divisi Akademik dan Keilmuan",
    division: "Akademik dan Keilmuan",
    tier: "division",
    period: organizationPeriod,
    description:
      "Menginisiasi forum kajian ilmiah, diskusi isu kesehatan masyarakat, literasi riset, dan penguatan wawasan akademik mahasiswa.",
    image: "/images/avatar-placeholder.svg",
    initials: "NR",
  },
  {
    id: "divisi-humas",
    name: "Citra Ayu",
    role: "Kepala Divisi Humas dan Kemitraan",
    division: "Hubungan Masyarakat dan Kemitraan",
    tier: "division",
    period: organizationPeriod,
    description:
      "Membangun jejaring komunikasi eksternal, menjalin relasi dengan komunitas kesehatan, serta mengelola kerja sama lintas institusi.",
    image: "/images/avatar-placeholder.svg",
    initials: "CA",
  },
  {
    id: "divisi-media",
    name: "Abdul Ghani",
    role: "Kepala Divisi Media dan Informasi",
    division: "Media dan Informasi",
    tier: "division",
    period: organizationPeriod,
    description:
      "Mengelola identitas visual, publikasi digital, konten edukasi kesehatan, serta dokumentasi informasi resmi HIMAKESMAS.",
    image: "/images/avatar-placeholder.svg",
    initials: "AG",
  },
  {
    id: "divisi-pengmas",
    name: "Ahmad Fauzan",
    role: "Kepala Divisi Pengabdian Masyarakat",
    division: "Pengabdian Masyarakat",
    tier: "division",
    period: organizationPeriod,
    description:
      "Merancang dan mengoordinasikan program penyuluhan kesehatan, aksi sosial, serta kolaborasi langsung bersama masyarakat.",
    image: "/images/members/kepala-divisi-pengabdian-masyarakat.jpeg",
    initials: "AF",
  },
  {
    id: "divisi-minat-bakat",
    name: "Pratama Alexander",
    role: "Kepala Divisi Minat dan Bakat",
    division: "Minat dan Bakat",
    tier: "division",
    period: organizationPeriod,
    description:
      "Memfasilitasi pengembangan potensi non-akademik, kreativitas, olahraga, serta kegiatan kebersamaan mahasiswa kesehatan masyarakat.",
    image: "/images/avatar-placeholder.svg",
    initials: "PA",
  },
  {
    id: "divisi-kewirausahaan",
    name: "Salsabila Nur",
    role: "Kepala Divisi Kewirausahaan",
    division: "Kewirausahaan",
    tier: "division",
    period: organizationPeriod,
    description:
      "Mengembangkan inisiatif kemandirian dana organisasi, merchandise resmi, serta keterampilan kewirausahaan berbasis kesehatan.",
    image: "/images/avatar-placeholder.svg",
    initials: "SN",
  },
  {
    id: "divisi-event-operasional",
    name: "Belum diisi",
    role: "Kepala Divisi Event dan Operasional",
    division: "Event dan Operasional",
    tier: "division",
    period: organizationPeriod,
    description:
      "Slot posisi ini disiapkan untuk pengelolaan operasional kegiatan, logistik, dan koordinasi teknis acara setelah data pengurus dikonfirmasi.",
    image: "/images/avatar-vacant.svg",
    initials: "--",
    vacant: true,
  },
];
