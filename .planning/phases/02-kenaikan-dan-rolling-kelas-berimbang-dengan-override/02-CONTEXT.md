# Phase 02: Kenaikan dan Rolling Kelas Berimbang dengan Override - Context

**Gathered:** 2026-03-31
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase ini bertujuan membangun fitur akademik lanjutan yaitu **Rolling & Kenaikan Kelas** bagi siswa yang terdaftar di sistem. Fitur ini dirancang khusus untuk memungkinkan sekolah:
- Mengacak kembali siswa dari kelas lama ke kelas baru secara berimbang (50:50 berdasarkan persentase Laki-laki dan Perempuan per rombel).
- Menghasilkan **Draft Penempatan** ("Simulasi") yang belum permanen masuk ke database.
- Memungkinkan staff akademik untuk melakukan **Manual Override** (penyesuaian manual) atas draft tersebut (misal karena ada siswa kembar, atau ada siswa yang tidak disarankan sekelas).
- Menyimpan/Mengesahkan penempatan secara permanen dengan memetakan (attach) siswa ke ID Rombel yang aktif pada Tahun Ajaran Baru.

</domain>

<decisions>
## Implementation Decisions

### 1. Backend Algorithms (Shuffling)
- Pada saat Admin mengeksekusi Kenaikan Kelas, sistem akan mengumpulkan semua siswa pada `rombel_id` sumber.
- Pisahkan koleksi siswa menjadi dua *Array* koleksi: Laki-laki (L) dan Perempuan (P).
- *Shuffle* (acak) indeks masing-masing kelompok secara acak menggunakan metode bawaan.
- Sebarkan (mendistribusikan) setiap siswa ke array kelas tujuan (`rombel_id` target) menggunakan pendekatan *Round-Robin* secara merata dari array L, kemudian ke array P.

### 2. Drafting & Override System (Temporary State)
- Karena proses *rolling* membutuhkan *Manual Override*, form tidak boleh langsung melakukan `syncWithoutDetaching`.
- Sistem draft harus memanfaatkan `session`, `Cache`, atau database bersifat *temporary*. Paling efisien adalah mengembalikan *Response* hasil pengurutan tersebut ke halaman React (Frontend) agar dirender sebagai **Draft**, lalu admin menukarkan urutan di memori state React. Jika cocok, array raksasa yang sudah direvisi akan dikirimkan kembali (via POST) untuk disimpan secara permanen.

### 3. Frontend & UI
- Buat *page* React `resources/js/pages/akademik/kenaikan/index.tsx` (misal menu: Kenaikan & Rolling Kelas).
- Dua kolom seleksi dropdown (atau Checkbox Rombel Asal VS Rombel Tujuan).
- State untuk menampung `draft_placement`.
- UI Tabel atau *Card* Drag & Drop sederhana, atau cukup Select Box per-siswa untuk *"Pindahkan ke Kelas.."* dalam draft sebelum klik tombol *"Simpan Permanen"*.

### 4. Integrity
- Jangan izinkan penempatan ke *Tahun Ajaran* yang sudah berakhir. Hanya berlaku atas *Tahun Ajaran* yang saat ini AKTIF.
</decisions>

<canonical_refs>
## Canonical References

No external specs — requirements fully captured in decisions above.
</canonical_refs>

<specifics>
## Specific Ideas
- Round Robin Distribution: Foreach `$targetRombel` take 1 element from array. Repeat until `$students` array is empty.
- Menyingkap relasi `Siswa` dan `Rombel` lama harus tetap utuh (*history* arsip terjaga), lakukan hanya *attach* untuk Rombel kelas baru sesuai arsitektur database SekolahV2.
</specifics>

<deferred>
## Deferred Ideas
None.
</deferred>
