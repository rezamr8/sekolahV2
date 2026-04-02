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

        if ($journal) {
            $journal->media_urls = $journal->getMedia('foto_bukti')->map(fn ($m) => [
                'id' => $m->id,
                'url' => $m->getUrl(),
                'name' => $m->file_name,
            ]);
        }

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
            'photos.*' => ['image', 'mimes:jpeg,png,jpg,gif,svg', 'max:2048'],
        ]);

        $guruId = auth()->user()->guru->id;
        $isInval = $guruId !== $schedule->guru_id;

        $journal = TeachingJournal::updateOrCreate(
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

        if ($request->hasFile('photos')) {
            foreach ($request->file('photos') as $photo) {
                $journal->addMedia($photo)->toMediaCollection('foto_bukti');
            }
        }

        return redirect()->back()->with('success', 'Jurnal KBM berhasil disimpan.');
    }
}
