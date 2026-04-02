<?php

use App\Models\PpdbRegistration;
use App\Models\Siswa;
use App\Models\SiswaProfile;
use App\Models\User;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    Role::firstOrCreate(['name' => 'Super Admin']);
    Role::firstOrCreate(['name' => 'Staf Akademik']);
    Role::firstOrCreate(['name' => 'Siswa']);
});

function createSiswaWithUser(): Siswa
{
    $user = User::factory()->create();
    $user->assignRole('Siswa');

    return Siswa::factory()->create([
        'user_id' => $user->id,
        'nis' => (string) fake()->unique()->numerify('##########'),
    ]);
}

function validProfileData(array $overrides = []): array
{
    return array_merge([
        'nik' => '1234567890123456',
        'nisn' => '1234567890',
        'tempat_lahir' => 'Jakarta',
        'tanggal_lahir' => '2010-01-01',
        'jenis_kelamin' => 'L',
        'alamat' => 'Jl. Test No. 123',
        'asal_sekolah' => 'SD Test',
        'npsn_sekolah_asal' => '12345678',
        'tahun_lulus' => '2024',
        'nama_orang_tua' => 'Parent Name',
        'pekerjaan_orang_tua' => 'PNS',
        'nomor_hp_orang_tua' => '081234567890',
        'email_orang_tua' => 'parent@test.com',
    ], $overrides);
}

// ===== Admin Profile Update Tests =====

test('admin can update siswa profile', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();
    SiswaProfile::factory()->create(['siswa_id' => $siswa->id]);

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData());

    $response->assertRedirect();
    $this->assertDatabaseHas('siswa_profiles', [
        'siswa_id' => $siswa->id,
        'nik' => '1234567890123456',
        'nisn' => '1234567890',
    ]);
});

test('admin profile update creates profile if not exists', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();

    $this->assertDatabaseMissing('siswa_profiles', ['siswa_id' => $siswa->id]);

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData());

    $response->assertRedirect();
    $this->assertDatabaseHas('siswa_profiles', [
        'siswa_id' => $siswa->id,
        'nik' => '1234567890123456',
    ]);
});

// ===== Siswa Self-Service Profile Update Tests =====

test('siswa can update own profile', function () {
    $siswa = createSiswaWithUser();
    SiswaProfile::factory()->create(['siswa_id' => $siswa->id]);

    $response = $this->actingAs($siswa->user)->put('/siswa/profile', validProfileData());

    $response->assertRedirect();
    $this->assertDatabaseHas('siswa_profiles', [
        'siswa_id' => $siswa->id,
        'nik' => '1234567890123456',
    ]);
});

// ===== PPDB Data Copy Tests =====

test('ppdb accept copies data to siswa profile', function () {
    Role::firstOrCreate(['name' => 'Panitia PPDB']);
    $admin = User::factory()->create()->assignRole('Panitia PPDB');

    $registration = PpdbRegistration::factory()->create([
        'status' => 'verified',
        'nik' => '9876543210987654',
        'nisn' => '1122334455',
        'tempat_lahir' => 'Bandung',
        'tanggal_lahir' => '2010-06-15',
        'jenis_kelamin' => 'P',
        'alamat' => 'Jl. Merdeka No. 10',
        'asal_sekolah' => 'SDN 1 Bandung',
        'npsn_sekolah_asal' => '12345678',
        'tahun_lulus' => '2024',
        'nama_orang_tua' => 'Budi Santoso',
        'pekerjaan_orang_tua' => 'Wiraswasta',
        'nomor_hp_orang_tua' => '081298765432',
        'email_orang_tua' => 'budi@test.com',
    ]);

    $this->actingAs($admin)->post("/admin/ppdb/{$registration->id}/accept");

    $this->assertDatabaseHas('siswa_profiles', [
        'nik' => '9876543210987654',
        'nisn' => '1122334455',
        'tempat_lahir' => 'Bandung',
        'tanggal_lahir' => '2010-06-15',
        'jenis_kelamin' => 'P',
        'alamat' => 'Jl. Merdeka No. 10',
        'asal_sekolah' => 'SDN 1 Bandung',
        'nama_orang_tua' => 'Budi Santoso',
        'pekerjaan_orang_tua' => 'Wiraswasta',
        'nomor_hp_orang_tua' => '081298765432',
        'email_orang_tua' => 'budi@test.com',
    ]);
});

