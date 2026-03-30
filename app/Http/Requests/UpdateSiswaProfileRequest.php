<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSiswaProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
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
}
