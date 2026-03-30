---
phase: 05-fitur-seleksi-opsional-ppdb
plan: 01
status: complete
---

## Summary of Changes
Implementasi infrastruktur data dan UI admin untuk jalur seleksi PPDB telah selesai.

### Database
- Menambahkan kolom `is_ppdb_selective` pada tabel `tahun_ajarans` (boolean, default false).
- Menambahkan kolom `average_score` pada tabel `ppdb_registrations` (decimal 5,2, nullable).

### Model & Validation
- Update `TahunAjaran` and `PpdbRegistration` models with new `$fillable` and `$casts`.
- Update `StoreTahunAjaranRequest` with validation for `is_ppdb_selective`.

### Admin UI
- Menambahkan checkbox "Jalur Seleksi PPDB" pada formulir pengelolaan Tahun Ajaran.
- Menambahkan kolom visual "Jalur Seleksi" pada tabel daftar Tahun Ajaran untuk membedakan mode SELEKTIF dan REGULER.

## Verification Results
- [x] Migrations ran successfully.
- [x] Model tinker tests passed (storing and retrieving `is_ppdb_selective`).
- [x] React UI updated correctly (validated via code inspection and structure).

## Next Steps
Lanjutkan ke **Plan 05-02: Candidate Score Portal** untuk mengimplementasikan portal bagi calon siswa menginput nilai mereka.
