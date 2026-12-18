"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight, ExternalLink } from "lucide-react";
import type { Article, ArticleCategory } from "@/types";

interface ArticleFilterProps {
  articles: Article[];
  categories: ArticleCategory[];
}

export function ArticleFilter({ articles, categories }: ArticleFilterProps) {
  const [selected, setSelected] = useState<string>("Semua");

  const filtered =
    selected === "Semua"
      ? articles
      : articles.filter((article) => article.category === selected);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter kategori artikel"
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
          >
            <Link
              href={`/news/${article.slug}`}
              className="relative aspect-[16/10] bg-brand-navy overflow-hidden block"
            >
              <Image
                src={article.thumbnail}
                alt={article.thumbnailAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-103"
              />
              {article.isSample && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-gold text-white text-[11px] font-bold shadow-sm">
                  {article.sampleLabel}
                </span>
              )}
            </Link>

            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                <span className="font-semibold text-brand-green bg-brand-gray px-2.5 py-0.5 rounded-full">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
              </div>

              <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-green transition-colors leading-snug">
                <Link href={`/news/${article.slug}`}>{article.title}</Link>
              </h3>

              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                {article.summary}
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-500">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                    {article.publishedAt}
                  </span>
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-brand-green hover:text-brand-navy transition-colors"
                  >
                    <span>Baca Ringkasan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <a
                  href={article.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#0090D1] hover:text-[#F3931B] transition-colors"
                >
                  <span>Buka {article.externalLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
