# Coding Conventions

## PHP
- **Formatting**: Laravel Pint (PSR-12 oriented).
- **Constructors**: PHP 8 Property Promotion.
- **Types**: Explicit return types and method parameters.
- **Naming**: 
  - Controllers: `DomainController` (e.g., `GuruController`).
  - Request: `StoreDomainRequest` (e.g., `StoreGuruRequest`).
  - Models: Singular, TitleCase (e.g., `Guru`).
  - Enums: TitleCase keys.
- **Patterns**: Middleware roles are used directly in routes (`role:Super Admin|Panitia PPDB`).

## Frontend (React)
- **Framework**: Inertia (v2) with React (v19).
- **Styling**: Tailwind CSS (v4).
- **Naming**: 
  - Pages: kebab-case/snake-case for file names, typically lowercase (e.g., `show.tsx`, `index.tsx`).
  - Components: Typically inside `resources/js/components`.
- **Routing**: Imports from `@/routes/` and `@/actions/` via Wayfinder.
