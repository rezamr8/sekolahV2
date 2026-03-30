# Phase 1: Edit Profil Detail Siswa - Context

**Gathered:** 2026-03-30
**Status:** Ready for planning

<domain>
## Phase Boundary

Fitur edit profil detail siswa — memungkinkan admin dan siswa mengedit data personal/biodata siswa (NIK, NISN, tempat/tanggal lahir, alamat, jenis kelamin, kontak, data orang tua). Mencakup:

1. Tabel baru `siswa_profiles` untuk menyimpan data profil terpisah
2. Admin: form edit via modal/dialog di halaman detail siswa
3. Siswa: section "Profil Saya" di dashboard siswa dengan inline edit
4. Menangani siswa manual (tanpa PPDB) dengan form yang sama

**Tidak termasuk:** Upload foto profil, riwayat aktivitas, approval workflow untuk perubahan data, audit log.

</domain>

<decisions>
## Implementation Decisions

### Data Storage
- **D-01:** Data profil siswa disimpan di tabel baru `siswa_profiles` — terpisah dari `siswas` dan `ppdb_registrations`. Untuk siswa dari PPDB, data di-copy dari `ppdb_registrations` ke `siswa_profiles` saat verifikasi. Siswa manual bisa diisi langsung tanpa PPDB.

### Edit Scope
- **D-02:** Admin bisa edit **semua field** profil siswa — identitas, alamat, kontak, data orang tua
- **D-03:** Siswa bisa edit **semua field** profil sendiri — identitas, alamat, kontak, data orang tua (termasuk NIK/NISN)

### UI/UX
- **D-04:** Admin: tombol Edit di halaman detail siswa membuka **modal/dialog form** di atas halaman. Setelah simpan, dialog tutup dan data terupdate.
- **D-05:** Siswa: section **"Profil Saya"** di dashboard siswa dengan inline edit. Tidak perlu halaman terpisah.

### Edge Cases
- **D-06:** Siswa tanpa PPDB (pendaftaran manual) menggunakan **form edit yang sama** — semua field bisa diisi dari kosong. Tidak ada form khusus.

### Claude's Discretion
- Field spesifik di tabel `siswa_profiles` (kolom apa saja) — ikuti data yang ada di `ppdb_registrations` sebagai referensi
- Komponen UI form (input, select, layout) — ikuti pola komponen yang sudah ada di project
- Validasi field — ikuti standar yang sudah ada di Form Request lain
- Copy data dari PPDB ke profile saat verifikasi — implementasi di controller/service

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Existing Code to Follow
- `app/Models/Siswa.php` — Model siswa saat ini, relasi yang ada
- `app/Models/PpdbRegistration.php` — Model PPDB, data yang akan di-copy ke profile
- `app/Http/Controllers/SiswaController.php` — Controller admin siswa (show, update)
- `app/Http/Controllers/Siswa/DashboardController.php` — Dashboard siswa
- `app/Http/Requests/UpdateSiswaRequest.php` — Validasi update siswa saat ini
- `resources/js/pages/academic/siswa/show.tsx` — Halaman detail siswa admin (read-only saat ini)
- `resources/js/pages/siswa/dashboard.tsx` — Dashboard siswa

### Patterns to Follow
- `app/Http/Controllers/Guru/GradeController.php` — Contoh controller CRUD pattern
- `app/Http/Requests/StoreTahunAjaranRequest.php` — Contoh Form Request validation
- `resources/js/pages/ppdb/index.tsx` — Contoh form submission pattern
- `resources/js/components/ui/` — UI component library yang sudah ada

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `resources/js/components/ui/dialog.tsx` — Dialog component untuk modal edit admin (jika sudah ada)
- `resources/js/components/ui/input.tsx`, `select.tsx`, `textarea.tsx` — Form components
- `app/Models/Siswa.php` — Model yang perlu ditambah relasi `profile()`
- Badge, Button components — sudah ada dan konsisten

### Established Patterns
- Inertia.js SPA — form submit via `router.post()` atau `<Form>` component
- Form Request validation — semua controller pakai dedicated Form Request class
- Wayfinder route binding — route params via model binding
- Tailwind CSS v4 styling — konsisten dengan desain yang ada
- Eloquent relationships — relasi sudah terdefinisi antara Siswa, User, PpdbRegistration, Rombel

### Integration Points
- `siswas` table → perlu relasi `hasOne` ke `siswa_profiles`
- `ppdb_registrations` → data di-copy saat `accept` (verifikasi PPDB)
- `SiswaController@show` → perlu eager load `profile`
- `SiswaController@update` → perlu handle update profile fields
- `DashboardController` (Siswa) → perlu pass profile data ke frontend
- `routes/web.php` → mungkin perlu route baru untuk siswa edit profile

### Database Design Notes
`siswa_profiles` should contain fields from `ppdb_registrations` that are student personal data:
- nik, nisn, tempat_lahir, tanggal_lahir, alamat
- jenis_kelamin, asal_sekolah, tahun_lulus
- nama_orang_tua, pekerjaan_orang_tua, nomor_hp_orang_tua, email_orang_tua
- Plus: siswa_id (FK to siswas), timestamps

</code_context>

<specifics>
## Specific Ideas

- Modal form admin: tombol "Edit Profil" di halaman detail siswa, klik → muncul dialog form. Field terisi data yang ada. Simpan → update via PUT/PATCH, tutup dialog, data terupdate tanpa reload.
- Siswa dashboard: tambah section "Profil Saya" dengan card menampilkan data profil dan tombol Edit. Edit inline (fields berubah jadi input).
- Untuk siswa yang dari PPDB, data profil auto-terisi dari data pendaftaran. Untuk siswa manual, form kosong siap diisi.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---
*Phase: 01-edit-profil-detail-siswa*
*Context gathered: 2026-03-30*
