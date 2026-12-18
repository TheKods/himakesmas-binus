import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  ListChecks,
  Camera,
  Info,
  ExternalLink,
} from "lucide-react";
import { activities } from "@/data/activities";

interface ActivityDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return activities.map((activity) => ({ slug: activity.slug }));
}

export async function generateMetadata({
  params,
}: ActivityDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const activity = activities.find((a) => a.slug === slug);
  if (!activity) return { title: "Kegiatan Tidak Ditemukan" };

  return {
    title: activity.title,
    description: activity.summary,
  };
}

export default async function ActivityDetailPage({
  params,
}: ActivityDetailPageProps) {
  const { slug } = await params;
  const activity = activities.find((a) => a.slug === slug);

  if (!activity) {
    notFound();
  }

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-brand-green-dark via-brand-green to-brand-navy text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-5">
          <Link
            href="/activities"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-brand-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Activities</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold">
              {activity.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-brand-gold text-white text-xs font-bold shadow-sm">
              {activity.statusBadge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {activity.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-200 pt-1">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-gold" />
              {activity.dateLabel}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-gold" />
              {activity.locationLabel}
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-brand-navy">
          <Image
            src={activity.image}
            alt={activity.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
          {activity.isIllustration && (
            <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-brand-navy/90 text-brand-gold text-xs font-bold">
              Ilustrasi
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="text-xl font-extrabold text-brand-navy">
                Deskripsi Kegiatan
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {activity.description}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-brand-navy flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-brand-green" />
                <span>Rancangan Agenda</span>
              </h2>
              <div className="space-y-3">
                {activity.agenda.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-brand-gray border border-slate-200 space-y-1"
                  >
                    <p className="text-xs font-bold text-brand-green uppercase tracking-wider">
                      {item.time}
                    </p>
                    <h3 className="text-sm font-bold text-brand-navy">
                      {item.session}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-brand-gray border border-slate-200 space-y-3">
              <h3 className="text-base font-bold text-brand-navy flex items-center gap-2">
                <Camera className="w-4 h-4 text-brand-green" />
                <span>Dokumentasi Kegiatan</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activity.documentationNote}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-brand-navy text-white space-y-3">
              <div className="flex items-center gap-2 text-[#F3931B] text-xs font-bold uppercase tracking-wider">
                <Info className="w-4 h-4" />
                <span>Portal Resmi BINUS</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                Lihat informasi program kemahasiswaan resmi atau daftar melalui
                portal Gabung BINUS University.
              </p>
              <a
                href={activity.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-[#0090D1] text-white text-sm font-bold hover:bg-[#1078B9] transition-colors"
              >
                <span>Buka {activity.externalLabel}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://gabung.binus.ac.id/?utm_source=binus_website&utm_medium=internal_header&utm_content=student-activity.binus.ac.id&utm_campaign=gabung_binus_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-[#F3931B] text-white text-sm font-bold hover:bg-[#E48118] transition-colors"
              >
                <span>Gabung BINUS · Mulai Dari Sini</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
