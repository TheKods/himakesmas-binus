import Link from "next/link";
import Image from "next/image";
import { Mail, AtSign, MapPin, ShieldAlert } from "lucide-react";
import { footerNavigation } from "@/data/navigation";
import { organizationInfo, organizationStatus } from "@/data/organization";

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={organizationInfo.logoPath}
                alt={organizationInfo.logoAlt}
                width={44}
                height={44}
                className="w-11 h-11 rounded-xl"
              />
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">
                  {organizationInfo.shortName}
                </p>
                <p className="text-xs text-slate-300">
                  {organizationInfo.fullName}
                </p>
              </div>
            </Link>
            <p className="text-sm text-brand-gold font-semibold">
              &ldquo;{organizationInfo.tagline}&rdquo;
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {organizationInfo.aboutSummary}
            </p>
          </div>

          {/* Organization Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-gold mb-4">
              Organisasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.organization.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-gold mb-4">
              Publikasi & Agenda
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.programs.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-gold mb-4">
              Kontak & Media Sosial
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <Mail className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span className="break-all">
                {organizationInfo.contact.emailPlaceholder}
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <AtSign className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span>{organizationInfo.contact.instagramPlaceholder}</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span>{organizationInfo.contact.locationPlaceholder}</span>
            </div>
          </div>
        </div>

        {/* Accurate Status Disclaimer Box */}
        <div className="mt-10 p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
          <div className="text-xs text-slate-300 leading-relaxed">
            <p className="font-semibold text-white mb-0.5">
              Keterangan Status Organisasi: {organizationStatus.label}
            </p>
            <p>{organizationStatus.disclaimer}</p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {organizationInfo.year} {organizationInfo.shortName} —{" "}
            {organizationInfo.fullName}.
          </p>
          <p>{organizationInfo.altTagline}</p>
        </div>
      </div>
    </footer>
  );
}
