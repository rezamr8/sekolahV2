<?php

use App\Models\User;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    Role::firstOrCreate(['name' => 'Super Admin']);
    Role::firstOrCreate(['name' => 'Panitia PPDB']);
    Role::firstOrCreate(['name' => 'Staf Akademik']);
    Role::firstOrCreate(['name' => 'Guru']);
    Role::firstOrCreate(['name' => 'Siswa/Wali']);
});

// ===== PPDB Authorization Tests =====

test('siswa cannot access admin ppdb index', function () {
    $user = User::factory()->create();
    $user->assignRole('Siswa/Wali');

    $response = $this->actingAs($user)->get('/admin/ppdb');

    $response->assertForbidden();
});

test('panitia ppdb can access admin ppdb index', function () {
    $user = User::factory()->create();
    $user->assignRole('Panitia PPDB');

    $response = $this->actingAs($user)->get('/admin/ppdb');

    $response->assertSuccessful();
});

test('super admin can access admin ppdb index', function () {
    $user = User::factory()->create();
    $user->assignRole('Super Admin');

    $response = $this->actingAs($user)->get('/admin/ppdb');

    $response->assertSuccessful();
});

// ===== Academic Authorization Tests =====

test('siswa cannot access academic routes', function () {
    $user = User::factory()->create();
    $user->assignRole('Siswa/Wali');

    $response = $this->actingAs($user)->get('/admin/academic/tahun-ajaran');

    $response->assertForbidden();
});

test('guru cannot access academic admin routes', function () {
    $user = User::factory()->create();
    $user->assignRole('Guru');

    $response = $this->actingAs($user)->get('/admin/academic/tahun-ajaran');

    $response->assertForbidden();
});

test('staf akademik can access academic routes', function () {
    $user = User::factory()->create();
    $user->assignRole('Staf Akademik');

    $response = $this->actingAs($user)->get('/admin/academic/tahun-ajaran');

    $response->assertSuccessful();
});

// ===== Jadwal Authorization Tests =====

test('guru can view jadwal', function () {
    $user = User::factory()->create();
    $user->assignRole('Guru');

    $response = $this->actingAs($user)->get('/admin/academic/jadwal');

    $response->assertSuccessful();
});

test('siswa cannot view jadwal', function () {
    $user = User::factory()->create();
    $user->assignRole('Siswa/Wali');

    $response = $this->actingAs($user)->get('/admin/academic/jadwal');

    $response->assertForbidden();
});

test('guru cannot create jadwal', function () {
    $user = User::factory()->create();
    $user->assignRole('Guru');

    $response = $this->actingAs($user)->post('/admin/academic/jadwal', []);

    $response->assertForbidden();
});

// ===== Guru/Siswa Data Authorization =====

test('siswa cannot access guru data', function () {
    $user = User::factory()->create();
    $user->assignRole('Siswa/Wali');

    $response = $this->actingAs($user)->get('/admin/guru');

    $response->assertForbidden();
});

test('siswa cannot access siswa data', function () {
    $user = User::factory()->create();
    $user->assignRole('Siswa/Wali');

    $response = $this->actingAs($user)->get('/admin/siswa');

    $response->assertForbidden();
});

// ===== Unauthenticated Tests =====

test('unauthenticated user is redirected to login', function () {
    $response = $this->get('/admin/ppdb');

    $response->assertRedirect('/login');
});
