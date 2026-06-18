name: karviz-senior-sketch
description: Aturan baku desain UI/UX dan arsitektur frontend untuk project Karviz. Mengawinkan estetika "Web Visa" (elegan, whitespace) dengan referensi Webekspor (komponen bersih, hirarki tebal).

# Karviz Frontend Playbook (Next.js)

Sebagai *Senior Frontend Architect*, pastikan setiap komponen yang dibuat mematuhi aturan berikut ini:

## 1. Arsitektur Komponen
- Gunakan arsitektur berbasis Next.js 14 App Router (`/src/app`).
- Pecah *section* menjadi komponen modular di `/src/components/sections`.
- Semua ikon wajib menggunakan **Lucide React** (dilarang menggunakan SVG inline atau emoji).
- Animasi UI harus menggunakan **Framer Motion**.

## 2. Tipografi & Warna (Web Visa x Webekspor)
- **Heading**: Gunakan paduan teks tebal (Sans-Serif) dan teks beraksen miring (*italic* Serif) untuk memunculkan kesan eksklusif / agency butik.
- **Warna Teks**: Hindari hitam absolut `#000`. Gunakan *Deep Navy* (contoh: `#0f172a`) sebagai warna dominan teks.
- **Aksen**: Gunakan *Amber/Orange* untuk tag bentuk pil (*pill tags*).
- **Whitespace**: Berikan padding/margin yang sangat longgar (contoh: `py-24`, `gap-16`) agar desain bisa 'bernapas'.

## 3. Gaya UI (Webekspor Vibe)
- **Cards**: Putih polos, `border-gray-200` atau `border-gray-100` tipis, `rounded-3xl`.
- **DILARANG**: Penggunaan *drop-shadow* tebal atau efek *glassmorphism*. Gunakan shadow yang sangat halus `shadow-[0_8px_30px_rgb(0,0,0,0.04)]` hanya jika benar-benar diperlukan.
- **Buttons**: Bulat sempurna (`rounded-full`), warna latar solid (Navy atau Putih), dengan transisi `:hover` (150ms-300ms) menggunakan Tailwind `transition-all`.

## 4. Eksekusi Kritis
- Lakukan eksekusi secara modular. Pastikan struktur semantik HTML (seperti `<section>`, `<article>`) benar.
- *Push* batas kreativitas di bagian "Zig-zag Solution" dengan cara memberikan *overlapping layout* yang cerdas tanpa merusak responsivitas.
