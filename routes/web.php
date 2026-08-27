<?php

use App\Http\Controllers\Admin\Academic\GradeController as AdminGradeController;
use App\Http\Controllers\Guru\AttendanceController;
use App\Http\Controllers\Guru\GradeController;
use App\Http\Controllers\Guru\JadwalHarianController;
use App\Http\Controllers\Guru\TeachingJournalController;
use App\Http\Controllers\GuruController;
use App\Http\Controllers\GuruInvalController;
use App\Http\Controllers\KenaikanKelasController;
use App\Http\Controllers\OrangTua\DashboardController as OrangTuaDashboardController;
use App\Http\Controllers\PpdbRegistrationController;
use App\Http\Controllers\RombelController;
use App\Http\Controllers\RombelSiswaController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\SemesterController;
use App\Http\Controllers\Siswa\DashboardController as SiswaDashboardController;
use App\Http\Controllers\Siswa\ProfileController;
use App\Http\Controllers\Siswa\ReportCardController;
use App\Http\Controllers\SiswaController;
use App\Http\Controllers\SubjectController;
use App\Http\Controllers\TahunAjaranController;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::get('/ppdb/register', [PpdbRegistrationController::class, 'create'])->name('ppdb.create');
Route::post('/ppdb/register', [PpdbRegistrationController::class, 'store'])->name('ppdb.store');
Route::get('/ppdb/success/{registration_number}', [PpdbRegistrationController::class, 'success'])->name('ppdb.success');
Route::get('/ppdb/check-status', [PpdbRegistrationController::class, 'checkStatus'])->name('ppdb.check-status');
Route::post('/ppdb/check-status', [PpdbRegistrationController::class, 'fetchStatus'])->name('ppdb.fetch-status');
Route::post('/ppdb/update-score/{ppdbRegistration}', [PpdbRegistrationController::class, 'updateScore'])->name('ppdb.update-score');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // Portal Siswa
    Route::middleware(['role:Siswa'])->group(function () {
        Route::get('/siswa/dashboard', [SiswaDashboardController::class, 'index'])->name('siswa.dashboard');
        Route::get('/siswa/report-cards', [ReportCardController::class, 'index'])->name('siswa.report-cards.index');
        Route::put('/siswa/profile', [ProfileController::class, 'update'])->name('siswa.profile.update');
    });

    // Portal Orang Tua
    Route::middleware(['role:Orang Tua'])->group(function () {
        Route::get('/orang-tua/dashboard', [OrangTuaDashboardController::class, 'index'])->name('orang-tua.dashboard');
    });

    // Portal Guru
    Route::middleware(['role:Guru'])->group(function () {
        Route::get('/guru/jadwal', [JadwalHarianController::class, 'index'])->name('guru.jadwal.index');
        Route::get('/guru/jadwal/{schedule}/attendance', [AttendanceController::class, 'show'])->name('guru.jadwal.attendance.show');
        Route::post('/guru/jadwal/{schedule}/attendance', [AttendanceController::class, 'store'])->name('guru.jadwal.attendance.store');
        Route::get('/guru/jadwal/{schedule}/journal', [TeachingJournalController::class, 'show'])->name('guru.jadwal.journal.show');
        Route::post('/guru/jadwal/{schedule}/journal', [TeachingJournalController::class, 'store'])->name('guru.jadwal.journal.store');

        // Grading
        Route::get('/guru/grades', [GradeController::class, 'index'])->name('guru.grades.index');
        Route::get('/guru/grades/{rombel}/{subject}', [GradeController::class, 'show'])->name('guru.grades.show');
        Route::post('/guru/grades/{rombel}/{subject}', [GradeController::class, 'store'])->name('guru.grades.store');
    });

    // Admin PPDB routes (Super Admin, Panitia PPDB)
    Route::middleware(['role:Super Admin|Panitia PPDB'])->group(function () {
        Route::get('/admin/ppdb', [PpdbRegistrationController::class, 'index'])->name('admin.ppdb.index');
        Route::get('/admin/ppdb/ranking', [PpdbRegistrationController::class, 'ranking'])->name('admin.ppdb.ranking');
        Route::get('/admin/ppdb/{ppdbRegistration}', [PpdbRegistrationController::class, 'show'])->name('admin.ppdb.show');
        Route::post('/admin/ppdb/{ppdbRegistration}/verify', [PpdbRegistrationController::class, 'verify'])->name('admin.ppdb.verify');
        Route::post('/admin/ppdb/{ppdbRegistration}/accept', [PpdbRegistrationController::class, 'accept'])->name('admin.ppdb.accept');
        Route::post('/admin/ppdb/{ppdbRegistration}/reject', [PpdbRegistrationController::class, 'reject'])->name('admin.ppdb.reject');
        Route::post('/admin/ppdb/{ppdbRegistration}/reset-status', [PpdbRegistrationController::class, 'resetStatus'])->name('admin.ppdb.reset-status');
        Route::get('/admin/ppdb/{ppdbRegistration}/edit', [PpdbRegistrationController::class, 'edit'])->name('admin.ppdb.edit');
        Route::put('/admin/ppdb/{ppdbRegistration}', [PpdbRegistrationController::class, 'update'])->name('admin.ppdb.update');
    });

    // Admin Academic routes (Super Admin, Staf Akademik)
    Route::middleware(['role:Super Admin|Staf Akademik'])->group(function () {
        // Guru routes
        Route::get('/admin/guru', [GuruController::class, 'index'])->name('admin.guru.index');
        Route::get('/admin/guru/create', [GuruController::class, 'create'])->name('admin.guru.create');
        Route::post('/admin/guru', [GuruController::class, 'store'])->name('admin.guru.store');
        Route::get('/admin/guru/{guru}', [GuruController::class, 'show'])->name('admin.guru.show');
        Route::put('/admin/guru/{guru}', [GuruController::class, 'update'])->name('admin.guru.update');
        Route::delete('/admin/guru/{guru}', [GuruController::class, 'destroy'])->name('admin.guru.destroy');

        // Siswa routes
        Route::get('/admin/siswa', [SiswaController::class, 'index'])->name('admin.siswa.index');
        Route::get('/admin/siswa/{siswa}', [SiswaController::class, 'show'])->name('admin.siswa.show');
        Route::put('/admin/siswa/{siswa}', [SiswaController::class, 'update'])->name('admin.siswa.update');
        Route::put('/admin/siswa/{siswa}/profile', [SiswaController::class, 'updateProfile'])->name('admin.siswa.profile.update');
        Route::delete('/admin/siswa/{siswa}', [SiswaController::class, 'destroy'])->name('admin.siswa.destroy');

        // Tahun Ajaran routes
        Route::get('/admin/academic/tahun-ajaran', [TahunAjaranController::class, 'index'])->name('admin.academic.tahun-ajaran.index');
        Route::post('/admin/academic/tahun-ajaran', [TahunAjaranController::class, 'store'])->name('admin.academic.tahun-ajaran.store');
        Route::put('/admin/academic/tahun-ajaran/{tahunAjaran}', [TahunAjaranController::class, 'update'])->name('admin.academic.tahun-ajaran.update');
        Route::post('/admin/academic/tahun-ajaran/{tahunAjaran}/toggle-active', [TahunAjaranController::class, 'toggleActive'])->name('admin.academic.tahun-ajaran.toggle-active');
        Route::delete('/admin/academic/tahun-ajaran/{tahunAjaran}', [TahunAjaranController::class, 'destroy'])->name('admin.academic.tahun-ajaran.destroy');

        // Semester routes
        Route::get('/admin/academic/semester', [SemesterController::class, 'index'])->name('admin.academic.semester.index');
        Route::post('/admin/academic/semester', [SemesterController::class, 'store'])->name('admin.academic.semester.store');
        Route::put('/admin/academic/semester/{semester}', [SemesterController::class, 'update'])->name('admin.academic.semester.update');
        Route::post('/admin/academic/semester/{semester}/toggle-active', [SemesterController::class, 'toggleActive'])->name('admin.academic.semester.toggle-active');
        Route::delete('/admin/academic/semester/{semester}', [SemesterController::class, 'destroy'])->name('admin.academic.semester.destroy');

        // Rombel routes
        Route::get('/admin/academic/rombel', [RombelController::class, 'index'])->name('admin.academic.rombel.index');
        Route::get('/admin/academic/rombel/{rombel}', [RombelController::class, 'show'])->name('admin.academic.rombel.show');
        Route::post('/admin/academic/rombel', [RombelController::class, 'store'])->name('admin.academic.rombel.store');
        Route::put('/admin/academic/rombel/{rombel}', [RombelController::class, 'update'])->name('admin.academic.rombel.update');
        Route::delete('/admin/academic/rombel/{rombel}', [RombelController::class, 'destroy'])->name('admin.academic.rombel.destroy');

        // Penempatan Siswa routes
        Route::get('/admin/academic/penempatan', [RombelSiswaController::class, 'index'])->name('admin.academic.penempatan.index');
        Route::post('/admin/academic/penempatan', [RombelSiswaController::class, 'store'])->name('admin.academic.penempatan.store');

        // Mata Pelajaran routes
        Route::get('/admin/academic/mata-pelajaran', [SubjectController::class, 'index'])->name('admin.academic.mata-pelajaran.index');
        Route::post('/admin/academic/mata-pelajaran', [SubjectController::class, 'store'])->name('admin.academic.mata-pelajaran.store');
        Route::put('/admin/academic/mata-pelajaran/{subject}', [SubjectController::class, 'update'])->name('admin.academic.mata-pelajaran.update');
        Route::delete('/admin/academic/mata-pelajaran/{subject}', [SubjectController::class, 'destroy'])->name('admin.academic.mata-pelajaran.destroy');

        // Jadwal CRUD (Staf Akademik only)
        Route::post('/admin/academic/jadwal', [ScheduleController::class, 'store'])->name('admin.academic.jadwal.store');
        Route::put('/admin/academic/jadwal/{schedule}', [ScheduleController::class, 'update'])->name('admin.academic.jadwal.update');
        Route::delete('/admin/academic/jadwal/{schedule}', [ScheduleController::class, 'destroy'])->name('admin.academic.jadwal.destroy');

        // Guru Inval
        Route::get('/admin/academic/guru-inval', [GuruInvalController::class, 'index'])->name('admin.academic.guru-inval.index');
        Route::post('/admin/academic/guru-inval', [GuruInvalController::class, 'store'])->name('admin.academic.guru-inval.store');
        Route::delete('/admin/academic/guru-inval/{guruInval}', [GuruInvalController::class, 'destroy'])->name('admin.academic.guru-inval.destroy');

        // Jurnal KBM (Admin read-only)
        Route::get('/admin/academic/jurnal', [App\Http\Controllers\Admin\TeachingJournalController::class, 'index'])->name('admin.academic.jurnal.index');

        // Kenaikan & Rolling Kelas
        Route::get('/admin/academic/kenaikan-kelas', [KenaikanKelasController::class, 'index'])->name('admin.akademik.kenaikan.index');
        Route::post('/admin/academic/kenaikan-kelas/draft', [KenaikanKelasController::class, 'draft'])->name('admin.akademik.kenaikan.draft');
        Route::post('/admin/academic/kenaikan-kelas', [KenaikanKelasController::class, 'store'])->name('admin.akademik.kenaikan.store');
    });

    // Report Cards (Super Admin, Staf Akademik, Guru)
    Route::middleware(['role:Super Admin|Staf Akademik|Guru'])->group(function () {
        Route::get('/admin/academic/report-cards', [App\Http\Controllers\Admin\Academic\ReportCardController::class, 'index'])->name('admin.academic.report-cards.index');
        Route::get('/admin/academic/report-cards/{rombel}', [App\Http\Controllers\Admin\Academic\ReportCardController::class, 'listStudents'])->name('admin.academic.report-cards.students');
        Route::get('/admin/academic/report-cards/{rombel}/print', [App\Http\Controllers\Admin\Academic\ReportCardController::class, 'printClass'])->name('admin.academic.report-cards.print-class');
        Route::get('/admin/academic/report-cards/{rombel}/{siswa}', [App\Http\Controllers\Admin\Academic\ReportCardController::class, 'show'])->name('admin.academic.report-cards.show');
        Route::get('/admin/academic/report-cards/{rombel}/{siswa}/print', [App\Http\Controllers\Admin\Academic\ReportCardController::class, 'print'])->name('admin.academic.report-cards.print');
        Route::patch('/admin/academic/report-cards/{siswa}', [App\Http\Controllers\Admin\Academic\ReportCardController::class, 'update'])->name('admin.academic.report-cards.update');
    });

    // Admin Grade Override (Super Admin, Staf Akademik only)
    Route::middleware(['role:Super Admin|Staf Akademik'])->group(function () {
        Route::patch('/admin/academic/grades/{grade}', [AdminGradeController::class, 'update'])->name('admin.academic.grades.update');
    });

    // Jadwal view (Super Admin, Staf Akademik, Guru)
    Route::middleware(['role:Super Admin|Staf Akademik|Guru'])->group(function () {
        Route::get('/admin/academic/jadwal', [ScheduleController::class, 'index'])->name('admin.academic.jadwal.index');
    });
    // Impersonate
    Route::middleware(['role:Super Admin'])->group(function () {
        Route::get('/admin/impersonate/take/{user}', function (User $user) {
            auth()->user()->impersonate($user);

            return redirect()->route('dashboard');
        })->name('admin.impersonate.take');
    });

    Route::get('/admin/impersonate/leave', function () {
        auth()->user()->leaveImpersonation();

        return redirect()->route('admin.guru.index');
    })->name('admin.impersonate.leave');
});

require __DIR__.'/settings.php';
