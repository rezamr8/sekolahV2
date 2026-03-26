<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTahunAjaranRequest;
use App\Models\TahunAjaran;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class TahunAjaranController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('akademik/tahun-ajaran/index', [
            'tahunAjarans' => TahunAjaran::latest()->get(),
        ]);
    }

    public function store(StoreTahunAjaranRequest $request): RedirectResponse
    {
        TahunAjaran::create($request->validated());

        return back()->with('success', 'Tahun ajaran berhasil ditambahkan.');
    }

    public function update(StoreTahunAjaranRequest $request, TahunAjaran $tahunAjaran): RedirectResponse
    {
        $tahunAjaran->update($request->validated());

        return back()->with('success', 'Tahun ajaran berhasil diperbarui.');
    }

    public function toggleActive(TahunAjaran $tahunAjaran): RedirectResponse
    {
        // Deactivate all other years
        TahunAjaran::where('id', '!=', $tahunAjaran->id)->update(['is_active' => false]);

        // Toggle current year
        $tahunAjaran->update(['is_active' => ! $tahunAjaran->is_active]);

        return back()->with('success', 'Status tahun ajaran berhasil diubah.');
    }

    public function destroy(TahunAjaran $tahunAjaran): RedirectResponse
    {
        $tahunAjaran->delete();

        return back()->with('success', 'Tahun ajaran berhasil dihapus.');
    }
}
