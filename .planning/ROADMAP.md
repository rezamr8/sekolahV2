# Roadmap: SekolahV2 Management System

## Milestones

- ✅ **v1.0 SekolahV2 MVP** — Phases 1-5 (shipped 2026-03-30)
- 🔄 **v1.1 Profil & Data Siswa** — Phase 1 (planning)

## Phases

<details>
<summary>✅ v1.0 SekolahV2 MVP (Phases 1-5) — SHIPPED 2026-03-30</summary>

- [x] Phase 1: Portal Siswa & Orang Tua Basis (1/1 plans) — completed 2026-03-26
- [x] Phase 2: Pencatatan Absensi KBM (1/1 plans) — completed 2026-03-26
- [x] Phase 3: Jurnal Laporan Kegiatan Guru (1/1 plans) — completed 2026-03-26
- [x] Phase 4: Sistem Penilaian & Rapor (2/2 plans) — completed 2026-03-26
- [x] Phase 5: Fitur Seleksi Opsional PPDB (3/3 plans) — completed 2026-03-26

Full details: `.planning/milestones/v1.0-ROADMAP.md`

</details>

<details>
<summary>🔄 v1.1 Profil & Data Siswa — PLANNING</summary>

- [ ] Phase 1: Edit Profil Detail Siswa (0/2 plans) — planned 2026-03-30

Plans:
- [x] 01-01-PLAN.md — Backend: migration, model, controllers, PPDB data copy, tests
- [ ] 01-02-PLAN.md — Frontend: admin edit modal, siswa dashboard profile section

</details>

## Progress

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 1. Portal Siswa & Orang Tua | v1.0 | 1/1 | Complete | 2026-03-26 |
| 2. KBM Absensi | v1.0 | 2/2 | Complete   | 2026-03-31 |
| 3. KBM Laporan Guru | v1.0 | 1/1 | Complete | 2026-03-26 |
| 4. Penilaian & Rapor | v1.0 | 2/2 | Complete | 2026-03-26 |
| 5. PPDB Opsional | v1.0 | 3/3 | Complete | 2026-03-26 |
| 1. Edit Profil Siswa | v1.1 | 0/2 | Planning | - |
| 2. Kenaikan & Rolling Kelas | v1.1 | 0/0 | Planning | - |

<details>
<summary>🔄 v1.1 Fitur Tambahan & Lifecycle — PLANNING</summary>

### Phase 2: Kenaikan dan Rolling Kelas Berimbang dengan Override

**Goal:** Membangun fitur kenaikan kelas dengan komposisi gender yang seimbang dan kemampuan edit/draft/override.
**Requirements**: Algoritma round-robin split per gender, Draft Placement UI, Manual Override UI (drag n drop / perbaikan manual).
**Depends on:** Phase 1
**Plans:** 0 plans

Plans:
- [x] 02-01-PLAN.md — Algoritma Kenaikan Kelas (Backend)
- [x] 02-02-PLAN.md — Antarmuka Simulasi Draft & Override (Frontend)
</details>
