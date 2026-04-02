<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSiswaProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge(array_map(fn ($value) => $value === '' ? null : $value, $this->all()));
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'nik' => ['nullable', 'string', 'digits:16'],
            'nisn' => ['nullable', 'string', 'digits:10'],
            'tempat_lahir' => ['nullable', 'string', 'max:255'],
            'tanggal_lahir' => ['nullable', 'date'],
            'jenis_kelamin' => ['nullable', 'in:L,P'],
            'alamat' => ['nullable', 'string'],
            'asal_sekolah' => ['nullable', 'string', 'max:255'],
            'npsn_sekolah_asal' => ['nullable', 'string', 'digits:8'],
            'tahun_lulus' => ['nullable', 'string', 'digits:4', 'integer'],
            'nama_orang_tua' => ['nullable', 'string', 'max:255'],
            'pekerjaan_orang_tua' => ['nullable', 'string', 'max:255'],
            'nomor_hp_orang_tua' => ['nullable', 'string', 'max:20'],
            'email_orang_tua' => ['nullable', 'email', 'max:255'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'nik.digits' => 'NIK harus terdiri dari 16 digit.',
            'nisn.digits' => 'NISN harus terdiri dari 10 digit.',
            'tempat_lahir.max' => 'Tempat lahir maksimal 255 karakter.',
            'tanggal_lahir.date' => 'Format tanggal lahir tidak valid.',
            'jenis_kelamin.in' => 'Jenis kelamin harus L (Laki-laki) atau P (Perempuan).',
            'asal_sekolah.max' => 'Nama asal sekolah maksimal 255 karakter.',
            'npsn_sekolah_asal.digits' => 'NPSN sekolah asal harus terdiri dari 8 digit.',
            'tahun_lulus.digits' => 'Tahun lulus harus terdiri dari 4 digit.',
            'tahun_lulus.integer' => 'Tahun lulus harus berupa angka.',
            'nama_orang_tua.max' => 'Nama orang tua maksimal 255 karakter.',
            'pekerjaan_orang_tua.max' => 'Pekerjaan orang tua maksimal 255 karakter.',
            'nomor_hp_orang_tua.max' => 'Nomor HP orang tua maksimal 20 karakter.',
            'email_orang_tua.email' => 'Format email orang tua tidak valid.',
            'email_orang_tua.max' => 'Email orang tua maksimal 255 karakter.',
        ];
    }
}
