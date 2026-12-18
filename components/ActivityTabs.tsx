"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight, ExternalLink, FolderClock } from "lucide-react";
import type { Activity, ActivityStatus } from "@/types";

interface ActivityTabsProps {
  activities: Activity[];
}

export function ActivityTabs({ activities }: ActivityTabsProps) {
  const [tab, setTab] = useState<ActivityStatus>("upcoming");

  const filtered = activities.filter((item) => item.status === tab);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter status kegiatan"
        className="inline-flex p-1.5 rounded-xl bg-brand-gray border border-slate-200"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "upcoming"}
          onClick={() => setTab("upcoming")}
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            tab === "upcoming"
              ? "bg-brand-green text-white shadow-sm"
              : "text-slate-600 hover:text-brand-navy"
          }`}
        >
          Upcoming Activities ({activities.filter((a) => a.status === "upcoming").length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "past"}
          onClick={() => setTab("past")}
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            tab === "past"
              ? "bg-brand-green text-white shadow-sm"
              : "text-slate-600 hover:text-brand-navy"
          }`}
        >
          Past Activities ({activities.filter((a) => a.status === "past").length})
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-brand-gray rounded-2xl border border-slate-200 p-10 text-center max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-4 text-brand-green">
            <FolderClock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-brand-navy">
            Belum Ada Arsip Kegiatan Terlaksana
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            HIMAKESMAS saat ini berada pada tahap pengembangan identitas dan
            persiapan kepengurusan tahun 2026. Dokumentasi kegiatan terlaksana
            hanya akan ditampilkan setelah kegiatan resmi benar-benar
            diselenggarakan dan terverifikasi.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((activity) => (
            <article
              key={activity.slug}
              className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
            >
              <Link
                href={`/activities/${activity.slug}`}
                className="relative aspect-[16/10] bg-brand-navy overflow-hidden block"
              >
                <Image
                  src={activity.image}
                  alt={activity.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-103"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-navy/90 text-brand-gold text-[11px] font-bold border border-white/15">
                  {activity.statusBadge}
                </span>
              </Link>

              <div className="p-6 flex-1 flex flex-col">
                <span className="inline-block w-fit text-xs font-semibold text-brand-green bg-brand-gray px-2.5 py-0.5 rounded-full mb-3">
                  {activity.category}
                </span>

                <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-green transition-colors leading-snug">
                  <Link href={`/activities/${activity.slug}`}>
                    {activity.title}
                  </Link>
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {activity.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                    <span>{activity.dateLabel}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                    <span>{activity.locationLabel}</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/activities/${activity.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-navy transition-colors"
                  >
                    <span>Lihat Rincian</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={activity.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0090D1] hover:text-[#F3931B] transition-colors"
                  >
                    <span>{activity.externalLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
