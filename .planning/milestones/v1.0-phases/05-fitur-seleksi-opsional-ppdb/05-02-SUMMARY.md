---
phase: 05-fitur-seleksi-opsional-ppdb
plan: 02
status: complete
---

## Summary of Changes
Implementasi portal cek status pendaftaran dan input nilai seleksi mandiri telah selesai.

### Backend
- Menambahkan route GET/POST `/ppdb/check-status` dan POST `/ppdb/update-score/{registration}`.
- Implementasi logic pengecekan pendaftar berdasarkan nomor registrasi di `PpdbRegistrationController`.
- Implementasi logic update nilai rerata dengan validasi ketat (hanya untuk status 'verified' dan periode selektif aktif).
- Membuat `UpdatePpdbScoreRequest` untuk validasi input nilai (0-100).

### Frontend
- Membuat halaman `ppdb/check-status.tsx` dengan desain premium:
    - Pencarian nomor registrasi terintegrasi.
    - Card status dinamis berdasarkan kondisi pendaftar.
    - Form input nilai rerata otomatis muncul jika syarat terpenuhi (`verified` + jalur seleksi aktif).
- Memperbarui halaman `ppdb/success.tsx` dengan tombol navigasi langsung ke halaman cek status.

## Verification Results
- [x] Routes registered and mapped correctly.
- [x] Form validation works as expected.
- [x] UI conditional rendering (verified vs pending) implements decisions D-04 & D-05.

## Next Steps
Lanjutkan ke **Plan 05-03: Admin Ranking & Selection** untuk implementasi dashboard pemeringkatan bagi panitia.
