# 🎣 AnglerHub Malang 

[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-black?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Go](https://img.shields.io/badge/Go-1.26.4-00ADD8?style=for-the-badge&logo=go&logoColor=white)](https://go.dev/)
[![Fiber](https://img.shields.io/badge/Fiber-v2-00ADFF?style=for-the-badge&logo=gofiber&logoColor=white)](https://gofiber.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15%2B-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

> Platform informasi memancing terintegrasi, direktori spot memancing, ensiklopedia ikan, serta ekosistem komunitas pemancing terlengkap di area Malang Raya dan sekitarnya.

---

## 🧭 Ikhtisar Proyek

**AnglerHub Malang** adalah fishing knowledge base, community platform, spot directory, dan event calendar yang dirancang menggunakan arsitektur modern untuk menghubungkan pemancing, pemilik spot pemancingan, penyelenggara turnamen, dan toko alat pancing dalam satu ekosistem digital.

### 🌟 Fitur Utama
- **Ensiklopedi Ikan & Umpan**: Informasi lengkap jenis ikan, habitat, preferensi umpan, hingga tingkat kesulitan pancing.
- **Direktori Spot Memancing**: Peta interaktif koordinat spot, harga tiket, jam operasional, jenis ikan yang ada, serta rating/ulasan dari pemancing.
- **Sistem Kontribusi Komunitas**: Pemancing dapat mengusulkan spot baru, mengoreksi koordinat, atau memperbarui harga tiket dengan sistem moderasi admin.
- **Dashboard Admin & Moderasi**: Kelola data ikan, umpan, spot, ulasan, komentar, status kontributor, serta log audit aktivitas sistem.
- **Turnamen & Event**: Informasi jadwal kompetisi mancing lokal, hadiah, regulasi, dan peta lokasi.

---

## 🛠️ Tech Stack & Arsitektur

Platform ini dibangun menggunakan arsitektur monorepo terpisah antara frontend dan backend:

### Frontend
- **Framework**: `Next.js 16` (App Router) & `TypeScript`
- **Styling**: `TailwindCSS v4` & `Shadcn/UI`
- **State Management**: `Zustand`
- **Peta Interaktif**: `Leaflet` & `React-Leaflet`
- **Package Manager**: `pnpm`

### Backend
- **Bahasa**: `Go (Golang) 1.26.4`
- **Framework HTTP**: `Go Fiber v2`
- **Database**: `PostgreSQL` (menggunakan driver `pgx/v5` & koneksi pooling)
- **Autentikasi**: JWT (JSON Web Tokens)
- **Logger**: `zerolog`

---

## 📂 Struktur Repositori

```text
anglerhub-malang/
├── backend/                  # REST API Go Backend
│   ├── cmd/api/              # Entry point server (main.go)
│   ├── internal/             # Domain logik, handler, repository, & routing
│   │   ├── config/           # Konfigurasi aplikasi & database loader
│   │   ├── core/             # Struct entitas/model utama (DDD)
│   │   ├── database/         # Inisialisasi Postgres & driver pgx
│   │   ├── middleware/       # JWT Auth & middleware pembatas akses
│   │   └── modules/          # Modul bisnis (auth, spot, fish, bait, dll.)
│   ├── uploads/              # Media / asset lokal yang diunggah
│   ├── go.mod                # Dependensi Go
│   └── migrate.sh            # Skrip migrasi database
│
├── frontend/                 # Next.js App
│   ├── app/                  # Route Pages (Next.js App Router)
│   │   ├── admin/            # Dashboard manajemen & moderasi data
│   │   ├── fishes/           # Halaman ensiklopedia ikan
│   │   ├── spots/            # Halaman direktori spot memancing
│   │   ├── baits/            # Halaman panduan umpan
│   │   └── profile/          # Profil pengguna & history kontribusi
│   ├── components/           # UI Reusable components (Shadcn/UI)
│   ├── lib/                  # Utilitas & Axios API fetcher
│   └── package.json          # Dependensi Node.js & Next.js
│
├── build.sh                  # Skrip build backend & frontend
└── start.sh                  # Skrip runner backend & frontend secara paralel
```

---

## 🚀 Cara Menjalankan Project

### Prerequisites
Sebelum memulai, pastikan perangkat Anda sudah terinstal:
- **Go 1.26+**
- **Node.js 20+** & **pnpm**
- **PostgreSQL**

### 1. Kloning Repositori
```bash
git clone https://github.com/username/anglerhub-malang.git
cd anglerhub-malang
```

### 2. Setup Environment Variables
Buat file konfigurasi `.env` pada folder backend dan frontend.

#### Backend (`backend/.env`):
```env
APP_ENV=development
PORT=8080
DB_URL=postgres://username:password@localhost:5432/anglerhub?sslmode=disable
JWT_SECRET=supersecretkeyanda
```

#### Frontend (`frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
```

### 3. Build Aplikasi
Gunakan skrip `build.sh` untuk melakukan kompilasi backend binary dan build project Next.js:
```bash
chmod +x build.sh start.sh
./build.sh
```

### 4. Jalankan Aplikasi
Jalankan backend API server dan Next.js production server secara bersamaan menggunakan skrip `start.sh`:
```bash
./start.sh
```
Aplikasi akan tersedia di:
- **Frontend / UI**: `http://localhost:3000`
- **Backend API**: `http://localhost:8080/api/v1`

---

## 🗺️ Roadmap Pengembangan (Phases)
- [x] **Phase 1: Knowledge Base** (Direktori Spot, Umpan, Ikan, & Toko Pancing)
- [x] **Phase 2: Community & Moderation** (Ulasan, Komentar, & Pengusulan Data Komunitas)
- [ ] **Phase 3: Event Ecosystem** (Kalender Kompetisi, Tiket, & Papan Peringkat Turnamen)
- [ ] **Phase 4: Marketplace** (Katalog Alat Pancing & Integrasi Payment Gateway)
- [ ] **Phase 5: Spot Management SaaS** (Dashboard khusus pemilik spot pemancingan)

---

## 🤝 Kontribusi
Kontribusi dari pemancing maupun developer sangat kami apresiasi! Silakan baca panduan kontribusi di repositori ini, lakukan *fork*, dan buat *pull request* untuk fitur-fitur baru atau perbaikan data spot di area Malang.

---

*Mancing, Sentek! 🎣*
