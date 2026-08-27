<?php

use App\Models\Guru;
use App\Models\GuruInval;
use App\Models\Rombel;
use App\Models\Schedule;
use App\Models\Siswa;
use App\Models\Subject;
use App\Models\TahunAjaran;
use App\Models\User;
use Spatie\Permission\Models\Role;

use function Pest\Laravel\actingAs;

beforeEach(function () {
    Role::firstOrCreate(['name' => 'Guru']);

    $this->tahunAjaran = TahunAjaran::create([
        'name' => '2026/2027',
        'is_active' => true,
        'is_ppdb_selective' => false,
    ]);

    // Guru utama (pemilik schedule).
    $ownerUser = User::factory()->create();
    $ownerUser->assignRole('Guru');
    $this->owner = Guru::factory()->create(['user_id' => $ownerUser->id]);

    // Guru pengganti (inval).
    $invalUser = User::factory()->create();
    $invalUser->assignRole('Guru');
    $this->inval = Guru::factory()->create(['user_id' => $invalUser->id]);

    // Guru lain yang tidak terkait dengan jadwal ini.
    $otherUser = User::factory()->create();
    $otherUser->assignRole('Guru');
    $this->other = Guru::factory()->create(['user_id' => $otherUser->id]);

    $this->subject = Subject::factory()->create(['code' => 'MTK', 'name' => 'Matematika']);
    $this->otherSubject = Subject::factory()->create(['code' => 'FIS', 'name' => 'Fisika']);

    $this->rombel = Rombel::create([
        'tahun_ajaran_id' => $this->tahunAjaran->id,
        'guru_id' => $this->owner->id,
        'tingkat' => 10,
        'name' => 'X-A',
    ]);

    $siswaUser = User::factory()->create();
    $this->siswa = Siswa::create(['user_id' => $siswaUser->id, 'nis' => '20260001']);
    $this->rombel->siswas()->attach($this->siswa->id);

    $this->schedule = Schedule::create([
        'rombel_id' => $this->rombel->id,
        'subject_id' => $this->subject->id,
        'guru_id' => $this->owner->id,
        'day' => 'Senin',
        'start_time' => '08:00',
        'end_time' => '08:45',
    ]);

    $this->date = '2026-08-03';
});

// ===== Schedule::isTaughtBy =====

test('schedule is taught by its owner', function () {
    expect($this->schedule->isTaughtBy($this->owner, $this->date))->toBeTrue();
});

test('schedule is taught by assigned inval on the matching date', function () {
    GuruInval::create([
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->inval->id,
        'date' => $this->date,
    ]);

    expect($this->schedule->isTaughtBy($this->inval, $this->date))->toBeTrue();
});

test('schedule is not taught by inval on a different date', function () {
    GuruInval::create([
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->inval->id,
        'date' => '2026-08-04',
    ]);

    expect($this->schedule->isTaughtBy($this->inval, '2026-08-10'))->toBeFalse();
});

test('schedule is not taught by an unrelated guru', function () {
    expect($this->schedule->isTaughtBy($this->other, $this->date))->toBeFalse();
});

// ===== Attendance Authorization =====

test('guru owner can view attendance form', function () {
    $response = actingAs($this->owner->user)
        ->get("/guru/jadwal/{$this->schedule->id}/attendance?date={$this->date}");

    $response->assertSuccessful();
});

test('guru inval can view attendance form', function () {
    GuruInval::create([
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->inval->id,
        'date' => $this->date,
    ]);

    $response = actingAs($this->inval->user)
        ->get("/guru/jadwal/{$this->schedule->id}/attendance?date={$this->date}");

    $response->assertSuccessful();
});

test('unrelated guru cannot view attendance form', function () {
    $response = actingAs($this->other->user)
        ->get("/guru/jadwal/{$this->schedule->id}/attendance?date={$this->date}");

    $response->assertForbidden();
});

