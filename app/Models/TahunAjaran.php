<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TahunAjaran extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'is_active',
        'is_ppdb_selective',
    ];

    /**
     * The "booted" method of the model.
     */
    protected static function booted(): void
    {
        static::saving(function (TahunAjaran $tahunAjaran) {
            if ($tahunAjaran->is_active) {
                // Ensure only one tahun ajaran is active at a time
                $query = static::where('is_active', true);
                if ($tahunAjaran->exists) {
                    $query->where('id', '!=', $tahunAjaran->id);
                }
                $query->update(['is_active' => false]);
            }
        });
    }

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'is_ppdb_selective' => 'boolean',
        ];
    }

    public function rombels(): HasMany
    {
        return $this->hasMany(Rombel::class);
    }

    public function semesters(): HasMany
    {
        return $this->hasMany(Semester::class);
    }
}
