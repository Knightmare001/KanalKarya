# Platform Showcase Karya Multimedia

Platform web showcase dan berbagi karya multimedia (gambar, video, dan audio) dengan tampilan galeri terstruktur.

## Struktur Proyek

```text
.
├── frontend/          # React + Vite + Tailwind CSS
├── backend/           # Node.js + Express.js + Prisma (PostgreSQL)
├── .gitignore
└── README.md
```

## Prasyarat Sistem

- **Node.js** (v18+ direkomendasikan) & **npm**
- **PostgreSQL** (lokal atau cloud, misalnya Supabase/Neon/Docker)

## Cara Menjalankan Secara Lokal

### 1. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
```

Sesuaikan variabel di `backend/.env` (terutama `DATABASE_URL` untuk PostgreSQL Anda), lalu generate Prisma Client dan jalankan server:

```bash
npx prisma generate
npm run dev
```

Backend akan berjalan di `http://localhost:5000` (default).
Cek status server & database melalui endpoint: `GET http://localhost:5000/api/health`.

### 2. Setup Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend akan berjalan di `http://localhost:5173` (default Vite).
