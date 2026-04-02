---
gsd_state_version: 1.0
milestone: v1.1
milestone_name: Fitur Tambahan & Lifecycle
status: in-progress
last_updated: "2026-03-31T00:00:00.000Z"
progress:
  total_phases: 2
  completed_phases: 2
  total_plans: 4
  completed_plans: 4
---

# Project State

## Project Reference

See: .planning/PROJECT.md (updated 2026-03-31)

**Core value:** Alur data yang mulus antara penerimaan siswa baru dan operasional akademik harian untuk mengurangi beban administratif.
**(Last Milestone:** v1.0 SekolahV2 MVP (Shipped 2026-03-30)
**Current focus:** Phase 02 - Kenaikan & Rolling Kelas Berimbang (COMPLETE)
**Active Context:**

- Phase 01: Edit Profil Siswa (COMPLETE)
- Phase 02: Kenaikan & Rolling Kelas Berimbang (COMPLETE)
- Backend round-robin gender distribution implemented.
- Interactive UI with manual override/simulation implemented.

## Current Position

- Phase: 02-kenaikan-dan-rolling-kelas-berimbang-dengan-override (COMPLETE)
- Plan: 02 (complete)
- Progress: [██████████] 100% (2/2 plans in phase)

## Decisions

1. Separate siswa_profiles table keeps personal data decoupled from enrollment data
2. updateOrCreate pattern handles both create and update for profiles
3. Dedicated updateProfile method on SiswaController separates profile updates from NIS/name updates
4. ProfileController in Siswa namespace for self-service profile updates
5. Admin uses Dialog modal for profile editing (per D-04)
6. Siswa uses inline edit toggle on dashboard (per D-05)
7. Parent data reads from siswa.profile first, falls back to siswa.registration for backward compat
8. KenaikanKelasController uses syncWithoutDetaching to support multiple rombel assignments (history).
9. Round-robin shuffling logic implemented in backend to ensure gender balance in drafts.
10. Interactive Drag-and-Drop alternative: Simple dropdown "Pindah" in Card per Rombel to update local React state.
11. Manual override uses finalize payload to backend for permanent storage.

## Roadmap Evolution
- Phase 1 added: Edit Profil Detail Siswa
- Phase 2 added: Kenaikan dan Rolling Kelas Berimbang dengan Override (Manual Override UI and Drafting)
