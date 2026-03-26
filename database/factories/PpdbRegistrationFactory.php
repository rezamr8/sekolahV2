<?php

namespace Database\Factories;

use App\Models\PpdbRegistration;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PpdbRegistration>
 */
class PpdbRegistrationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'registration_number' => 'REG-'.fake()->date('Ymd').'-'.strtoupper(fake()->lexify('?????')),
            'name' => fake()->name(),
            'nik' => fake()->unique()->numerify('################'),
            'nisn' => fake()->numerify('##########'),
            'tempat_lahir' => fake()->city(),
            'tanggal_lahir' => fake()->date('Y-m-d', '-12 years'),
            'jenis_kelamin' => fake()->randomElement(['L', 'P']),
            'alamat' => fake()->address(),
            'asal_sekolah' => fake()->company().' '.fake()->randomElement(['SD', 'MI']),
            'npsn_sekolah_asal' => fake()->numerify('########'),
            'tahun_lulus' => fake()->year(),
            'nama_orang_tua' => fake()->name(),
            'telepon' => fake()->phoneNumber(),
            'pekerjaan_orang_tua' => fake()->jobTitle(),
            'status' => 'pending',
        ];
    }
}
