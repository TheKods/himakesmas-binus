"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Info, ExternalLink, Mail } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const GABUNG_BINUS_URL =
  "https://gabung.binus.ac.id/?utm_source=binus_website&utm_medium=internal_header&utm_content=student-activity.binus.ac.id&utm_campaign=gabung_binus_link";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Informasi Umum");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoHref = `mailto:${organizationInfo.contact.email}?subject=${encodeURIComponent(
      `[HIMAKESMAS] ${subject} — ${name}`
    )}&body=${encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\nTopik: ${subject}\n\nPesan:\n${message}`
    )}`;

    return (
      <div className="bg-brand-gray rounded-2xl border border-brand-green/20 p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-brand-green text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-brand-navy">
          Pesan Anda Siap Dikirim
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          Terima kasih, <strong>{name}</strong>. Karena website ini berjalan
          secara statis tanpa server backend, klik tombol{" "}
          <strong>Kirim via Email</strong> di bawah untuk meneruskan pesan ini
          langsung ke <strong>{organizationInfo.contact.email}</strong> melalui
          aplikasi email Anda.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-green text-white text-sm font-bold hover:bg-brand-green-light transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Kirim via Email</span>
          </a>
          <a
            href={GABUNG_BINUS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F3931B] text-white text-sm font-bold hover:bg-[#E48118] transition-colors"
          >
            <span>Lanjut ke Gabung BINUS</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setMessage("");
            }}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white border border-slate-300 text-brand-navy text-sm font-semibold hover:bg-slate-100 transition-colors"
          >
            Kirim Pesan Lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="p-3.5 rounded-xl bg-brand-gray border border-slate-200 flex items-start gap-2.5 text-xs text-slate-600">
        <Info className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
        <span>
          Website berjalan secara statis: setelah menekan Kirim Pesan, Anda dapat
          langsung meneruskan pesan ke{" "}
          <strong>{organizationInfo.contact.email}</strong> melalui aplikasi
          email.
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-brand-navy mb-1.5"
          >
            Nama Lengkap
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama Anda"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-brand-navy mb-1.5"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@domain.com"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-semibold text-brand-navy mb-1.5"
        >
          Topik Pesan
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green"
        >
          <option value="Informasi Umum">Informasi Umum</option>
          <option value="Kolaborasi & Kemitraan">Kolaborasi & Kemitraan</option>
          <option value="Pertanyaan Akademik & Kegiatan">
            Pertanyaan Akademik & Kegiatan
          </option>
          <option value="Masukan & Saran">Masukan & Saran</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-brand-navy mb-1.5"
        >
          Pesan
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tuliskan pesan, pertanyaan, atau usulan kolaborasi Anda..."
          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-green text-white text-sm font-semibold hover:bg-brand-green-light transition-colors shadow-sm w-full sm:w-auto"
        >
          <Send className="w-4 h-4" />
          <span>Kirim Pesan</span>
        </button>
        <a
          href={GABUNG_BINUS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#F3931B] text-white text-sm font-bold hover:bg-[#E48118] transition-colors shadow-sm w-full sm:w-auto"
        >
          <span>Hubungi via Gabung BINUS</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </form>
  );
}
