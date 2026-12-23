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
  ExternalLink,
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
      {/* HERO SECTION — Exact BINUS Student Activity Portal Graph-Paper Style */}
      <section className="relative overflow-hidden bg-[#F8FBFE] text-slate-900 border-b border-slate-200">
        <Image
          src="/images/hero-illustration.svg"
          alt="Ilustrasi akademik kesehatan masyarakat HIMAKESMAS BINUS"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/20 to-[#F8FBFE]/80 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <h1 className="text-5xl sm:text-7xl lg:text-[84px] font-black tracking-[0.06em] text-[#111827] leading-none drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]">
              {organizationInfo.shortName}
            </h1>

            <p className="text-lg sm:text-2xl font-medium text-slate-800 italic">
              ( Himpunan Mahasiswa Kesehatan Masyarakat Bina Nusantara )
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-binus-orange text-white font-extrabold text-sm tracking-wider uppercase hover:bg-binus-orange-dark transition-colors shadow-md"
              >
                <span>JOIN US NOW</span>
              </Link>
              <Link
                href="/activities"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-binus-blue text-white font-bold text-sm tracking-wide hover:bg-binus-blue-dark transition-colors shadow-md"
              >
                <span>Explore Activities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BINUS-STYLE PINNED BLUE ANNOUNCEMENT BANNER */}
      <section className="relative -mt-10 z-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-2xl bg-gradient-to-r from-binus-blue via-[#0082BE] to-brand-navy text-white p-6 sm:p-8 shadow-xl border border-white/20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
                HIMAKESMAS BINUS · {organizationInfo.year}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                {organizationInfo.tagline}
              </h2>
              <p className="text-sm text-sky-100 leading-relaxed">
                {organizationInfo.heroDescription}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 shrink-0 text-center">
              <div className="rounded-xl bg-white/10 px-4 py-3 border border-white/15">
                <p className="text-xl font-extrabold text-amber-300">2026</p>
                <p className="text-[11px] text-sky-100 mt-0.5">Periode</p>
              </div>
              <div className="rounded-xl bg-white/10 px-4 py-3 border border-white/15">
                <p className="text-xl font-extrabold text-amber-300">11</p>
                <p className="text-[11px] text-sky-100 mt-0.5">Pengurus</p>
              </div>
              <div className="rounded-xl bg-white/10 px-4 py-3 border border-white/15">
                <p className="text-xl font-extrabold text-amber-300">6</p>
                <p className="text-[11px] text-sky-100 mt-0.5">Pilar Misi</p>
              </div>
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
                    alt={`Foto profil ${member.name} - ${member.role}`}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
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
            {activities.slice(0, 3).map((activity) => (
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
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-gold text-white text-[11px] font-bold shadow-sm">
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

      {/* BINUS STUDENT ECOSYSTEM QUICK LINKS (inspired by student.binus.ac.id) */}
      <section className="py-12 bg-[#E2F3FC]/55 border-y border-[#0090D1]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#1078B9]">
                Ekosistem Mahasiswa BINUS
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#333333] mt-1">
                Akses Cepat Portal Resmi BINUS University
              </h2>
            </div>
            <p className="text-xs text-[#5E5E5E]">
              Seluruh tautan di bawah mengarah langsung ke portal resmi BINUS.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Gabung BINUS",
                desc: "Informasi pendaftaran, program studi, dan jadwal admisi BINUS.",
                href: "https://gabung.binus.ac.id/?utm_source=binus_website&utm_medium=internal_header&utm_content=student-activity.binus.ac.id&utm_campaign=gabung_binus_link",
                tag: "Admisi",
              },
              {
                title: "Student Portal BINUS",
                desc: "Layanan mahasiswa, SAT, organisasi, konseling, dan soft skills.",
                href: "https://student.binus.ac.id/",
                tag: "Mahasiswa",
              },
              {
                title: "Student Activity BINUS",
                desc: "Portal himpunan, UKM, dan komunitas mahasiswa BINUS University.",
                href: "https://student-activity.binus.ac.id/",
                tag: "Organisasi",
              },
              {
                title: "BINUS Support & PPKPT",
                desc: "Pusat bantuan, kampus aman, dan dukungan layanan mahasiswa.",
                href: "https://support.binus.ac.id/?utm_source=binus.ac.id&utm_medium=website&utm_campaign=campaign-launch",
                tag: "Support",
              },
            ].map((portal) => (
              <a
                key={portal.title}
                href={portal.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#0090D1] shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1078B9] bg-[#E2F3FC] px-2.5 py-0.5 rounded-full">
                      {portal.tag}
                    </span>
                    <ExternalLink className="w-4 h-4 text-[#0090D1] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <h3 className="text-base font-bold text-[#333333] group-hover:text-[#1078B9] transition-colors">
                    {portal.title}
                  </h3>
                  <p className="text-xs text-[#5E5E5E] leading-relaxed">
                    {portal.desc}
                  </p>
                </div>
              </a>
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-gold text-white text-sm font-bold hover:bg-binus-orange-dark transition-colors shadow-sm"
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
