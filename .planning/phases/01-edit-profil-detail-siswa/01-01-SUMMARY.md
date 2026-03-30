---
phase: 01-edit-profil-detail-siswa
plan: 01
subsystem: backend
tags: [migration, model, controller, validation, ppdb, profile]
dependency_graph:
  requires: [siswas table, ppdb_registrations table, users table]
  provides: [siswa_profiles table, SiswaProfile model, profile CRUD endpoints, PPDB data copy]
  affects: [Siswa model, SiswaController, PpdbRegistrationController, DashboardController, routes]
tech_stack:
  added: []
  patterns: [hasOne profile relationship, updateOrCreate pattern, form request validation]
key_files:
  created:
    - database/migrations/2026_03_30_080236_create_siswa_profiles_table.php
    - app/Models/SiswaProfile.php
    - database/factories/SiswaProfileFactory.php
    - app/Http/Requests/UpdateSiswaProfileRequest.php
    - app/Http/Controllers/Siswa/ProfileController.php
    - tests/Feature/SiswaProfileTest.php
  modified:
    - app/Models/Siswa.php
    - app/Http/Controllers/SiswaController.php
    - app/Http/Controllers/Siswa/DashboardController.php
    - app/Http/Controllers/PpdbRegistrationController.php
    - routes/web.php
decisions:
  - Separate siswa_profiles table keeps personal data decoupled from enrollment data
  - updateOrCreate pattern handles both create and update for profiles
  - Dedicated updateProfile method on SiswaController separates profile updates from NIS/name updates
  - ProfileController in Siswa namespace for self-service profile updates
metrics:
  duration: 14m
  completed: "2026-03-30"
  tasks: 3
  files: 11
  tests: 10
---

# Phase 01 Plan 01: Siswa Profile Backend Summary

Siswa_profiles table, model, factory, form request, controllers (admin + siswa self-service), PPDB data copy on accept, and routes -- all with 10 passing feature tests.

## What Was Done

### Task 1: Migration, Model, Factory, Relationship
- Created `siswa_profiles` migration with 13 nullable personal data columns and unique foreign key to `siswas`
- Created `SiswaProfile` model with `$fillable` and `siswa()` belongsTo relationship
- Created `SiswaProfileFactory` mirroring PpdbRegistrationFactory patterns
- Added `profile()` hasOne relationship on `Siswa` model
- Commit: `40bc1b7`

### Task 2: Form Request, Controllers, PPDB Copy, Routes
- Created `UpdateSiswaProfileRequest` with array-style validation rules for all 13 profile fields
- Added `updateProfile()` method to `SiswaController` with `updateOrCreate` pattern
- Created `Siswa\ProfileController` for siswa self-service profile updates
- Updated `DashboardController` to pass `profile` prop to frontend
- Added `SiswaProfile::create()` in `PpdbRegistrationController@accept` to copy PPDB data
- Added routes: `PUT /admin/siswa/{siswa}/profile` and `PUT /siswa/profile`
- Commit: `1556219`

### Task 3: Feature Tests (TDD)
- 10 Pest feature tests covering: admin profile CRUD, siswa self-service update, PPDB data copy, authorization (403), validation (NIK, NISN, jenis_kelamin), show page profile data
- All 10 tests pass (27 assertions)
- Commit: `ec88af4`

## Deviations from Plan

None - plan executed exactly as written.

## Self-Check

- All files verified present
- All commits verified in git log
- All 10 tests pass
- Pint formatting passes
