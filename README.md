# HIMAKESMAS — Himpunan Mahasiswa Kesehatan Masyarakat (2026)

Website organisasi mahasiswa **HIMAKESMAS (Himpunan Mahasiswa Kesehatan Masyarakat)** tahun 2026 yang dibangun dengan **Next.js App Router**, **TypeScript**, **Tailwind CSS**, dan **Lucide Icons**. Dirancang sepenuhnya kompatibel dengan **Vercel Hobby / Free Plan** tanpa database berbayar, VPS, atau layanan berlangganan.

> **Keterangan Status Organisasi:** Secara bawaan, website ini menampilkan label status tahap pengembangan identitas & kepengurusan dan **tidak** mengklaim status entitas resmi BINUS University sebelum terdapat pengesahan serta izin tertulis yang sesuai. Status dapat diubah melalui environment variables setelah verifikasi.

---

## Fitur & Halaman Utama

1. **Home (`/`)** — Hero section, pengantar organisasi, pratinjau Visi & Misi, pratinjau Badan Pengurus Harian, rencana kegiatan, artikel pilihan, pratinjau galeri, CTA, dan footer.
2. **About Us (`/about`)** — Sejarah pembentukan, latar belakang, profil HIMAKESMAS, tujuan, nilai & budaya, serta timeline perkembangan 2026.
3. **Vision & Mission (`/vision-mission`)** — Visi organisasi dan 6 pilar misi HIMAKESMAS.
4. **Organization Structure (`/organization`)** — Bagan kepengurusan 2026 yang terdiri dari 11 pengurus terdata dan 1 slot **Kepala Divisi Event dan Operasional** berstatus `"Belum diisi"`.
5. **Gallery (`/gallery`)** — Filter kategori galeri dengan seluruh visual contoh berlabel `"Ilustrasi"`.
6. **News & Articles (`/news` & `/news/[slug]`)** — Featured article, filter 5 kategori (`Public Health`, `Education`, `Research`, `Community Service`, `Organization News`), halaman detail statis, dan label `"Contoh Artikel"`.
7. **Activities (`/activities` & `/activities/[slug]`)** — Tab *Upcoming Activities* & *Past Activities*, halaman detail kegiatan, rancangan agenda, dan catatan dokumentasi tanpa tanggal fiktif.
8. **Contact Us (`/contact`)** — Email placeholder, Instagram placeholder, catatan lokasi placeholder, dan formulir kontak interaktif.

---

## Struktur Proyek

```text
himakesmas-binus/
├── app/                   # Halaman Next.js App Router (Static Generation)
│   ├── about/
│   ├── activities/[slug]/
│   ├── contact/
│   ├── gallery/
│   ├── news/[slug]/
│   ├── organization/
│   ├── vision-mission/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/            # Komponen UI reusable (Header, Footer, filter, form)
├── data/                  # Sumber data lokal mudah diubah tanpa edit komponen
│   ├── activities.ts
│   ├── articles.ts
│   ├── gallery.ts
│   ├── members.ts
│   ├── navigation.ts
│   └── organization.ts
├── public/
│   ├── images/            # Ilustrasi & avatar placeholder
│   └── logo/              # Placeholder logo HIMAKESMAS (dapat diganti)
├── styles/
│   └── theme.css          # Variabel warna brand & tipografi
├── types/
│   └── index.ts           # Definisi tipe TypeScript
└── .env.example           # Contoh konfigurasi environment variables
```

---

## Cara Memperbarui Konten

Seluruh data dapat diubah langsung tanpa menyentuh komponen utama:

- **Identitas, status, kontak, sejarah, visi & misi**: `data/organization.ts`
- **Daftar pengurus & pengisian slot ke-12**: `data/members.ts`
- **Daftar kegiatan & agenda**: `data/activities.ts`
- **Daftar artikel & berita**: `data/articles.ts`
- **Item galeri**: `data/gallery.ts`
- **Menu navigasi**: `data/navigation.ts`
- **Logo**: ganti file `public/logo/himakesmas-logo.svg`

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Untuk memverifikasi build produksi:

```bash
npm run build
npm run start
```

---

## Konfigurasi Environment Variables

Salin `.env.example` menjadi `.env.local` (atau atur di Vercel Project Settings → Environment Variables):

```env
NEXT_PUBLIC_SITE_URL=https://himakesmas-binus.vercel.app
NEXT_PUBLIC_ORG_STATUS_VERIFIED=false
NEXT_PUBLIC_ORG_STATUS_LABEL=Tahap Pengembangan Identitas & Kepengurusan (Belum Terverifikasi Resmi)
NEXT_PUBLIC_ORG_DISCLAIMER=Website ini merupakan inisiatif pengembangan identitas konsep Himpunan Mahasiswa Kesehatan Masyarakat (HIMAKESMAS) tahun 2026 di lingkungan mahasiswa BINUS University. Belum mengklaim status entitas resmi sebelum terdapat pengesahan dan izin tertulis yang sesuai.
```

Setelah pengesahan resmi diterima, ubah `NEXT_PUBLIC_ORG_STATUS_VERIFIED=true` dan sesuaikan `NEXT_PUBLIC_ORG_STATUS_LABEL` serta `NEXT_PUBLIC_ORG_DISCLAIMER`.

---

## Petunjuk Deployment ke Vercel (Free / Hobby Plan)

1. Push repository ini ke akun **GitHub** Anda.
2. Masuk ke [vercel.com](https://vercel.com) menggunakan akun GitHub.
3. Klik **Add New → Project**, lalu pilih repository `himakesmas-binus`.
4. Biarkan pengaturan default Next.js:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
5. (Opsional) Tambahkan Environment Variables dari `.env.example` pada bagian **Environment Variables**.
6. Klik **Deploy**. Setiap `git push` ke branch `main` akan memicu build & deploy otomatis di Vercel.
