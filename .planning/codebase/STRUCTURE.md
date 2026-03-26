# Directory Structure

## Primary Directories
- `app/Http/Controllers`: Unified controllers (Academic, PPDB, Settings).
- `app/Models`: Business logic entities (`Guru`, `Siswa`, `Subject`, `TahunAjaran`, `Rombel`, `PpdbRegistration`).
- `database/`: Migrations, factories, and seeders.
- `resources/js/pages/`: Frontend modules:
  - `academic/`: Teacher, student, and academic planning management.
  - `ppdb/`: Admission management.
  - `auth/`: Login, registration, and password management.
  - `settings/`: App configuration.
- `routes/`:
  - `web.php`: Main application routing.
  - `settings.php`: Settings-specific routes.

## Module Breakdown
- **Academic**: Teacher and student record management, scheduling, and Rombel (class) assignment.
- **PPDB**: Student admission process (Register -> Verify -> Accept/Reject).
- **Control/Settings**: Basic application settings.
