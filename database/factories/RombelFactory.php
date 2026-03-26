<?php

namespace Database\Factories;

use App\Models\Guru;
use App\Models\Rombel;
use App\Models\TahunAjaran;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Rombel>
 */
class RombelFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => '10A',
            'tingkat' => 10,
            'tahun_ajaran_id' => TahunAjaran::factory(),
            'guru_id' => Guru::factory(),
        ];
    }
}
