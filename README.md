# Portofolio Developer — Ryonandha

Website portofolio pribadi modern, minimalis, dan berfokus pada rekayasa perangkat lunak web serta implementasi AI/NLP.

**Live URL:** https://portofolio-ryon.vercel.app

---

## 🛠️ Stack Teknologi

- **Frontend Core:** React 19, Vite 7, Tailwind CSS 4
- **Icons & Visual:** Lucide React
- **Hosting & CI/CD:** Vercel

---

## ✨ Fitur & Rombakan Desain

- **Desain Modern & Clean:** Estetika minimalis dark mode (zinc-950) terinspirasi platform tech modern (Vercel, Linear, Raycast) tanpa visual clutter / AI slop.
- **Performa Instan:** Menghilangkan preloader buatan dan beban 3D berat. Bundle size turun drastis dari **3.6 MB ke ~258 kB** (build time hanya 3 detik!).
- **Studi Kasus Unggulan:** Proyek unggulan lengkap dengan arsitektur teknis, metrik kinerja nyata (IndoBERT akurasi 77.3%), dan peran implementasi.
- **Filter Proyek Interaktif:** Filter kategori dinamis (Semua, Full-Stack, AI/NLP & Data, Frontend).
- **Keahlian Terstruktur:** Dikelompokkan ke 5 kategori kompetensi teknis & administratif sesuai CV.
- **Detail Proyek Interaktif:** Modal detail studi kasus lengkap dengan galeri tangkapan layar atau sampul tipografi `ProjectCover`, fitur utama, dan tautan repositori/demo.
- **Interaksi Kontak Cepat:** Fitur 1-click salin email dan tombol langsung ke LinkedIn, GitHub, serta email.

---

## 📂 Struktur Proyek

```
Portofolio/
├── public/                     # Favicon, OG image, screenshot proyek, Profile.png & CV.pdf
│   ├── favicon.svg             # Monogram personal R.
│   ├── og-image.png            # Social share preview (1200x630)
│   ├── Profile.png             # Foto profil utama
│   ├── v2-main-screen.png      # SiPeka v2 — halaman utama & workspace
│   ├── v2-result-screen.png    # SiPeka v2 — hasil analisis IndoBERT & HARS
│   ├── desktop-home.png        # SiPeka — tampilan desktop beranda
│   ├── desktop-feature.png     # SiPeka — form curhatan & kuesioner HARS
│   ├── mobile-view.png         # SiPeka — tampilan mobile responsif
│   ├── flixmeow.png            # Proyek FlixMeow Movie Discovery
│   ├── kanban.png              # Proyek Kanban Board
│   ├── es-kopi-brasil.png      # Proyek Es Kopi Brasil
│   └── CV.pdf                  # File CV
├── src/
│   ├── assets/tools/           # Ikon tech stack
│   ├── components/             # Komponen UI modular
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Footer.jsx          # Footer minimalis
│   │   ├── ProjectCover/       # Sampul tipografi seragam bergaya editorial
│   │   ├── ProjectModal/       # Modal studi kasus detail & galeri screenshot
│   │   └── SkillIcon/          # Ikon brand SVG/PNG & Lucide untuk skill
│   ├── data.js                 # Data utama proyek, pengalaman & keahlian
│   ├── App.jsx                 # Layout & interaksi halaman utama
│   ├── main.jsx                # Entry point aplikasi
│   └── index.css               # Styling global & pattern
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Menjalankan Secara Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Build untuk produksi
npm run build
```