test('guru owner can store attendance', function () {
    $response = actingAs($this->owner->user)
        ->post("/guru/jadwal/{$this->schedule->id}/attendance", [
            'date' => $this->date,
            'students' => [
                ['id' => $this->siswa->id, 'status' => 'hadir', 'notes' => ''],
            ],
        ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('attendances', [
        'schedule_id' => $this->schedule->id,
        'siswa_id' => $this->siswa->id,
        'date' => $this->date,
        'guru_id' => $this->owner->id,
        'status' => 'hadir',
    ]);
});

test('guru inval can store attendance', function () {
    GuruInval::create([
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->inval->id,
        'date' => $this->date,
    ]);

    $response = actingAs($this->inval->user)
        ->post("/guru/jadwal/{$this->schedule->id}/attendance", [
            'date' => $this->date,
            'students' => [
                ['id' => $this->siswa->id, 'status' => 'sakit', 'notes' => 'Demam'],
            ],
        ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('attendances', [
        'schedule_id' => $this->schedule->id,
        'siswa_id' => $this->siswa->id,
        'date' => $this->date,
        'guru_id' => $this->inval->id,
        'status' => 'sakit',
    ]);
});

test('unrelated guru cannot store attendance', function () {
    $response = actingAs($this->other->user)
        ->post("/guru/jadwal/{$this->schedule->id}/attendance", [
            'date' => $this->date,
            'students' => [
                ['id' => $this->siswa->id, 'status' => 'hadir', 'notes' => ''],
            ],
        ]);

    $response->assertForbidden();
    $this->assertDatabaseMissing('attendances', [
        'schedule_id' => $this->schedule->id,
        'siswa_id' => $this->siswa->id,
        'date' => $this->date,
    ]);
});

// ===== Teaching Journal Authorization =====

test('guru owner can view journal form', function () {
    $response = actingAs($this->owner->user)
        ->get("/guru/jadwal/{$this->schedule->id}/journal?date={$this->date}");

    $response->assertSuccessful();
});

test('guru inval can view journal form', function () {
    GuruInval::create([
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->inval->id,
        'date' => $this->date,
    ]);

    $response = actingAs($this->inval->user)
        ->get("/guru/jadwal/{$this->schedule->id}/journal?date={$this->date}");

    $response->assertSuccessful();
});

test('unrelated guru cannot view journal form', function () {
    $response = actingAs($this->other->user)
        ->get("/guru/jadwal/{$this->schedule->id}/journal?date={$this->date}");

    $response->assertForbidden();
});

test('guru owner can store journal', function () {
    $response = actingAs($this->owner->user)
        ->post("/guru/jadwal/{$this->schedule->id}/journal", [
            'date' => $this->date,
            'topic' => 'Aljabar',
            'description' => 'Pertidaksamaan linear',
        ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('teaching_journals', [
        'schedule_id' => $this->schedule->id,
        'date' => $this->date,
        'guru_id' => $this->owner->id,
        'is_inval' => false,
    ]);
});

test('guru inval can store journal and is_inval flag is set', function () {
    GuruInval::create([
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->inval->id,
        'date' => $this->date,
    ]);

    $response = actingAs($this->inval->user)
        ->post("/guru/jadwal/{$this->schedule->id}/journal", [
            'date' => $this->date,
            'topic' => 'Aljabar',
            'description' => 'Menggantikan pak Owner',
        ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('teaching_journals', [
        'schedule_id' => $this->schedule->id,
        'date' => $this->date,
        'guru_id' => $this->inval->id,
        'is_inval' => true,
    ]);
});

test('unrelated guru cannot store journal', function () {
    $response = actingAs($this->other->user)
        ->post("/guru/jadwal/{$this->schedule->id}/journal", [
            'date' => $this->date,
            'topic' => 'Aljabar',
            'description' => 'Upaya tidak sah',
        ]);

    $response->assertForbidden();
    $this->assertDatabaseMissing('teaching_journals', [
        'schedule_id' => $this->schedule->id,
        'date' => $this->date,
    ]);
});

// ===== Grade Authorization =====

test('guru who teaches the rombel+subject can view grade form', function () {
    $response = actingAs($this->owner->user)
        ->get("/guru/grades/{$this->rombel->id}/{$this->subject->id}");

    $response->assertSuccessful();
});

test('guru who does not teach the rombel+subject cannot view grade form', function () {
    $response = actingAs($this->other->user)
        ->get("/guru/grades/{$this->rombel->id}/{$this->subject->id}");

    $response->assertForbidden();
});

test('guru owner cannot view grade form for a subject they do not teach in that rombel', function () {
    $response = actingAs($this->owner->user)
        ->get("/guru/grades/{$this->rombel->id}/{$this->otherSubject->id}");

    $response->assertForbidden();
});

test('guru who teaches the rombel+subject can store grades', function () {
    $response = actingAs($this->owner->user)
        ->post("/guru/grades/{$this->rombel->id}/{$this->subject->id}", [
            'semester' => 1,
            'type' => 'harian',
            'tahun_ajaran_id' => $this->tahunAjaran->id,
            'grades' => [
                ['siswa_id' => $this->siswa->id, 'score' => 85, 'notes' => null],
            ],
        ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('grades', [
        'siswa_id' => $this->siswa->id,
        'subject_id' => $this->subject->id,
        'rombel_id' => $this->rombel->id,
        'guru_id' => $this->owner->id,
        'score' => 85,
    ]);
});

test('guru who does not teach the rombel+subject cannot store grades', function () {
    $response = actingAs($this->other->user)
        ->post("/guru/grades/{$this->rombel->id}/{$this->subject->id}", [
            'semester' => 1,
            'type' => 'harian',
            'tahun_ajaran_id' => $this->tahunAjaran->id,
            'grades' => [
                ['siswa_id' => $this->siswa->id, 'score' => 75, 'notes' => null],
            ],
        ]);

    $response->assertForbidden();
    $this->assertDatabaseMissing('grades', [
        'siswa_id' => $this->siswa->id,
        'subject_id' => $this->subject->id,
        'rombel_id' => $this->rombel->id,
        'guru_id' => $this->other->id,
    ]);
});
