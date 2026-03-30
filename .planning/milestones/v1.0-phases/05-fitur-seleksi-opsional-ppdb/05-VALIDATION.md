# Phase 5: Fitur Seleksi Opsional PPDB - Validation

**Created:** 2026-03-26
**Status:** In Progress

## Validation Strategy

Phase 5 menyempurnakan alur PPDB dengan mekanisme seleksi akademik opsional. Strategi validasi berfokus pada:
1. Integritas konfigurasi jalur seleksi per Tahun Ajaran.
2. Akses terbatas untuk input nilai (hanya untuk status 'Verified').
3. Kebenaran urutan pemeringkatan calon siswa berdasarkan nilai.

## Test Matrix

| Req ID | Behavior | Test Type | File | Command |
|--------|----------|-----------|------|---------|
| REQ-01 | Toggle `is_ppdb_selective` dapat diubah di Tahun Ajaran aktif | Feature | `tests/Feature/Admin/TahunAjaranSelectionTest.php` | `php artisan test --compact tests/Feature/Admin/TahunAjaranSelectionTest.php` |
| REQ-02 | Calon siswa status `verified` bisa mengisi `average_score` | Feature | `tests/Feature/Ppdb/PpdbSelectionTest.php` | `php artisan test --compact tests/Feature/Ppdb/PpdbSelectionTest.php` |
| REQ-02 | Calon siswa status `pending` TIDAK BISA mengisi `average_score` | Feature | `tests/Feature/Ppdb/PpdbSelectionTest.php` | `php artisan test --compact tests/Feature/Ppdb/PpdbSelectionTest.php` |
| REQ-03 | List ranking menampilkan data benar dan berurutan DESC | Feature | `tests/Feature/Admin/PpdbRankingTest.php` | `php artisan test --compact tests/Feature/Admin/PpdbRankingTest.php` |

## Wave 0: Baseline & Infrastructure Gaps

- [ ] Migration: `database/migrations/xxxx_add_is_ppdb_selective_to_tahun_ajarans_table.php`
- [ ] Migration: `database/migrations/xxxx_add_average_score_to_ppdb_registrations_table.php`
- [ ] Feature Test: `tests/Feature/Admin/TahunAjaranSelectionTest.php`
- [ ] Feature Test: `tests/Feature/Ppdb/PpdbSelectionTest.php`
- [ ] Feature Test: `tests/Feature/Admin/PpdbRankingTest.php`

## Verification Sampling Rate

- **Per task commit:** `php artisan test --compact {filtered_test_file}`
- **Per wave merge:** `vendor/bin/pest`
- **Phase gate:** Seluruh test suite `verified` sebelum transisi ke fase berikutnya.
