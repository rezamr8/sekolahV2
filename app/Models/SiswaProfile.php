<?php

namespace App\Models;

use Database\Factories\SiswaProfileFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SiswaProfile extends Model
{
    /** @use HasFactory<SiswaProfileFactory> */
    use HasFactory;

    protected $fillable = [
        'siswa_id',
        'nik',
        'nisn',
        'tempat_lahir',
        'tanggal_lahir',
        'jenis_kelamin',
        'alamat',
        'asal_sekolah',
        'npsn_sekolah_asal',
        'tahun_lulus',
        'nama_orang_tua',
        'pekerjaan_orang_tua',
        'nomor_hp_orang_tua',
        'email_orang_tua',
    ];

    public function siswa(): BelongsTo
    {
        return $this->belongsTo(Siswa::class);
    }
}
