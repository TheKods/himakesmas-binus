import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { GalleryFilter } from "@/components/GalleryFilter";
import { galleryCategories, galleryItems } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Galeri ilustrasi kategori kegiatan organisasi, seminar, edukasi kesehatan, pengurus, sosial, dan akademik HIMAKESMAS 2026.",
};

export default function GalleryPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Dokumentasi & Visual"
        title="Gallery HIMAKESMAS"
        description="Ruang dokumentasi visual untuk kegiatan organisasi, seminar, edukasi kesehatan, pengurus, aksi sosial, dan forum akademik."
        breadcrumbLabel="Gallery"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="p-4 sm:p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong className="text-brand-navy">Catatan Transparansi:</strong>{" "}
              Seluruh visual di halaman ini berlabel <strong>&ldquo;Ilustrasi&rdquo;</strong>{" "}
              sebagai gambar contoh konseptual. Foto dokumentasi asli hanya akan
              ditampilkan setelah kegiatan HIMAKESMAS terlaksana dan disetujui.
            </p>
          </div>

          <GalleryFilter items={galleryItems} categories={galleryCategories} />
        </div>
      </section>
    </div>
  );
}
