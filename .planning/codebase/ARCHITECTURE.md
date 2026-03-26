# Architecture Overview

## Design Patterns
- **Framework**: Laravel 12 (streamlined structure)
- **Frontend-Backend Bridge**: Inertia.js (v2) - Single-Page Application (SPA) experience without a separate API layer.
- **Form Validation**: Form Request classes (e.g., `StoreGuruRequest`) for dedicated validation logic.
- **Authorization**: Middleware with Spatie Roles/Permissions (`role:Super Admin|Staf Akademik`).
- **Resource Management**: Likely uses Eloquent Models with standard relationships. Eager loading is present (e.g., `$guru->load(['user', ...])`).

## Flow
1. **Routing**: `routes/web.php` for primary web interfaces.
2. **Controllers**: Dedicated controllers for each domain (e.g., `GuruController`, `PpdbRegistrationController`).
3. **Frontend**: React components in `resources/js/pages`.
4. **State Management**: handled via Inertia props and local component state.
