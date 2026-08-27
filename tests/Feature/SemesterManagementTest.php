<?php

use App\Models\Semester;
use App\Models\TahunAjaran;
use App\Models\User;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    Role::firstOrCreate(['name' => 'Super Admin']);
    Role::firstOrCreate(['name' => 'Staf Akademik']);
    Role::firstOrCreate(['name' => 'Guru']);

    $this->operator = User::factory()->create()->assignRole('Staf Akademik');
    $this->guru = User::factory()->create()->assignRole('Guru');
    $this->tahunAjaran = TahunAjaran::create([
        'name' => '2026/2027',
        'is_active' => true,
        'is_ppdb_selective' => false,
    ]);
});

function validSemesterPayload(array $overrides = []): array
{
    return array_merge([
        'tahun_ajaran_id' => TahunAjaran::query()->firstOrFail()->id,
        'name' => 'Semester Ganjil',
        'sequence' => 1,
        'start_date' => '2026-07-01',
        'end_date' => '2026-12-31',
        'is_active' => true,
        'grade_weights' => [
            'harian' => 40,
            'uts' => 30,
            'uas' => 30,
        ],
    ], $overrides);
}

test('operator can view semester management page', function () {
    $response = $this->actingAs($this->operator)->get('/admin/academic/semester');

    $response->assertSuccessful();
});

test('guru cannot view semester management page', function () {
    $response = $this->actingAs($this->guru)->get('/admin/academic/semester');

    $response->assertForbidden();
});

test('operator can create semester with weights', function () {
    $response = $this->actingAs($this->operator)->post('/admin/academic/semester', validSemesterPayload());

    $response->assertRedirect();

    $this->assertDatabaseHas('semesters', [
        'tahun_ajaran_id' => $this->tahunAjaran->id,
        'name' => 'Semester Ganjil',
        'sequence' => 1,
        'is_active' => true,
    ]);
});

test('semester weights must total one hundred percent', function () {
    $response = $this->actingAs($this->operator)->post('/admin/academic/semester', validSemesterPayload([
        'grade_weights' => [
            'harian' => 50,
            'uts' => 30,
            'uas' => 10,
        ],
    ]));

    $response->assertSessionHasErrors(['grade_weights']);
});

test('activating a semester deactivates the previous one', function () {
    $firstSemester = Semester::create(validSemesterPayload());
    $secondSemester = Semester::create(validSemesterPayload([
        'name' => 'Semester Genap',
        'sequence' => 2,
        'start_date' => '2027-01-01',
        'end_date' => '2027-06-30',
        'is_active' => false,
    ]));

    $response = $this->actingAs($this->operator)->post("/admin/academic/semester/{$secondSemester->id}/toggle-active");

    $response->assertRedirect();
    expect($firstSemester->fresh()->is_active)->toBeFalse();
    expect($secondSemester->fresh()->is_active)->toBeTrue();
});

test('operator can update semester period and weights', function () {
    $semester = Semester::create(validSemesterPayload());

    $response = $this->actingAs($this->operator)->put("/admin/academic/semester/{$semester->id}", validSemesterPayload([
        'name' => 'Semester Ganjil Revisi',
        'start_date' => '2026-07-15',
        'grade_weights' => [
            'harian' => 35,
            'uts' => 25,
            'uas' => 40,
        ],
    ]));

    $response->assertRedirect();

    $semester->refresh();

    expect($semester->name)->toBe('Semester Ganjil Revisi');
    expect($semester->start_date->format('Y-m-d'))->toBe('2026-07-15');
    expect($semester->grade_weights['uas'])->toBe(40);
});
