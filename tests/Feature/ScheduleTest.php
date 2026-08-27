<?php

use App\Models\Guru;
use App\Models\Rombel;
use App\Models\Schedule;
use App\Models\Subject;
use App\Models\TahunAjaran;
use App\Models\User;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    Role::firstOrCreate(['name' => 'Super Admin']);
    Role::firstOrCreate(['name' => 'Staf Akademik']);
    Role::firstOrCreate(['name' => 'Guru']);

    $this->tahunAjaran = TahunAjaran::create(['name' => '2024/2025', 'is_active' => true]);
});

function createOperator(): User
{
    $user = User::factory()->create();
    $user->assignRole('Staf Akademik');

    return $user;
}

function createGuruUser(): User
{
    $user = User::factory()->create();
    $user->assignRole('Guru');

    return $user;
}

function createScheduleFixtures(TahunAjaran $tahunAjaran): array
{
    $guruUser = User::factory()->create(['name' => 'Guru Test']);
    $guru = Guru::create([
        'user_id' => $guruUser->id,
        'nip' => '1980'.rand(10000000, 99999999),
        'is_active' => true,
    ]);

    $subject = Subject::factory()->create(['code' => 'TST', 'name' => 'Test Subject']);

    $rombel = Rombel::create([
        'tahun_ajaran_id' => $tahunAjaran->id,
        'guru_id' => $guru->id,
        'tingkat' => 10,
        'name' => 'X-A',
    ]);

    return [$guru, $subject, $rombel];
}

// ===== View =====

test('operator can view jadwal page', function () {
    $user = createOperator();

    $response = $this->actingAs($user)->get('/admin/academic/jadwal');

    $response->assertSuccessful();
});

test('guru can view jadwal page', function () {
    $user = createGuruUser();

    $response = $this->actingAs($user)->get('/admin/academic/jadwal');

    $response->assertSuccessful();
});

// ===== Store =====

