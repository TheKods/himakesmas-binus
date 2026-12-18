"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/types";

interface GalleryFilterProps {
  items: GalleryItem[];
  categories: GalleryCategory[];
}

export function GalleryFilter({ items, categories }: GalleryFilterProps) {
  const [selected, setSelected] = useState<string>("Semua");

  const filtered =
    selected === "Semua"
      ? items
      : items.filter((item) => item.category === selected);

  return (
    <div className="space-y-8">
      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter kategori galeri"
        className="flex flex-wrap gap-2"
      >
        {["Semua", ...categories].map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                active
                  ? "bg-brand-green text-white shadow-sm"
                  : "bg-brand-gray text-slate-700 hover:bg-slate-200/80"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <figure
            key={item.id}
            className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
          >
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-[16/10] bg-brand-navy overflow-hidden block"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-103"
              />
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-navy/90 text-brand-gold text-[11px] font-bold tracking-wide border border-white/15">
                {item.label}
              </span>
            </a>
            <figcaption className="p-5 flex-1 flex flex-col space-y-2">
              <span className="inline-block w-fit text-xs font-semibold text-brand-green bg-brand-gray px-2.5 py-0.5 rounded-full">
                {item.category}
              </span>
              <h3 className="text-base font-bold text-brand-navy group-hover:text-[#0090D1] transition-colors">
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.title}
                </a>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed flex-1">
                {item.caption}
              </p>
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-3 mt-2 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#0090D1] hover:text-[#F3931B] transition-colors"
              >
                <span>Lihat di {item.externalLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
