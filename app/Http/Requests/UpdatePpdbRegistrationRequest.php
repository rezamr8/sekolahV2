<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePpdbRegistrationRequest extends FormRequest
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
        $ppdbRegistrationId = $this->route('ppdbRegistration') ? $this->route('ppdbRegistration')->id : null;

        return [
            'name' => ['required', 'string', 'max:255'],
            'nik' => ['required', 'string', 'max:16', Rule::unique('ppdb_registrations', 'nik')->ignore($ppdbRegistrationId)],
            'nisn' => ['nullable', 'string', 'max:10'],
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
            'ijazah' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
            'skhun' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
            'kartu_keluarga' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
            'akta_kelahiran' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
            'foto' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:5120'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Nama lengkap wajib diisi.',
            'nik.required' => 'NIK wajib diisi.',
            'nik.max' => 'NIK maksimal 16 karakter.',
            'nik.unique' => 'NIK ini sudah terdaftar sebelumnya.',
            'nisn.max' => 'NISN maksimal 10 karakter.',
            'tempat_lahir.required' => 'Tempat lahir wajib diisi.',
            'tanggal_lahir.required' => 'Tanggal lahir wajib diisi.',
            'jenis_kelamin.required' => 'Jenis kelamin wajib dipilih.',
            'alamat.required' => 'Alamat lengkap wajib diisi.',
            'asal_sekolah.required' => 'Asal sekolah wajib diisi.',
            'npsn_sekolah_asal.digits' => 'NPSN sekolah asal harus terdiri dari 8 digit.',
            'tahun_lulus.digits' => 'Tahun lulus harus terdiri dari 4 digit.',
            'tahun_lulus.integer' => 'Tahun lulus harus berupa angka.',
            'tahun_lulus.min' => 'Tahun lulus minimal 2000.',
            'tahun_lulus.max' => 'Tahun lulus maksimal tahun depan.',
            'nama_orang_tua.required' => 'Nama orang tua/wali wajib diisi.',
            'telepon.required' => 'Nomor telepon/HP wajib diisi.',
            'email_orang_tua.email' => 'Format email orang tua tidak valid.',
            'ijazah.max' => 'Ukuran file Ijazah maksimal 5MB.',
            'ijazah.mimes' => 'Format file Ijazah harus PDF, JPG, JPEG, atau PNG.',
            'skhun.max' => 'Ukuran file SKHUN maksimal 5MB.',
            'kartu_keluarga.max' => 'Ukuran file Kartu Keluarga maksimal 5MB.',
            'akta_kelahiran.max' => 'Ukuran file Akta Kelahiran maksimal 5MB.',
            'foto.max' => 'Ukuran file Foto maksimal 5MB.',
            'foto.image' => 'File foto harus berupa gambar.',
        ];
    }
}
