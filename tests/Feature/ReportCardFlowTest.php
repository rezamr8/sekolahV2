<?php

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

use function Pest\Laravel\actingAs;

beforeEach(function () {
    Role::firstOrCreate(['name' => 'Guru']);
    Role::firstOrCreate(['name' => 'Siswa']);
    Role::firstOrCreate(['name' => 'Super Admin']);
    Role::firstOrCreate(['name' => 'Staf Akademik']);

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

    // Guru pengampu
    $guruUser = User::factory()->create();
    $guruUser->assignRole('Guru');
    $this->guru = Guru::factory()->create(['user_id' => $guruUser->id]);

    $this->subject = Subject::factory()->create([
        'code' => 'MTK',
        'name' => 'Matematika',
    ]);

    // Siswa
    $siswaUser = User::factory()->create();
    $siswaUser->assignRole('Siswa');
    $this->siswa = Siswa::factory()->create([
        'user_id' => $siswaUser->id,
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

    // Super Admin
    $adminUser = User::factory()->create();
    $adminUser->assignRole('Super Admin');
    $this->admin = $adminUser;
});

// ============================================================
// Simulasi E2E: Guru input nilai → Admin override & publish → Siswa lihat rapor
// ============================================================

test('simulasi alur lengkap input nilai sampai raport akhir', function () {
    // ---------- TAHAP 1: Guru input nilai harian ----------
    actingAs($this->guru->user)
        ->post("/guru/grades/{$this->rombel->id}/{$this->subject->id}", [
            'semester' => 1,
            'type' => 'harian',
            'tahun_ajaran_id' => $this->tahunAjaran->id,
            'grades' => [
                ['siswa_id' => $this->siswa->id, 'score' => 80, 'notes' => null],
            ],
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('grades', [
        'siswa_id' => $this->siswa->id,
        'subject_id' => $this->subject->id,
        'rombel_id' => $this->rombel->id,
        'type' => 'harian',
        'score' => 80,
    ]);

    // ---------- TAHAP 2: Guru input nilai UTS ----------
    actingAs($this->guru->user)
        ->post("/guru/grades/{$this->rombel->id}/{$this->subject->id}", [
            'semester' => 1,
            'type' => 'uts',
            'tahun_ajaran_id' => $this->tahunAjaran->id,
            'grades' => [
                ['siswa_id' => $this->siswa->id, 'score' => 90, 'notes' => null],
            ],
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('grades', [
        'siswa_id' => $this->siswa->id,
        'type' => 'uts',
        'score' => 90,
    ]);

    // ---------- TAHAP 3: Guru input nilai UAS ----------
    actingAs($this->guru->user)
        ->post("/guru/grades/{$this->rombel->id}/{$this->subject->id}", [
            'semester' => 1,
            'type' => 'uas',
            'tahun_ajaran_id' => $this->tahunAjaran->id,
            'grades' => [
                ['siswa_id' => $this->siswa->id, 'score' => 70, 'notes' => null],
            ],
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('grades', [
        'siswa_id' => $this->siswa->id,
        'type' => 'uas',
        'score' => 70,
    ]);

    // Verifikasi: semua tipe nilai tersimpan (3 records)
    expect(Grade::where('siswa_id', $this->siswa->id)->count())->toBe(3);

    // ---------- TAHAP 4: Admin buka halaman raport, lihat rekap nilai ----------
    $response = actingAs($this->admin)
        ->get("/admin/academic/report-cards/{$this->rombel->id}/{$this->siswa->id}");

    $response->assertSuccessful();
    $response->assertInertia(fn (Assert $page) => $page
        ->where('gradeSummaries.0.subject_name', 'Matematika')
        ->where('gradeSummaries.0.scores.harian', 80)
        ->where('gradeSummaries.0.scores.uts', 90)
        ->where('gradeSummaries.0.scores.uas', 70)
        // weighted: (80*40 + 90*30 + 70*30) / 100 = 80
        ->where('gradeSummaries.0.final_score', 80)
        ->where('overallAverage', 80)
        ->has('editableGrades', 3)
    );

    // ---------- TAHAP 5: Admin override nilai UAS (70 → 100) ----------
    $uasGrade = Grade::where('siswa_id', $this->siswa->id)
        ->where('type', 'uas')
        ->first();

    actingAs($this->admin)
        ->patch("/admin/academic/grades/{$uasGrade->id}", [
            'score' => 100,
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('grades', [
        'id' => $uasGrade->id,
        'score' => 100,
    ]);

    // ---------- TAHAP 6: Admin set catatan wali kelas + publish raport ----------
    actingAs($this->admin)
        ->patch("/admin/academic/report-cards/{$this->siswa->id}", [
            'rombel_id' => $this->rombel->id,
            'tahun_ajaran_id' => $this->tahunAjaran->id,
            'semester' => 1,
            'catatan_wali_kelas' => 'Pertahankan prestasimu, terus belajar!',
            'status' => 'published',
            'is_locked' => false,
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('report_cards', [
        'siswa_id' => $this->siswa->id,
        'rombel_id' => $this->rombel->id,
        'semester' => 1,
        'status' => 'published',
        'catatan_wali_kelas' => 'Pertahankan prestasimu, terus belajar!',
    ]);

    // ---------- TAHAP 7: Siswa lihat raport akhir ----------
    $response = actingAs($this->siswa->user)
        ->get('/siswa/report-cards?semester=1');

    $response->assertSuccessful();
    $response->assertInertia(fn (Assert $page) => $page
        ->where('reportCard.status', 'published')
        ->where('reportCard.catatan_wali_kelas', 'Pertahankan prestasimu, terus belajar!')
        ->where('gradeSummaries.0.subject_name', 'Matematika')
        ->where('gradeSummaries.0.scores.harian', 80)
        ->where('gradeSummaries.0.scores.uts', 90)
        ->where('gradeSummaries.0.scores.uas', 100)
        // weighted setelah override: (80*40 + 90*30 + 100*30) / 100 = 89
        ->where('gradeSummaries.0.final_score', 89)
        ->where('overallAverage', 89)
    );
});

// ============================================================
// Negative cases
// ============================================================

test('guru lain tidak bisa input nilai pada rombel+subject yang tidak diampu', function () {
    $otherUser = User::factory()->create();
    $otherUser->assignRole('Guru');
    $otherGuru = Guru::factory()->create(['user_id' => $otherUser->id]);

    actingAs($otherGuru->user)
        ->post("/guru/grades/{$this->rombel->id}/{$this->subject->id}", [
            'semester' => 1,
            'type' => 'harian',
            'tahun_ajaran_id' => $this->tahunAjaran->id,
            'grades' => [
                ['siswa_id' => $this->siswa->id, 'score' => 50, 'notes' => null],
            ],
        ])
        ->assertForbidden();

    $this->assertDatabaseMissing('grades', [
        'siswa_id' => $this->siswa->id,
        'guru_id' => $otherGuru->id,
    ]);
});

test('siswa tidak bisa lihat raport jika status masih draft', function () {
    ReportCard::create([
        'siswa_id' => $this->siswa->id,
        'rombel_id' => $this->rombel->id,
        'tahun_ajaran_id' => $this->tahunAjaran->id,
        'semester' => 1,
        'status' => 'draft',
        'is_locked' => false,
        'catatan_wali_kelas' => null,
    ]);

    $response = actingAs($this->siswa->user)
        ->get('/siswa/report-cards?semester=1');

    $response->assertSuccessful();
    $response->assertInertia(fn (Assert $page) => $page
        ->where('reportCard', null)
    );
});

test('admin tidak bisa override nilai dengan score di luar rentang 0-100', function () {
    $grade = Grade::create([
        'siswa_id' => $this->siswa->id,
        'subject_id' => $this->subject->id,
        'rombel_id' => $this->rombel->id,
        'guru_id' => $this->guru->id,
        'type' => 'harian',
        'score' => 75,
        'semester' => 1,
        'tahun_ajaran_id' => $this->tahunAjaran->id,
    ]);

    actingAs($this->admin)
        ->patch("/admin/academic/grades/{$grade->id}", ['score' => 150])
        ->assertSessionHasErrors(['score']);

    $this->assertDatabaseHas('grades', [
        'id' => $grade->id,
        'score' => 75, // tidak berubah
    ]);
});

test('guru tidak bisa override nilai via admin route (hanya Super Admin/Staf Akademik)', function () {
    $grade = Grade::create([
        'siswa_id' => $this->siswa->id,
        'subject_id' => $this->subject->id,
        'rombel_id' => $this->rombel->id,
        'guru_id' => $this->guru->id,
        'type' => 'harian',
        'score' => 75,
        'semester' => 1,
        'tahun_ajaran_id' => $this->tahunAjaran->id,
    ]);

    actingAs($this->guru->user)
        ->patch("/admin/academic/grades/{$grade->id}", ['score' => 90])
        ->assertForbidden();

    $this->assertDatabaseHas('grades', [
        'id' => $grade->id,
        'score' => 75, // tidak berubah
    ]);
});
