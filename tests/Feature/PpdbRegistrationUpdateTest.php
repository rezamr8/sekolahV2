<?php

use App\Models\PpdbRegistration;
use App\Models\User;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    $this->admin = User::factory()->create();
    $role = Role::firstOrCreate(['name' => 'Super Admin']);
    $this->admin->assignRole($role);
});

it('can access edit page as admin', function () {
    $registration = PpdbRegistration::factory()->create();

    $response = $this->actingAs($this->admin)->get(route('admin.ppdb.edit', $registration));

    $response->assertStatus(200);
});

it('cannot access edit page as guest', function () {
    $registration = PpdbRegistration::factory()->create();

    $response = $this->get(route('admin.ppdb.edit', $registration));

    $response->assertRedirect('/login');
});

it('can update registration data as admin', function () {
    Storage::fake('media');

    $registration = PpdbRegistration::factory()->create([
        'name' => 'Old Name',
    ]);

    $response = $this->actingAs($this->admin)->post(route('admin.ppdb.update', $registration), [
        'name' => 'New Name',
        'nik' => $registration->nik,
        'nisn' => $registration->nisn,
        'tempat_lahir' => $registration->tempat_lahir,
        'tanggal_lahir' => $registration->tanggal_lahir,
        'jenis_kelamin' => $registration->jenis_kelamin,
        'alamat' => $registration->alamat,
        'asal_sekolah' => $registration->asal_sekolah,
        'npsn_sekolah_asal' => $registration->npsn_sekolah_asal,
        'tahun_lulus' => $registration->tahun_lulus,
        'nama_orang_tua' => $registration->nama_orang_tua,
        'telepon' => $registration->telepon,
        '_method' => 'PUT',
    ]);

    $response->assertRedirect(route('admin.ppdb.show', $registration));

    $this->assertDatabaseHas('ppdb_registrations', [
        'id' => $registration->id,
        'name' => 'New Name',
    ]);
});

it('validates unique nik on update ignoring self', function () {
    $registration1 = PpdbRegistration::factory()->create([
        'nik' => '1234567812345678',
    ]);

    $registration2 = PpdbRegistration::factory()->create([
        'nik' => '8765432187654321',
    ]);

    $response = $this->actingAs($this->admin)->post(route('admin.ppdb.update', $registration1), [
        ...$registration1->toArray(),
        'nik' => '8765432187654321', // nik of registration2
        '_method' => 'PUT',
    ]);

    $response->assertSessionHasErrors('nik');

    // Changing its own name, keeping its own nik should pass
    $response2 = $this->actingAs($this->admin)->post(route('admin.ppdb.update', $registration1), [
        ...$registration1->toArray(),
        'name' => 'Changed Name',
        'nik' => '1234567812345678', // own nik
        '_method' => 'PUT',
    ]);

    $response2->assertSessionHasNoErrors();
});
