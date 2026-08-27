<?php

use App\Models\PpdbRegistration;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    Storage::fake('public');
    Notification::fake();

    Role::firstOrCreate(['name' => 'Super Admin']);
    Role::firstOrCreate(['name' => 'Panitia PPDB']);
    Role::firstOrCreate(['name' => 'Siswa']);
    Role::firstOrCreate(['name' => 'Orang Tua']);
    Role::firstOrCreate(['name' => 'Siswa/Wali']);
});

// ===== Page Rendering Tests =====

test('ppdb registration page can be rendered', function () {
    $response = $this->get('/ppdb/register');

    $response->assertSuccessful();
});

test('ppdb success page can be rendered with registration number', function () {
    $registration = PpdbRegistration::factory()->create([
        'registration_number' => 'REG-20260317-ABC12',
        'name' => 'Test Student',
    ]);

    $response = $this->get("/ppdb/success/{$registration->registration_number}");

    $response->assertSuccessful();
});

// ===== Form Validation Tests =====

test('ppdb registration requires all required fields', function () {
    $response = $this->post('/ppdb/register', []);

    $response->assertSessionHasErrors([
        'name',
        'nik',
        'tempat_lahir',
        'tanggal_lahir',
        'jenis_kelamin',
        'alamat',
        'asal_sekolah',
        'nama_orang_tua',
        'telepon',
        'ijazah',
        'skhun',
        'kartu_keluarga',
        'akta_kelahiran',
        'foto',
    ]);
});

test('ppdb registration requires valid nik format exactly 16 digits', function () {
    $data = validPPDBData(['nik' => '123']);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['nik']);
});

test('ppdb registration requires unique nik', function () {
    PpdbRegistration::factory()->create([
        'nik' => '1234567890123456',
    ]);

    $data = validPPDBData(['nik' => '1234567890123456']);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['nik']);
});

test('ppdb registration requires nisn to be exactly 10 digits when provided', function () {
    $data = validPPDBData(['nisn' => '123']);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['nisn']);
});

test('ppdb registration requires valid date of birth', function () {
    $data = validPPDBData(['tanggal_lahir' => 'invalid-date']);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['tanggal_lahir']);
});

test('ppdb registration requires valid gender', function () {
    $data = validPPDBData(['jenis_kelamin' => 'X']);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['jenis_kelamin']);
});

test('ppdb registration requires npsn to be 8 digits when provided', function () {
    $data = validPPDBData(['npsn_sekolah_asal' => '123']);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['npsn_sekolah_asal']);
});

test('ppdb registration requires valid email format when provided', function () {
    $data = validPPDBData(['email_orang_tua' => 'invalid-email']);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['email_orang_tua']);
});

// ===== File Upload Validation Tests =====

test('ppdb registration requires all document files', function () {
    $data = array_merge(validPPDBData(), [
        'ijazah' => null,
        'skhun' => null,
        'kartu_keluarga' => null,
        'akta_kelahiran' => null,
        'foto' => null,
    ]);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors([
        'ijazah',
        'skhun',
        'kartu_keluarga',
        'akta_kelahiran',
        'foto',
    ]);
});

test('ppdb registration validates file size maximum 5MB', function () {
    $data = validPPDBData([
        'ijazah' => UploadedFile::fake()->create('ijazah.pdf', 6000), // 6MB
    ]);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['ijazah']);
});

test('ppdb registration validates file formats for documents', function () {
    $invalidFormats = [
        'ijazah' => UploadedFile::fake()->create('ijazah.exe', 1000),
        'skhun' => UploadedFile::fake()->create('skhun.doc', 1000),
        'kartu_keluarga' => UploadedFile::fake()->create('kk.zip', 1000),
    ];

    foreach ($invalidFormats as $field => $file) {
        $data = validPPDBData([$field => $file]);

        $response = $this->post('/ppdb/register', $data);

        $response->assertSessionHasErrors([$field]);
    }
});

test('ppdb registration validates photo format only jpg and png', function () {
    $data = validPPDBData([
        'foto' => UploadedFile::fake()->create('foto.pdf', 1000),
    ]);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['foto']);
});

test('ppdb registration accepts pdf format for documents', function () {
    $data = validPPDBData([
        'ijazah' => UploadedFile::fake()->create('ijazah.pdf', 1000),
        'skhun' => UploadedFile::fake()->create('skhun.pdf', 1000),
        'kartu_keluarga' => UploadedFile::fake()->create('kk.pdf', 1000),
        'akta_kelahiran' => UploadedFile::fake()->create('akta.pdf', 1000),
    ]);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasNoErrors();
});

