# Research: Portal Siswa & Orang Tua Basis

## Architecture & Integration Strategy
Untuk mewujudkan **PRT-01** dan **PRT-03**, sistem memerlukan jalur akses masuk (*login*) khusus bagi Siswa (Spatie role: `Siswa`) dan Orang Tua (Spatie role: `Orang Tua`).

### 1. Struktur Relasi Orang Tua & Siswa
- **Siswa**: Saat ini sudah ada model `Siswa` yang memiliki `user_id`. Siswa bisa langsung login karena akunnya dibuat otomatis saat pendaftaran PPDB diterima (atau saat data siswa dibuat).
- **Orang Tua**: Saat ini belum ada model `OrangTua` atau relasi orang tua ke siswa di luar data statis pada `ppdb_registrations`.
- **Rekomendasi Skema**:
  - Buat tabel kustom `orang_tua_siswa` (pivot table) atau cukup menambahkan *parenting logic*. Namun, karena satu orang tua mungkin punya beberapa anak yang bersekolah di sini, maka idealnya:
  - Buat M:N relasi antara `users` (dengan Role `Orang Tua`) dengan `siswas` via tabel `orang_tua_siswa` (user_id, siswa_id).

### 2. Routing & Controller
- URL untuk portal:
  - `/siswa/dashboard` — Menampilkan data Rombel dan daftar `schedules` untuk rombel siswa tersebut.
  - `/orang-tua/dashboard` — Memilih anak (Siswa), lalu menampilkan data Rombel dan jadwalnya.
- Middleware: Gunakan `role:Siswa` dan `role:Orang Tua` secara spesifik, yang dipisahkan dari rute `admin/*`.

### 3. Frontend / Inertia.js
- Buat dashboard *read-only* yang bersih.
- Komponen Jadwal: `resources/js/components/ScheduleView.tsx` — untuk di-reuse antara portal admin, siswa, dan orang tua.

## Validation Architecture
- **State**: User dengan role `Siswa` terasosiasi dengan `siswas` yang berelasi ke `rombels` melalui tabel pivot `rombel_siswa`.
- **Input**: Login via email/NIS.
- **Output**: Jadwal pelajaran (meng-query `schedules` dimana `rombel_id` sesuai dengan kelas anak).

## Technical Gotchas
- **Orang Tua User Creation**: Saat pendaftaran PPDB diterima, sistem bisa sekalian men-generate akun untuk Orang Tua menggunakan `email_orang_tua` dari `ppdb_registrations`. Hal ini meminimalisir proses manual "Link Account".
- **Empty State**: Harus di-handle kasus jika Siswa belum ditempatkan di Rombel manapun (Tahun ajaran belum mulai). Dashboard harus secara *graceful* menginformasikan "Belum ditempatkan di kelas".
