<?php

namespace App\Http\Controllers\Guru;

use App\Http\Controllers\Controller;
use App\Models\Schedule;
use App\Models\TeachingJournal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TeachingJournalController extends Controller
{
    public function show(Schedule $schedule, Request $request)
    {
        $date = $request->get('date', now()->format('Y-m-d'));

        $schedule->load('rombel', 'subject');

        $journal = TeachingJournal::query()
            ->where('schedule_id', $schedule->id)
            ->where('date', $date)
            ->first();

        $guruId = auth()->user()->guru->id;
        $isInval = $guruId !== $schedule->guru_id;

        return Inertia::render('guru/journal/form', [
            'schedule' => $schedule,
            'date' => $date,
            'journal' => $journal,
            'isInval' => $isInval,
        ]);
    }

    public function store(Schedule $schedule, Request $request)
    {
        $request->validate([
            'date' => ['required', 'date'],
            'topic' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
        ]);

        $guruId = auth()->user()->guru->id;
        $isInval = $guruId !== $schedule->guru_id;

        TeachingJournal::updateOrCreate(
            [
                'schedule_id' => $schedule->id,
                'date' => $request->input('date'),
            ],
            [
                'guru_id' => $guruId,
                'topic' => $request->input('topic'),
                'description' => $request->input('description'),
                'is_inval' => $isInval,
            ]
        );

        return redirect()->back()->with('success', 'Jurnal KBM berhasil disimpan.');
    }
}
