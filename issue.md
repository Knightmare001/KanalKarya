### Judul Issue

`[Frontend] Rebranding ke KanalKarya & Pembuatan Halaman Home`

---

### Konteks

Tampilan frontend saat ini sudah memakai tema dominan biru (mode terang saja) dan halaman galeri hanya bisa diakses setelah login. Sekarang dibutuhkan **pembaruan identitas website menjadi `KanalKarya`** serta **penambahan halaman Home publik** sebagai pintu masuk utama sebelum pengguna masuk ke halaman galeri.

---

### Tujuan

Menjadikan **`KanalKarya`** sebagai nama resmi website di seluruh tampilan dan membangun halaman **Home** yang menarik, responsif, serta jelas dalam menjelaskan fungsi platform—mengikuti tata letak referensi yang sudah disediakan dan memakai aset visual biru yang tersedia di proyek.

---

### Aset Referensi yang Wajib Dicek

Sebelum mulai mengerjakan, buka dan periksa dua file berikut di folder `frontend/src/assets/`:
1. **`referensi_tampilan_home.png`** — acuan **tata letak dan komposisi** halaman Home (teks, identitas, deskripsi, dan tombol CTA di sisi kiri; kolase visual karya multimedia di sisi kanan).
2. **`gambar_home.png`** — **gambar utama** yang **harus dipakai** pada halaman Home (kolase karya multimedia bernuansa biru-putih yang sudah memiliki ruang kosong di sisi kiri untuk teks).

---

### Ruang Lingkup Pekerjaan (Scope of Work)

#### 1. Rebranding Nama Website menjadi `KanalKarya`
- Ganti seluruh penyebutan nama lama (*Galeri Karya* / *Galeri Karya Multimedia*) menjadi **`KanalKarya`** pada:
  - Judul tab browser (`index.html`).
  - Header/Navbar.
  - Footer.
  - Teks halaman lain yang relevan.

#### 2. Pembuatan Halaman Home Publik (Route `/`)
Bangun halaman depan (**Home**) yang bisa dibuka **tanpa login**, dengan meniru komposisi dari `referensi_tampilan_home.png` dan memakai warna dominan biru yang selaras dengan `gambar_home.png`:
- **Sisi Visual (Kanan / Latar Hero)**: tampilkan `gambar_home.png` secara penuh dan proporsional tanpa memotong elemen kolase penting, serta tetap rapi saat dibuka di layar mobile (tumpuk atau sesuaikan posisi gambar dengan teks agar tidak bertabrakan dan mudah dibaca).
- **Identitas (Pengganti Logo)**: karena tidak ada file logo khusus, ganti posisi logo di referensi dengan **teks nama website `KanalKarya`** yang tegas dan serasi dengan nuansa biru.
- **Headline Utama**: judul singkat dan menonjol (misalnya *"Jelajahi Karya Kreatif dalam Satu Tempat"* atau variasi serupa dengan aksen warna biru).
- **Deskripsi Website**: susun penjelasan singkat dan natural tentang fungsi **KanalKarya**, yaitu platform berbagi dan showcase karya multimedia (foto, video, audio, dan animasi)—mirip konsep berbagi visual seperti Instagram atau Pinterest, tempat pengguna dapat mengunggah hasil karya sendiri sekaligus melihat serta menikmati karya dari kreator lain dalam satu ruang galeri.
- **Tombol Utama (CTA)**: tombol **"Mulai Jelajahi"** yang mengarahkan pengguna ke halaman **Galeri**.
- **Kredit Pembuat (Bagian Bawah Halaman Home)**: tampilkan tulisan kecil dan rapi (`Created by`) berisi 3 nama berikut:
  - `Anugrah Ryan`
  - `Egi Prayogi`
  - `Teuku Malam Putra`

#### 3. Penyesuaian Routing & Navigasi
- Atur **Home** menjadi halaman utama di route **`/`** (dapat diakses publik tanpa login).
- Pindahkan halaman **Galeri** ke route **`/gallery`** dan **tetap wajib login** (saat pengunjung yang belum login menekan tombol *"Mulai Jelajahi"* atau membuka `/gallery`, arahkan ke halaman `/login`, dan setelah login berhasil langsung masuk ke `/gallery`).
- Sesuaikan seluruh tautan internal dan navigasi di Navbar:
  - Klik nama **`KanalKarya`** mengarah ke `/` (Home).
  - Menu **Galeri** mengarah ke `/gallery`.
  - Pastikan setelah login pengguna diarahkan ke `/gallery` (atau halaman tujuan sebelumnya bila ada).
  - Pertahankan aturan **mode terang saja (dominan biru)** tanpa mode gelap.

#### 4. Kualitas Desain & Responsivitas
- Ikuti panduan di `.agents/skills/antislop/SKILL.md` (teks natural tanpa karakter *em dash*, kontras warna teks di atas latar biru lembut memenuhi standar keterbacaan, ukuran tombol nyaman disentuh, dan bebas dekorasi berlebihan).
- Pastikan tampilan halaman Home nyaman dilihat di layar desktop maupun ponsel tanpa *overflow* horizontal atau teks menumpuk dengan gambar.

---

### Batasan (Out of Scope)

Pada issue ini **tidak perlu** mengerjakan hal berikut:
- Tidak mengubah backend, endpoint API, atau skema database.
- Tidak mengembalikan fitur mode gelap.
- Tidak membuat logo gambar/SVG baru (cukup teks `KanalKarya`).
- Belum mengunggah issue ini ke GitHub.

---

### Kriteria Selesai (Acceptance Criteria)

- [ ] Nama website di `index.html`, Navbar, Footer, dan teks terkait sudah diganti menjadi **`KanalKarya`**.
- [ ] Halaman Home tersedia di `/` (publik) dengan komposisi mengacu pada `referensi_tampilan_home.png` dan menggunakan `gambar_home.png`.
- [ ] Posisi logo diganti teks `KanalKarya`, terdapat judul utama, deskripsi platform berbagi karya multimedia, dan tombol **Mulai Jelajahi** menuju `/gallery`.
- [ ] Bagian bawah halaman Home menampilkan keterangan kecil `Created by` dengan 3 nama: `Anugrah Ryan`, `Egi Prayogi`, dan `Teuku Malam Putra`.
- [ ] Halaman `/gallery` tetap terproteksi (hanya bisa diakses setelah login), dan seluruh tautan internal (Navbar, login redirect, detail post) mengarah ke route yang benar.
- [ ] Tampilan responsif di desktop maupun mobile, kontras teks baik, dan build produksi (`npm run build`) berjalan tanpa error.
