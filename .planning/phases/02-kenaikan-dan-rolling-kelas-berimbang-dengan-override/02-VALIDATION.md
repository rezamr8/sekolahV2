---
phase: 2
slug: kenaikan-dan-rolling-kelas-berimbang-dengan-override
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-31
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Pest PHP |
| **Config file** | `phpunit.xml` |
| **Quick run command** | `php artisan test --compact --filter=KenaikanKelas` |
| **Full suite command** | `php artisan test` |
| **Estimated runtime** | ~2 seconds |

---

## Sampling Rate

- **After every task commit:** Run `php artisan test --compact --filter=KenaikanKelas`
- **After every plan wave:** Run `php artisan test`
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 2 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | REQ-ROLLING-1 | feature | `php artisan test --filter=KenaikanKelasTest` | ❌ W0 | ⬜ pending |
| 02-01-02 | 01 | 1 | REQ-ROLLING-2 | feature | `php artisan test --filter=KenaikanKelasTest` | ❌ W0 | ⬜ pending |
| 02-02-01 | 02 | 2 | REQ-UI-1 | e2e/manual | `npm run build && npm run dev` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `tests/Feature/KenaikanKelasTest.php` — stubs for testing drafting logic, target assignment, and pivot existence.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Drag and Drop / Move Action in UI | REQ-UI-1 | Frontend interaction is complex to unit test in Pest | Open `/akademik/kenaikan`, select Source & Target Rombel, hit Generate Draft, move Siswa A to Target Rombel B, hit Save, assert database. |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