// ===== Authorization Tests =====

test('unauthorized user cannot access admin profile update', function () {
    $user = User::factory()->create();
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($user)->put("/admin/siswa/{$siswa->id}/profile", validProfileData());

    $response->assertForbidden();
});

test('non-siswa cannot access siswa profile update', function () {
    $user = User::factory()->create();
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($user)->put('/siswa/profile', validProfileData());

    $response->assertForbidden();
});

// ===== Validation Tests =====

test('profile validation rejects invalid nik', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData(['nik' => '123']));

    $response->assertSessionHasErrors(['nik']);
});

test('profile validation rejects invalid nisn', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData(['nisn' => '123']));

    $response->assertSessionHasErrors(['nisn']);
});

test('profile validation rejects invalid jenis kelamin', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData(['jenis_kelamin' => 'X']));

    $response->assertSessionHasErrors(['jenis_kelamin']);
});

// ===== Show Page Profile Data Tests =====

test('admin siswa show page includes profile data', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();
    SiswaProfile::factory()->create([
        'siswa_id' => $siswa->id,
        'nik' => '5555666677778888',
    ]);

    $response = $this->actingAs($admin)->get("/admin/siswa/{$siswa->id}");

    $response->assertSuccessful();
    $response->assertInertia(fn ($page) => $page
        ->where('siswa.profile.nik', '5555666677778888')
    );
});

// ===== Validation Error Message Tests =====

test('profile validation returns custom error message for invalid nik', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData(['nik' => '123']));

    $response->assertSessionHasErrors(['nik']);
    $errors = session('errors')->get('nik');
    expect($errors[0])->toBe('NIK harus terdiri dari 16 digit.');
});

test('profile validation returns custom error message for invalid nisn', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData(['nisn' => '123']));

    $response->assertSessionHasErrors(['nisn']);
    $errors = session('errors')->get('nisn');
    expect($errors[0])->toBe('NISN harus terdiri dari 10 digit.');
});

test('profile validation returns custom error message for invalid email', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData(['email_orang_tua' => 'not-an-email']));

    $response->assertSessionHasErrors(['email_orang_tua']);
    $errors = session('errors')->get('email_orang_tua');
    expect($errors[0])->toBe('Format email orang tua tidak valid.');
});

test('profile validation returns custom error message for invalid npsn', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData(['npsn_sekolah_asal' => '123']));

    $response->assertSessionHasErrors(['npsn_sekolah_asal']);
    $errors = session('errors')->get('npsn_sekolah_asal');
    expect($errors[0])->toBe('NPSN sekolah asal harus terdiri dari 8 digit.');
});

test('profile validation returns multiple errors at once', function () {
    $admin = User::factory()->create()->assignRole('Super Admin');
    $siswa = createSiswaWithUser();

    $response = $this->actingAs($admin)->put("/admin/siswa/{$siswa->id}/profile", validProfileData([
        'nik' => '123',
        'nisn' => '999',
        'jenis_kelamin' => 'X',
        'email_orang_tua' => 'invalid',
    ]));

    $response->assertSessionHasErrors(['nik', 'nisn', 'jenis_kelamin', 'email_orang_tua']);
});

test('siswa self-service profile validation rejects invalid data', function () {
    $siswa = createSiswaWithUser();
    SiswaProfile::factory()->create(['siswa_id' => $siswa->id]);

    $response = $this->actingAs($siswa->user)->put('/siswa/profile', validProfileData([
        'nik' => '123',
        'email_orang_tua' => 'not-valid',
    ]));

    $response->assertSessionHasErrors(['nik', 'email_orang_tua']);
});
