# Phase 02: Kenaikan & Rolling Kelas Berimbang - Research

## Domain Knowledge & Context
Fitur "Kenaikan dan Rolling Kelas Berimbang dengan Override" akan beroperasi di domain Akademik (`Rombel`, `Siswa`, `TahunAjaran`). Tujuan utamanya adalah untuk mempromosikan siswa dari grup Rombel tahun ajaran sebelumnya ke array Rombel di tahun ajaran yang sedang aktif, tetapi diatur dengan algoritma round-robin gender.

## Database Validations
1. **Siswa & Rombel Pivot**:
   - `rombels()` pada model `Siswa` menggunakan relasi `belongsToMany` lewat pivot `rombel_siswa`.
   - Mengisi data kelas baru bisa dilakukan menggunakan `$rombelTarget->siswas()->syncWithoutDetaching($siswaIds)`. Oleh karena ini Kenaikan Kelas, histori lama di Rombel sumber HARUS tetap ada. Jangan gunakan `sync()`, melainkan `syncWithoutDetaching()`.

2. **Akses Data Gender**:
   - Berdasarkan `STATE.md`, `jenis_kelamin` tersimpan di dua tempat sebagai fallback: `$siswa->profile->jenis_kelamin` dan `$siswa->registration->jenis_kelamin`.
   - Untuk memisahkan Gender L dan P, backend wajib men-kueri: `$siswa->load(['profile', 'registration', 'user'])`. Evaluasi gendernya dengan `??`.

## Implementation Approach
- Frontend: `resources/js/pages/akademik/kenaikan/index.tsx`
  - Drag and drop sangat mahal waktu untuk dikembangkan jika skala 100+ siswa. Menggunakan library `dnd-kit` React adalah solusi, namun untuk MVP, tampilan berbentuk **Card list per Rombel Target** akan lebih cocok.
  - Setiap "Card Rombel" punya tabel berisi nama-nama siswa (draft). Di samping nama siswa ini ada tombol [Pindah], yang bila diklik akan memunculkan menu dropdown untuk memindahkan object siswa ke target Rombel lain. Ini sangat mudah dipelihara di raw React State.

- Backend Endpoints (pada `App\Http\Controllers\KenaikanKelasController`):
  1. `index` (GET): Mengirimkan semua daftar Tahun Ajaran, Rombel per TA, dsb (untuk dropdown filter UI).
  2. `draft` (POST): Mengambil payload `{ source_rombel_ids: [...], target_rombel_ids: [...] }`. Backend memetakan siswa, lalu merespons dengan JSON mapping: `{ <TargetRombelID>: [ {SiswaObject}, ... ] }`.
  3. `store` (POST): Admin mengeklik *Simpan Permanen*. Frontend mengirimkan susunan final `{ <TargetRombelID>: [ <SiswaID> ] }`. Backend melakukan Looping dan `syncWithoutDetaching`.

## Architecture Decisions
- Gunakan Laravel Wayfinder (`@/actions`) untuk mengintegrasikan ke-2 POST requests ini dengan Inertia.
- Gunakan Shadcn UI Card, Table, Select, Button untuk tampilan Override.

## Validation Architecture
- Pastikan Form Request (`GenerateDraftKenaikanRequest` dan `StoreKenaikanRequest`) memvalidasi bahwa minimal ada 1 target rombel dan 1 sumber rombel.
- Target rombel wajib berasal dari Tahun Ajaran yang sedang *Aktif*.
- **DIMENSION 8: NYQUIST VALIDATION**
  - Pastikan relasi pivot benar ditambah (seorang siswa kini berada di 2 Rombel).
  - Pastikan komposisi L/P benar di backend response `draft`.
