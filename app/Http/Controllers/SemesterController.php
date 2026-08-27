<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSemesterRequest;
use App\Models\Semester;
use App\Models\TahunAjaran;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SemesterController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('akademik/semester/index', [
            'semesters' => Semester::query()
                ->with('tahunAjaran')
                ->orderByDesc('tahun_ajaran_id')
                ->orderBy('sequence')
                ->get(),
            'tahunAjarans' => TahunAjaran::query()->orderByDesc('name')->get(),
        ]);
    }

    public function store(StoreSemesterRequest $request): RedirectResponse
    {
        $semester = Semester::create($request->validated());

        if ($semester->is_active) {
            $semester->tahunAjaran()->update(['is_active' => true]);
        }

        return back()->with('success', 'Semester berhasil ditambahkan.');
    }

    public function update(StoreSemesterRequest $request, Semester $semester): RedirectResponse
    {
        $semester->update($request->validated());

        if ($semester->is_active) {
            $semester->tahunAjaran()->update(['is_active' => true]);
        }

        return back()->with('success', 'Semester berhasil diperbarui.');
    }

    public function toggleActive(Semester $semester): RedirectResponse
    {
        $semester->update(['is_active' => ! $semester->is_active]);

        if ($semester->fresh()->is_active) {
            $semester->tahunAjaran()->update(['is_active' => true]);
        }

        return back()->with('success', 'Status semester berhasil diubah.');
    }

    public function destroy(Semester $semester): RedirectResponse
    {
        $semester->delete();

        return back()->with('success', 'Semester berhasil dihapus.');
    }
}
