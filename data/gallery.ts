import type { GalleryCategory, GalleryItem } from "@/types";

export const galleryCategories: GalleryCategory[] = [
  "Kegiatan Organisasi",
  "Seminar",
  "Edukasi Kesehatan",
  "Dokumentasi Pengurus",
  "Kegiatan Sosial",
  "Kegiatan Akademik",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-org-1",
    title: "Rapat Koordinasi & Perencanaan Organisasi",
    category: "Kegiatan Organisasi",
    caption:
      "Ilustrasi konseptual ruang rapat koordinasi dan penyelarasan program kerja antar divisi HIMAKESMAS.",
    image: "/images/gallery-organization.svg",
    alt: "Ilustrasi kegiatan rapat koordinasi organisasi mahasiswa",
    label: "Ilustrasi",
    externalUrl: "https://student-activity.binus.ac.id/",
    externalLabel: "Student Activity BINUS",
  },
  {
    id: "gal-sem-1",
    title: "Seminar Kesehatan Masyarakat",
    category: "Seminar",
    caption:
      "Ilustrasi forum seminar akademik dan diskusi panel mengenai isu kesehatan masyarakat kontemporer.",
    image: "/images/gallery-seminar.svg",
    alt: "Ilustrasi seminar kesehatan masyarakat",
    label: "Ilustrasi",
    externalUrl: "https://student.binus.ac.id/",
    externalLabel: "BINUS Student Portal",
  },
  {
    id: "gal-edu-1",
    title: "Kampanye Literasi & Edukasi Kesehatan",
    category: "Edukasi Kesehatan",
    caption:
      "Ilustrasi materi penyuluhan dan kampanye perilaku hidup bersih serta sehat untuk komunitas.",
    image: "/images/gallery-education.svg",
    alt: "Ilustrasi edukasi dan literasi kesehatan",
    label: "Ilustrasi",
    externalUrl: "https://teachforindonesia.org/",
    externalLabel: "Teach For Indonesia BINUS",
  },
  {
    id: "gal-pengurus-1",
    title: "Dokumentasi Tim Kepengurusan 2026",
    category: "Dokumentasi Pengurus",
    caption:
      "Ilustrasi ruang dokumentasi resmi tim pengurus HIMAKESMAS periode 2026 (foto resmi akan diunggah setelah sesi dokumentasi).",
    image: "/images/gallery-committee.svg",
    alt: "Ilustrasi dokumentasi pengurus HIMAKESMAS 2026",
    label: "Ilustrasi",
    externalUrl: "https://student-activity.binus.ac.id/himmat/",
    externalLabel: "Himpunan Mahasiswa BINUS",
  },
  {
    id: "gal-sos-1",
    title: "Aksi Sosial & Pengabdian Masyarakat",
    category: "Kegiatan Sosial",
    caption:
      "Ilustrasi kolaborasi mahasiswa bersama warga dalam kegiatan sosial dan edukasi kesehatan lingkungan.",
    image: "/images/gallery-social.svg",
    alt: "Ilustrasi kegiatan sosial dan pengabdian masyarakat",
    label: "Ilustrasi",
    externalUrl: "https://teachforindonesia.org/",
    externalLabel: "Teach For Indonesia BINUS",
  },
  {
    id: "gal-aka-1",
    title: "Kajian Ilmiah & Diskusi Akademik",
    category: "Kegiatan Akademik",
    caption:
      "Ilustrasi kegiatan bedah jurnal, analisis data kesehatan, dan forum keilmuan mahasiswa.",
    image: "/images/gallery-academic.svg",
    alt: "Ilustrasi kajian ilmiah dan kegiatan akademik",
    label: "Ilustrasi",
    externalUrl: "https://binus.ac.id/program/",
    externalLabel: "Program Akademik BINUS",
  },
];
