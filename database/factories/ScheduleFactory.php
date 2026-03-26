<?php

namespace Database\Factories;

use App\Models\Guru;
use App\Models\Rombel;
use App\Models\Subject;
use Illuminate\Database\Eloquent\Factories\Factory;

class ScheduleFactory extends Factory
{
    public function definition(): array
    {
        return [
            'rombel_id' => Rombel::factory(),
            'subject_id' => Subject::factory(),
            'guru_id' => Guru::factory(),
            'day' => fake()->randomElement(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']),
            'start_time' => '08:00',
            'end_time' => '09:30',
        ];
    }
}
