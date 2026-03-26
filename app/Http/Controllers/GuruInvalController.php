<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreGuruInvalRequest;
use App\Models\Guru;
use App\Models\GuruInval;
use App\Models\Schedule;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GuruInvalController extends Controller
{
    public function index(Request $request): Response
    {
        $query = GuruInval::with([
            'schedule.rombel',
            'schedule.subject',
            'schedule.guru.user', // The original teacher
            'guru.user', // The substitute teacher
        ])->latest('date');

        if ($request->has('search')) {
            $search = $request->search;
            $query->whereHas('guru.user', function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%");
            })->orWhereHas('schedule.guru.user', function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%");
            })->orWhereHas('schedule.subject', function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%");
            });
        }

        return Inertia::render('academic/guru-inval/index', [
            'invals' => $query->paginate(15)->withQueryString(),
            'filters' => $request->only(['search']),
            'gurus' => Guru::with('user')->where('is_active', true)->get(),
            'schedules' => Schedule::with(['rombel', 'subject', 'guru.user'])->get(),
        ]);
    }

    public function store(StoreGuruInvalRequest $request): RedirectResponse
    {
        // Additional business logic: check if the substitute teacher is already busy at that time/date
        $schedule = Schedule::findOrFail($request->schedule_id);

        // Find if the substitute teacher is already teaching their own regular class at this time
        $isTeachingRegulary = Schedule::where('guru_id', $request->guru_id)
            ->where('day', $schedule->day) // Since 'date' corresponds to a day of the week
            ->where(function ($q) use ($schedule) {
                // Time overlap check
                $q->whereBetween('start_time', [$schedule->start_time, $schedule->end_time])
                    ->orWhereBetween('end_time', [$schedule->start_time, $schedule->end_time])
                    ->orWhere(function ($query) use ($schedule) {
                        $query->where('start_time', '<=', $schedule->start_time)
                            ->where('end_time', '>=', $schedule->end_time);
                    });
            })->exists();

        if ($isTeachingRegulary) {
            return back()->withErrors([
                'guru_id' => 'Guru pengganti memiliki jadwal mengajar reguler di waktu yang sama.',
            ]);
        }

        // Check if substitute teacher is already substitute teaching another class at this same date & time
        $isSubsTeaching = GuruInval::where('guru_id', $request->guru_id)
            ->whereDate('date', $request->date)
            ->whereHas('schedule', function ($q) use ($schedule) {
                $q->whereBetween('start_time', [$schedule->start_time, $schedule->end_time])
                    ->orWhereBetween('end_time', [$schedule->start_time, $schedule->end_time])
                    ->orWhere(function ($query) use ($schedule) {
                        $query->where('start_time', '<=', $schedule->start_time)
                            ->where('end_time', '>=', $schedule->end_time);
                    });
            })->exists();

        if ($isSubsTeaching) {
            return back()->withErrors([
                'guru_id' => 'Guru pengganti sudah memiliki jadwal inval di waktu yang sama pada tanggal tersebut.',
            ]);
        }

        GuruInval::create($request->validated());

        return back()->with('success', 'Guru inval berhasil ditambahkan.');
    }

    public function destroy(GuruInval $guruInval): RedirectResponse
    {
        $guruInval->delete();

        return back()->with('success', 'Jadwal guru inval berhasil dibatalkan.');
    }
}
