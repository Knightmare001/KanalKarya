### Judul Issue

`[Setup] Inisialisasi Struktur Proyek, Frontend, Backend, dan Koneksi Database`

---

### Konteks Proyek

Kita akan membangun **platform web showcase dan berbagi karya multimedia** (gambar, video, dan audio) dengan tampilan galeri terstruktur. Agar tim dapat mulai mengerjakan fitur secara paralel dengan rapi, dibutuhkan fondasi proyek (_boilerplate_) yang terstandarisasi untuk sisi frontend, backend, dan koneksi basis data.

---

### Tujuan

Menyiapkan kerangka kerja aplikasi _fullstack_ yang siap dijalankan secara lokal oleh seluruh anggota tim, lengkap dengan konfigurasi _environment_, struktur folder modular, serta konektivitas dasar antara frontend, backend, dan database.

---

### Ruang Lingkup Pekerjaan (Scope of Work)

#### 1. Struktur Repositori & Konfigurasi Umum

- Menyiapkan struktur proyek dalam satu repositori (misalnya memisahkan direktori `frontend/` dan `backend/`).
- Menambahkan file `.gitignore` yang sesuai (mengabaikan `node_modules/`, file `.env`, hasil _build_, dan folder penyimpanan file lokal seperti `uploads/`).
- Menyediakan `README.md` ringkas yang berisi prasyarat sistem dan langkah menjalankan proyek secara lokal.

#### 2. Setup Frontend (Client)

- Inisialisasi proyek menggunakan **React (Vite)**.
- Integrasi dan konfigurasi **Tailwind CSS** untuk styling antarmuka.
- Menyiapkan struktur folder dasar yang modular (misalnya pemisahan folder untuk `components`, `pages`, `services`/`api`, dan `assets`) agar pembagian tugas komponen antar anggota tim lebih mudah.
- Menyiapkan satu halaman awal (_landing/placeholder page_) sederhana untuk memverifikasi rendering UI dan koneksi ke API backend.

#### 3. Setup Backend (Server)

- Inisialisasi proyek Node.js dengan Express.js sebagai penyedia REST API.

- Menyiapkan struktur folder arsitektur berbasis fitur/modul (Package-by-Feature + Layered Architecture):

- Folder shared / lintas fitur: seperti config/ (atau lib/), middlewares/, exceptions/, utils/, serta routes/ global (sebagai agregator yang menggabungkan seluruh route tiap fitur) dan entry point server.js (atau app.js).

- Folder fitur/modul (modules/ atau services/): setiap domain fitur memiliki foldernya sendiri (contoh kerangka awal: health atau placeholder modul seperti auth, users, works), di mana di dalam tiap modul dipisahkan per lapisan tanggung jawab seperti routes/, validator/, controller/, service/, dan repositories/ (lapisan akses data ORM).

- Mengaktifkan middleware esensial: JSON body parser, CORS agar dapat diakses oleh frontend saat development, serta kerangka dasar global error handler (exceptions / error middleware).

- Membuat satu endpoint health-check (misalnya GET /api/health melalui router global) yang mengembalikan status server dan status koneksi PostgreSQL via ORM untuk memastikan backend berjalan normal.

- Menyiapkan folder penyimpanan file lokal sementara (misalnya uploads/) lengkap dengan konfigurasi akses file statis dasar, serta menjaga fleksibilitas agar nantinya mudah diarahkan ke cloud object storage (seperti Cloudinary / Supabase Storage) saat deployment.

#### 4. Setup Database Relasional & Environment

- Menentukan dan menghubungkan basis data PostgreSQL sesuai kesiapan lingkungan tim.

- Mengonfigurasi ORM prisma yang terhubung ke PostgreSQL, lengkap dengan client/instance ORM dan konfigurasi connection pool bawaannya agar dapat dipanggil dari lapisan backend.

- Menyiapkan file konfigurasi/skema awal ORM yang kosong/minimal sebagai fondasi migrasi pada issue berikutnya.

- Menyediakan file .env.example di sisi frontend dan backend untuk menampung variabel sensitif/konfigurasi (seperti port server, URL frontend, DATABASE_URL / kredensial PostgreSQL, dan placeholder secret key JWT / konfigurasi storage).

---

### Batasan (Out of Scope)

Pada issue ini **tidak perlu** mengimplementasikan fitur aplikasi, antara lain:

- Belum membuat skema tabel bisnis secara penuh atau CRUD karya.
- Belum mengimplementasikan sistem autentikasi (register/login/JWT/bcrypt).
- Belum membangun fitur upload file (`multer`), galeri karya, filter, maupun media player (`<video>`, `<audio>`, `wavesurfer.js`).

---

### Kriteria Selesai (Acceptance Criteria)

- [ ] Struktur direktori frontend dan backend rapi dan terdokumentasi di `README.md`.
- [ ] Frontend (React + Vite + Tailwind CSS) dapat dijalankan secara lokal tanpa error dan styling Tailwind berfungsi.
- [ ] Backend (Express.js) dapat dijalankan secara lokal, mengaktifkan CORS, dan endpoint _health-check_ merespons dengan status sukses.
- [ ] Koneksi ke database relasional berhasil diverifikasi saat server dijalankan.
- [ ] File `.env.example` tersedia dan file `.env` maupun folder `uploads/` tidak ikut ter-commit ke repositori.
