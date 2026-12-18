### Judul Issue

`[Auth & Database] Implementasi Login, Register (JWT), Response Global, Validasi Joi, dan Format ID Berprefix`

---

### Konteks

Skema awal database (`users` dan `posts`) serta struktur modular backend (*Package-by-Feature + Layered Architecture*) sudah tersedia. Tahap berikutnya adalah menambahkan fondasi autentikasi pengguna (**login** dan **register**) menggunakan **JWT**, standardisasi format **response API global**, validasi input dengan **Joi**, serta penyesuaian format ID berprefix pada tabel `users` dan `posts`.

---

### Tujuan

Menyediakan endpoint `POST /api/v1/auth/login` dan `POST /api/v1/auth/register` yang rapi, aman, tervalidasi, dan mengikuti pola arsitektur backend yang sudah ada, sekaligus menyesuaikan skema ID pada database beserta satu data contoh pengguna.

---

### Ruang Lingkup Pekerjaan (Scope of Work)

#### 1. Helper Response API Global (`backend/src/utils/response.js`)
Buat satu utilitas response global agar seluruh endpoint mengembalikan struktur JSON yang seragam, dengan **2 fungsi utama**:
- **Success response** — default `statuscode: 200`, `success: true`, menerima `message` dan `data` (opsional / kosong jika tidak ada data).
- **Error response** — default `statuscode: 400`, `success: false`, menerima `message` dan `data` (opsional / kosong jika tidak ada data).

Struktur response yang dihasilkan:
- `{ statuscode, success, message, data }`
- Sesuaikan *global error handler* agar error tak terduga juga tetap mengikuti format response yang konsisten.

#### 2. Penyesuaian Skema ID Database & Data Contoh (Seed)
- Ubah tipe `id` pada tabel `users` menjadi teks pendek (`varchar`) dengan format awalan **`user-(id)`**, di mana angka `(id)` berasal dari urutan *auto-increment* (contoh: `user-1`, `user-2`, dst.).
- Ubah tipe `id` pada tabel `posts` menjadi teks pendek (`varchar`) dengan format awalan **`post-(id)`**, di mana angka `(id)` berasal dari urutan *auto-increment* (contoh: `post-1`, `post-2`, dst.).
- Sesuaikan juga tipe foreign key `user_id` pada tabel `posts` agar cocok dengan `users.id` yang baru, lalu perbarui migrasi dan generate ulang Prisma Client.
  - *Catatan:* karena format string berprefix tidak otomatis disediakan oleh auto-increment bawaan Prisma, gunakan mekanisme sequence database atau helper penomoran berurutan yang aman di layer repository agar ID tidak bentrok.
- Buat satu **data contoh (seed)** pengguna pada script seed backend (aman dijalankan berulang tanpa duplikasi):
  - **Email**: `admin123@gmail.com` *(disarankan menambahkan `.com` agar lolos validasi format email; jika tetap ingin memakai `admin123@gmail`, aturan validasi email Joi harus disesuaikan)*
  - **Password**: `admin123` (wajib disimpan dalam bentuk hash menggunakan `bcrypt`, bukan teks biasa).

#### 3. Struktur Modul Autentikasi (`backend/src/modules/auth/`)
Implementasikan fitur autentikasi mengikuti pola *Package-by-Feature + Layered Architecture* (mirip MVC) yang sudah diterapkan pada modul `health`:
- **`routes/`** — mendefinisikan route `POST /login` dan `POST /register`.
- **`validator/`** — middleware validasi input menggunakan **Joi**.
- **`controller/`** — menangani request/response dan memanggil service, menggunakan helper `utils/response.js`.
- **`service/`** — logika bisnis (hash & verifikasi password dengan `bcrypt`, pembuatan token JWT dengan `jsonwebtoken`).
- **`repositories/`** — query data `users` melalui Prisma ORM.
- Daftarkan router modul `auth` ke router global (`backend/src/routes/index.js`) dengan prefix `/v1/auth` sehingga endpoint lengkap menjadi `/api/v1/auth/login` dan `/api/v1/auth/register` (tanpa mengubah `/api/health` yang sudah ada).

#### 4. Validasi Input dengan Joi (`validator/`)
Pasang pustaka `joi` dan buat validasi yang seimbang (mengikuti aturan skema database, tidak terlalu ketat):
- **Login**:
  - `email`: wajib diisi, format email valid (mengandung `@`).
  - `password`: wajib diisi.
