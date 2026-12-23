"use client";

import { useEffect, useState } from "react";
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-[0_6px_24px_rgba(15,41,66,0.08)] border-b border-slate-200/70"
          : "bg-white border-b border-slate-200/90"
      }`}
    >
      {/* Top Bar: Institution Logo (Left) & 2 Pill CTA Buttons (Right) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "py-2.5" : "py-3.5"
          }`}
        >
          {/* Left: BINUS Signature Ribbon + Official BINUS Logo + HIMAKESMAS */}
          <div className="flex items-center gap-3 shrink-0 min-w-0">
            <div
              className="hidden sm:flex flex-col shrink-0 self-center"
              aria-hidden="true"
            >
              <div className="w-4 h-4 bg-[#0090D1]" />
              <div className="grid grid-cols-2 w-4">
                <div className="h-2 bg-[#0090D1]/70" />
                <div className="h-2 bg-[#0090D1]/45" />
                <div className="h-2 bg-[#0090D1]/30" />
                <div className="h-2 bg-[#0090D1]/15" />
              </div>
            </div>

            <a
              href="https://binus.ac.id/"
              target="_blank"
              rel="noopener noreferrer"
              title="BINUS University Official Website"
              className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0090D1] rounded-md"
            >
              <Image
                src="/logo/binus-official-logo.svg"
                alt="BINUS University Official Logo"
                width={118}
                height={70}
                priority
                className="h-10 sm:h-11 w-auto"
              />
            </a>

            <div className="h-7 w-px bg-slate-200 shrink-0" />

            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 group shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0090D1] rounded-md"
            >
              <Image
                src={organizationInfo.logoPath}
                alt={organizationInfo.logoAlt}
                width={36}
                height={36}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg transition-transform duration-200 group-hover:scale-105"
              />
              <div className="leading-tight">
                <span className="block text-sm sm:text-[15px] font-extrabold tracking-tight text-[#0F2942]">
                  {organizationInfo.shortName}
                </span>
                <span className="hidden sm:block text-[11px] font-medium text-slate-500">
                  Kesehatan Masyarakat
                </span>
              </div>
            </Link>
          </div>

          {/* Right: 2 Pill-Shaped CTA Buttons (12px gap) + Mobile/Tablet Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={GABUNG_BINUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0090D1] hover:bg-[#007BB5] text-white text-xs sm:text-[13px] font-semibold tracking-wide whitespace-nowrap shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(0,144,209,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0090D1] focus-visible:ring-offset-2"
              >
                Gabung Sekarang
              </a>
              <a
                href={GABUNG_BINUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 px-5 py-2.5 rounded-full bg-[#F3931B] hover:bg-[#E0820D] text-white text-xs sm:text-[13px] font-semibold tracking-wide whitespace-nowrap shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(243,147,27,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3931B] focus-visible:ring-offset-2"
              >
                <span>Mulai Dari Sini</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile/Tablet Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
              }
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl text-[#0F2942] border border-slate-200/90 bg-white/90 hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0090D1]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar (Desktop): Thin Divider + Centered Non-Clipping Links with Sliding Underline */}
      <div className="hidden lg:block border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Navigasi Utama"
            className="flex items-center justify-center gap-x-1 xl:gap-x-3"
          >
            {mainNavigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative px-3 xl:px-3.5 py-3 text-[13.5px] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:text-[#0090D1] ${
                    active
                      ? "text-[#1078B9] font-semibold"
                      : "text-slate-600 font-medium hover:text-[#0090D1]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 left-3 right-3 xl:left-3.5 xl:right-3.5 h-[2.5px] rounded-full transition-transform duration-300 ease-out origin-left ${
                      active
                        ? "scale-x-100 bg-[#F3931B]"
                        : "scale-x-0 bg-[#0090D1] group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileOpen
            ? "max-h-[560px] opacity-100 border-t border-slate-200/80"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md shadow-lg">
          <nav
            aria-label="Navigasi Mobile"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
          >
            {mainNavigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm transition-colors ${
                    active
                      ? "bg-[#E8F5FC] text-[#1078B9] font-semibold border-l-4 border-[#F3931B]"
                      : "text-slate-700 font-medium hover:bg-slate-50 hover:text-[#0090D1]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-3 pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={GABUNG_BINUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0090D1] hover:bg-[#007BB5] text-white text-sm font-semibold shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                Gabung Sekarang
              </a>
              <a
                href={GABUNG_BINUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1 px-5 py-2.5 rounded-full bg-[#F3931B] hover:bg-[#E0820D] text-white text-sm font-semibold shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span>Mulai Dari Sini</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
