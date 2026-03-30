# Project Retrospective

## Milestone: v1.0 — SekolahV2 MVP

**Shipped:** 2026-03-30
**Phases:** 5 | **Plans:** 8

### What Was Built
- Portal Siswa & Orang Tua — Self-service dashboard with schedule viewing, parent-child linking
- Sistem Absensi KBM — Daily attendance recording per schedule with batch entry
- Jurnal Kegiatan Guru — Teaching journal with auto inval-detection, admin view
- Sistem Penilaian & Rapor — Full grading module (harian/UTS/UAS), report card generation, student portal view
- Seleksi Opsional PPDB — Configurable selection toggle, candidate score portal, admin ranking dashboard

### What Worked
- Sequential phase execution with clear dependencies kept integration smooth
- Inertia.js SPA architecture eliminated need for separate API layer
- Existing codebase conventions in `.planning/codebase/CONVENTIONS.md` provided strong patterns
- GSD planning workflow produced clear, actionable plans

### What Was Inefficient
- SUMMARY.md files not created for phases 1-4, causing GSD tracking to show 38% vs actual 100%
- Test suite not updated when roles were split (`Siswa/Wali` → `Siswa` + `Orang Tua`)
- No feature tests written during development — all testing deferred

### Patterns Established
- Roles: `Siswa` and `Orang Tua` as separate roles (not combined `Siswa/Wali`)
- Controller pattern: `App\Http\Controllers\{Role}\{Feature}Controller`
- Route grouping: `middleware(['role:{Role}'])` with `/role/feature` URL structure
- UI patterns: shadcn/ui components, Inertia useForm, Wayfinder route imports

### Key Lessons
- Create SUMMARY.md immediately after each plan execution
- Update tests in the same commit as role/structural changes
- Feature tests should be written alongside implementation, not deferred

### Technical Debt
- 2 PPDB tests failing (stale role names in test factories)
- No feature tests for attendance, journals, grades, report cards, PPDB selection
- REQUIREMENTS.md traceability table shows "Pending" for verified-shipped items (archive has stale state)

## Cross-Milestone Trends

| Metric | v1.0 |
|--------|------|
| Phases | 5 |
| Plans | 8 |
| LOC | ~17,274 |
| PHP files | 56 |
| TSX files | 101 |
| Migrations | 28 |
| Test coverage | Low (only pre-existing tests) |
| Timeline | 1 day |
