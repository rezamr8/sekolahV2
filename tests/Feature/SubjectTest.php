<?php

use App\Models\Subject;
use App\Models\User;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    Role::firstOrCreate(['name' => 'Super Admin']);
    Role::firstOrCreate(['name' => 'Staf Akademik']);
});

function createAcademicUser(): User
{
    $user = User::factory()->create();
    $user->assignRole('Staf Akademik');

    return $user;
}

// ===== Index =====

test('can view subjects list', function () {
    $user = createAcademicUser();
    Subject::factory()->create(['code' => 'MTK', 'name' => 'Matematika']);

    $response = $this->actingAs($user)->get('/admin/academic/mata-pelajaran');

    $response->assertSuccessful();
});

// ===== Store =====

test('can create a subject', function () {
    $user = createAcademicUser();

    $response = $this->actingAs($user)->post('/admin/academic/mata-pelajaran', [
        'code' => 'FIS',
        'name' => 'Fisika',
        'description' => 'Ilmu Fisika',
    ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('subjects', [
        'code' => 'FIS',
        'name' => 'Fisika',
    ]);
});

test('subject code must be unique', function () {
    $user = createAcademicUser();
    Subject::factory()->create(['code' => 'MTK']);

    $response = $this->actingAs($user)->post('/admin/academic/mata-pelajaran', [
        'code' => 'MTK',
        'name' => 'Matematika Lainnya',
    ]);

    $response->assertSessionHasErrors(['code']);
});

test('subject requires code and name', function () {
    $user = createAcademicUser();

    $response = $this->actingAs($user)->post('/admin/academic/mata-pelajaran', []);

    $response->assertSessionHasErrors(['code', 'name']);
});

// ===== Update =====

test('can update a subject', function () {
    $user = createAcademicUser();
    $subject = Subject::factory()->create(['code' => 'MTK', 'name' => 'Matematika']);

    $response = $this->actingAs($user)->put("/admin/academic/mata-pelajaran/{$subject->id}", [
        'code' => 'MATH',
        'name' => 'Mathematics',
    ]);

    $response->assertRedirect();
    expect($subject->fresh()->code)->toBe('MATH');
    expect($subject->fresh()->name)->toBe('Mathematics');
});

// ===== Delete =====

test('can delete a subject', function () {
    $user = createAcademicUser();
    $subject = Subject::factory()->create(['code' => 'FIS']);

    $response = $this->actingAs($user)->delete("/admin/academic/mata-pelajaran/{$subject->id}");

    $response->assertRedirect();
    $this->assertDatabaseMissing('subjects', ['id' => $subject->id]);
});

// ===== Search =====

test('can search subjects by code', function () {
    $user = createAcademicUser();
    Subject::factory()->create(['code' => 'MTK', 'name' => 'Matematika']);
    Subject::factory()->create(['code' => 'FIS', 'name' => 'Fisika']);

    $response = $this->actingAs($user)->get('/admin/academic/mata-pelajaran?search=MTK');

    $response->assertSuccessful();
});
