"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";
import { mainNavigation } from "@/data/navigation";
import { organizationInfo } from "@/data/organization";

const GABUNG_BINUS_URL =
  "https://gabung.binus.ac.id/?utm_source=binus_website&utm_medium=internal_header&utm_content=student-activity.binus.ac.id&utm_campaign=gabung_binus_link";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/98 backdrop-blur-md border-b border-[#D8D8D8] shadow-[0_2px_10px_rgba(16,120,185,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2 gap-4">
          {/* Left: BINUS Ribbon + Official BINUS University Logo + HIMAKESMAS */}
          <div className="flex items-center gap-3 shrink-0">
            {/* BINUS Signature Top Ribbon */}
            <div className="hidden sm:flex flex-col shrink-0 -mt-2 self-start" aria-hidden="true">
              <div className="w-5 h-5 bg-[#0090D1]" />
              <div className="grid grid-cols-2 w-5">
                <div className="h-2.5 bg-[#0090D1]/70" />
                <div className="h-2.5 bg-[#0090D1]/45" />
                <div className="h-2.5 bg-[#0090D1]/30" />
                <div className="h-2.5 bg-[#0090D1]/15" />
              </div>
            </div>

            <a
              href="https://binus.ac.id/"
              target="_blank"
              rel="noopener noreferrer"
              title="BINUS University Official Website"
              className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-binus-blue rounded-md"
            >
              <Image
                src="/logo/binus-official-logo.svg"
                alt="BINUS University Official Logo"
                width={118}
                height={70}
                priority
                className="h-11 sm:h-13 w-auto"
              />
            </a>

            <div className="h-8 w-px bg-[#D8D8D8]" />

            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-md"
            >
              <Image
                src={organizationInfo.logoPath}
                alt={organizationInfo.logoAlt}
                width={34}
                height={34}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg transition-transform group-hover:scale-105"
              />
              <div className="leading-tight">
                <span className="block text-sm font-extrabold tracking-tight text-brand-green">
                  {organizationInfo.shortName}
                </span>
                <span className="hidden md:block text-[10px] font-semibold text-[#5E5E5E]">
                  Kesehatan Masyarakat
                </span>
              </div>
            </Link>
          </div>

          {/* Right: BINUS 2-Row Utility + Navigation (matches student-activity.binus.ac.id) */}
          <div className="hidden xl:flex flex-col items-end gap-1.5">
            {/* Top Row: 45 Tahun BINUS + Gabung BINUS | MULAI DARI SINI > */}
            <div className="flex items-center gap-3">
              <a
                href="https://binus.ac.id/"
                target="_blank"
                rel="noopener noreferrer"
                title="45 Tahun BINUS"
              >
                <Image
                  src="/logo/binus-45-official.svg"
                  alt="45 Tahun BINUS"
                  width={96}
                  height={40}
                  className="h-9 w-auto"
                />
              </a>
              <a
                href={GABUNG_BINUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-stretch rounded-full overflow-hidden shadow-sm hover:opacity-95 transition-opacity text-xs font-bold"
              >
                <span className="bg-[#0090D1] text-white px-3.5 py-2 flex items-center leading-none">
                  Gabung BINUS
                </span>
                <span className="bg-[#F3931B] hover:bg-[#E48118] text-white px-3.5 py-2 flex items-center gap-1 tracking-wide leading-none transition-colors">
                  <span>MULAI DARI SINI</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

            {/* Bottom Row: Main Navigation Links */}
            <nav
              aria-label="Navigasi Utama"
              className="flex items-center gap-1"
            >
              {mainNavigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-2.5 py-1.5 text-[13px] transition-colors whitespace-nowrap ${
                      active
                        ? "text-[#1078B9] font-bold border-b-2 border-[#F3931B]"
                        : "text-[#5E5E5E] font-medium hover:text-[#1078B9]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Mobile/Tablet Right Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={GABUNG_BINUS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#F3931B] text-white text-xs font-bold hover:bg-[#E48118] transition-colors shadow-sm"
            >
              <span>MULAI DARI SINI</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex items-center justify-center p-2.5 rounded-lg text-[#333333] hover:bg-slate-100 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden border-t border-[#D8D8D8] bg-white shadow-lg"
        >
          <nav
            aria-label="Navigasi Mobile"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {mainNavigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#1078B9] text-white font-semibold"
                      : "text-[#333333] hover:bg-[#E2F3FC] hover:text-[#1078B9]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={GABUNG_BINUS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F3931B] text-white text-sm font-bold hover:bg-[#E48118] transition-colors"
            >
              <span>Gabung BINUS · MULAI DARI SINI</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
