# Validation Strategy: Phase 3 Jurnal Laporan Kegiatan Guru

## KBM-02: Jurnal Guru Reguler
- Guru reguler bisa mengisi form jurnal melalui rute `/guru/jadwal/{schedule}/journal`.
- Field `is_inval` otomatis `false` jika guru pengisi sama dengan `schedule.guru_id`.

## KBM-03: Jurnal Guru Inval
- Guru inval bisa mengisi form jurnal yang sama, dimana `guru_id` di-set ke ID guru inval.
- `is_inval` otomatis `true` karena `auth()->user()->guru->id !== $schedule->guru_id`.
- Guru inval harus sudah terdaftar di tabel `guru_invals` untuk tanggal bersangkutan.

## KBM-04: Diferensiasi Author
- Di halaman admin jurnal, kolom "Pengajar" harus menunjukkan nama guru + badge (Reguler / Inval).
- Filter berdasarkan `is_inval` tersedia di endpoint index.

## Edge Cases
- Guru inval yang belum terdaftar di `guru_invals` untuk hari itu — seharusnya tetap bisa mengisi jurnal (validasi bersifat fleksibel, cukup cek role Guru).
- Satu jadwal pada satu tanggal hanya memiliki satu jurnal (unique constraint mencegah duplikasi).

## Testing Checklist
- Feature test: Guru reguler POST journal → saved with `is_inval = false`.
- Feature test: Guru inval POST journal → saved with `is_inval = true`.
- Feature test: Admin GET jurnal index → returns all journals.
