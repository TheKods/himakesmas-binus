import type { Metadata } from "next";
import Image from "next/image";
import {
  BookOpen,
  HeartHandshake,
  Users,
  ShieldCheck,
  Compass,
  Sparkles,
  CheckCircle2,
  Info,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutContent, organizationInfo } from "@/data/organization";
import type { CoreValue } from "@/types";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Sejarah pembentukan, latar belakang, profil, tujuan, nilai organisasi, dan timeline perkembangan HIMAKESMAS 2026.",
};

const iconMap: Record<CoreValue["icon"], typeof BookOpen> = {
  book: BookOpen,
  heart: HeartHandshake,
  users: Users,
  shield: ShieldCheck,
  compass: Compass,
  sparkles: Sparkles,
};

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Tentang Kami"
        title="Mengenal HIMAKESMAS"
        description="Sejarah pembentukan, latar belakang, profil, tujuan, budaya kerja, serta tahapan pengembangan Himpunan Mahasiswa Kesehatan Masyarakat tahun 2026."
        breadcrumbLabel="About Us"
      />

      {/* Sejarah & Profil */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <SectionHeading
                  eyebrow="Sejarah Pembentukan"
                  title="Awal Mula Inisiatif HIMAKESMAS 2026"
                />
                {aboutContent.history.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-slate-600 text-sm sm:text-base leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-brand-gray border border-slate-200 space-y-3">
                <h3 className="text-lg font-bold text-brand-navy">
                  Latar Belakang Organisasi
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {aboutContent.background}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-brand-navy">
                  Profil {organizationInfo.shortName}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {aboutContent.profile}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="relative aspect-[10/7] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src="/images/about-illustration.svg"
                  alt="Ilustrasi profil HIMAKESMAS"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-brand-navy/90 text-brand-gold text-xs font-semibold">
                  Ilustrasi
                </span>
              </div>

              {/* Tujuan Organisasi */}
              <div className="bg-brand-navy text-white rounded-2xl p-7 space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                  Tujuan Organisasi
                </p>
                <ul className="space-y-3 text-sm text-slate-200">
                  {aboutContent.objectives.map((objective, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-1" />
                      <span className="leading-relaxed">{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai & Budaya Organisasi */}
      <section className="py-16 sm:py-20 bg-brand-gray border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Nilai & Budaya"
            title="Prinsip Kerja HIMAKESMAS"
            description="Enam nilai utama yang menjadi pedoman kolaborasi, integritas akademik, dan pelayanan mahasiswa kesehatan masyarakat."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aboutContent.values.map((val) => {
              const Icon = iconMap[val.icon];
              return (
                <div
                  key={val.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-all space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-brand-navy">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Perkembangan 2026 */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Perjalanan 2026"
            title="Timeline Perkembangan HIMAKESMAS"
            description="Ringkasan tahapan perumusan identitas dan persiapan organisasi secara transparan."
            align="center"
          />

          <div className="relative border-l-2 border-brand-green/25 pl-6 sm:pl-8 space-y-8">
            {aboutContent.timeline2026.map((item) => (
              <div key={item.period} className="relative">
                <span className="absolute -left-[33px] sm:-left-[41px] top-1.5 w-4 h-4 rounded-full bg-brand-green ring-4 ring-brand-gold-soft" />
                <div className="bg-brand-gray rounded-2xl p-6 border border-slate-200/80 space-y-2">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-green bg-white px-3 py-1 rounded-full border border-slate-200">
                    {item.period}
                  </span>
                  <h3 className="text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                  {item.note && (
                    <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-start gap-2 text-xs text-slate-600">
                      <Info className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <span>{item.note}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
