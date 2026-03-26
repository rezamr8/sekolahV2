# Technical Debt and Concerns

## Identified Concerns
- **Naming Inconsistency**: `academic` vs `akademik` directory names in `resources/js/pages`. While `academic` is more prevalent, `akademik/rombel` was also mentioned, which might indicate a legacy or mixed naming convention.
- **Complexity in `resources/js/pages/welcome.tsx`**: Large file (`76557` bytes) could be refactored into smaller, more modular components.
- **Admin Routing**: Mixed use of `admin/guru`, `admin/siswa`, and `admin/academic/...`. Possible opportunity for more consistent route prefixing or namespacing.
- **Guru and User Separation**: Guru management creates separate User records and assigns them roles. This logic could benefit from a more encapsulated service layer if it grows.

## Future Improvements
- **Standardized API Resources**: Ensure all controllers return consistent Eloquent API Resources for data formatting.
- **Unified Naming**: Align all files and directories to the `academic` (English) naming standard or `akademik` (Indonesian).
- **Component Extraction**: Break down large page components into smaller, reusable UI components.
