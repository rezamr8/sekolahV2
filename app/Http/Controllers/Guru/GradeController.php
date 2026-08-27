<?php

namespace App\Http\Controllers\Guru;

use App\Http\Controllers\Controller;
use App\Models\Grade;
use App\Models\Guru;
use App\Models\Rombel;
use App\Models\Schedule;
use App\Models\Subject;
use App\Models\TahunAjaran;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GradeController extends Controller
{
    public function index()
    {
        $guruId = auth()->user()->guru->id;

        $schedules = Schedule::query()
            ->with(['rombel', 'subject'])
            ->where('guru_id', $guruId)
            ->get()
            ->unique(function ($item) {
                return $item->rombel_id.'-'.$item->subject_id;
            })->values();

        return Inertia::render('guru/grades/index', [
            'schedules' => $schedules,
        ]);
    }

    public function show(Rombel $rombel, Subject $subject, Request $request)
    {
        $guru = $request->user()->guru;

        $this->ensureGuruTeaches($guru, $rombel, $subject);

        $semester = $request->get('semester', 1);
        $type = $request->get('type', 'harian');
        $tahunAjaranId = TahunAjaran::where('is_active', true)->first()?->id;

        $siswas = $rombel->siswas()->with('user')->get();

        $grades = Grade::query()
            ->where('rombel_id', $rombel->id)
            ->where('subject_id', $subject->id)
            ->where('semester', $semester)
            ->where('type', $type)
            ->get()
            ->keyBy('siswa_id');

        return Inertia::render('guru/grades/form', [
            'rombel' => $rombel,
            'subject' => $subject,
            'siswas' => $siswas,
            'grades' => $grades,
            'filters' => [
                'semester' => (int) $semester,
                'type' => $type,
            ],
            'tahunAjaranId' => $tahunAjaranId,
        ]);
    }

    public function store(Rombel $rombel, Subject $subject, Request $request)
    {
        $guru = $request->user()->guru;

        $this->ensureGuruTeaches($guru, $rombel, $subject);

        $request->validate([
            'semester' => ['required', 'integer', 'in:1,2'],
            'type' => ['required', 'string', 'in:harian,uts,uas'],
            'tahun_ajaran_id' => ['required', 'exists:tahun_ajarans,id'],
            'grades' => ['required', 'array'],
            'grades.*.siswa_id' => ['required', 'exists:siswas,id'],
            'grades.*.score' => ['required', 'numeric', 'min:0', 'max:100'],
            'grades.*.notes' => ['nullable', 'string', 'max:255'],
        ]);

        $guruId = $guru->id;
        $semester = $request->input('semester');
        $type = $request->input('type');
        $tahunAjaranId = $request->input('tahun_ajaran_id');

        // Batch upsert untuk performa lebih baik dibanding loop updateOrCreate per siswa.
        $rows = array_map(fn ($gradeData) => [
            'siswa_id' => $gradeData['siswa_id'],
            'subject_id' => $subject->id,
            'rombel_id' => $rombel->id,
            'guru_id' => $guruId,
            'type' => $type,
            'score' => $gradeData['score'],
            'semester' => $semester,
            'tahun_ajaran_id' => $tahunAjaranId,
            'notes' => $gradeData['notes'] ?? null,
            'updated_at' => now(),
            'created_at' => now(),
        ], $request->input('grades'));

        Grade::upsert(
            $rows,
            ['siswa_id', 'subject_id', 'rombel_id', 'semester', 'type'],
            ['guru_id', 'score', 'tahun_ajaran_id', 'notes', 'updated_at']
        );

        return redirect()->back()->with('success', 'Nilai berhasil disimpan.');
    }

    /**
     * Pastikan guru yang sedang login benar-benar mengajar kombinasi
     * rombongan belajar dan mata pelajaran tersebut.
     */
    private function ensureGuruTeaches(Guru $guru, Rombel $rombel, Subject $subject): void
    {
        $isTeaching = Schedule::query()
            ->where('guru_id', $guru->id)
            ->where('rombel_id', $rombel->id)
            ->where('subject_id', $subject->id)
            ->exists();

        if (! $isTeaching) {
            abort(403, 'Anda tidak mengajar mata pelajaran ini pada kelas tersebut.');
        }
    }
}
