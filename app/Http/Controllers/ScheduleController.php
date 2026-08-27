<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreScheduleRequest;
use App\Models\Guru;
use App\Models\Rombel;
use App\Models\Schedule;
use App\Models\Subject;
use App\Models\TahunAjaran;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ScheduleController extends Controller
{
    public function index(Request $request): Response
    {
        $activeTahunAjaran = TahunAjaran::where('is_active', true)->first();

        if (! $activeTahunAjaran) {
            return Inertia::render('akademik/jadwal/index', [
                'error' => 'Tidak ada tahun ajaran aktif. Silakan aktifkan tahun ajaran terlebih dahulu.',
            ]);
        }

        $rombelId = $request->input('rombel_id');

        $rombels = Rombel::where('tahun_ajaran_id', $activeTahunAjaran->id)
            ->orderBy('tingkat')
            ->orderBy('name')
            ->get();

        $schedules = [];
        if ($rombelId) {
            // Pastikan rombel yang diminta benar-benar milik tahun ajaran aktif,
            // untuk mencegah akses jadwal tahun ajaran lain melalui manipulasi URL.
            $rombelBelongsToActiveTahun = $rombels->contains('id', (int) $rombelId);

            if ($rombelBelongsToActiveTahun) {
                $schedules = Schedule::with(['subject', 'guru.user'])
                    ->where('rombel_id', $rombelId)
                    ->get();
            }
        }

        $user = $request->user();
        $isOperator = $user->hasAnyRole(['Super Admin', 'Staf Akademik']);

        return Inertia::render('akademik/jadwal/index', [
            'activeTahunAjaran' => $activeTahunAjaran,
            'rombels' => $rombels,
            'schedules' => $schedules,
            'subjects' => Subject::orderBy('name')->get(),
            'gurus' => Guru::with(['user', 'subjects'])->where('is_active', true)->get(),
            'selectedRombelId' => $rombelId ? (int) $rombelId : null,
            'isOperator' => $isOperator,
            'filters' => $request->only(['rombel_id']),
        ]);
    }

    public function store(StoreScheduleRequest $request): RedirectResponse
    {
        Schedule::create($request->validated());

        return back()->with('success', 'Jadwal berhasil ditambahkan.');
    }

    public function update(StoreScheduleRequest $request, Schedule $schedule): RedirectResponse
    {
        $schedule->update($request->validated());

        return back()->with('success', 'Jadwal berhasil diperbarui.');
    }

    public function destroy(Schedule $schedule): RedirectResponse
    {
        $schedule->delete();

        return back()->with('success', 'Jadwal berhasil dihapus.');
    }
}
