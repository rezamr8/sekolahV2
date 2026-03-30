<?php

namespace App\Models;

use Database\Factories\PpdbRegistrationFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Image\Enums\Fit;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class PpdbRegistration extends Model implements HasMedia
{
    /** @use HasFactory<PpdbRegistrationFactory> */
    use HasFactory, InteractsWithMedia;

    protected $fillable = [
        'registration_number',
        'name',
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
        'telepon',
        'nomor_hp_orang_tua',
        'email_orang_tua',
        'pekerjaan_orang_tua',
        'status',
        'average_score',
        'user_id',
    ];

    /**
     * Get the user that is associated with the registration (if accepted).
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('ijazah')->singleFile();
        $this->addMediaCollection('skhun')->singleFile();
        $this->addMediaCollection('kartu_keluarga')->singleFile();
        $this->addMediaCollection('akta_kelahiran')->singleFile();
        $this->addMediaCollection('foto')->singleFile();
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumbnail')
            ->fit(Fit::Contain, 300, 300)
            ->nonQueued();

        $this->addMediaConversion('preview')
            ->fit(Fit::Max, 800, 800)
            ->nonQueued();
    }
}
