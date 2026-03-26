<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GuruInval extends Model
{
    protected $fillable = [
        'schedule_id',
        'guru_id',
        'date',
        'reason',
    ];

    protected $casts = [
        'date' => 'date',
    ];

    public function schedule(): BelongsTo
    {
        return $this->belongsTo(Schedule::class);
    }

    public function guru(): BelongsTo
    {
        // The substitute teacher
        return $this->belongsTo(Guru::class);
    }
}
