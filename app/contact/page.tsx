import type { Metadata } from "next";
import { Mail, AtSign, MapPin, Phone, ShieldAlert, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { organizationInfo, organizationStatus } from "@/data/organization";

const GABUNG_BINUS_URL =
  "https://gabung.binus.ac.id/?utm_source=binus_website&utm_medium=internal_header&utm_content=student-activity.binus.ac.id&utm_campaign=gabung_binus_link";
const BINUS_SUPPORT_URL =
  "https://support.binus.ac.id/?utm_source=binus.ac.id&utm_medium=website&utm_campaign=campaign-launch";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Lokasi Syahdan Campus SCDC, informasi kontak, media sosial, dan formulir pesan HIMAKESMAS BINUS 2026.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Hubungi Kami"
        title="Contact Us"
        description="Sampaikan pertanyaan, gagasan kolaborasi akademik, atau masukan terkait pengembangan HIMAKESMAS."
        breadcrumbLabel="Contact Us"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Official Gabung BINUS Direct CTA */}
          <div className="rounded-3xl bg-gradient-to-r from-[#0090D1] via-[#1078B9] to-brand-navy p-6 sm:p-8 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-md">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3931B] bg-white/10 px-3 py-1 rounded-full">
                Portal Resmi BINUS University
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Ingin Mendaftar atau Menghubungi Layanan Resmi BINUS?
              </h2>
              <p className="text-sm text-sky-100 leading-relaxed">
                Akses langsung portal resmi Gabung BINUS University untuk
                informasi pendaftaran, program studi, konsultasi, dan layanan
                mahasiswa BINUS.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={GABUNG_BINUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F3931B] hover:bg-[#E48118] text-white text-sm font-bold shadow-sm transition-colors"
              >
                <span>Gabung BINUS · Mulai Dari Sini</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={BINUS_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold border border-white/25 transition-colors"
              >
                <span>BINUS Support</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Info — matching BINUS Student Activity / HIMMAT */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-brand-green bg-brand-gray px-3 py-1 rounded-full border border-slate-200">
                  Location &amp; Contact Us
                </span>
                <h2 className="text-2xl font-extrabold text-brand-navy">
                  Kontak &amp; Media Sosial
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Informasi lokasi kampus BINUS Kemanggisan (Syahdan Campus —
                  Student Creativity Development Center) serta kanal komunikasi
                  HIMAKESMAS BINUS.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-green text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="text-sm font-bold text-brand-navy mt-0.5">
                      {organizationInfo.contact.campusName}
                    </p>
                    <p className="text-xs font-semibold text-brand-green mt-0.5">
                      {organizationInfo.contact.centerName}
                    </p>
                    <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                      {organizationInfo.contact.address}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone &amp; Fax
                    </p>
                    <p className="text-sm font-semibold text-brand-navy mt-0.5">
                      Telp: {organizationInfo.contact.phone}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Fax: {organizationInfo.contact.fax} ·{" "}
                      {organizationInfo.contact.ext}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-green text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${organizationInfo.contact.email}`}
                      className="text-sm font-semibold text-brand-navy hover:text-brand-green break-all mt-0.5 inline-block transition-colors"
                    >
                      {organizationInfo.contact.email}
                    </a>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <AtSign className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Social Media
                    </p>
                    <div className="mt-1 space-y-1 text-sm">
                      <p className="text-slate-700">
                        Instagram:{" "}
                        <a
                          href={organizationInfo.contact.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-brand-green hover:underline"
                        >
                          {organizationInfo.contact.instagram}
                        </a>
                      </p>
                      <p className="text-slate-700">
                        Twitter / X:{" "}
                        <a
                          href={organizationInfo.contact.twitterUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-brand-green hover:underline"
                        >
                          {organizationInfo.contact.twitter}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-navy text-white flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <p className="text-xs text-slate-200 leading-relaxed">
                  <strong className="text-brand-gold">Status Organisasi:</strong>{" "}
                  {organizationStatus.disclaimer}
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy">
                    Formulir Pesan
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Lengkapi formulir berikut untuk mengirimkan pesan atau usulan
                    kolaborasi.
                  </p>
                </div>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
