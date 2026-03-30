# Research: Sistem Penilaian & Rapor (Phase 4)

## 1. Requirements yang Ditangani
- **RAP-01**: Guru dapat menginput nilai harian dan ujian (UTS/UAS) untuk siswa di kelasnya.
- **RAP-02**: Sistem dapat merekapitulasi nilai menjadi sebuah format Rapor per semester.
- **RAP-03**: Staf Akademik / Wali Kelas dapat mencetak Rapor atau mengunci Rapor akhir semester.
- **PRT-02**: Siswa dapat melihat rekap absensi dan nilai rapor miliknya.

## 2. Analisis Infrastruktur yang Ada
- `Siswa` terhubung ke `Rombel` melalui `rombel_siswa`.
- `Rombel` memiliki `guru_id` (Wali Kelas).
- `Schedule` menghubungkan `Rombel`, `Subject`, dan `Guru`.
- `Attendance` sudah menyimpan riwayat kehadiran.

## 3. Desain Database Baru

### Model `Grade`
Menyimpan nilai individual per mata pelajaran untuk setiap siswa.
- `id`
- `siswa_id` (FK → `siswas`)
- `subject_id` (FK → `subjects`)
- `rombel_id` (FK → `rombels`)
- `guru_id` (FK → `gurus`) - Guru yang menginput
- `type` (string: 'harian', 'uts', 'uas')
- `score` (integer/decimal)
- `semester` (integer: 1, 2)
- `tahun_ajaran_id` (FK → `tahun_ajarans`)
- `notes` (string, nullable)

### Model `ReportCard`
Menyimpan status final rapor siswa per semester.
- `id`
- `siswa_id` (FK → `siswas`)
- `rombel_id` (FK → `rombels`)
- `tahun_ajaran_id` (FK → `tahun_ajarans`)
- `semester` (integer: 1, 2)
- `is_locked` (boolean, default: false)
- `catatan_wali_kelas` (text, nullable)
- `status` (string: 'draft', 'published')

## 4. Alur Interaksi (User Flow)

### Guru (RAP-01)
1. Guru login → Masuk ke menu "Input Nilai".
2. Memilih Rombel & Mata Pelajaran yang diampu (berdasarkan `Schedule`).
3. Memilih jenis penilaian (Harian / UTS / UAS).
4. Menampilkan daftar siswa di Rombel tersebut untuk pengisian nilai massal.
5. Simpan (UpdateOrCreate).

### Wali Kelas / Staf Akademik (RAP-02, RAP-03)
1. Mengakses menu "Manajemen Rapor".
2. Melihat daftar siswa di Rombel binaannya.
3. Klik "Generate Rapor" → Sistem menghitung rata-rata nilai dan merekap absensi.
4. Memberikan catatan wali kelas.
5. Klik "Publish/Lock" untuk membagikan ke portal siswa.
6. Print Rapor (View-base).

### Siswa / Orang Tua (PRT-02)
1. Dashboard Siswa → Menu "Hasil Belajar".
2. Menampilkan tabel nilai per mata pelajaran dan rekap absensi.
3. Menampilkan link cetak/view rapor jika sudah di-publish.

## 5. Controller & Rute
- `Guru\GradeController`: input massal nilai.
- `Admin\Academic\ReportCardController`: manajemen rapor oleh wali kelas/admin.
- `Siswa\ReportCardController`: view rapor di portal siswa.

## 6. Frontend Pages
- `guru/grades/index.tsx`: Pilih rombel/subject.
- `guru/grades/form.tsx`: Input nilai massal.
- `admin/academic/report-cards/index.tsx`: List siswa per rombel untuk rapor.
- `admin/academic/report-cards/show.tsx`: Detail rapor per siswa.
- `siswa/report-cards/index.tsx`: Portal rapor siswa.
