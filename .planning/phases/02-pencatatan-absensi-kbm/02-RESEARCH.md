# Research: Pencatatan Absensi KBM (Phase 2)

## 1. Persyaratan yang Diakselerasi
- **KBM-01**: Guru dapat mengisi absensi harian siswa sesuai jadwal pelajaran.

## 2. Analisis Struktur Database saat ini
Dalam arsitektur saat ini:
- `schedules`: Menyimpan data jadwal rutin per minggu (`rombel_id`, `subject_id`, `guru_id`, `day`, `start_time`, `end_time`).
- `rombels` -> berelasi `M:N` dengan `siswas` lewat `rombel_siswa`.
- Belum ada tabel `attendances` (absensi).

## 3. Desain Model dan Migrasi Baru
Untuk menangani absensi per pertemuan harian, kita perlu membuat entitas baru: **Attendance**.
**Skema `attendances`:**
- `id`
- `schedule_id` (berelasi ke tabel `schedules` untuk referensi jam/rombel/subject)
- `guru_id` (berelasi ke profil `gurus` yang mengisi absen - ini akan berguna di fase selanjutnya untuk `Guru Inval`)
- `siswa_id` (berelasi ke tabel `siswas`)
- `date` (tanggal pelaksanaan - `date`)
- `status` (enum: `hadir`, `izin`, `sakit`, `alpa`, `terlambat`)
- `notes` (catatan opsional)
- *Constraint*: Kombinasi `schedule_id`, `siswa_id`, dan `date` harus *unique*, sehingga seorang guru tidak bisa mengabsen satu siswa 2 kali pada mata pelajaran/jam yang sama di hari yang sama.

## 4. Alur Interaksi (User Flow)
1. **Guru Login** -> Mengakses menu **Jadwal Harian** (filter berdasarkan `day` hari ini).
2. Memilih salah satu Jadwal -> Klik tombol **"Isi Absensi" / "Lihat Absensi"**.
3. Sistem secara dinamis memuat seluruh `Siswa` pada Rombel tersebut.
4. Guru mengisi status tiap siswa dengan UI *radio button* massal (sistem otomatis set *Hadir* sebagai default), lalu klik *Simpan*.
5. (Opsional) Rekap otomatis akan muncul di Dashboard Siswa (diatasi bersamaan atau *follow up*).

## 5. Kebutuhan *Controller* dan Rute:
- Backend:
  - `Guru\JadwalHarianController`: Menampilkan list jadwal hari ini dan kalender navigasi.
  - `Guru\AttendanceController`: Mengelola logika `store`, `update`, dan _fetch_ daftar hadir tanggal tertentu.
- API Endpoint:
  - `POST /guru/jadwal/{schedule}/attendance` untuk menyimpan batch absen.
- Frontend (Inertia React):
  - `guru/jadwal/index.tsx`
  - `guru/jadwal/attendance/index.tsx` (Form Absensi)
