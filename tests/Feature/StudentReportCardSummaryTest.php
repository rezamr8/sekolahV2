<?php

use App\Models\Attendance;
use App\Models\Grade;
use App\Models\Guru;
use App\Models\ReportCard;
use App\Models\Rombel;
use App\Models\Schedule;
use App\Models\Semester;
use App\Models\Siswa;
use App\Models\Subject;
use App\Models\TahunAjaran;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    Role::firstOrCreate(['name' => 'Siswa']);

    $this->tahunAjaran = TahunAjaran::create([
        'name' => '2026/2027',
        'is_active' => true,
        'is_ppdb_selective' => false,
    ]);

    $this->semester = Semester::create([
        'tahun_ajaran_id' => $this->tahunAjaran->id,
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
    ]);

    $teacherUser = User::factory()->create();
    $this->guru = Guru::factory()->create([
        'user_id' => $teacherUser->id,
    ]);

    $this->subject = Subject::factory()->create([
        'name' => 'Matematika',
    ]);

    $studentUser = User::factory()->create();
    $studentUser->assignRole('Siswa');

    $this->siswa = Siswa::factory()->create([
        'user_id' => $studentUser->id,
        'nis' => '20260001',
    ]);

    $this->rombel = Rombel::create([
        'tahun_ajaran_id' => $this->tahunAjaran->id,
        'guru_id' => $this->guru->id,
        'tingkat' => 10,
        'name' => 'X-A',
    ]);

    $this->rombel->siswas()->attach($this->siswa->id);

    $this->schedule = Schedule::create([
        'rombel_id' => $this->rombel->id,
        'subject_id' => $this->subject->id,
        'guru_id' => $this->guru->id,
        'day' => 'Senin',
        'start_time' => '08:00',
        'end_time' => '08:45',
    ]);

    ReportCard::create([
        'siswa_id' => $this->siswa->id,
        'rombel_id' => $this->rombel->id,
        'tahun_ajaran_id' => $this->tahunAjaran->id,
        'semester' => 1,
        'is_locked' => false,
        'catatan_wali_kelas' => 'Terus pertahankan performa.',
        'status' => 'published',
    ]);

    Grade::create([
        'siswa_id' => $this->siswa->id,
        'subject_id' => $this->subject->id,
        'rombel_id' => $this->rombel->id,
        'guru_id' => $this->guru->id,
        'type' => 'harian',
        'score' => 80,
        'semester' => 1,
        'tahun_ajaran_id' => $this->tahunAjaran->id,
    ]);

    Grade::create([
        'siswa_id' => $this->siswa->id,
        'subject_id' => $this->subject->id,
        'rombel_id' => $this->rombel->id,
        'guru_id' => $this->guru->id,
        'type' => 'uts',
        'score' => 90,
        'semester' => 1,
        'tahun_ajaran_id' => $this->tahunAjaran->id,
    ]);

    Grade::create([
        'siswa_id' => $this->siswa->id,
        'subject_id' => $this->subject->id,
        'rombel_id' => $this->rombel->id,
        'guru_id' => $this->guru->id,
        'type' => 'uas',
        'score' => 70,
        'semester' => 1,
        'tahun_ajaran_id' => $this->tahunAjaran->id,
    ]);

    Attendance::create([
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->guru->id,
        'siswa_id' => $this->siswa->id,
        'date' => '2026-08-01',
        'status' => 'sakit',
        'notes' => null,
    ]);

    Attendance::create([
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->guru->id,
        'siswa_id' => $this->siswa->id,
        'date' => '2027-01-10',
        'status' => 'alpa',
        'notes' => null,
    ]);
});

test('student report card page uses active semester weights and attendance period', function () {
    $response = $this->actingAs($this->siswa->user)->get('/siswa/report-cards?semester=1');

    $response->assertSuccessful();
    $response->assertInertia(fn (Assert $page) => $page
        ->where('selectedSemester.name', 'Semester Ganjil')
        ->where('gradeSummaries.0.subject_name', 'Matematika')
        ->where('gradeSummaries.0.final_score', 80)
        ->where('overallAverage', 80)
        ->where('attendanceRecap.sakit', 1)
        ->where('attendanceRecap.alpa', 0)
    );
});
