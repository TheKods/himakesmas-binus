import type { Metadata } from "next";
import { Mail, AtSign, MapPin, Clock, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { organizationInfo, organizationStatus } from "@/data/organization";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Kanal komunikasi placeholder dan formulir kontak HIMAKESMAS 2026.",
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Info Placeholders */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-brand-green bg-brand-gray px-3 py-1 rounded-full border border-slate-200">
                  Informasi Kontak
                </span>
                <h2 className="text-2xl font-extrabold text-brand-navy">
                  Kanal Komunikasi HIMAKESMAS
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Seluruh detail kontak di bawah ini masih berstatus placeholder
                  dan tidak mencantumkan alamat, nomor telepon, maupun email
                  resmi sebelum diverifikasi.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-green text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email (Placeholder)
                    </p>
                    <p className="text-sm font-semibold text-brand-navy break-all mt-0.5">
                      {organizationInfo.contact.emailPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <AtSign className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Instagram (Placeholder)
                    </p>
                    <p className="text-sm font-semibold text-brand-navy mt-0.5">
                      {organizationInfo.contact.instagramPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-green text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Lokasi Sekretariat
                    </p>
                    <p className="text-sm text-slate-700 mt-0.5 leading-relaxed">
                      {organizationInfo.contact.locationPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-brand-gray border border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Waktu Operasional
                    </p>
                    <p className="text-sm text-slate-700 mt-0.5 leading-relaxed">
                      {organizationInfo.contact.officeHoursPlaceholder}
                    </p>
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
