# SekolahV2 Management System

## What This Is

Sistem manajemen sekolah komprehensif berbasis web yang mengelola siklus hidup siswa secara terpadu. Sistem ini menaungi proses dari mulai Penerimaan Peserta Didik Baru (PPDB), manajemen data akademik utama, jadwal, hingga Kegiatan Belajar Mengajar (KBM) harian yang mencakup absensi, rapor, dan laporan kegiatan guru.

**Shipped v1.0 MVP** with 5 modules: Portal Siswa/Orang Tua, Absensi KBM, Jurnal Guru, Penilaian & Rapor, Seleksi Opsional PPDB.

## Core Value

Alur data yang mulus antara penerimaan siswa baru dan operasional akademik harian untuk mengurangi beban administratif dan mempermudah pemantauan KBM bagi seluruh pemangku kepentingan (Sekolah, Guru, Siswa, Orang Tua).

## Requirements

### Validated

<!-- Shipped and confirmed valuable -->

- ✓ Pendaftaran dan Verifikasi PPDB — existing
- ✓ Manajemen entitas Akademik utama (Tahun Ajaran, Mata Pelajaran, Rombel) — existing
- ✓ Manajemen profil Guru, Siswa, dan penempatan Rombel — existing
- ✓ Pengelolaan Jadwal Pelajaran (Schedule) — existing
- ✓ Sistem Multi-Role (Super Admin, PPDB, Akademik, Guru, Siswa, Orang Tua) berbasis Spatie Permission — v1.0
- ✓ Portal khusus Dashboard untuk Siswa dan Orang Tua (jadwal, rombel) — v1.0 PRT-01, PRT-03
- ✓ Fitur Absensi Harian Siswa dalam lingkup KBM — v1.0 KBM-01
- ✓ Laporan Kegiatan Guru (reguler & inval) — v1.0 KBM-02, KBM-03, KBM-04
- ✓ Modul Penilaian Rapor Siswa terpadu (harian, UTS, UAS) — v1.0 RAP-01, RAP-02, RAP-03
- ✓ Portal Siswa melihat rekap absensi dan nilai rapor — v1.0 PRT-02
- ✓ Integrasi proses seleksi nilai/ujian opsional untuk PPDB — v1.0 PPDB-01, PPDB-02, PPDB-03

### Active

<!-- Next milestone scope. Updated after v1.0 completion. -->

*(No active requirements — define via `/gsd:new-milestone`)*

### Out of Scope

<!-- Explicit boundaries. Includes reasoning to prevent re-adding. -->

- Modul e-learning materi & tugas lengkap — difokuskan ke laporan penyampaian materi (Laporan Kegiatan Guru), absensi, dan rapor terlebih dahulu agar simpel
- Fitur Pembayaran / Modul Keuangan (SPP, Uang Gedung) — di luar modul Akademik dan PPDB dasar

## Context

Sistem ini bersifat *brownfield*. Memiliki basis Laravel 12 dengan arsitektur Inertia.js (React 19) dan Tailwind CSS v4.
Pendekatan implementasi harus mengikuti *conventions* yang sudah terpetakan di `.planning/codebase/CONVENTIONS.md`.

**Shipped v1.0 stats:** 383 files, ~17,274 LOC (2,943 PHP + 14,331 TSX), 56 PHP classes, 101 React components, 28 migrations.

**Known technical debt:**
- 2 PPDB tests failing (stale role name `Siswa/Wali` vs new `Siswa`/`Orang Tua`)
- No feature tests for phases 2-5 (attendance, journals, grades, report cards, PPDB selection)

## Constraints

- **Tipe Arsitektur**: Inertia.js SPA — Hindari membuat API terpisah untuk frontend jika memungkinkan (gunakan *props* via Inertia).
- **Tooling**: Harus menggunakan `laravel-wayfinder` untuk penamaan route pada TypeScript.
- **Testing**: Harus menyertakan tes Feature via Pest sesuai standar.

## Key Decisions

<!-- Decisions that constrain future work. -->

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Fitur Seleksi Nilai PPDB dibuat *opsional* | Agar dapat menyesuaikan dengan kebijakan sekolah yang memakai nilai tes maupun tidak | ✓ Shipped — toggle per Tahun Ajaran |
| Laporan KBM distandarisasi untuk Guru Inval | Memastikan pergantian guru tidak memutus rantai pendokumentasian KBM harian | ✓ Shipped — auto is_inval detection |
| Role Siswa/Wali dipecah jadi Siswa dan Orang Tua | Akses terpisah untuk masing-masing stakeholder | ✓ Shipped — separate dashboards & middleware |
| Rapor di-lock oleh admin sebelum final | Mencegah perubahan nilai setelah rapor resmi | ✓ Shipped — is_locked flag on report cards |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-30 after v1.0 milestone*