- **Register**:
  - `username`: wajib diisi, teks dengan batas panjang sesuai skema database (misalnya minimal 3 karakter).
  - `email`: wajib diisi, format email valid (mengandung `@`), batas panjang sesuai skema database.
  - `password`: wajib diisi, minimal **8 karakter**, harus mengandung kombinasi **huruf dan angka**.
- Jika validasi gagal, kembalikan response error global (`statuscode: 400`, `success: false`, pesan yang mudah dipahami, dan `data` kosong).

#### 5. Endpoint Login (`POST /api/v1/auth/login`)
- **Request Body**: `{ email, password }`
- **Alur**:
  1. Validasi body dengan Joi.
  2. Cari user berdasarkan `email`.
  3. Verifikasi `password` menggunakan `bcrypt`.
  4. Jika cocok, buat token **JWT** menggunakan `JWT_SECRET` dan `JWT_EXPIRES_IN` dari `.env`.
  5. Kembalikan token JWT tersebut di dalam field `data` pada response.
- **Response Berhasil**:
  ```json
  {
    "statuscode": 200,
    "success": true,
    "message": "Login berhasil",
    "data": {
      "token": "<jwt_token>"
    }
  }
  ```
- **Response Gagal** (email tidak ditemukan atau password salah):
  ```json
  {
    "statuscode": 400,
    "success": false,
    "message": "Login gagal, email atau password salah",
    "data": null
  }
  ```

#### 6. Endpoint Register (`POST /api/v1/auth/register`)
- **Request Body**: `{ username, email, password }`
- **Alur**:
  1. Validasi body dengan Joi.
  2. Pastikan `username` dan `email` belum terdaftar di database.
  3. Hash `password` menggunakan `bcrypt`.
  4. Simpan user baru dengan format ID `user-(id)`.
- **Response Berhasil**:
  ```json
  {
    "statuscode": 200,
    "success": true,
    "message": "Register berhasil",
    "data": {
      "email": "contoh@email.com"
    }
  }
  ```
- **Response Gagal** (validasi gagal atau data duplikat/error registrasi):
  ```json
  {
    "statuscode": 400,
    "success": false,
    "message": "register gagal",
    "data": null
  }
  ```

#### 7. Pendukung Keamanan Dasar
- Pasang dependensi yang diperlukan di backend: `joi`, `bcrypt`, dan `jsonwebtoken`.
- Pastikan variabel `JWT_SECRET` dan `JWT_EXPIRES_IN` terbaca dari `src/config/env.js`.
- Siapkan kerangka dasar *auth middleware* (di `backend/src/middlewares/`) untuk memverifikasi JWT dari header `Authorization: Bearer <token>` pada endpoint yang nanti memerlukan login (tidak perlu dipasang di `health`, `login`, atau `register`).

---

### Batasan (Out of Scope)

Pada issue ini **tidak perlu** mengerjakan hal berikut:
- Belum membuat halaman UI login/register di frontend.
- Belum membuat fitur logout, *refresh token*, lupa password, atau verifikasi email.
- Belum membuat sistem role/hak akses admin yang kompleks.
- Belum membuat CRUD postingan atau fitur upload media.

---

### Kriteria Selesai (Acceptance Criteria)

- [ ] `backend/src/utils/response.js` menyediakan helper sukses (default `200`) dan error (default `400`) dengan format `{ statuscode, success, message, data }`.
- [ ] ID pada tabel `users` dan `posts` menggunakan format string berprefix `user-(id)` dan `post-(id)` berbasis auto-increment, dan relasi `posts.user_id` tetap terhubung ke `users.id`.
- [ ] Tersedia script seed yang membuat 1 akun contoh (`admin123@gmail.com` / `admin123` dalam bentuk hash `bcrypt`).
- [ ] Modul `auth` mengikuti struktur layered (`routes`, `validator`, `controller`, `service`, `repositories`) dan terdaftar di `/api/v1/auth`.
- [ ] Validasi Joi berjalan untuk login dan register (tidak terlalu ketat, mengikuti aturan skema dan minimal password 8 karakter + huruf & angka).
- [ ] `POST /api/v1/auth/login` memverifikasi kredensial dengan `bcrypt`, menerbitkan JWT, dan mengembalikan token JWT di dalam `data` pada response sukses (serta `data: null` saat gagal).
- [ ] `POST /api/v1/auth/register` mencegah duplikasi akun, menyimpan password ter-hash, dan mengembalikan response sukses (hanya `email` di `data`) atau gagal sesuai format global.
- [ ] Endpoint `GET /api/health` tetap berjalan normal tanpa terganggu.
