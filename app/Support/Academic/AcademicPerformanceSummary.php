<?php

namespace App\Support\Academic;

use App\Models\Attendance;
use App\Models\Grade;
use App\Models\Semester;
use App\Models\Siswa;
use Illuminate\Support\Collection;

class AcademicPerformanceSummary
{
    public function summarizeGrades(Collection $grades, ?Semester $semester = null): Collection
    {
        $weights = $semester?->effective_grade_weights ?? [
            'harian' => 40,
            'uts' => 30,
            'uas' => 30,
        ];

        return $grades
            ->groupBy('subject_id')
            ->map(function (Collection $subjectGrades) use ($weights) {
                /** @var Grade $firstGrade */
                $firstGrade = $subjectGrades->first();

                return [
                    'subject_id' => $firstGrade->subject_id,
                    'subject_name' => $firstGrade->subject?->name,
                    'scores' => [
                        'harian' => $this->extractScore($subjectGrades, 'harian'),
                        'uts' => $this->extractScore($subjectGrades, 'uts'),
                        'uas' => $this->extractScore($subjectGrades, 'uas'),
                    ],
                    'final_score' => $this->calculateFinalScore($subjectGrades, $weights),
                ];
            })
            ->values();
    }

    public function calculateOverallAverage(Collection $summaries): ?float
    {
        if ($summaries->isEmpty()) {
            return null;
        }

        return round((float) $summaries->avg('final_score'), 2);
    }

    public function attendanceRecapForSemester(Siswa $siswa, int $rombelId, ?Semester $semester): array
    {
        $query = Attendance::query()
            ->where('siswa_id', $siswa->id)
            ->whereHas('schedule', fn ($builder) => $builder->where('rombel_id', $rombelId));

        if ($semester) {
            $query->whereBetween('date', [$semester->start_date, $semester->end_date]);
        }

        $recap = $query
            ->selectRaw('status, count(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status')
            ->map(fn ($count) => (int) $count)
            ->all();

        return array_merge([
            'hadir' => 0,
            'izin' => 0,
            'sakit' => 0,
            'alpa' => 0,
            'terlambat' => 0,
        ], $recap);
    }

    protected function calculateFinalScore(Collection $subjectGrades, array $weights): float
    {
        $availableTypes = collect($weights)
            ->filter(fn (int $weight, string $type) => $this->extractScore($subjectGrades, $type) !== null);

        if ($availableTypes->isEmpty()) {
            return 0.0;
        }

        $weightedScore = $availableTypes->reduce(function (float $carry, int $weight, string $type) use ($subjectGrades) {
            $score = $this->extractScore($subjectGrades, $type);

            return $carry + ((float) $score * $weight);
        }, 0.0);

        return round($weightedScore / $availableTypes->sum(), 2);
    }

    protected function extractScore(Collection $subjectGrades, string $type): ?float
    {
        $grade = $subjectGrades->firstWhere('type', $type);

        return $grade ? (float) $grade->score : null;
    }
}
