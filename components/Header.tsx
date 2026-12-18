"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";
import { mainNavigation } from "@/data/navigation";
import { organizationInfo } from "@/data/organization";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/98 backdrop-blur-md border-b border-slate-200 shadow-[0_2px_12px_rgba(0,144,209,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2.5 gap-4">
          {/* Left: BINUS University Ribbon + Logo & HIMAKESMAS */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-binus-blue rounded-lg"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/logo/binus-university-logo.svg"
              alt="BINUS University"
              width={176}
              height={58}
              priority
              className="h-12 sm:h-14 w-auto"
            />
            <div className="hidden sm:block h-9 w-px bg-slate-200" />
            <div className="hidden sm:flex items-center gap-2">
              <Image
                src={organizationInfo.logoPath}
                alt={organizationInfo.logoAlt}
                width={32}
                height={32}
                className="w-8 h-8 rounded-lg"
              />
              <div className="leading-tight">
                <span className="block text-sm font-extrabold tracking-tight text-brand-navy">
                  {organizationInfo.shortName}
                </span>
                <span className="block text-[10px] font-semibold text-binus-blue">
                  Student Organization
                </span>
              </div>
            </div>
          </Link>

          {/* Right: BINUS 2-Row Utility + Navigation (matches student-activity.binus.ac.id) */}
          <div className="hidden xl:flex flex-col items-end gap-2">
            {/* Top Utility Row: 45 Tahun BINUS + Gabung BINUS | MULAI DARI SINI > */}
            <div className="flex items-center gap-3">
              <Image
                src="/logo/binus-45-badge.svg"
                alt="45 Tahun BINUS"
                width={84}
                height={40}
                className="h-9 w-auto"
              />
              <Link
                href="/contact"
                className="inline-flex items-stretch rounded-full overflow-hidden shadow-sm hover:opacity-95 transition-opacity text-xs font-bold"
              >
                <span className="bg-binus-blue text-white px-3.5 py-2 flex items-center leading-none">
                  Gabung BINUS
                </span>
                <span className="bg-binus-orange text-white px-3.5 py-2 flex items-center gap-1 tracking-wide leading-none">
                  <span>MULAI DARI SINI</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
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
                    className={`px-2.5 py-1.5 rounded-md text-[13px] transition-colors whitespace-nowrap ${
                      active
                        ? "text-binus-blue font-bold border-b-2 border-binus-blue rounded-b-none"
                        : "text-slate-600 font-medium hover:text-binus-blue"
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
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-binus-orange text-white text-xs font-bold hover:bg-binus-orange-dark transition-colors shadow-sm"
            >
              <span>MULAI DARI SINI</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex items-center justify-center p-2.5 rounded-lg text-brand-navy hover:bg-slate-100 transition-colors"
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
          className="xl:hidden border-t border-slate-200 bg-white shadow-lg"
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
                      ? "bg-binus-blue text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-100 hover:text-binus-blue"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-binus-orange text-white text-sm font-bold hover:bg-binus-orange-dark transition-colors"
            >
              <span>Gabung BINUS · MULAI DARI SINI</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
