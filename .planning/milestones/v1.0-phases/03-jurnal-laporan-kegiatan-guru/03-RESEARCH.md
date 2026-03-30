# Research: Jurnal Laporan Kegiatan Guru (Phase 3)

## 1. Requirements yang Ditangani
- **KBM-02**: Guru reguler dapat membuat laporan kegiatan (jurnal KBM) per pertemuan.
- **KBM-03**: Guru inval dapat membuat laporan kegiatan (absen dan materi) saat menggantikan guru reguler.
- **KBM-04**: Sistem dapat membedakan log laporan yang dibuat oleh guru reguler vs guru inval pada kelas yang sama.

## 2. Analisis Infrastruktur yang Ada
- `GuruInval` model sudah ada: menyimpan `schedule_id`, `guru_id` (pengganti), `date`, dan `reason`.
- `Attendance` model (Phase 2) sudah menyimpan `guru_id` — artinya guru inval sudah bisa mengisi absen mewakili guru utama.
- Belum ada model `TeachingJournal` / `JurnalKBM` yang merekam materi yang disampaikan.

## 3. Desain Model Baru: `TeachingJournal`
**Skema `teaching_journals`:**
- `id`
- `schedule_id` (FK → `schedules`) — referensi jadwal yang diampu
- `guru_id` (FK → `gurus`) — guru yang benar-benar mengisi jurnal (bisa guru utama / inval)
- `date` (date) — tanggal pelaksanaan
- `topic` (string) — pokok bahasan / topik materi
- `description` (text, nullable) — deskripsi kegiatan / ringkasan penyampaian
- `is_inval` (boolean, default: false) — penanda apakah yang mengajar adalah guru inval
- timestamps
- Unique constraint: `['schedule_id', 'date']` — satu jurnal per jadwal per hari

## 4. Alur Interaksi (User Flow)
1. **Guru Login** → masuk ke halaman **Jadwal Harian** (sudah ada dari Phase 2).
2. Setelah mengisi absensi, guru bisa mengakses tombol **"Isi Jurnal KBM"** pada kartu jadwal.
3. Form jurnal menampilkan info jadwal + tanggal, lalu field untuk `topic` dan `description`.
4. Jika guru yang mengisi bukan `guru_id` pada schedule (artinya dia adalah guru inval), otomatis set `is_inval = true` dan `guru_id` ke ID guru yang sedang login.
5. Dari sisi admin/viewer, daftar jurnal per rombel bisa difilter dan ditampilkan, dengan identitas author berbeda (tag "Inval" atau "Reguler").

## 5. Controller & Rute
- `Guru\TeachingJournalController`:
  - `show(Schedule, Request)`: Menampilkan form jurnal (dengan data jurnal sebelumnya jika sudah ada).
  - `store(Schedule, Request)`: Menyimpan / memperbarui jurnal via `updateOrCreate`.
- `Admin\TeachingJournalController` (readonly):
  - `index(Request)`: List semua jurnal berdasarkan filter (rombel, guru, tanggal). Hanya bisa diakses oleh Super Admin / Staf Akademik.
- Rute Guru: `/guru/jadwal/{schedule}/journal` (GET + POST)
- Rute Admin: `/admin/academic/jurnal` (GET)

## 6. Halaman Frontend
- `guru/journal/form.tsx` — Form isian jurnal per pertemuan
- `admin/academic/jurnal/index.tsx` — Index jurnal KBM seluruh sekolah (read-only)
- Update `guru/jadwal/index.tsx` — Tambahkan link "Isi Jurnal KBM" di setiap kartu jadwal
