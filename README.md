# The Journey

Website ulang tahun untuk Ayudya Fathia Zahra. Dua belas bab dari Januari sampai Desember menemani ulang tahun ke-20 pada 12 Desember 2026.

## Instalasi

Gunakan Node.js 20.19+ pada seri 20, 22.13+ pada seri 22, atau 24+. Dari folder proyek, jalankan perintah berikut.

```bash
npm ci
npm run dev
```

Buka alamat **Local** yang dicetak Vite. Di PowerShell yang memblokir skrip `npm.ps1`, gunakan `npm.cmd ci` dan `npm.cmd run dev`.

`npm ci` memasang semua versi yang dikunci di `package-lock.json`. Perintah untuk memasang dependensi secara eksplisit tersedia di bawah ini.

```bash
npm install react react-dom motion lenis gsap lucide-react
npm install -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite
npm install -D eslint @eslint/js eslint-plugin-react-hooks eslint-plugin-react-refresh globals @types/react @types/react-dom
```

## Mengganti konten

Semua teks, tanggal, dan media diatur di [`src/data/journey.js`](src/data/journey.js).

| Bagian | Yang diubah |
| --- | --- |
| Nama, tanggal, usia | Ubah `name`, `fullName`, dan `age` di awal file serta `birthday.date` jika tanggalnya berbeda. ISO `2026-12-12T00:00:00+07:00` berarti tengah malam di Jakarta. |
| Bab bulanan, fakta, surat | Ubah `months` untuk bulan, judul, cerita, dan catatan. Gunakan `facts.items` untuk fakta dan `letter` untuk surat. |
| Foto | Ganti argumen URL pertama pada `photo(...)` di `hero.photo`, `months`, atau `gallery.photos`. Perbarui teks alternatif pada argumen kedua sesuai isi foto baru. Argumen dimensi opsional mengatur rasio gambar. |
| Foto lokal | Simpan di `public/photos/` dan pakai URL seperti `./photos/kenangan.jpg`. Foto tetap ditampilkan hitam putih. |

