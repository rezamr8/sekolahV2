<?php

namespace Database\Seeders;

use App\Models\Guru;
use App\Models\Rombel;
use App\Models\Siswa;
use App\Models\TahunAjaran;
use App\Models\User;
use Illuminate\Database\Seeder;

class AcademicSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Create Active Tahun Ajaran
        $tahunAjaran = TahunAjaran::create([
            'name' => '2024/2025',
            'is_active' => true,
        ]);

        // 2. Create 5 Gurus
        $gurus = [];
        for ($i = 1; $i <= 5; $i++) {
            $user = User::create([
                'name' => "Guru $i",
                'email' => "guru$i@sekolah.com",
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]);
            $user->assignRole('Guru');

            $guru = Guru::create([
                'user_id' => $user->id,
                'nip' => '198'.rand(10000000, 99999999),
                'specialization' => 'Mata Pelajaran '.$i,
                'is_active' => true,
            ]);
            $gurus[] = $guru;
        }

        // 3. Create 3 Classes (Rombels)
        $rombels = [];
        $tingkats = [10, 11, 12];
        for ($i = 0; $i < 3; $i++) {
            $rombels[] = Rombel::create([
                'tahun_ajaran_id' => $tahunAjaran->id,
                'guru_id' => $gurus[$i]->id, // Assign first 3 gurus as Wali Kelas
                'tingkat' => $tingkats[$i],
                'name' => 'Kelas '.$tingkats[$i].'-A',
            ]);
        }

        // 4. Create 10 Students and assign to the first Rombel
        for ($i = 1; $i <= 10; $i++) {
            $user = User::create([
                'name' => "Siswa $i",
                'email' => "siswa$i@sekolah.com",
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]);
            $user->assignRole('Siswa/Wali');

            $siswa = Siswa::create([
                'user_id' => $user->id,
                'nis' => '2425'.str_pad((string) $i, 4, '0', STR_PAD_LEFT),
            ]);

            // Assign to the first rombel (tingkat 10)
            $rombels[0]->siswas()->attach($siswa->id);
        }
    }
}
