import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, AtSign, ExternalLink, ShieldAlert } from "lucide-react";
import { footerNavigation } from "@/data/navigation";
import { organizationInfo, organizationStatus } from "@/data/organization";

const BINUS_PORTAL_LINKS = [
  {
    label: "Gabung BINUS",
    href: "https://gabung.binus.ac.id/?utm_source=binus_website&utm_medium=internal_header&utm_content=student-activity.binus.ac.id&utm_campaign=gabung_binus_link",
  },
  {
    label: "BINUS Student Portal",
    href: "https://student.binus.ac.id/",
  },
  {
    label: "Student Activity BINUS",
    href: "https://student-activity.binus.ac.id/",
  },
  {
    label: "BINUS Support & Layanan",
    href: "https://support.binus.ac.id/?utm_source=binus.ac.id&utm_medium=website&utm_campaign=campaign-launch",
  },
  {
    label: "Beasiswa BINUS",
    href: "https://binus.ac.id/scholarship/",
  },
];

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white border-t-4 border-[#0090D1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://binus.ac.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-xl px-3 py-1.5 inline-flex items-center hover:opacity-95 transition-opacity"
              >
                <Image
                  src="/logo/binus-official-logo.svg"
                  alt="BINUS University Official Logo"
                  width={106}
                  height={62}
                  className="h-10 w-auto"
                />
              </a>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Image
                  src={organizationInfo.logoPath}
                  alt={organizationInfo.logoAlt}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-xl"
                />
                <div>
                  <p className="text-base font-extrabold tracking-tight text-white">
                    {organizationInfo.shortName}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    {organizationInfo.fullName}
                  </p>
                </div>
              </Link>
            </div>
            <p className="text-sm text-[#F3931B] font-semibold">
              &ldquo;{organizationInfo.tagline}&rdquo;
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              {organizationInfo.aboutSummary}
            </p>
          </div>

          {/* Organization Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F3931B] mb-4">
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

          {/* Official BINUS Portals */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F3931B] mb-4">
              Portal Resmi BINUS
            </h3>
            <ul className="space-y-2.5 text-sm">
              {BINUS_PORTAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="w-3 h-3 text-[#0090D1]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Media — matching BINUS Student Activity / HIMMAT */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F3931B] mb-4">
              Kontak &amp; Media Sosial
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-[#F3931B] shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <p className="font-semibold text-white">
                  {organizationInfo.contact.campusName}
                </p>
                <p className="text-xs text-slate-300">
                  {organizationInfo.contact.centerName}
                </p>
                <p className="text-xs text-slate-300">
                  {organizationInfo.contact.address}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <Phone className="w-4 h-4 text-[#F3931B] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <p className="text-slate-200 font-medium">
                  {organizationInfo.contact.phone}
                </p>
                <p className="text-slate-400">
                  Fax: {organizationInfo.contact.fax} · {organizationInfo.contact.ext}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <Mail className="w-4 h-4 text-[#F3931B] shrink-0 mt-0.5" />
              <a
                href={`mailto:${organizationInfo.contact.email}`}
                className="text-slate-200 hover:text-white transition-colors break-all"
              >
                {organizationInfo.contact.email}
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <AtSign className="w-4 h-4 text-[#F3931B] shrink-0 mt-0.5" />
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                <a
                  href={organizationInfo.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-[#F3931B] transition-colors"
                >
                  IG: {organizationInfo.contact.instagram}
                </a>
                <a
                  href={organizationInfo.contact.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-[#F3931B] transition-colors"
                >
                  X: {organizationInfo.contact.twitter}
                </a>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={organizationInfo.contact.gabungBinusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F3931B] hover:bg-[#E48118] text-white text-[11px] font-bold uppercase tracking-wide transition-colors"
              >
                <span>Mulai Dari Sini</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={organizationInfo.contact.tuitionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold uppercase tracking-wide transition-colors"
              >
                <span>Tuition Info</span>
              </a>
              <a
                href={organizationInfo.contact.scholarshipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold uppercase tracking-wide transition-colors"
              >
                <span>Scholarships</span>
              </a>
            </div>
          </div>
        </div>

        {/* Status Note */}
        <div className="mt-10 p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#F3931B] shrink-0 mt-0.5" />
          <div className="text-xs text-slate-300 leading-relaxed">
            <p className="font-semibold text-white mb-0.5">
              Status Organisasi: {organizationStatus.label}
            </p>
            <p>{organizationStatus.disclaimer}</p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {organizationInfo.year} {organizationInfo.shortName} BINUS —{" "}
            {organizationInfo.fullName}.
          </p>
          <p>{organizationInfo.altTagline}</p>
        </div>
      </div>
    </footer>
  );
}
