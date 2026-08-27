<?php

namespace App\Http\Controllers\OrangTua;

use App\Http\Controllers\Controller;
use App\Models\Grade;
use App\Models\ReportCard;
use App\Models\Semester;
use App\Support\Academic\AcademicPerformanceSummary;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(private AcademicPerformanceSummary $academicPerformanceSummary) {}

    public function index(Request $request): Response
    {
        $user = auth()->user();
        $activeSemester = Semester::query()->with('tahunAjaran')->active()->first();

        $anakList = $user->anak()->with([
            'rombels' => function ($query) {
                $query->whereHas('tahunAjaran', function ($q) {
                    $q->where('is_active', true);
                })->with(['schedules.subject', 'schedules.guru.user']);
            },
        ])->get()->map(function ($anak) use ($activeSemester) {
            $rombel = $anak->rombels->first();
            $reportCard = null;
            $gradeSummaries = collect();
            $attendanceRecap = null;

            if ($rombel && $activeSemester) {
                $reportCard = ReportCard::query()
                    ->with(['rombel', 'tahunAjaran'])
                    ->where('siswa_id', $anak->id)
                    ->where('rombel_id', $rombel->id)
                    ->where('semester', $activeSemester->sequence)
                    ->whereIn('status', ['published', 'locked'])
                    ->first();

                if ($reportCard) {
                    $gradeSummaries = $this->academicPerformanceSummary->summarizeGrades(
                        Grade::query()
                            ->with('subject')
                            ->where('siswa_id', $anak->id)
                            ->where('rombel_id', $rombel->id)
                            ->where('semester', $activeSemester->sequence)
                            ->get()
                            ->values(),
                        $activeSemester
                    );

                    $attendanceRecap = $this->academicPerformanceSummary->attendanceRecapForSemester($anak, $rombel->id, $activeSemester);
                }
            }

            return [
                'id' => $anak->id,
                'nis' => $anak->nis,
                'user' => $anak->user,
                'rombels' => $anak->rombels,
                'active_report_card' => $reportCard,
                'attendance_recap' => $attendanceRecap,
                'overall_average' => $this->academicPerformanceSummary->calculateOverallAverage($gradeSummaries),
            ];
        });

        return Inertia::render('orang-tua/dashboard', [
            'anakList' => $anakList,
            'activeSemester' => $activeSemester,
        ]);
    }
}
