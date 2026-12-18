import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <section className="relative bg-gradient-to-br from-binus-blue-dark via-brand-navy to-brand-green-dark text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(197,164,90,0.16),transparent_48%)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-slate-300 mb-5"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-gold" />
          <span className="text-brand-gold font-medium">{breadcrumbLabel}</span>
        </nav>

        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
