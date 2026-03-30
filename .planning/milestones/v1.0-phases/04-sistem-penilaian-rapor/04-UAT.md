---
status: testing
phase: 04-sistem-penilaian-rapor
source: [04-01-PLAN.md, 04-02-PLAN.md]
started: 2026-03-26T15:20:00Z
updated: 2026-03-30T10:40:02Z
---

## Current Test
<!-- OVERWRITE each test - shows where we are -->

number: 2
name: Guru Kelas - Daftar Mata Pelajaran
expected: |
  Guru dapat melihat daftar Rombel dan Mata Pelajaran yang mereka ampu pada menu Nilai (/guru/grades).
awaiting: user response

## Tests

### 1. Cold Start Smoke Test
expected: Kill any running server/service. Clear ephemeral state (temp DBs, caches, lock files). Start the application from scratch. Server boots without errors, any seed/migration completes, and a primary query (health check, homepage load, or basic API call) returns live data.
result: pass

### 2. Guru Kelas - Daftar Mata Pelajaran
expected: Guru dapat melihat daftar Rombel dan Mata Pelajaran yang mereka ampu pada menu Nilai (/guru/grades).
result: testing
status: "Fix attempted: Fixed `unique()->values()` serialization and renamed `UserIcon` to `User`. Needs verification."
severity: blocker

### 3. Guru Kelas - Input Nilai Massal
expected: Guru dapat memilih jenis nilai (Harian/UTS/UAS) dan semester di form (/guru/grades/{rombel}/{subject}), lalu menginput nilai untuk seluruh siswa dalam satu rombel sekaligus dan menyimpannya.
result: [pending]

### 4. Wali Kelas - Manajemen Rapor
expected: Wali Kelas/Admin dapat melihat daftar rombel yang dikelolanya (/admin/academic/report-cards) dan status pengisian rapor para siswanya.
result: [pending]

### 5. Wali Kelas - Preview Rapor Siswa
expected: Wali Kelas dapat melihat kompilasi nilai (harian, UTS, UAS) tiap mata pelajaran siswa beserta rekap absensi otomatis di halaman detail rapor.
result: [pending]

### 6. Wali Kelas - Catatan & Publish
expected: Wali Kelas dapat menginput catatan perkembangan siswa dan mengubah status rapor menjadi "Published" agar terlihat oleh siswa/orang tua.
result: [pending]

### 7. Portal Siswa - Lihat Rapor
expected: Siswa dapat login dan melihat rekapitulasi nilai rapor mereka (/siswa/report-cards) yang sudah dipublikasikan oleh wali kelas.
result: [pending]

## Summary

total: 7
passed: 1
issues: 1
pending: 5
skipped: 0

## Gaps

- truth: "Guru dapat melihat daftar Rombel dan Mata Pelajaran yang mereka ampu pada menu Nilai (/guru/grades)."
  status: failed
  reason: "User reported: saya tidak bisa akses aplikasi blank white page"
  severity: blocker
  test: 2
  artifacts: []
  missing: []