Foto perjalanan dan galeri memakai sumber berwarna. Tampilan awal hitam putih dan warna muncul dari titik hover. Bila foto gagal dimuat, bingkai abu-abu mempertahankan ukurannya. [Lorem Picsum](https://picsum.photos/)

### Memasang lagu latar

Lagu bawaan adalah **Follow the Road** dan **The Dreamers** oleh Josh Woodward. Kedua MP3 tersimpan di `public/audio/`. Informasi sumber dan lisensi tercatat di [ATTRIBUTION.txt](public/audio/ATTRIBUTION.txt).

1. Untuk mengganti lagu, simpan MP3 berlisensi di `public/audio/`.
2. Ubah `title`, `artist`, dan `src` pada `music.tracks`. Perbarui informasi sumber dan lisensi di `public/audio/ATTRIBUTION.txt`. Sisakan satu entri untuk pemutar satu lagu.
3. Jalankan ulang `npm run build` agar file audio ikut tersalin ke `dist/audio/`.

Musik mencoba mulai saat pengunjung menekan **Buka tirai**. Pengunjung bisa mengatur pemutaran dari pill kanan bawah. Di ponsel, ketuk ikon untuk membuka panel. Jika browser menahan pemutaran awal, tekan **Putar musik** pada panel. Jika berkas belum ada atau gagal dimuat, pill menampilkan **Lagu belum tersedia**.

Panel menyembunyikan tombol pindah lagu saat hanya satu lagu tersedia. Volume, status bisu, dan lagu terakhir disimpan di browser. Setiap kunjungan baru tetap menunggu ketukan pengunjung untuk mulai.

Untuk mencari lagu berbahasa Inggris, periksa lisensi per trek dan pilih yang mengizinkan pemakaian di situs pribadi. [Lisensi Pixabay Music](https://pixabay.com/service/license-summary/) · [Panduan Free Music Archive](https://freemusicarchive.org/License_Guide) · [YouTube Audio Library](https://support.google.com/youtube/answer/3376882)

## Build produksi

```bash
npm run lint
npm run build
npm run preview
```

Vite menghasilkan situs statis di `dist/`. `preview` menyajikan hasil build untuk pemeriksaan lokal.

## Struktur sumber

| File atau folder | Isi |
| --- | --- |
| `src/App.jsx` dan `src/main.jsx` | Titik masuk, tirai, pemutar musik, dan pemuatan bagian halaman secara terpisah. |
| `src/components/` | Hero, tiket, hitung mundur, perjalanan bulanan, fakta, galeri, lightbox, surat, dan penutup. |
| `src/components/ui/` | Section, Container, foto, markup judul, marquee, dan interaksi magnetic. |
| `src/data/journey.js` | Teks dan media yang dapat disunting. |
| `src/hooks/` dan `src/lib/` | Integrasi Lenis dan GSAP ScrollTrigger, kontrol gulir, dan konstanta animasi. |
| `tailwind.config.js` dan `src/styles/` | Token desain, tipografi, dan gaya komponen. |

Kartu perjalanan dapat digeser ke samping di semua ukuran layar. Gulir halaman juga menggerakkan kartu saat ada ruang untuk menampilkan kartu dan tombol bulan. Layar sangat pendek dan mode reduced motion memakai geser horizontal dengan scroll-snap. Lightbox mendukung panah kiri/kanan, Tab, dan Escape, serta mengembalikan fokus ke foto setelah ditutup.

## File pembaruan

| Status | Kode lengkap |
| --- | --- |
| Baru | [MusicPlayer.jsx](src/components/MusicPlayer.jsx), [AudioProvider.jsx](src/context/AudioProvider.jsx), [useAudioPlayer.js](src/hooks/useAudioPlayer.js), [audioPlayer.js](src/lib/audioPlayer.js), [BloomingFlowers.jsx](src/components/ui/BloomingFlowers.jsx) |
| Diubah | [App.jsx](src/App.jsx), [CurtainIntro.jsx](src/components/CurtainIntro.jsx), [Finale.jsx](src/components/Finale.jsx), [Gallery.jsx](src/components/Gallery.jsx), [Hero.jsx](src/components/Hero.jsx), [JourneyHorizontal.jsx](src/components/JourneyHorizontal.jsx), [Letter.jsx](src/components/Letter.jsx), [MemoryChapters.jsx](src/components/MemoryChapters.jsx) |
| Diubah | [Layout.jsx](src/components/ui/Layout.jsx), [Marquee.jsx](src/components/ui/Marquee.jsx), [Photo.jsx](src/components/ui/Photo.jsx), [journey.js](src/data/journey.js), [animation.js](src/lib/animation.js), [journey.css](src/styles/journey.css), [README.md](README.md) |
| Diganti | `src/components/MusicToggle.jsx` digantikan oleh [MusicPlayer.jsx](src/components/MusicPlayer.jsx). |

## Verifikasi

Pengujian memakai Chrome dengan viewport berikut.

| Viewport | Perjalanan |
| --- | --- |
| 320 × 720, 375 × 812, 768 × 1024 | Gulir halaman, geser horizontal, dan tombol bulan |
| 900 × 700, 1024 × 680, 1280 × 620, 1536 × 864 | Gulir vertikal dengan panel tetap dan gulir horizontal langsung |
| 2560 × 1440 | Panel tetap dengan lebar konten dibatasi |
| 320 × 568, 667 × 375 | Geser horizontal dengan scroll-snap pada viewport pendek |

- Layout tetap dalam viewport dan target interaksi utama berukuran minimal 44 × 44 px.
- Tirai dapat dibuka lewat sentuhan dan keyboard. Fokus lightbox berputar di dalam dialog dan kembali ke foto pemicu. Pemutar musik tersembunyi selama lightbox terbuka.
- MP3 uji sementara memverifikasi pemutaran saat tirai diketuk, fade saat jeda dan lanjut, volume, mute, seek, pergantian lagu, loop, dan pemulihan saat tab aktif kembali.
- Penolakan autoplay dan file kosong menampilkan keadaan yang sesuai. Tiup Lilin menurunkan volume sementara, memadamkan api, lalu menampilkan pesan.
- Warna foto muncul dari titik hover. Bunga tumbuh saat bagian surat terlihat.
- Fallback foto mempertahankan rasio gambar. Mode reduced motion menonaktifkan pin, parallax, dan konfeti.
- Audit otomatis axe-core lulus pada tirai, halaman utama, lightbox, dan mode reduced motion.
