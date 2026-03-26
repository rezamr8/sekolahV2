<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StorePpdbRegistrationRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'nik' => ['required', 'string', 'size:16', 'unique:ppdb_registrations,nik'],
            'nisn' => ['nullable', 'string', 'size:10'],
            'tempat_lahir' => ['required', 'string', 'max:255'],
            'tanggal_lahir' => ['required', 'date'],
            'jenis_kelamin' => ['required', 'in:L,P'],
            'alamat' => ['required', 'string'],
            'asal_sekolah' => ['required', 'string', 'max:255'],
            'npsn_sekolah_asal' => ['nullable', 'digits:8'],
            'tahun_lulus' => ['nullable', 'integer', 'digits:4', 'min:2000', 'max:'.(date('Y') + 1)],
            'nama_orang_tua' => ['required', 'string', 'max:255'],
            'telepon' => ['required', 'string', 'max:20'],
            'nomor_hp_orang_tua' => ['nullable', 'string', 'max:20'],
            'email_orang_tua' => ['nullable', 'email', 'max:255'],
            'pekerjaan_orang_tua' => ['nullable', 'string', 'max:255'],
            'ijazah' => ['required', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
            'skhun' => ['required', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
            'kartu_keluarga' => ['required', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
            'akta_kelahiran' => ['required', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
            'foto' => ['required', 'image', 'mimes:jpg,jpeg,png', 'max:5120'],
        ];
    }
}
