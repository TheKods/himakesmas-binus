import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  actionHref?: string;
  actionLabel?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  actionHref,
  actionLabel,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? "items-center text-center max-w-2xl mx-auto"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCentered ? "space-y-2.5" : "space-y-2.5 max-w-2xl"}>
        <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-brand-green bg-brand-gray px-3 py-1 rounded-full border border-slate-200">
          {eyebrow}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">
          {title}
        </h2>
        {description && (
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actionHref && actionLabel && !isCentered && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-navy transition-colors shrink-0"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
