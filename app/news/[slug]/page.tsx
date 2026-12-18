import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, Info, ExternalLink } from "lucide-react";
import { articles } from "@/data/articles";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };

  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article className="bg-white">
      <div className="bg-gradient-to-br from-brand-green-dark via-brand-green to-brand-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-5">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-brand-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke News &amp; Articles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold">
              {article.category}
            </span>
            {article.isSample && (
              <span className="px-3 py-1 rounded-full bg-brand-gold text-white text-xs font-bold shadow-sm">
                {article.sampleLabel}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-200 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-brand-gold" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-gold" />
              {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-gold" />
              {article.readTime}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {article.isSample && (
          <div className="p-4 rounded-xl bg-brand-gray border border-slate-200 flex items-start gap-3 text-xs sm:text-sm text-slate-700">
            <Info className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
            <span>
              Ini adalah <strong>{article.sampleLabel}</strong> yang ditampilkan
              sebagai kerangka publikasi HIMAKESMAS hingga artikel resmi
              dimasukkan.
            </span>
          </div>
        )}

        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-brand-navy">
          <Image
            src={article.thumbnail}
            alt={article.thumbnailAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="space-y-5 text-slate-700 text-base leading-relaxed">
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="p-5 rounded-2xl bg-[#E2F3FC] border border-[#0090D1]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1078B9]">
              Referensi Portal Resmi BINUS
            </p>
            <p className="text-sm text-[#333333] mt-0.5">
              Baca berita dan artikel mahasiswa resmi di {article.externalLabel}.
            </p>
          </div>
          <a
            href={article.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0090D1] text-white text-sm font-bold hover:bg-[#1078B9] transition-colors shrink-0"
          >
            <span>Buka {article.externalLabel}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Related Articles */}
        <div className="pt-10 border-t border-slate-200 space-y-6">
          <h2 className="text-xl font-extrabold text-brand-navy">
            Artikel Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="p-5 rounded-2xl bg-brand-gray border border-slate-200 hover:border-brand-green/50 transition-colors space-y-2"
              >
                <span className="text-xs font-bold text-brand-green">
                  {item.category} · {item.sampleLabel}
                </span>
                <h3 className="text-base font-bold text-brand-navy leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