test('operator can create schedule', function () {
    $user = createOperator();
    [$guru, $subject, $rombel] = createScheduleFixtures($this->tahunAjaran);

    $response = $this->actingAs($user)->post('/admin/academic/jadwal', [
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Senin',
        'start_time' => '08:00',
        'end_time' => '08:45',
    ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('schedules', [
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Senin',
    ]);
});

test('guru cannot create schedule', function () {
    $user = createGuruUser();

    $response = $this->actingAs($user)->post('/admin/academic/jadwal', []);

    $response->assertForbidden();
});

// ===== Conflict Detection =====

test('cannot create schedule with guru time conflict', function () {
    $user = createOperator();
    [$guru, $subject, $rombel] = createScheduleFixtures($this->tahunAjaran);

    Schedule::create([
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Senin',
        'start_time' => '08:00',
        'end_time' => '08:45',
    ]);

    $rombel2 = Rombel::create([
        'tahun_ajaran_id' => $this->tahunAjaran->id,
        'guru_id' => $guru->id,
        'tingkat' => 11,
        'name' => 'XI-A',
    ]);

    $response = $this->actingAs($user)->post('/admin/academic/jadwal', [
        'rombel_id' => $rombel2->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Senin',
        'start_time' => '08:30',
        'end_time' => '09:15',
    ]);

    $response->assertSessionHasErrors(['guru_id']);
});

test('cannot create schedule with rombel time conflict', function () {
    $user = createOperator();
    [$guru, $subject, $rombel] = createScheduleFixtures($this->tahunAjaran);

    Schedule::create([
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Selasa',
        'start_time' => '08:00',
        'end_time' => '08:45',
    ]);

    $guruUser2 = User::factory()->create(['name' => 'Guru 2']);
    $guru2 = Guru::create([
        'user_id' => $guruUser2->id,
        'nip' => '1981'.rand(10000000, 99999999),
        'is_active' => true,
    ]);

    $subject2 = Subject::factory()->create(['code' => 'TS2', 'name' => 'Test2']);

    $response = $this->actingAs($user)->post('/admin/academic/jadwal', [
        'rombel_id' => $rombel->id,
        'subject_id' => $subject2->id,
        'guru_id' => $guru2->id,
        'day' => 'Selasa',
        'start_time' => '08:00',
        'end_time' => '08:45',
    ]);

    $response->assertSessionHasErrors(['rombel_id']);
});

// ===== Update (Drag & Drop) =====

test('operator can update schedule day and time via drag', function () {
    $user = createOperator();
    [$guru, $subject, $rombel] = createScheduleFixtures($this->tahunAjaran);

    $schedule = Schedule::create([
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Senin',
        'start_time' => '08:00',
        'end_time' => '08:45',
    ]);

    $response = $this->actingAs($user)->put("/admin/academic/jadwal/{$schedule->id}", [
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Rabu',
        'start_time' => '10:00',
        'end_time' => '10:45',
    ]);

    $response->assertRedirect();
    expect($schedule->fresh()->day)->toBe('Rabu');
    expect($schedule->fresh()->start_time)->toBe('10:00:00');
});

// ===== Delete =====

test('operator can delete schedule', function () {
    $user = createOperator();
    [$guru, $subject, $rombel] = createScheduleFixtures($this->tahunAjaran);

    $schedule = Schedule::create([
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Kamis',
        'start_time' => '07:00',
        'end_time' => '07:45',
    ]);

    $response = $this->actingAs($user)->delete("/admin/academic/jadwal/{$schedule->id}");

    $response->assertRedirect();
    $this->assertDatabaseMissing('schedules', ['id' => $schedule->id]);
});

test('guru cannot delete schedule', function () {
    $user = createGuruUser();
    [$guru, $subject, $rombel] = createScheduleFixtures($this->tahunAjaran);

    $schedule = Schedule::create([
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Jumat',
        'start_time' => '07:00',
        'end_time' => '07:45',
    ]);

    $response = $this->actingAs($user)->delete("/admin/academic/jadwal/{$schedule->id}");

    $response->assertForbidden();
});

// ===== Validation =====

test('schedule requires all fields', function () {
    $user = createOperator();

    $response = $this->actingAs($user)->post('/admin/academic/jadwal', []);

    $response->assertSessionHasErrors(['rombel_id', 'subject_id', 'guru_id', 'day', 'start_time', 'end_time']);
});

test('schedule end time must be after start time', function () {
    $user = createOperator();
    [$guru, $subject, $rombel] = createScheduleFixtures($this->tahunAjaran);

    $response = $this->actingAs($user)->post('/admin/academic/jadwal', [
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Senin',
        'start_time' => '09:00',
        'end_time' => '08:00',
    ]);

    $response->assertSessionHasErrors(['end_time']);
});

test('schedule day must be valid', function () {
    $user = createOperator();
    [$guru, $subject, $rombel] = createScheduleFixtures($this->tahunAjaran);

    $response = $this->actingAs($user)->post('/admin/academic/jadwal', [
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Minggu',
        'start_time' => '08:00',
        'end_time' => '08:45',
    ]);

    $response->assertSessionHasErrors(['day']);
});

// ===== Tahun Ajaran Isolation =====

test('cannot view schedules for rombel from inactive tahun ajaran', function () {
    $user = createOperator();

    // Buat tahun ajaran lain yang tidak aktif beserta rombelnya.
    $inactiveTahunAjaran = TahunAjaran::create(['name' => '2023/2024', 'is_active' => false]);
    [$guru, $subject, $rombel] = createScheduleFixtures($inactiveTahunAjaran);

    Schedule::create([
        'rombel_id' => $rombel->id,
        'subject_id' => $subject->id,
        'guru_id' => $guru->id,
        'day' => 'Senin',
        'start_time' => '08:00',
        'end_time' => '08:45',
    ]);

    // Akses jadwal dengan rombel_id dari tahun ajaran tidak aktif.
    $response = $this->actingAs($user)->get("/admin/academic/jadwal?rombel_id={$rombel->id}");

    $response->assertSuccessful();
    // Jadwal dari tahun ajaran tidak aktif tidak boleh muncul.
    $response->assertInertia(fn ($page) => $page->where('schedules', []));
});
