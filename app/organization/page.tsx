import type { Metadata } from "next";
import Image from "next/image";
import { Users, Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import {
  organizationMembers,
  organizationPeriod,
} from "@/data/members";
import type { OrganizationMember } from "@/types";

export const metadata: Metadata = {
  title: "Organization Structure",
  description:
    "Struktur kepengurusan HIMAKESMAS BINUS periode 2026: 11 pengurus Badan Pengurus Harian dan Kepala Divisi.",
};

function MemberCard({ member }: { member: OrganizationMember }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-binus-blue/50 transition-all flex flex-col items-center text-center">
      <div className="relative w-28 h-28 rounded-full overflow-hidden border-[3px] border-binus-blue/80 mb-4 bg-slate-100 shadow-sm">
        <Image
          src={member.image}
          alt={`Foto ${member.name} — ${member.role}`}
          fill
          sizes="112px"
          className="object-cover object-top"
        />
      </div>
      <span className="text-[11px] font-bold uppercase tracking-wider text-binus-blue bg-[#E2F3FC] px-3 py-1 rounded-full">
        {member.role}
      </span>
      <h3 className="mt-3 text-lg font-bold text-[#333333]">{member.name}</h3>
      <p className="text-xs font-semibold text-brand-green mt-0.5">
        {member.division} · {member.period}
      </p>
      <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
        {member.description}
      </p>
    </div>
  );
}

export default function OrganizationPage() {
  const executives = organizationMembers.filter((m) => m.tier === "executive");
  const core = organizationMembers.filter((m) => m.tier === "core");
  const divisions = organizationMembers.filter((m) => m.tier === "division");

  return (
    <div>
      <PageHeader
        eyebrow={`Periode Kepengurusan ${organizationPeriod}`}
        title="Organization Structure"
        description="Bagan struktur kepengurusan HIMAKESMAS BINUS tahun 2026 yang terdiri dari 11 pengurus inti dan kepala divisi strategis."
        breadcrumbLabel="Organization Structure"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Summary Bar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#E2F3FC]/60 border border-binus-blue/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-binus-blue shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#333333]">
                  Kepengurusan HIMAKESMAS {organizationPeriod}:
                </strong>{" "}
                Terdiri dari <strong>4 Badan Pengurus Harian (BPH)</strong> dan{" "}
                <strong>7 Kepala Divisi</strong> yang menggerakkan program
                akademik, kaderisasi, kemitraan, media, pengabdian masyarakat,
                minat bakat, dan kewirausahaan.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-binus-blue/25 text-xs font-bold text-binus-blue shrink-0">
              <Users className="w-4 h-4 text-binus-orange" />
              <span>{organizationMembers.length} Pengurus Aktif</span>
            </div>
          </div>

          {/* TIER 1: Pimpinan Inti */}
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Tingkat 1 · Pimpinan"
              title="Ketua Umum & Wakil Ketua Umum"
              align="center"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {executives.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>

          {/* Connector Line */}
          <div className="hidden md:flex justify-center" aria-hidden="true">
            <div className="w-0.5 h-10 bg-binus-blue/40" />
          </div>

          {/* TIER 2: Sekretaris & Bendahara */}
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Tingkat 2 · Administrasi & Keuangan"
              title="Sekretaris & Bendahara"
              align="center"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {core.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>

          {/* Connector Line */}
          <div className="hidden md:flex justify-center" aria-hidden="true">
            <div className="w-0.5 h-10 bg-binus-blue/40" />
          </div>

          {/* TIER 3: 7 Kepala Divisi */}
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Tingkat 3 · 7 Divisi Strategis"
              title="Kepala Divisi HIMAKESMAS 2026"
              description="Tujuh divisi fungsional yang menggerakkan pengembangan mahasiswa, riset kesehatan masyarakat, kemitraan, media, pengabdian, minat bakat, dan kewirausahaan."
              align="center"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {divisions.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
