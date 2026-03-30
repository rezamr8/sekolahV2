# Implementation Plan: Fix White Screen & Grade Controller Issues

## Problem
The user reported a "blank white page" when accessing the `/guru/grades` page. 

## Diagnosis
1. **Array Serialization Bug**: In `GradeController::index()`, the `schedules` collection is filtered using `unique()`. Laravel's `unique()` preserves original keys. When serialized to JSON for Inertia, this produces an associative object `{ "0": ..., "2": ... }` instead of a sequential array `[...]`. React's `.map()` function fails on objects, causing a runtime crash (White Screen).
2. **Icon Reference Error**: Browser logs from a few days ago indicated `ReferenceError: Trophy is not defined`. While the code shows it is imported, systemic issues with `lucide-react` versioning or caching can cause this.

## Proposed Changes

### 1. Update Grade Controller
Fix the `unique()` call to ensure it returns a sequential array.

```php:app/Http/Controllers/Guru/GradeController.php
// Before
->unique(function ($item) {
    return $item->rombel_id.'-'.$item->subject_id;
});

// After
->unique(function ($item) {
    return $item->rombel_id.'-'.$item->subject_id;
})->values();
```

### 2. Verify Other Controllers
Check for similar patterns in other controllers.

### 3. Verification
- Run `vendor/bin/pint` to ensure formatting.
- The user will need to verify if the white screen persists.

## Success Criteria
- [ ] `/guru/grades` renders a list of schedules without crashing.
- [ ] No `.map is not a function` errors in browser console.
