# Phase 5: Fitur Seleksi Opsional PPDB - Research

**Researched:** 2026-03-26
**Domain:** PPDB Workflow & Selection Logic
**Confidence:** HIGH

## Summary
Fase ini menyempurnakan alur PPDB dengan menambahkan opsi seleksi akademik (tes masuk/rekap nilai). Pengaturan ini bersifat modular per tahun ajaran, sehingga sekolah dapat memutuskan untuk menjalankan seleksi ketat atau pendaftaran terbuka biasa. Implementasi akan mencakup pengaturan toggle di dashboard admin, alur mandiri bagi calon siswa untuk menginput nilai (setelah berkas diverifikasi), dan modul pemeringkatan bagi panitia.

**Primary recommendation:** Gunakan kolom `is_ppdb_selective` pada tabel `tahun_ajarans` untuk mengontrol workflow seleksi secara global per periode akademik.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Simpan toggle seleksi di tabel `tahun_ajarans` sebagai `is_ppdb_selective` (boolean).
- **D-02:** Pengaturan ini bersifat per siklus tahun ajaran.
- **D-03:** Gunakan field rerata tunggal `average_score` di tabel `ppdb_registrations`.
- **D-04:** Field ini wajib diisi oleh pendaftar jika `is_ppdb_selective` aktif.
- **D-05:** Alur dua-tahap: input nilai dilakukan SETELAH status pendaftaran menjadi `verified`.
- **D-06:** Keputusan penerimaan ('Accepted') tetap manual, namun didukung oleh visualisasi peringkat.

### the agent's Discretion
- Implementasi UI pemeringkatan (Ranking) di dashboard admin.
- Validasi rentang nilai `average_score` (misal 0-100).
- Penambahan halaman mandiri bagi pendaftar untuk cek status dan input nilai.

### Deferred Ideas (OUT OF SCOPE)
- Input nilai granular per mata pelajaran.
- Otomatisasi penerimaan berdasarkan ambang batas (threshold) peringkat.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| REQ-01 | Admin config for selective admission (toggle) | D-01, D-02 |
| REQ-02 | Candidate score entry portal (after verification) | D-03, D-05 |
| REQ-03 | Admin ranking & selection module | D-06 |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Laravel | 12 | Backend Logic | Framework Inti |
| Inertia.js | 2 | Frontend Bridge | SPA standard |
| React | 19 | UI Components | Dasar Dashboard |
| Tailwind CSS | 4 | Styling | Utilitas CSS |

## Architecture Patterns

### Database Changes
1. **Migration**: `add_selective_ppdb_to_tahun_ajarans_table`
   - `is_ppdb_selective` (boolean, default: false)
2. **Migration**: `add_average_score_to_ppdb_registrations_table`
   - `average_score` (decimal(5,2), nullable: true)

### Workflow Alur Seleksi
1. **Admin**: Mengaktifkan "PPDB Jalur Seleksi" di menu Tahun Ajaran.
2. **Pendaftar**: Mendaftar seperti biasa (`pending`).
3. **Panitia**: Verifikasi berkas (ijazah, KK, dll). Jika valid -> status `verified`.
4. **Pendaftar**: Menggunakan fitur "Cek Status", jika status `verified` dan jalur seleksi aktif -> muncul form input nilai.
5. **Panitia**: Membuka list "Ranking Seleksi", melihat kandidat dengan nilai tertinggi, melakukan 'Accept' manual.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Ranking | Custom Logic | Eloquent `orderBy('average_score', 'desc')` | Efisien & Standar DB |
| Toggle Logic | Custom UI | Shadcn UI (Switch/Checkbox) | Konsistensi UI |

## Common Pitfalls

### Pitfall 1: Incorrect Year Context
**What goes wrong:** Pendaftar mengisi nilai untuk periode seleksi tahun depan padahal pendaftarannya untuk tahun sekarang.
**How to avoid:** Pastikan pengecekan `is_ppdb_selective` selalu merujuk pada ` TahunAjaran` yang aktif saat ini.

### Pitfall 2: Premature Score Entry
**What goes wrong:** Pendaftar menginput nilai sebelum berkas diverifikasi (ijazah fisik belum dicek panitia).
**How to avoid:** Tampilkan form input nilai HANYA jika status adalah `verified`.

## Code Examples

### Eloquent Ranking Query
```php
$ranking = PpdbRegistration::where('status', 'verified')
    ->whereNotNull('average_score')
    ->orderBy('average_score', 'desc')
    ->paginate(20);
```

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Pest 4 |
| Quick run command | `php artisan test --compact` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command |
|--------|----------|-----------|-------------------|
| REQ-01 | Admin bisa mengubah status jalur seleksi di Tahun Ajaran | Feature | `php artisan test --filter=TahunAjaranTest` |
| REQ-02 | Pendaftar status 'verified' bisa input nilai | Feature | `php artisan test --filter=PpdbSelectionTest` |
| REQ-03 | List ranking menampilkan urutan yang benar | Feature | `php artisan test --filter=PpdbRankingTest` |

## Sources

### Primary (HIGH confidence)
- `app/Models/PpdbRegistration.php` - Existing structure checked.
- `app/Http/Controllers/TahunAjaranController.php` - Settings pattern verified.

## Metadata
**Confidence breakdown:**
- Standard stack: HIGH - Mengikuti pola proyek.
- Architecture: HIGH - Menggunakan pola relasional yang sudah ada.
- Pitfalls: MEDIUM - Ditentukan berdasarkan pengalaman alur akademik.

**Research date:** 2026-03-26
**Valid until:** 2026-04-26
