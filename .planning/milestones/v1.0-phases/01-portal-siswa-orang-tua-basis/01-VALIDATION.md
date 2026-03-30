# Validation Strategy: Phase 1

## Dimension 1: Feature Coverage (Did we build the right things?)
- Reviewing requirements: PRT-01, PRT-03
- **PRT-01**: Terdapat halaman `/siswa/dashboard` yang memuat class active (rombel) dan `schedule`.
- **PRT-03**: Terdapat halaman `/orang-tua/dashboard` yang bisa memilih jadwal anak.

## Dimension 2: Authorization & Security (Is it safe?)
- Routes untuk siswa dan orang tua menggunakan middleware auth dan role masing-masing (bukan via `/admin/`).
- Users tidak bisa melihat data absensi yang bukan miliknya.

## Dimension 7: Edge Control (Empty States & Missing Data)
- **Empty State**: Jika siswa belum memiliki kelas (Tahun Ajaran baru aktif, rombel belum terbentuk), UI menampilkan "Menunggu Penempatan Kelas" secara *graceful* (tanpa memunculkan pesan *error* "Trying to get property of non-object").

## Dimension 8: Verification Command (Quick Check)
Lakukan query berikut menggunakan Laravel Tinker:
`User::role('Siswa')->exists();`
`User::role('Orang Tua')->exists();`
Cek routing via terminal:
`php artisan route:list --path=siswa`
`php artisan route:list --path=orang-tua`
