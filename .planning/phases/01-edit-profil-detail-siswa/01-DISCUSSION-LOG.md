# Phase 1: Edit Profil Detail Siswa - Discussion Log

**Gathered:** 2026-03-30
**Phase:** Edit Profil Detail Siswa (new feature, post v1.0)

---

## Q1: Target User

**Q:** Fitur edit profil siswa ini untuk siapa?
**Options:**
1. Admin & Siswa
2. Admin saja
3. Siswa saja

**A:** Admin & Siswa — kedua pihak bisa mengedit

---

## Q2: Milestone

**Q:** Ingin mulai milestone baru untuk fitur ini?
**Options:**
1. Ya, buat milestone baru (recommended)
2. Langsung diskusi saja

**A:** Ya, buat milestone baru (v1.1)

---

## Q3: Gray Areas to Discuss

**Q:** Area mana yang ingin didiskusikan?
**Options:**
1. Penyimpanan data profil
2. Scope edit siswa vs admin
3. Tampilan form edit
4. Siswa tanpa PPDB

**A:** Penyimpanan data profil, Scope edit siswa vs admin, Tampilan form edit (3 dari 4)

---

## Q4: Data Storage

**Q:** Data personal siswa disimpan di mana?
**Options:**
1. Pindah ke siswas — tambah kolom personal ke tabel siswas
2. Tabel terpisah — buat siswa_profiles baru
3. Tetap di registrations — simpan di ppdb_registrations saja

**A:** Tabel terpisah (`siswa_profiles`)

---

## Q5: Admin Edit Scope

**Q:** Admin boleh edit field mana saja?
**Options (multi-select):**
1. Data identitas (nik, nisn, tempat/tgl lahir, dll)
2. Alamat
3. Kontak telepon
4. Data orang tua

**A:** Semua (identitas, alamat, kontak, data orang tua)

---

## Q6: Siswa Edit Scope

**Q:** Siswa boleh edit field mana saja?
**Options (multi-select):**
1. Data kontak
2. Alamat
3. Data orang tua
4. Data identitas (NIK, NISN, dll)

**A:** Semua (kontak, alamat, data orang tua, termasuk identitas)

---

## Q7: Admin UI

**Q:** Bagaimana tampilan form edit di halaman admin detail siswa?
**Options:**
1. Inline edit di show page
2. Modal/dialog form
3. Halaman edit terpisah

**A:** Modal/dialog form

---

## Q8: Siswa UI

**Q:** Di portal siswa, profil bisa diedit dari mana?
**Options:**
1. Tab/section di dashboard (recommended)
2. Halaman profil terpisah

**A:** Tab/section di dashboard

---

## Q9: Siswa Tanpa PPDB

**Q:** Untuk siswa manual, bagaimana cara mengisi profil?
**Options:**
1. Form edit sama — semua field bisa diisi dari kosong
2. Form khusus manual

**A:** Form edit sama

---

## Summary of Decisions

| # | Area | Decision |
|---|------|----------|
| D-01 | Storage | Tabel baru `siswa_profiles` terpisah |
| D-02 | Admin scope | Semua field (identitas, alamat, kontak, orang tua) |
| D-03 | Siswa scope | Semua field (termasuk identitas resmi) |
| D-04 | Admin UI | Modal/dialog form di halaman detail |
| D-05 | Siswa UI | Section "Profil Saya" di dashboard dengan inline edit |
| D-06 | No PPDB | Form yang sama, field kosong siap diisi |

---
*Discussion log created: 2026-03-30*
