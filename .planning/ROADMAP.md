# Roadmap: SekolahV2 Management System

## Overview

Siklus pengembangan lanjutan dari integrasi akademik sekolah ini meliputi pembuatan portal pengguna khusus (Siswa dan Orang Tua), disusul dengan implementasi alat pemantauan harian kegiatan belajar mengajar (absensi dan jurnal guru reguler maupun inval), modul penilaian raport terpusat, dan diakhiri dengan pembaruan alur proses PPDB yang mendukung seleksi/ujian opsional.

## Phases

- [ ] **Phase 1: Portal Siswa & Orang Tua Basis** - Pembuatan dan manajemen dashboard akses mandiri bagi siswa dan orang tua.
- [ ] **Phase 2: Pencatatan Absensi KBM** - Sistem presensi harian siswa yang dikelola guru beserta rekap untuk pimpinan dan portal siswa.
- [ ] **Phase 3: Jurnal Laporan Kegiatan Guru** - Sistem pencatatan realisasi KBM yang mendukung pelaporan dari guru utama dan pengganti (inval).
- [ ] **Phase 4: Sistem Penilaian & Rapor** - Modul menyeluruh dari input nilai harian hingga pencetakan rapor akhir semester.
- [ ] **Phase 5: Fitur Seleksi Opsional PPDB** - Menjadikan tahapan seleksi (tes/ujian) PPDB modular dan opsional dengan konfigurasi dinamis.

## Phase Details

### Phase 1: Portal Siswa & Orang Tua Basis
**Goal**: Memberikan wadah informasi dan akses langsung ke data Rombel dan Jadwal untuk Siswa dan Orang Tua.
**Depends on**: Nothing
**Requirements**: PRT-01, PRT-03
**Success Criteria** (what must be TRUE):
  1. User siswa dapat login dan melihat rincian Rombel dan Jadwal Pelajaran mereka di dashboard.
  2. User orang tua dapat menautkan relasi dengan akun siswa anaknya.
  3. User orang tua dapat login dan mengakses informasi Jadwal yang relevan secara langsung.
**Plans**: TBD

Plans:
- [x] 01-01: Build Student and Parent Base Dashboard

### Phase 2: Pencatatan Absensi KBM
**Goal**: Mengintegrasikan rekap absen harian dalam setiap jadwal kelas, hingga tampil di portal siswa.
**Depends on**: Phase 1
**Requirements**: KBM-01
**Success Criteria** (what must be TRUE):
  1. Guru dapat menandai kehadiran (Hadir, Izin, Sakit, Alpa) siswa pada pertemuan kelas.
  2. Rekap absensi dapat dihitung persentasenya.
**Plans**: TBD

Plans:
- [x] 02-01: Implement Student Daily Attendance

### Phase 3: Jurnal Laporan Kegiatan Guru
**Goal**: Menghasilkan log penyampaian materi (Jurnal) tiap pertemuan secara runut tanpa terputus, walau guru berhalangan dan digantikan guru inval.
**Depends on**: Phase 2
**Requirements**: KBM-02, KBM-03, KBM-04
**Success Criteria** (what must be TRUE):
  1. Guru reguler dapat menginput jurnal materi seusai pertemuan.
  2. Guru inval dapat menginput jurnal materi dengan tag identitas khusus.
  3. Laporan daftar kegiatan guru dalam suatu kelas bisa ditelusuri dengan jelas beda author-nya.
**Plans**: TBD

Plans:
- [x] 03-01: Implement Teacher Activity/Journal Reporting

### Phase 4: Sistem Penilaian & Rapor
**Goal**: Memungkinkan input komponen nilai dan otomatisasi generator rapor semester, yang akhirnya bisa dilihat oleh siswa.
**Depends on**: Phase 3
**Requirements**: RAP-01, RAP-02, RAP-03, PRT-02
**Success Criteria** (what must be TRUE):
  1. Guru dapat menginput nilai harian dan ujian (UTS/UAS) per siswa per kelas.
  2. Validasi format raport dapat dicetak oleh sistem atau langsung dilihat.
  3. Siswa & Orang Tua dapat melihat raport dan rekap absen gabungan di portal.
**Plans**: TBD

Plans:
- [ ] 04-01: Implement Core Grading and Exams Module
- [ ] 04-02: Implement Report Card Generation and Portal Injection

### Phase 5: Fitur Seleksi Opsional PPDB
**Goal**: Menyempurnakan alur PPDB sehingga panitia punya kebebasan menyelenggarakan tes masuk bagi calon siswa.
**Depends on**: Nothing (Independent)
**Requirements**: PPDB-01, PPDB-02, PPDB-03
**Success Criteria** (what must be TRUE):
  1. Pengaturan admin PPDB memiliki toggle pengaktifan tahapan seleksi.
  2. Jika aktif, calon siswa diminta menginput rekap nilai/kartu ujian sebelum finalisasi.
  3. Panitia memiliki modul penyortiran peringkat hasil ujian di admin dashboard.
**Plans**: TBD

Plans:
- [ ] 05-01: PPDB Optional Selection Implementation

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Portal Konfigurasi Basis | 1/1 | Complete | 2026-03-26 |
| 2. KBM Absensi | 1/1 | Complete | 2026-03-26 |
| 3. KBM Laporan Guru | 1/1 | Complete | 2026-03-26 |
| 4. Sistem Penilaian & Rapor | 0/2 | Not started | - |
| 5. PPDB Opsional | 0/1 | Not started | - |
