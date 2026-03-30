# Validation Strategy: Phase 4 Sistem Penilaian & Rapor

## RAP-01: Input Nilai Guru
- Guru dapat memilih Rombel & Mata Pelajaran.
- Guru menginput nilai massal (Harian / UTS / UAS).
- Data tersimpan valid ke tabel `grades`.
- Guru hanya bisa menginput nilai untuk Rombel & Mapel yang ada di jadwalnya.

## RAP-02: Rekapitulasi Nilai & Absensi
- Sistem dapat menampilkan ringkasan nilai per siswa (rata-rata harian, UTS, UAS).
- Sistem menampilkan jumlah absensi per kategori (Hadir, Izin, Sakit, Alpa).
- Semua data rekapitatif ini tampil di view detail rapor.

## RAP-03: Kunci & Cetak Rapor
- Wali kelas (teridentifikasi sebagai pengampu Rombel) dapat "Kunci" rapor.
- Rapor yang terkunci tidak bisa diubah nilainya oleh guru biasa (opsional).
- Wali kelas dapat mengisi "Catatan Wali Kelas".
- Tampilan cetak rapor (Inertia View / Blade) sudah sesuai format standar sekolah.

## PRT-02: View Portal Siswa
- Siswa dapat melihat rekapitulasi nilai per semester.
- Siswa dapat melihat rekap absensi per semester.
- Link cetak rapor hanya muncul jika status rapor adalah 'published' atau 'locked'.

## Edge Cases
- Siswa yang belum memiliki nilai sama sekali.
- Pindah Rombel di tengah semester (rekapitulasi harus konsisten ke Rombel saat ini).
- Nilai yang di-input > 100 atau < 0 (validasi di UI dan Backend).
- Guru Inval tidak boleh mengubah nilai (opsional, tapi idealnya dibatasi).

## Testing Checklist
- Feature test: Guru POST grades → saved to `grades`.
- Feature test: Wali Kelas POST lock report card → status updated to 'locked'.
- Feature test: Siswa GET report cards → only sees their own grades and status.
- Feature test: Rekapitulasi absensi → count returns correct numbers.
