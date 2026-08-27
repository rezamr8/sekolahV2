<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Grade;
use App\Models\ReportCard;
use App\Models\Semester;
use App\Support\Academic\AcademicPerformanceSummary;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ReportCardController extends Controller
{
    public function __construct(private AcademicPerformanceSummary $academicPerformanceSummary) {}

    public function index(Request $request): Response
    {
        $siswa = auth()->user()->siswa;
        $activeSemester = Semester::query()->active()->first();
        $semester = (int) $request->get('semester', $activeSemester?->sequence ?? 1);

        $reportCard = ReportCard::query()
            ->with(['rombel', 'tahunAjaran'])
            ->where('siswa_id', $siswa->id)
            ->where('semester', $semester)
            ->whereIn('status', ['published', 'locked']) // only visible if public or locked
            ->first();

        $grades = [];
        $gradeSummaries = [];
        $attendanceRecap = [];
        $selectedSemester = null;
        $overallAverage = null;

        if ($reportCard) {
            $selectedSemester = Semester::query()
                ->where('tahun_ajaran_id', $reportCard->tahun_ajaran_id)
                ->where('sequence', $semester)
                ->first();

            $grades = Grade::query()
                ->with('subject')
                ->where('siswa_id', $siswa->id)
                ->where('rombel_id', $reportCard->rombel_id)
                ->where('semester', $semester)
                ->get()
                ->values();

            $gradeSummaries = $this->academicPerformanceSummary->summarizeGrades($grades, $selectedSemester);
            $attendanceRecap = $this->academicPerformanceSummary->attendanceRecapForSemester($siswa, $reportCard->rombel_id, $selectedSemester);
            $overallAverage = $this->academicPerformanceSummary->calculateOverallAverage(collect($gradeSummaries));
        }

        return Inertia::render('siswa/report-cards/index', [
            'reportCard' => $reportCard,
            'gradeSummaries' => $gradeSummaries,
            'attendanceRecap' => $attendanceRecap,
            'activeSemester' => $activeSemester,
            'selectedSemester' => $selectedSemester,
            'overallAverage' => $overallAverage,
            'filters' => [
                'semester' => (int) $semester,
            ],
        ]);
    }
}
