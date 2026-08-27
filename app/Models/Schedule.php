<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Schedule extends Model
{
    use HasFactory;

    protected $fillable = [
        'rombel_id',
        'subject_id',
        'guru_id',
        'day',
        'start_time',
        'end_time',
    ];

    public function rombel(): BelongsTo
    {
        return $this->belongsTo(Rombel::class);
    }

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class);
    }

    public function guru(): BelongsTo
    {
        return $this->belongsTo(Guru::class);
    }

    public function invals(): HasMany
    {
        return $this->hasMany(GuruInval::class);
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class);
    }

    public function teachingJournals(): HasMany
    {
        return $this->hasMany(TeachingJournal::class);
    }

    /**
     * Determine if the given guru is authorized to teach this schedule on the
     * given date, either as the regular teacher or as an assigned substitute
     * (guru inval) for that specific date.
     */
    public function isTaughtBy(Guru $guru, ?string $date = null): bool
    {
        if ((int) $this->guru_id === (int) $guru->id) {
            return true;
        }

        if ($date === null) {
            return false;
        }

        return $this->invals()
            ->where('guru_id', $guru->id)
            ->whereDate('date', $date)
            ->exists();
    }
}