test('ppdb registration accepts jpg and png format for documents', function () {
    $data = validPPDBData([
        'ijazah' => UploadedFile::fake()->image('ijazah.jpg'),
        'skhun' => UploadedFile::fake()->image('skhun.png'),
        'kartu_keluarga' => UploadedFile::fake()->image('kk.jpeg'),
        'akta_kelahiran' => UploadedFile::fake()->image('akta.jpg'),
        'foto' => UploadedFile::fake()->image('foto.png'),
    ]);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasNoErrors();
});

// ===== Successful Registration Tests =====

test('user can register for ppdb with all required data and documents', function () {
    $data = validPPDBData();

    $response = $this->post('/ppdb/register', $data);

    $response->assertRedirect();

    $this->assertDatabaseHas('ppdb_registrations', [
        'name' => 'John Doe',
        'nik' => '1234567890123456',
        'status' => 'pending',
    ]);

    $registration = PpdbRegistration::where('nik', '1234567890123456')->first();

    expect($registration->hasMedia('ijazah'))->toBeTrue();
    expect($registration->hasMedia('skhun'))->toBeTrue();
    expect($registration->hasMedia('kartu_keluarga'))->toBeTrue();
    expect($registration->hasMedia('akta_kelahiran'))->toBeTrue();
    expect($registration->hasMedia('foto'))->toBeTrue();
    expect($registration->registration_number)->not->toBeNull();
});

test('ppdb registration generates unique registration number', function () {
    $data1 = validPPDBData(['nik' => '1111111111111111']);
    $data2 = validPPDBData(['nik' => '2222222222222222']);

    $this->post('/ppdb/register', $data1);
    $this->post('/ppdb/register', $data2);

    $reg1 = PpdbRegistration::where('nik', '1111111111111111')->first();
    $reg2 = PpdbRegistration::where('nik', '2222222222222222')->first();

    expect($reg1->registration_number)->not->toBe($reg2->registration_number);
});

test('ppdb registration redirects to success page after submission', function () {
    $data = validPPDBData();

    $response = $this->post('/ppdb/register', $data);

    $registration = PpdbRegistration::where('nik', '1234567890123456')->first();

    $response->assertRedirectContains('/ppdb/success/'.$registration->registration_number);
});

test('ppdb registration sets default status to pending', function () {
    $data = validPPDBData();

    $this->post('/ppdb/register', $data);

    $registration = PpdbRegistration::where('nik', '1234567890123456')->first();

    expect($registration->status)->toBe('pending');
});

// ===== Admin Verification Tests =====

test('admin can verify ppdb registration', function () {
    $admin = User::factory()->create()->assignRole('Panitia PPDB');
    $registration = PpdbRegistration::factory()->create(['status' => 'pending']);

    $response = $this->actingAs($admin)->post("/admin/ppdb/{$registration->id}/verify");

    $response->assertRedirect();
    expect($registration->fresh()->status)->toBe('verified');
});

test('unauthorized user cannot verify registration', function () {
    $user = User::factory()->create();
    $registration = PpdbRegistration::factory()->create(['status' => 'pending']);

    $response = $this->actingAs($user)->post("/admin/ppdb/{$registration->id}/verify");

    $response->assertForbidden();
    expect($registration->fresh()->status)->toBe('pending');
});

test('admin cannot verify already verified registration', function () {
    $admin = User::factory()->create()->assignRole('Panitia PPDB');
    $registration = PpdbRegistration::factory()->create(['status' => 'verified']);

    $response = $this->actingAs($admin)->post("/admin/ppdb/{$registration->id}/verify");

    $response->assertRedirect();
    expect($registration->fresh()->status)->toBe('verified');
});

// ===== Admin Acceptance Tests =====

test('admin can accept ppdb registration after verification', function () {
    $admin = User::factory()->create()->assignRole('Panitia PPDB');
    $registration = PpdbRegistration::factory()->create(['status' => 'verified']);

    $response = $this->actingAs($admin)->post("/admin/ppdb/{$registration->id}/accept");

    $response->assertRedirect();
    expect($registration->fresh()->status)->toBe('accepted');
    expect($registration->fresh()->user_id)->not->toBeNull();
});

test('admin cannot accept pending registration', function () {
    $admin = User::factory()->create()->assignRole('Panitia PPDB');
    $registration = PpdbRegistration::factory()->create(['status' => 'pending']);

    $response = $this->actingAs($admin)->post("/admin/ppdb/{$registration->id}/accept");

    $response->assertRedirect();
    expect($registration->fresh()->status)->toBe('pending');
    expect($registration->fresh()->user_id)->toBeNull();
});

