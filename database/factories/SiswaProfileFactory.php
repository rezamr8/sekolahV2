<?php

namespace Database\Factories;

use App\Models\SiswaProfile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SiswaProfile>
 */
class SiswaProfileFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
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
            'pekerjaan_orang_tua' => fake()->jobTitle(),
            'nomor_hp_orang_tua' => fake()->phoneNumber(),
            'email_orang_tua' => fake()->safeEmail(),
        ];
    }
}
