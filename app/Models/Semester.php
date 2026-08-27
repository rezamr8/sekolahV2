<?php

namespace App\Models;

use Database\Factories\SemesterFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Semester extends Model
{
    /** @use HasFactory<SemesterFactory> */
    use HasFactory;

    protected $fillable = [
        'tahun_ajaran_id',
        'name',
        'sequence',
        'start_date',
        'end_date',
        'is_active',
        'grade_weights',
    ];

    protected static function booted(): void
    {
        static::saving(function (Semester $semester) {
            if ($semester->is_active) {
                $query = static::where('is_active', true);

                if ($semester->exists) {
                    $query->where('id', '!=', $semester->id);
                }

                $query->update(['is_active' => false]);
            }
        });
    }

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'end_date' => 'date',
            'is_active' => 'boolean',
            'grade_weights' => 'array',
        ];
    }

    public function tahunAjaran(): BelongsTo
    {
        return $this->belongsTo(TahunAjaran::class);
    }

    public function getEffectiveGradeWeightsAttribute(): array
    {
        $weights = $this->grade_weights ?? [];

        return [
            'harian' => (int) ($weights['harian'] ?? 40),
            'uts' => (int) ($weights['uts'] ?? 30),
            'uas' => (int) ($weights['uas'] ?? 30),
        ];
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
