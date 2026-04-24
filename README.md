# Elevasi Website

Landing page resmi untuk Elevasi versi web. Project ini dibangun dengan React dan Vite untuk menampilkan positioning produk, fitur utama, galeri aplikasi, showcase Interactive Mading, halaman privasi, dan area unduh APK.


## Ringkasan

- Menyediakan hero section dengan identitas brand Elevasi.
- Menjelaskan fitur utama seperti Shared Presence, Gerbang Langit, Ruang Dialog Terkunci, dan Co-op Virtual Plant.
- Menampilkan galeri aplikasi dan showcase khusus untuk fitur mading.
- Menyediakan section privasi dan area unduh APK.
- Menggunakan visual pastel, tipografi editorial, dan layout yang lebih emosional daripada landing page produk biasa.

## Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Radix UI dan utilitas UI pendukung

## Struktur Penting

```text
src/
  app/
    App.tsx                    komposisi landing page
    components/
      Hero.tsx                 section pembuka
      Features.tsx             ringkasan fitur utama
      AppGallery.tsx           preview layar aplikasi
      MadingShowcase.tsx       highlight Interactive Mading
      Privacy.tsx              informasi privasi
      Download.tsx             CTA unduh APK
      Footer.tsx               footer website
      SkyBackdrop.tsx          latar visual halaman
      Icons.tsx                ikon custom
      ui/                      komponen UI reusable
  imports/
    icon-apps.png
    Screenshot_*.png
  styles/
    index.css
    theme.css
    fonts.css
  main.tsx
```

## Menjalankan Project

Prasyarat:

- Node.js 18 atau lebih baru
- npm atau pnpm

Install dependency:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Build production:

```bash
npm run build
```

Output build akan tersedia di folder `dist/`.

## Konten Halaman

- `Hero`: identitas brand, versi aplikasi, dan CTA utama.
- `Features`: empat fitur inti Elevasi.
- `AppGallery`: cuplikan layar aplikasi Android.
- `MadingShowcase`: penjelasan fitur papan sticky notes interaktif.
- `Privacy`: informasi penggunaan data dan pendekatan privasi.
- `Download`: area unduh APK dan ajakan instalasi.

## Catatan

- Website ini adalah front-end statis untuk presentasi produk, bukan backend aplikasi utama.
- Asset visual utama berada di folder `src/imports/`.
- Referensi tambahan tersedia di `ATTRIBUTIONS.md` dan folder `guidelines/`.
