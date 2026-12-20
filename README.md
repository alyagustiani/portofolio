# Website Portofolio Alya Gustiani Nur 'Afifah

Website portofolio satu halaman (React + Vite) dengan dua bahasa (Indonesia / English), bagian
Tentang, Pengalaman, Proyek (dengan detail dan galeri dokumentasi), Keahlian, Pendidikan & Sertifikasi,
Organisasi, Kontak, dan tombol unduh CV.

## Struktur

```
src/data/content.js   SEMUA teks, proyek, gambar, dan tautan. Ubah isi di sini.
src/App.jsx           Komponen halaman
src/styles.css        Tampilan
public/images/        Gambar dokumentasi proyek (grow, sarpras, daftar-roti)
public/cv/            CV versi ID dan EN untuk tombol "Unduh CV"
vercel.json           Pengaturan Vercel (framework Vite, output dist)
```

## Menjalankan di komputer

Butuh Node.js 20.19 atau lebih baru.

```bash
npm install
npm run dev       # buka http://localhost:5173
npm run build     # hasil siap upload ada di folder dist/
npm run preview   # cek hasil build
```

## Deploy ke Vercel

### Cara 1: lewat GitHub (disarankan)

1. Buat repository baru di GitHub, misalnya `portofolio`.
2. Upload isi folder ini (tanpa `node_modules` dan `dist`):
   ```bash
   git init
   git add .
   git commit -m "Website portofolio"
   git branch -M main
   git remote add origin https://github.com/alyagustiani/portofolio.git
   git push -u origin main
   ```
3. Buka https://vercel.com/new, pilih **Import** pada repository tadi.
4. Vercel otomatis mengenali **Vite**. Biarkan pengaturan bawaan
   (Build Command `npm run build`, Output Directory `dist`), lalu klik **Deploy**.
5. Setiap kali kamu push perubahan ke GitHub, Vercel otomatis memperbarui website.

### Cara 2: lewat Vercel CLI

```bash
npm install -g vercel
vercel login
vercel          # deploy preview, jawab pertanyaan dengan pilihan bawaan
vercel --prod   # deploy ke alamat utama
```

### Domain

Alamat bawaan berbentuk `nama-project.vercel.app`. Nama project bisa diganti di
Vercel > Project > Settings > General. Domain sendiri bisa ditambahkan di Settings > Domains.

## Mengubah isi

- **Teks dan proyek**: `src/data/content.js`. Setiap teks dua bahasa ditulis `{ id: '...', en: '...' }`.
- **Menambah proyek**: salin satu objek di daftar `projects`, ganti `slug`, isi, dan `gallery`.
  Simpan gambarnya di `public/images/<slug>/` dan tulis path-nya tanpa garis miring di depan,
  misalnya `images/proyek-baru/layar-1.webp`.
- **Foto profil**: foto formal di `public/images/profil/foto-formal.webp` (hero) dan foto dari Framer di
  `public/images/profil/foto-santai.webp` (bagian Tentang). Ganti file dengan nama yang sama untuk memperbarui.
- **Video demo MosQue**: simpan rekaman layar sebagai `public/videos/mosque-demo.mp4` (format MP4/H.264,
  sebaiknya di bawah 50 MB). Selama file itu belum ada, website menampilkan gambar poster dengan label
  "Video demo segera hadir". Kalau videonya ada di YouTube, ubah `video` di proyek `mosque` pada
  `src/data/content.js` sesuai kebutuhan.
- **CV**: ganti file di `public/cv/` dengan nama yang sama.
- **Tautan proyek**: link GitHub proyek diambil dari portofolio Framer. Pastikan repository-nya publik.
- Detail proyek bisa dibuka langsung lewat alamat, misalnya `/#proyek-grow` atau `/#proyek-mosque`.
