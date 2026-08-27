<?php

namespace Database\Factories;

use App\Models\Semester;
use App\Models\TahunAjaran;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Semester>
 */
class SemesterFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'tahun_ajaran_id' => TahunAjaran::factory(),
            'name' => 'Semester Ganjil',
            'sequence' => 1,
            'start_date' => now()->startOfYear(),
            'end_date' => now()->startOfYear()->addMonths(5)->endOfMonth(),
            'is_active' => false,
            'grade_weights' => [
                'harian' => 40,
                'uts' => 30,
                'uas' => 30,
            ],
        ];
    }
}
