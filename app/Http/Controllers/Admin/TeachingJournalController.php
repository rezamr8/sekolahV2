<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TeachingJournal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TeachingJournalController extends Controller
{
    public function index(Request $request)
    {
        $query = TeachingJournal::query()
            ->with(['schedule.subject', 'schedule.rombel', 'guru.user']);

        if ($request->filled('rombel_id')) {
            $query->whereHas('schedule', fn ($q) => $q->where('rombel_id', $request->input('rombel_id')));
        }

        if ($request->filled('guru_id')) {
            $query->where('guru_id', $request->input('guru_id'));
        }

        if ($request->filled('date_from')) {
            $query->where('date', '>=', $request->input('date_from'));
        }

        if ($request->filled('date_to')) {
            $query->where('date', '<=', $request->input('date_to'));
        }

        if ($request->filled('is_inval')) {
            $query->where('is_inval', $request->boolean('is_inval'));
        }

        $journals = $query->orderByDesc('date')->paginate(20)->withQueryString();

        return Inertia::render('admin/academic/jurnal/index', [
            'journals' => $journals,
            'filters' => $request->only(['rombel_id', 'guru_id', 'date_from', 'date_to', 'is_inval']),
        ]);
    }
}
