# Testing Strategy

## Primary Frameworks
- **Backend Testing**: Pest (v4) for feature and unit tests.
- **Backend Integration**: PHPUnit (v12) as foundational runner.

## Testing Setup
- **Database**: RefreshDatabase trait used for clean state across tests (`tests/Pest.php`).
- **Factories**: Model-specific factories (`TahunAjaranFactory`, `GuruFactory`) for model creation.
- **Custom Expectations**: Projects may contain extensions to the Expectation API (`expect()->extend(...)`).

## Focus Areas
- **Feature Tests**: Primary way to verify routes, controllers, and authorization logic.
- **Unit Tests**: Domain logic verification in models and services.
- **E2E/Browser**: Likely not using browser testing yet (Dusk or Playwright).
