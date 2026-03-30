<?php

namespace App\Http\Controllers\Admin\Academic;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Grade;
use App\Models\ReportCard;
use App\Models\Rombel;
use App\Models\Siswa;
use App\Models\Subject;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportCardController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $query = Rombel::query()->with(['guru.user', 'tahunAjaran']);

        // If user is a Guru and not Super Admin, show only their rombel (Wali Kelas)
        if ($user->hasRole('Guru') && ! $user->hasRole('Super Admin') && ! $user->hasRole('Staf Akademik')) {
            $query->where('guru_id', $user->guru->id);
        }

        $rombels = $query->get();

        return Inertia::render('admin/academic/report-cards/index', [
            'rombels' => $rombels,
        ]);
    }

    public function listStudents(Rombel $rombel)
    {
        $students = $rombel->siswas()->with(['user', 'reportCards' => function ($query) use ($rombel) {
            $query->where('rombel_id', $rombel->id);
        }])->get();

        return Inertia::render('admin/academic/report-cards/students', [
            'rombel' => $rombel->load(['guru.user', 'tahunAjaran']),
            'students' => $students,
        ]);
    }

    public function show(Rombel $rombel, Siswa $siswa, Request $request)
    {
        $semester = $request->get('semester', 1);
        $tahunAjaranId = $rombel->tahun_ajaran_id;

        $grades = Grade::query()
            ->with('subject')
            ->where('siswa_id', $siswa->id)
            ->where('rombel_id', $rombel->id)
            ->where('semester', $semester)
            ->get()
            ->groupBy('subject_id');

        $subjects = Subject::whereIn('id', $grades->keys())->get();

        $attendanceRecap = Attendance::query()
            ->where('siswa_id', $siswa->id)
            ->whereHas('schedule', fn ($q) => $q->where('rombel_id', $rombel->id))
            ->whereBetween('date', [
                // Simplified date logic for demo purposes
                $semester == 1 ? now()->startOfYear() : now()->startOfYear()->addMonths(6),
                $semester == 1 ? now()->startOfYear()->addMonths(6) : now()->endOfYear(),
            ])
            ->selectRaw('status, count(*) as count')
            ->groupBy('status')
            ->get()
            ->pluck('count', 'status');

        $reportCard = ReportCard::query()
            ->where('siswa_id', $siswa->id)
            ->where('rombel_id', $rombel->id)
            ->where('semester', $semester)
            ->first();

        return Inertia::render('admin/academic/report-cards/show', [
            'rombel' => $rombel->load('tahunAjaran'),
            'siswa' => $siswa->load('user'),
            'grades' => $grades,
            'subjects' => $subjects,
            'attendanceRecap' => $attendanceRecap,
            'reportCard' => $reportCard,
            'filters' => [
                'semester' => (int) $semester,
            ],
        ]);
    }

    public function update(Siswa $siswa, Request $request)
    {
        $request->validate([
            'rombel_id' => 'required|exists:rombels,id',
            'tahun_ajaran_id' => 'required|exists:tahun_ajarans,id',
            'semester' => 'required|integer|in:1,2',
            'catatan_wali_kelas' => 'nullable|string',
            'status' => 'required|string|in:draft,published',
            'is_locked' => 'boolean',
        ]);

        ReportCard::updateOrCreate(
            [
                'siswa_id' => $siswa->id,
                'rombel_id' => $request->input('rombel_id'),
                'semester' => $request->input('semester'),
            ],
            [
                'tahun_ajaran_id' => $request->input('tahun_ajaran_id'),
                'catatan_wali_kelas' => $request->input('catatan_wali_kelas'),
                'status' => $request->input('status'),
                'is_locked' => $request->boolean('is_locked'),
            ]
        );

        return redirect()->back()->with('success', 'Rapor berhasil diperbarui.');
    }
}
