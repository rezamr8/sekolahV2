<?php

namespace Database\Seeders;

use App\Models\PpdbRegistration;
use Illuminate\Database\Seeder;

class PpdbSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create 20 PPDB Registrations with various statuses

        // 10 Pending
        PpdbRegistration::factory()->count(10)->create([
            'status' => 'pending',
        ]);

        // 5 Verified
        PpdbRegistration::factory()->count(5)->create([
            'status' => 'verified',
        ]);

        // 3 Accepted
        PpdbRegistration::factory()->count(3)->create([
            'status' => 'accepted',
        ]);

        // 2 Rejected
        PpdbRegistration::factory()->count(2)->create([
            'status' => 'rejected',
        ]);
    }
}