test('accepted registration creates user account with correct role', function () {
    $admin = User::factory()->create()->assignRole('Panitia PPDB');
    $registration = PpdbRegistration::factory()->create([
        'status' => 'verified',
        'nik' => '9876543210987654',
    ]);

    $this->actingAs($admin)->post("/admin/ppdb/{$registration->id}/accept");

    expect($registration->fresh()->user_id)->not->toBeNull();

    $user = User::find($registration->fresh()->user_id);

    expect($user)->not->toBeNull()
        ->and($user->hasRole('Siswa'))->toBeTrue();
});

// ===== Edge Cases Tests =====

test('ppdb registration allows optional fields to be empty', function () {
    $data = array_merge(validPPDBData(), [
        'nisn' => '',
        'npsn_sekolah_asal' => '',
        'pekerjaan_orang_tua' => '',
        'nomor_hp_orang_tua' => '',
        'email_orang_tua' => '',
    ]);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasNoErrors([
        'nisn',
        'npsn_sekolah_asal',
        'pekerjaan_orang_tua',
        'nomor_hp_orang_tua',
        'email_orang_tua',
    ]);
});

test('ppdb registration handles special characters in name', function () {
    $data = validPPDBData(['name' => 'Muhammad Rizky Abdullah Jr.']);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasNoErrors(['name']);

    $this->assertDatabaseHas('ppdb_registrations', [
        'name' => 'Muhammad Rizky Abdullah Jr.',
    ]);
});

test('ppdb registration handles long addresses', function () {
    $longAddress = 'Jl. Pendidikan No. 123, RT 01 RW 02, Kelurahan Sekolah, Kecamatan Belajar, Kota Jakarta Pusat, Provinsi DKI Jakarta, Kode Pos 10110';

    $data = validPPDBData(['alamat' => $longAddress]);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasNoErrors(['alamat']);
});

test('ppdb registration validates year_lulus is reasonable', function () {
    $data = validPPDBData(['tahun_lulus' => '1900']);

    $response = $this->post('/ppdb/register', $data);

    $response->assertSessionHasErrors(['tahun_lulus']);
});

test('ppdb registration accepts phone numbers with various formats', function () {
    $phoneNumbers = [
        '081234567890',
        '6281234567890',
        '+6281234567890',
        '0812-3456-7890',
    ];

    foreach ($phoneNumbers as $index => $phoneNumber) {
        $uniqueNik = '1234567890123'.str_pad($index, 3, '0', STR_PAD_LEFT);
        $data = validPPDBData([
            'telepon' => $phoneNumber,
            'nik' => $uniqueNik,
        ]);

        $response = $this->post('/ppdb/register', $data);

        $response->assertSessionHasNoErrors(['telepon']);
    }
});

test('admin can search and filter ppdb registrations', function () {
    $admin = User::factory()->create()->assignRole('Panitia PPDB');

    PpdbRegistration::factory()->create([
        'name' => 'Budi Santoso',
        'registration_number' => 'REG-20260101-BUDI1',
        'status' => 'pending',
    ]);

    PpdbRegistration::factory()->create([
        'name' => 'Siti Rahma',
        'registration_number' => 'REG-20260101-SITI1',
        'status' => 'verified',
    ]);

    // Test search by name
    $response = $this->actingAs($admin)->get('/admin/ppdb?search=Budi');
    $response->assertSuccessful();
    $response->assertInertia(fn ($page) => $page
        ->component('ppdb/index')
        ->has('registrations.data', 1)
        ->where('registrations.data.0.name', 'Budi Santoso')
    );

    // Test filter by status
    $responseStatus = $this->actingAs($admin)->get('/admin/ppdb?status=verified');
    $responseStatus->assertSuccessful();
    $responseStatus->assertInertia(fn ($page) => $page
        ->component('ppdb/index')
        ->has('registrations.data', 1)
        ->where('registrations.data.0.name', 'Siti Rahma')
    );
});

// ===== Helper Functions =====

function validPPDBData(array $overrides = []): array
{
    return array_merge([
        'name' => 'John Doe',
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
        'telepon' => '081234567890',
        'nomor_hp_orang_tua' => '',
        'email_orang_tua' => '',
        'pekerjaan_orang_tua' => '',
        'ijazah' => UploadedFile::fake()->create('ijazah.pdf', 1000),
        'skhun' => UploadedFile::fake()->create('skhun.pdf', 1000),
        'kartu_keluarga' => UploadedFile::fake()->create('kk.pdf', 1000),
        'akta_kelahiran' => UploadedFile::fake()->create('akta.pdf', 1000),
        'foto' => UploadedFile::fake()->image('foto.jpg'),
    ], $overrides);
}
