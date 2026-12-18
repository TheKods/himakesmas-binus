import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 px-4 text-center max-w-xl mx-auto space-y-5">
      <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-brand-green bg-brand-gray px-3.5 py-1.5 rounded-full">
        404 · Halaman Tidak Ditemukan
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
        Halaman yang Anda Cari Tidak Tersedia
      </h1>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
        Tautan mungkin telah berpindah atau alamat URL kurang tepat. Silakan
        kembali ke beranda HIMAKESMAS.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-green text-white text-sm font-semibold hover:bg-brand-green-light transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Home</span>
        </Link>
      </div>
    </section>
  );
}
