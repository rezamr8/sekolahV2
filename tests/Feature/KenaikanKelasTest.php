<?php

use App\Models\Rombel;
use App\Models\Siswa;
use App\Models\SiswaProfile;
use App\Models\TahunAjaran;
use App\Models\User;
use Database\Seeders\RoleSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->seed(RoleSeeder::class);
    $this->admin = User::firstWhere('email', 'admin@admin.com');
});

it('can access kenaikan kelas page', function () {
    $response = $this->actingAs($this->admin)
        ->get(route('admin.akademik.kenaikan.index'));

    $response->assertStatus(200);
});

it('can generate balanced draft based on gender', function () {
    $taSource = TahunAjaran::create(['name' => '2023/2024', 'is_active' => false]);
    $taTarget = TahunAjaran::create(['name' => '2024/2025', 'is_active' => true]);

    $rombelSource = Rombel::create([
        'tahun_ajaran_id' => $taSource->id,
        'name' => '7A',
        'tingkat' => '7',
    ]);

    $rombelTarget1 = Rombel::create([
        'tahun_ajaran_id' => $taTarget->id,
        'name' => '8A',
        'tingkat' => '8',
    ]);
    $rombelTarget2 = Rombel::create([
        'tahun_ajaran_id' => $taTarget->id,
        'name' => '8B',
        'tingkat' => '8',
    ]);

    // Create 4 students: 2 L, 2 P
    $siswas = [];
    foreach (['L', 'L', 'P', 'P'] as $gender) {
        $user = User::factory()->create();
        $user->assignRole('Siswa');
        $siswa = Siswa::create([
            'user_id' => $user->id,
            'nis' => fake()->numerify('####'),
        ]);
        SiswaProfile::create([
            'siswa_id' => $siswa->id,
            'jenis_kelamin' => $gender,
            'nik' => fake()->numerify('################'),
        ]);
        $rombelSource->siswas()->attach($siswa->id);
        $siswas[] = $siswa;
    }

    $response = $this->actingAs($this->admin)
        ->postJson(route('admin.akademik.kenaikan.draft'), [
            'source_rombel_ids' => [$rombelSource->id],
            'target_rombel_ids' => [$rombelTarget1->id, $rombelTarget2->id],
        ]);

    $response->assertStatus(200);
    $data = $response->json('placements');

    // Each target rombel should have 2 students (1 L, 1 P)
    expect($data[$rombelTarget1->id])->toHaveCount(2);
    expect($data[$rombelTarget2->id])->toHaveCount(2);

    $genders1 = collect($data[$rombelTarget1->id])->pluck('profile.jenis_kelamin');
    $genders2 = collect($data[$rombelTarget2->id])->pluck('profile.jenis_kelamin');

    expect($genders1->filter(fn ($g) => $g === 'L'))->toHaveCount(1);
    expect($genders1->filter(fn ($g) => $g === 'P'))->toHaveCount(1);
    expect($genders2->filter(fn ($g) => $g === 'L'))->toHaveCount(1);
    expect($genders2->filter(fn ($g) => $g === 'P'))->toHaveCount(1);
});

it('can save finalized placements', function () {
    $taTarget = TahunAjaran::create(['name' => '2024/2025', 'is_active' => true]);
    $rombelTarget = Rombel::create([
        'tahun_ajaran_id' => $taTarget->id,
        'name' => '8A',
        'tingkat' => '8',
    ]);

    $user = User::factory()->create();
    $siswa = Siswa::create(['user_id' => $user->id, 'nis' => '1234']);

    $response = $this->actingAs($this->admin)
        ->post(route('admin.akademik.kenaikan.store'), [
            'placements' => [
                $rombelTarget->id => [$siswa->id],
            ],
        ]);

    $response->assertRedirect(route('admin.academic.rombel.index'));
    expect($rombelTarget->siswas()->where('siswas.id', $siswa->id)->exists())->toBeTrue();
});
