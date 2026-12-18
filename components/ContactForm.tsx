"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Info } from "lucide-react";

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
    return (
      <div className="bg-brand-gray rounded-2xl border border-brand-green/20 p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-brand-green text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-brand-navy">
          Pesan Anda Siap Diteruskan (Mode Pratinjau)
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          Terima kasih, <strong>{name}</strong>. Karena website ini berjalan
          sebagai versi statis awal tanpa server backend berbayar dan alamat
          email resmi belum dikonfirmasi, pesan ini belum dikirim ke kotak masuk
          eksternal. Setelah kanal resmi aktif, formulir ini dapat dihubungkan
          ke layanan formulir atau email resmi HIMAKESMAS.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-brand-green text-white text-sm font-semibold hover:bg-brand-green-light transition-colors"
        >
          Kirim Pesan Lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="p-3.5 rounded-xl bg-brand-gray border border-slate-200 flex items-start gap-2.5 text-xs text-slate-600">
        <Info className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
        <span>
          Formulir ini berfungsi dalam mode pratinjau lokal hingga alamat email
          resmi HIMAKESMAS dikonfirmasi dan diintegrasikan.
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

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-green text-white text-sm font-semibold hover:bg-brand-green-light transition-colors shadow-sm w-full sm:w-auto"
      >
        <Send className="w-4 h-4" />
        <span>Kirim Pesan</span>
      </button>
    </form>
  );
}
