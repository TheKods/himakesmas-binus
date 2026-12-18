import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight, ExternalLink, Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ArticleFilter } from "@/components/ArticleFilter";
import { articleCategories, articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "News & Articles",
  description:
    "Publikasi artikel kesehatan masyarakat, pendidikan, riset, pengabdian masyarakat, dan berita organisasi HIMAKESMAS.",
};

export default function NewsPage() {
  const featuredArticle = articles.find((a) => a.featured) || articles[0];

  return (
    <div>
      <PageHeader
        eyebrow="Publikasi & Redaksi"
        title="News & Articles"
        description="Kumpulan artikel kesehatan masyarakat, literasi edukasi, kajian riset, pengabdian komunitas, serta pembaruan informasi HIMAKESMAS."
        breadcrumbLabel="News & Articles"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Sample Notice */}
          <div className="p-4 sm:p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong className="text-brand-navy">Konten Contoh:</strong>{" "}
              Artikel yang tampil saat ini diberi label{" "}
              <strong>&ldquo;Contoh Artikel&rdquo;</strong> untuk menampilkan
              struktur publikasi dan dapat diganti langsung melalui{" "}
              <code className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-xs">
                data/articles.ts
              </code>
              .
            </p>
          </div>

          {/* Featured Article */}
          {featuredArticle && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-brand-gray rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm">
              <Link
                href={`/news/${featuredArticle.slug}`}
                className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-brand-navy block"
              >
                <Image
                  src={featuredArticle.thumbnail}
                  alt={featuredArticle.thumbnailAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-brand-green text-white text-xs font-bold">
                    Featured Article
                  </span>
                  {featuredArticle.isSample && (
                    <span className="px-3 py-1 rounded-full bg-brand-gold text-white text-xs font-bold shadow-sm">
                      {featuredArticle.sampleLabel}
                    </span>
                  )}
                </div>
              </Link>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                  <span className="font-bold text-brand-green bg-white px-3 py-1 rounded-full border border-slate-200">
                    {featuredArticle.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                    {featuredArticle.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-brand-gold" />
                    {featuredArticle.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy leading-snug">
                  <Link
                    href={`/news/${featuredArticle.slug}`}
                    className="hover:text-brand-green transition-colors"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {featuredArticle.summary}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/news/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-green text-white text-sm font-semibold hover:bg-brand-green-light transition-colors"
                  >
                    <span>Baca Artikel Utama</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={featuredArticle.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0090D1] text-white text-sm font-semibold hover:bg-[#1078B9] transition-colors"
                  >
                    <span>Buka {featuredArticle.externalLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Filterable Article List */}
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-brand-navy">
              Semua Artikel &amp; Kategori
            </h2>
            <ArticleFilter articles={articles} categories={articleCategories} />
          </div>
        </div>
      </section>
    </div>
  );
}
