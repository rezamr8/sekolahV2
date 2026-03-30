# Milestones

## v1.0 SekolahV2 MVP (Shipped: 2026-03-30)

**Phases completed:** 5 phases, 8 plans
**Timeline:** 1 day (2026-03-26)
**Stats:** 383 files, ~17,274 LOC (2,943 PHP + 14,331 TSX)

**Key accomplishments:**

1. Portal Siswa & Orang Tua — Self-service dashboard with schedule viewing, parent-child linking via PPDB acceptance
2. Sistem Absensi KBM — Daily attendance recording per schedule with batch entry, unique constraints, guru authorization
3. Jurnal Kegiatan Guru — Teaching journal with auto inval-detection, admin read-only view with filters
4. Sistem Penilaian & Rapor — Full grading module (harian/UTS/UAS), report card generation, admin lock, student portal view
5. Seleksi Opsional PPDB — Configurable selection toggle, candidate score portal, admin ranking dashboard

**Technical Debt:**
- 2 PPDB tests failing (stale role name `Siswa/Wali` vs new `Siswa`/`Orang Tua`)
- No feature tests for phases 2-5 (attendance, journals, grades, report cards, PPDB selection)

---
