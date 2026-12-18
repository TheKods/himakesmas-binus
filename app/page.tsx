import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  Users,
  Calendar,
  BookOpen,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import {
  organizationInfo,
  visionMissionContent,
} from "@/data/organization";
import { organizationMembers, organizationPeriod } from "@/data/members";
import { activities } from "@/data/activities";
import { articles } from "@/data/articles";
import { galleryItems } from "@/data/gallery";
import { SectionHeading } from "@/components/SectionHeading";

export default function HomePage() {
  const executivePreview = organizationMembers.slice(0, 4);
  const latestArticles = articles.slice(0, 3);
  const previewGallery = galleryItems.slice(0, 3);

  return (
    <div>
      {/* HERO SECTION — Academic Graph-Paper Editorial Style */}
      <section className="relative overflow-hidden bg-[#F8FAFA] text-brand-navy border-b border-slate-200/80">
        <Image
          src="/images/hero-illustration.svg"
          alt="Ilustrasi akademik kesehatan masyarakat HIMAKESMAS"
          fill
          priority
          className="object-cover object-center pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/35 to-[#F4F6F5]/85 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 sm:py-24 lg:py-28">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-brand-green/20 text-brand-green text-xs font-bold tracking-wider uppercase shadow-sm">
              <span>{organizationInfo.contextLine}</span>
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-[0.06em] text-brand-navy leading-none">
              {organizationInfo.shortName}
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-brand-green italic">
              ( {organizationInfo.fullName} )
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto bg-white/75 backdrop-blur-[2px] px-5 py-3 rounded-2xl border border-slate-200/70">
              {organizationInfo.heroDescription}
            </p>

            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-brand-gold">
              &ldquo;{organizationInfo.tagline}&rdquo;
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-gold text-brand-navy font-extrabold text-sm tracking-wide hover:opacity-95 transition-opacity shadow-md"
              >
                <span>Discover More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/activities"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-green text-white font-semibold text-sm tracking-wide hover:bg-brand-green-light transition-colors shadow-md"
              >
                <span>Explore Activities</span>
              </Link>
            </div>
          </div>

          {/* Quick Institutional Highlights */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <div className="rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 p-5 shadow-sm text-center">
              <p className="text-2xl font-extrabold text-brand-green">2026</p>
              <p className="text-sm font-bold text-brand-navy mt-1">
                Tahun Pengembangan
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Penyusunan identitas, struktur, dan tata kelola awal.
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 p-5 shadow-sm text-center">
              <p className="text-2xl font-extrabold text-brand-green">11 + 1</p>
              <p className="text-sm font-bold text-brand-navy mt-1">
                Struktur Kepengurusan
              </p>
              <p className="text-xs text-slate-600 mt-1">
                11 pengurus terdata &amp; 1 slot divisi menunggu konfirmasi.
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 p-5 shadow-sm text-center">
              <p className="text-2xl font-extrabold text-brand-green">6 Misi</p>
              <p className="text-sm font-bold text-brand-navy mt-1">
                Pilar Kontribusi
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Akademik, riset, kepemimpinan, edukasi, dan kolaborasi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION / ABOUT PREVIEW */}
      <section className="py-18 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Tentang HIMAKESMAS"
                title="Membangun Wadah Akademik & Pengabdian Kesehatan Masyarakat"
                description={organizationInfo.aboutSummary}
              />
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                  <span>
                    Mengutamakan pendekatan ilmiah, promotif, dan preventif dalam
                    menjawab isu kesehatan masyarakat.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                  <span>
                    Dikembangkan secara transparan pada tahun 2026 dengan tata
                    kelola yang rapi dan mudah diperbarui.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                  <span>
                    Terbuka untuk kolaborasi mahasiswa, akademisi, dan komunitas
                    kesehatan lintas bidang.
                  </span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-navy text-white text-sm font-semibold hover:bg-brand-navy-light transition-colors"
                >
                  <span>Selengkapnya Tentang Kami</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[10/7] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src="/images/about-illustration.svg"
                  alt="Ilustrasi kolaborasi mahasiswa kesehatan masyarakat HIMAKESMAS"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-brand-navy/90 text-brand-gold text-xs font-semibold">
                  Ilustrasi
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION PREVIEW */}
      <section className="py-18 sm:py-22 bg-brand-gray border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Arah Gerak Organisasi"
            title="Visi & Misi HIMAKESMAS"
            description="Komitmen bersama untuk menumbuhkan kapasitas akademik, kepemimpinan, dan kontribusi nyata di bidang kesehatan masyarakat."
            actionHref="/vision-mission"
            actionLabel="Lihat Visi & Misi Lengkap"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-brand-green text-white rounded-2xl p-8 flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-brand-gold/40 flex items-center justify-center text-brand-gold">
                  <Compass className="w-6 h-6" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                  Visi Organisasi
                </p>
                <p className="text-xl sm:text-2xl font-bold leading-snug">
                  &ldquo;{visionMissionContent.vision}&rdquo;
                </p>
              </div>
              <p className="mt-8 pt-5 border-t border-white/15 text-xs text-slate-200">
                {organizationInfo.altTagline}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visionMissionContent.missions.map((mission) => (
                <div
                  key={mission.number}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-brand-green/40 transition-colors"
                >
                  <span className="text-xs font-extrabold text-brand-gold">
                    MISI {mission.number}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-brand-navy">
                    {mission.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {mission.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ORGANIZATION PREVIEW */}
      <section className="py-18 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow={`Kepengurusan ${organizationPeriod}`}
            title="Struktur Badan Pengurus Harian"
            description="Didukung oleh Badan Pengurus Harian dan divisi-divisi strategis untuk menjalankan fungsi akademik, kemitraan, media, serta pengabdian masyarakat."
            actionHref="/organization"
            actionLabel="Lihat Struktur Lengkap"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {executivePreview.map((member) => (
              <div
                key={member.id}
                className="bg-brand-gray rounded-2xl p-6 border border-slate-200/80 hover:shadow-md transition-all text-center flex flex-col items-center"
              >
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-brand-gold/60 mb-4 bg-brand-navy">
                  <Image
                    src={member.image}
                    alt={`Foto profil placeholder ${member.name} - ${member.role}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-green bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                  {member.role}
                </span>
                <h3 className="mt-3 text-base font-bold text-brand-navy">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST ACTIVITIES PREVIEW */}
      <section className="py-18 sm:py-22 bg-brand-gray border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Program & Agenda"
            title="Rencana Kegiatan HIMAKESMAS"
            description="Kerangka agenda akademik, edukasi kesehatan, dan pengabdian masyarakat. Tanggal pelaksanaan resmi hanya ditampilkan setelah dikonfirmasi."
            actionHref="/activities"
            actionLabel="Semua Kegiatan"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activities.map((activity) => (
              <article
                key={activity.slug}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-brand-navy">
                  <Image
                    src={activity.image}
                    alt={activity.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-navy/90 text-brand-gold text-[11px] font-bold">
                    {activity.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-base font-bold text-brand-navy leading-snug">
                    <Link
                      href={`/activities/${activity.slug}`}
                      className="hover:text-brand-green transition-colors"
                    >
                      {activity.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {activity.summary}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                      {activity.dateLabel}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                      {activity.locationLabel}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS & ARTICLES PREVIEW */}
      <section className="py-18 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Publikasi & Wawasan"
            title="News & Articles"
            description="Kumpulan contoh artikel kesehatan masyarakat, riset, edukasi, dan kabar organisasi sebelum konten redaksi asli dipublikasikan."
            actionHref="/news"
            actionLabel="Lihat Semua Artikel"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <Link
                  href={`/news/${article.slug}`}
                  className="relative aspect-[16/10] bg-brand-navy block"
                >
                  <Image
                    src={article.thumbnail}
                    alt={article.thumbnailAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-gold text-brand-navy text-[11px] font-bold">
                    {article.sampleLabel}
                  </span>
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-semibold text-brand-green">
                    {article.category}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-brand-navy leading-snug">
                    <Link
                      href={`/news/${article.slug}`}
                      className="hover:text-brand-green transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {article.summary}
                  </p>
                  <Link
                    href={`/news/${article.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-green hover:text-brand-navy transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Baca Artikel</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-18 sm:py-22 bg-brand-gray border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Galeri Visual"
            title="Pratinjau Galeri HIMAKESMAS"
            description="Menampilkan ilustrasi kategori kegiatan organisasi, seminar, edukasi kesehatan, dan pengabdian masyarakat."
            actionHref="/gallery"
            actionLabel="Buka Galeri Lengkap"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewGallery.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm"
              >
                <div className="relative aspect-[16/10] bg-brand-navy">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-navy/90 text-brand-gold text-[11px] font-bold">
                    {item.label}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-brand-green">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-brand-navy">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-brand-green via-brand-green-dark to-brand-navy text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-brand-gold/40 flex items-center justify-center mx-auto text-brand-gold">
            <Users className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Mari Berkolaborasi untuk Kesehatan Masyarakat yang Lebih Kuat
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Punya gagasan riset, inisiatif edukasi kesehatan, atau pertanyaan
            seputar pengembangan HIMAKESMAS? Hubungi kami melalui halaman kontak.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-gold text-brand-navy text-sm font-bold hover:opacity-95 transition-opacity"
            >
              <span>Hubungi HIMAKESMAS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/organization"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white border border-white/25 text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              <span>Kenali Struktur Kepengurusan</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
