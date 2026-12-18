import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ActivityTabs } from "@/components/ActivityTabs";
import { activities } from "@/data/activities";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Rencana kegiatan, agenda, dan dokumentasi program kerja HIMAKESMAS 2026.",
};

export default function ActivitiesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Program Kerja & Agenda"
        title="Activities"
        description="Informasi mengenai rencana kegiatan mendatang (Upcoming Activities), arsip kegiatan terlaksana (Past Activities), rincian agenda, serta catatan dokumentasi."
        breadcrumbLabel="Activities"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="p-4 sm:p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong className="text-brand-navy">
                Catatan Jadwal Kegiatan:
              </strong>{" "}
              HIMAKESMAS tidak mencantumkan tanggal atau lokasi fiktif. Seluruh
              program di bawah ini merupakan kerangka rencana kegiatan tahun
              2026 yang jadwal resminya akan diperbarui setelah dikonfirmasi.
            </p>
          </div>

          <ActivityTabs activities={activities} />
        </div>
      </section>
    </div>
  );
}
