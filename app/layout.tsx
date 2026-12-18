import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { StatusBanner } from "@/components/StatusBanner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { organizationInfo } from "@/data/organization";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://himakesmas-binus.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${organizationInfo.shortName} — ${organizationInfo.fullName}`,
    template: `%s | ${organizationInfo.shortName}`,
  },
  description: organizationInfo.heroDescription,
  keywords: [
    "HIMAKESMAS",
    "Himpunan Mahasiswa Kesehatan Masyarakat",
    "Kesehatan Masyarakat",
    "Public Health",
    "Organisasi Mahasiswa",
    "BINUS University",
    "2026",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: organizationInfo.shortName,
    title: `${organizationInfo.shortName} — ${organizationInfo.fullName}`,
    description: organizationInfo.heroDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-brand-navy antialiased">
        <StatusBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
