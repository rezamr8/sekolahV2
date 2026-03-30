# Phase 5: Fitur Seleksi Opsional PPDB - Context

**Gathered:** 2026-03-26
**Status:** Ready for planning
**Source:** gsd-discuss-phase --auto

<domain>
## Phase Boundary

Implementing an optional selective stage in the PPDB workflow, controlled by a toggle, that requires applicants to submit academic performance data which can then be used for ranking and admission decisions.

</domain>

<decisions>
## Implementation Decisions

### Configuration Persistence
- **D-01:** Store the selection toggle in the `tahun_ajarans` table as `is_ppdb_selective` (boolean).
- **D-02:** This setting is per Year cycle, allowing different policies for each intake.

### Exam Results/Grades
- **D-03:** Use a single `average_score` field in `ppdb_registrations`.
- **D-04:** This field is mandatory for applicants if `is_ppdb_selective` is enabled.

### Admission Workflow
- **D-05:** Two-stage workflow: registration must be `verified` (docs checked) before the score entry/selection phase for the candidate.
- **D-06:** The admission committee will use the rank as a reference, but the final acceptance remains a manual action.

### the agent's Discretion
- Technical implementation of the ranking UI in the admin dashboard.
- Validation patterns for the `average_score` (0-100).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### PPDB Models
- `app/Models/PpdbRegistration.php` — Core registration model.
- `app/Http/Controllers/PpdbRegistrationController.php` — Existing admission logic.

</canonical_refs>

<deferred>
## Deferred Ideas
- Multi-subject granular score entry (Math, Indonesian, Science, etc.).
- Automated acceptance based on rank threshold.
</deferred>
