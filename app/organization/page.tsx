import type { Metadata } from "next";
import Image from "next/image";
import { Users, Info, Clock } from "lucide-react";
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
    "Struktur kepengurusan HIMAKESMAS periode 2026: Badan Pengurus Harian dan Kepala Divisi.",
};

function MemberCard({ member }: { member: OrganizationMember }) {
  if (member.vacant) {
    return (
      <div className="bg-brand-gray rounded-2xl p-6 border-2 border-dashed border-slate-300 flex flex-col items-center text-center">
        <div className="relative w-22 h-22 rounded-full overflow-hidden mb-4 bg-white">
          <Image
            src={member.image}
            alt={`Slot posisi ${member.role} belum diisi`}
            fill
            className="object-cover"
          />
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
          <Clock className="w-3 h-3" />
          <span>Status: Belum diisi</span>
        </span>
        <h3 className="mt-3 text-base font-bold text-slate-700">
          {member.role}
        </h3>
        <p className="text-xs font-medium text-slate-500 mt-0.5">
          {member.division} · Periode {member.period}
        </p>
        <p className="mt-3 text-xs text-slate-600 leading-relaxed">
          {member.description}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-brand-green/40 transition-all flex flex-col items-center text-center">
      <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-binus-blue/70 mb-4 bg-brand-navy">
        <Image
          src={member.image}
          alt={`Foto profil ${member.name} — ${member.role}`}
          fill
          sizes="96px"
          className="object-cover object-top"
        />
      </div>
      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-green bg-brand-gray px-3 py-1 rounded-full border border-slate-200">
        {member.role}
      </span>
      <h3 className="mt-3 text-lg font-bold text-brand-navy">{member.name}</h3>
      <p className="text-xs font-medium text-brand-gold mt-0.5">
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
  const filledCount = organizationMembers.filter((m) => !m.vacant).length;

  return (
    <div>
      <PageHeader
        eyebrow={`Periode Kepengurusan ${organizationPeriod}`}
        title="Organization Structure"
        description="Bagan struktur kepengurusan HIMAKESMAS tahun 2026 yang disusun secara hierarkis untuk memastikan koordinasi organisasi berjalan efektif dan akuntabel."
        breadcrumbLabel="Organization Structure"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Summary Notice */}
          <div className="p-4 sm:p-5 rounded-2xl bg-brand-gray border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-brand-navy">
                  Keterangan Data Kepengurusan {organizationPeriod}:
                </strong>{" "}
                Saat ini terdapat <strong>{filledCount} posisi terisi</strong>{" "}
                serta <strong>1 posisi (Kepala Divisi Event dan Operasional)</strong>{" "}
                yang berstatus <em>&ldquo;Belum diisi&rdquo;</em> hingga data
                resmi dikonfirmasi. Seluruh foto profil menggunakan placeholder.
              </div>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-brand-navy shrink-0">
              <Users className="w-4 h-4 text-brand-gold" />
              <span>{filledCount} / 12 Posisi Terisi</span>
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
            <div className="w-px h-10 bg-brand-gold/60" />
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
            <div className="w-px h-10 bg-brand-gold/60" />
          </div>

          {/* TIER 3: Kepala Divisi */}
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Tingkat 3 · Divisi Strategis"
              title="Kepala Divisi HIMAKESMAS 2026"
              description="Delapan bidang kerja fungsional yang menggerakkan pengembangan mahasiswa, riset, kemitraan, media, pengabdian, minat bakat, kewirausahaan, serta operasional acara."
              align="center"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
