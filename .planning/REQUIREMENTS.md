# Requirements: SekolahV2 Management System

**Defined:** 2026-03-26
**Core Value:** Alur data yang mulus antara penerimaan siswa baru dan operasional akademik harian untuk mengurangi beban administratif dan mempermudah pemantauan KBM.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### KBM - Absensi & Laporan

- [ ] **KBM-01**: Guru dapat mengisi absensi harian siswa sesuai jadwal pelajaran.
- [ ] **KBM-02**: Guru reguler dapat membuat laporan kegiatan (jurnal KBM) per pertemuan.
- [ ] **KBM-03**: Guru inval dapat membuat laporan kegiatan (absen dan materi) saat menggantikan guru reguler.
- [ ] **KBM-04**: Sistem dapat membedakan log laporan yang dibuat oleh guru reguler vs guru inval pada kelas yang sama.

### KBM - Raport & Penilaian

- [ ] **RAP-01**: Guru dapat menginput nilai harian dan ujian (UTS/UAS) untuk siswa di kelasnya.
- [ ] **RAP-02**: Sistem dapat merekapitulasi nilai menjadi sebuah format Rapor per semester.
- [ ] **RAP-03**: Staf Akademik / Wali Kelas dapat mencetak Rapor atau mengunci Rapor akhir semester.

### Portal Siswa & Orang Tua

- [ ] **PRT-01**: Siswa dapat login dan memiliki dashboard untuk melihat Rombel dan Jadwal Pelajaran mereka.
- [ ] **PRT-02**: Siswa dapat melihat rekap absensi dan nilai rapor miliknya.
- [ ] **PRT-03**: Orang tua dapat login dan menautkan akun dengan siswa (anaknya) untuk melihat jadwal, absensi, dan nilai rapor.

### PPDB (Seleksi Opsional)

- [ ] **PPDB-01**: Panitia/Admin PPDB dapat mengaktifkan atau menonaktifkan tahapan "Seleksi Pendaftaran/Ujian" secara fleksibel.
- [ ] **PPDB-02**: Jika seleksi aktif, pendaftar harus dapat menginput nilai atau mengikuti alur ujian tambahan yang disediakan.
- [ ] **PPDB-03**: Panitia dapat menyortir dan meluluskan pendaftar berdasarkan rekap skor seleksi/ujian.

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### [Not Assigned]
- **NONE**: Tidak ada fitur v2 yang terdefinisi saat ini.

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Platform E-learning Lengkap (seperti Moodle/Google Classroom) | Fokus pada kebutuhan pencatatan log KBM dasar (absen, jurnal), bukan untuk manajemen unggah tugas atau ujian online berbasis CBT. |
| Fitur Pembayaran / Modul Keuangan (SPP, Uang Gedung) | Pembayaran masuk di luar modul Akademik dan PPDB dasar yang diminta saat ini; berisiko memperlebar *scope* terlalu jauh. |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| KBM-01 | Phase 2 | Complete |
| KBM-02 | Phase 3 | Complete |
| KBM-03 | Phase 3 | Complete |
| KBM-04 | Phase 3 | Complete |
| RAP-01 | Phase 4 | Pending |
| RAP-02 | Phase 4 | Pending |
| RAP-03 | Phase 4 | Pending |
| PRT-01 | Phase 1 | Complete |
| PRT-02 | Phase 4 | Pending |
| PRT-03 | Phase 1 | Complete |
| PPDB-01 | Phase 5 | Pending |
| PPDB-02 | Phase 5 | Pending |
| PPDB-03 | Phase 5 | Pending |

**Coverage:**
- v1 requirements: 13 total
- Mapped to phases: 13
- Unmapped: 0 ✓

---
*Requirements defined: 2026-03-26*
*Last updated: 2026-03-26 after initial definition*
