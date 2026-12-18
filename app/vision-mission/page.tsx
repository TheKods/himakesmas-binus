import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Target, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import {
  organizationInfo,
  visionMissionContent,
} from "@/data/organization";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description:
    "Visi dan 6 Misi Himpunan Mahasiswa Kesehatan Masyarakat (HIMAKESMAS) 2026.",
};

export default function VisionMissionPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Arah & Komitmen"
        title="Vision & Mission"
        description="Landasan filosofis dan arah langkah HIMAKESMAS dalam membentuk generasi muda kesehatan masyarakat yang berintegritas dan berdampak."
        breadcrumbLabel="Vision & Mission"
      />

      {/* Vision Highlight */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-brand-green via-brand-green-dark to-brand-navy text-white p-8 sm:p-12 lg:p-14 shadow-md overflow-hidden">
            <div className="absolute right-6 top-6 opacity-10 pointer-events-none">
              <Compass className="w-36 h-36" />
            </div>
            <div className="relative space-y-5 max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-brand-gold/40 text-brand-gold text-xs font-bold uppercase tracking-[0.16em]">
                <Compass className="w-4 h-4" />
                <span>Visi HIMAKESMAS</span>
              </span>
              <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-snug tracking-tight">
                &ldquo;{visionMissionContent.vision}&rdquo;
              </blockquote>
              <p className="text-sm text-brand-gold font-semibold pt-2">
                {organizationInfo.tagline} — {organizationInfo.altTagline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Grid */}
      <section className="py-16 sm:py-20 bg-brand-gray border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Enam Pilar Misi"
            title="Misi HIMAKESMAS"
            description="Langkah nyata yang dirancang untuk menerjemahkan visi organisasi ke dalam program akademik, kaderisasi, dan pengabdian masyarakat."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visionMissionContent.missions.map((mission) => (
              <div
                key={mission.number}
                className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-brand-green/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-green text-white font-extrabold text-sm">
                      {mission.number}
                    </span>
                    <Target className="w-5 h-5 text-brand-gold" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-navy">
                    {mission.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mission.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/organization"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-navy text-white text-sm font-semibold hover:bg-brand-navy-light transition-colors"
            >
              <span>Lihat Struktur Pengurus Penggerak Misi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
