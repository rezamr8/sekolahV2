# SekolahV2 Management System

## What This Is

Sistem manajemen sekolah komprehensif berbasis web yang mengelola siklus hidup siswa secara terpadu. Sistem ini menaungi proses dari mulai Penerimaan Peserta Didik Baru (PPDB), manajemen data akademik utama, jadwal, hingga Kegiatan Belajar Mengajar (KBM) harian yang mencakup absensi, rapor, dan laporan kegiatan guru.

## Core Value

Alur data yang mulus antara penerimaan siswa baru dan operasional akademik harian untuk mengurangi beban administratif dan mempermudah pemantauan KBM bagi seluruh pemangku kepentingan (Sekolah, Guru, Siswa, Orang Tua).

## Requirements

### Validated

<!-- Shipped and confirmed valuable based on existing codebase -->

- ✓ Pendaftaran dan Verifikasi PPDB — existing
- ✓ Manajemen entitas Akademik utama (Tahun Ajaran, Mata Pelajaran, Rombel) — existing
- ✓ Manajemen profil Guru, Siswa, dan penempatan Rombel — existing
- ✓ Pengelolaan Jadwal Pelajaran (Schedule) — existing
- ✓ Sistem Multi-Role (Super Admin, PPDB, Akademik, Guru) berbasis Spatie Permission — existing

### Active

<!-- Current scope. Building toward these. -->

- [ ] Integrasi proses seleksi nilai/ujian untuk PPDB (sebagai fitur opsional)
- [ ] Fitur Absensi Harian untuk Siswa dalam lingkup KBM
- [ ] Modul Penilaian Rapor Siswa terpadu
- [ ] Laporan Kegiatan Guru terkait materi yang disampaikan kepada murid (Fitur ini dirancang untuk kompatibel dengan Guru reguler maupun Guru Inval)
- [ ] Portal khusus / Dashboard untuk Siswa dan Orang Tua untuk mengakses jadwal, tugas, dan nilai rapor

### Out of Scope

<!-- Explicit boundaries. Includes reasoning to prevent re-adding. -->

- Modul e-learning materi & tugas lengkap — difokuskan ke laporan penyampaian materi (Laporan Kegiatan Guru), absensi, dan rapor terlebih dahulu agar simpel

## Context

Sistem ini bersifat *brownfield*. Memiliki basis Laravel 12 dengan arsitektur Inertia.js (React 19) dan Tailwind CSS v4.
Pendekatan implementasi harus mengikuti *conventions* yang sudah terpetakan di `.planning/codebase/CONVENTIONS.md`.

## Constraints

- **Tipe Arsitektur**: Inertia.js SPA — Hindari membuat API terpisah untuk frontend jika memungkinkan (gunakan *props* via Inertia).
- **Tooling**: Harus menggunakan `laravel-wayfinder` untuk penamaan route pada TypeScript.
- **Testing**: Harus menyertakan tes Feature via Pest sesuai standar.

## Key Decisions

<!-- Decisions that constrain future work. Add throughout project lifecycle. -->

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Fitur Seleksi Nilai PPDB dibuat *opsional* | Agar dapat menyesuaikan dengan kebijakan sekolah yang memakai nilai tes maupun tidak | — Pending |
| Laporan KBM distandarisasi untuk Guru Inval | Memastikan pergantian guru tidak memutus rantai pendokumentasian KBM harian | — Pending |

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
*Last updated: 2026-03-26 after initialization*
