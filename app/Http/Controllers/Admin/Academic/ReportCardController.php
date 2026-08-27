<?php

namespace App\Http\Controllers\Admin\Academic;

use App\Http\Controllers\Controller;
use App\Models\Grade;
use App\Models\ReportCard;
use App\Models\Rombel;
use App\Models\Semester;
use App\Models\Siswa;
use App\Support\Academic\AcademicPerformanceSummary;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

class ReportCardController extends Controller
{
    public function __construct(private AcademicPerformanceSummary $academicPerformanceSummary) {}

    public function index(Request $request): Response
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

    public function listStudents(Rombel $rombel): Response
    {
        $activeSemester = Semester::query()
            ->where('tahun_ajaran_id', $rombel->tahun_ajaran_id)
            ->active()
            ->first();

        $students = $rombel->siswas()->with(['user', 'reportCards' => function ($query) use ($rombel) {
            $query->where('rombel_id', $rombel->id);
        }])->get();

        return Inertia::render('admin/academic/report-cards/students', [
            'rombel' => $rombel->load(['guru.user', 'tahunAjaran']),
            'students' => $students,
            'activeSemesterSequence' => $activeSemester?->sequence ?? 1,
        ]);
    }

    public function show(Rombel $rombel, Siswa $siswa, Request $request): Response
    {
        $data = $this->buildRaportData($rombel, $siswa, (int) $request->get('semester'));

        $editableGrades = $data['grades']->map(fn (Grade $grade) => [
            'id' => $grade->id,
            'subject_id' => $grade->subject_id,
            'type' => $grade->type,
            'score' => (float) $grade->score,
            'subject_name' => $grade->subject?->name,
        ])->values();

        return Inertia::render('admin/academic/report-cards/show', [
            'rombel' => $rombel->load('tahunAjaran'),
            'siswa' => $siswa->load('user'),
            'gradeSummaries' => $data['gradeSummaries'],
            'editableGrades' => $editableGrades,
            'attendanceRecap' => $data['attendanceRecap'],
            'reportCard' => $data['reportCard'],
            'activeSemester' => $data['activeSemester'],
            'selectedSemester' => $data['selectedSemester'],
            'overallAverage' => $data['overallAverage'],
            'filters' => [
                'semester' => $data['semester'],
            ],
        ]);
    }

    public function print(Rombel $rombel, Siswa $siswa, Request $request): Response
    {
        $data = $this->buildRaportData($rombel, $siswa, (int) $request->get('semester'));

        return Inertia::render('admin/academic/report-cards/print', [
            'rombel' => $rombel->load(['tahunAjaran', 'guru.user']),
            'siswa' => $siswa->load(['user', 'profile']),
            'gradeSummaries' => $data['gradeSummaries'],
            'attendanceRecap' => $data['attendanceRecap'],
            'reportCard' => $data['reportCard'],
            'selectedSemester' => $data['selectedSemester'],
            'overallAverage' => $data['overallAverage'],
            'filters' => ['semester' => $data['semester']],
        ]);
    }

    public function printClass(Rombel $rombel, Request $request): Response
    {
        $semester = (int) $request->get('semester');
        $siswas = $rombel->siswas()
            ->with(['user', 'profile'])
            ->orderBy('nis')
            ->get();

        $raports = $siswas->map(function (Siswa $siswa) use ($rombel, $semester) {
            $data = $this->buildRaportData($rombel, $siswa, $semester);

            return [
                'siswa' => $siswa,
                'gradeSummaries' => $data['gradeSummaries'],
                'attendanceRecap' => $data['attendanceRecap'],
                'reportCard' => $data['reportCard'],
                'overallAverage' => $data['overallAverage'],
            ];
        })->values();

        return Inertia::render('admin/academic/report-cards/print-class', [
            'rombel' => $rombel->load(['tahunAjaran', 'guru.user']),
            'raports' => $raports,
            'selectedSemester' => $data['selectedSemester'] ?? Semester::query()
                ->where('tahun_ajaran_id', $rombel->tahun_ajaran_id)
                ->where('sequence', $semester)->first(),
            'filters' => ['semester' => $semester],
        ]);
    }

    /**
     * Build raport data shared by show, print, and printClass.
     *
     * @return array{
     *     semester: int,
     *     grades: Collection,
     *     gradeSummaries: Collection,
     *     attendanceRecap: array,
     *     reportCard: ReportCard|null,
     *     activeSemester: Semester|null,
     *     selectedSemester: Semester|null,
     *     overallAverage: float|null
     * }
     */
    private function buildRaportData(Rombel $rombel, Siswa $siswa, int $semester): array
    {
        $activeSemester = Semester::query()
            ->where('tahun_ajaran_id', $rombel->tahun_ajaran_id)
            ->active()
            ->first();

        $semester = $semester > 0 ? $semester : ($activeSemester?->sequence ?? 1);

        $selectedSemester = Semester::query()
            ->where('tahun_ajaran_id', $rombel->tahun_ajaran_id)
            ->where('sequence', $semester)
            ->first();

        $grades = Grade::query()
            ->with('subject')
            ->where('siswa_id', $siswa->id)
            ->where('rombel_id', $rombel->id)
            ->where('semester', $semester)
            ->get()
            ->values();

        $gradeSummaries = $this->academicPerformanceSummary->summarizeGrades($grades, $selectedSemester);
        $attendanceRecap = $this->academicPerformanceSummary->attendanceRecapForSemester($siswa, $rombel->id, $selectedSemester);

        $reportCard = ReportCard::query()
            ->where('siswa_id', $siswa->id)
            ->where('rombel_id', $rombel->id)
            ->where('semester', $semester)
            ->first();

        return [
            'semester' => $semester,
            'grades' => $grades,
            'gradeSummaries' => $gradeSummaries,
            'attendanceRecap' => $attendanceRecap,
            'reportCard' => $reportCard,
            'activeSemester' => $activeSemester,
            'selectedSemester' => $selectedSemester,
            'overallAverage' => $this->academicPerformanceSummary->calculateOverallAverage($gradeSummaries),
        ];
    }

    public function update(Siswa $siswa, Request $request): RedirectResponse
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
