<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Grade;
use App\Models\ReportCard;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportCardController extends Controller
{
    public function index(Request $request)
    {
        $siswa = auth()->user()->siswa;

        $semester = $request->get('semester', 1);

        $reportCard = ReportCard::query()
            ->with(['rombel', 'tahunAjaran'])
            ->where('siswa_id', $siswa->id)
            ->where('semester', $semester)
            ->whereIn('status', ['published', 'locked']) // only visible if public or locked
            ->first();

        $grades = [];
        $attendanceRecap = [];

        if ($reportCard) {
            $grades = Grade::query()
                ->with('subject')
                ->where('siswa_id', $siswa->id)
                ->where('rombel_id', $reportCard->rombel_id)
                ->where('semester', $semester)
                ->get()
                ->groupBy('subject_id');

            $attendanceRecap = Attendance::query()
                ->where('siswa_id', $siswa->id)
                ->whereHas('schedule', fn ($q) => $q->where('rombel_id', $reportCard->rombel_id))
                ->selectRaw('status, count(*) as count')
                ->groupBy('status')
                ->get()
                ->pluck('count', 'status');
        }

        return Inertia::render('siswa/report-cards/index', [
            'reportCard' => $reportCard,
            'grades' => $grades,
            'attendanceRecap' => $attendanceRecap,
            'filters' => [
                'semester' => (int) $semester,
            ],
        ]);
    }
}
