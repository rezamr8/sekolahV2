# Validation Strategy: Phase 2 KBM Absensi

## KBM-01: Isian Kehadiran (Coverage)
- Rute `guru.jadwal.attendance.*` dilindungi oleh `role:Guru`. (Kita perlu mempertimbangkan jika Inval atau Admin bisa akses, tapi saat ini Guru cukup).
- Saat form absensi disubmit, status semua siswa harus tersimpan utuh dan tidak redundan (upsert/update or create).

## Edge Cases (Security)
- Guru tidak bisa mengabsen jadwal _(schedules)_ yang bukan merupakan tanggung jawab kelas mereka. Cek kepemilikan.
- Validasi Input enum terbatas: `hadir`, `izin`, `sakit`, `alpa`, `terlambat`.

## CLI Validation (Quick Checks)
Coba isi data dummy menggunakan Tinker atau Factory.
`Attendance::where('schedule_id', $sId)->where('date', $date)->count();` == jumlah siswa rombel.
