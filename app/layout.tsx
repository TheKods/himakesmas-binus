import type { Metadata } from "next";
import { Open_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StatusBanner } from "@/components/StatusBanner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { organizationInfo } from "@/data/organization";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://himakesmas-binus.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", type: "image/x-icon" },
      { url: "/logo/binus-favicon.png?v=3", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: "/logo/binus-favicon.png?v=3",
  },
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
      className={`${openSans.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#333333] antialiased">
        <StatusBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
