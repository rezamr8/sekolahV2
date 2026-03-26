<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreRombelRequest;
use App\Models\Guru;
use App\Models\Rombel;
use App\Models\TahunAjaran;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RombelController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Rombel::with(['tahunAjaran', 'guru.user']);

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhereHas('guru.user', function ($qu) use ($search) {
                        $qu->where('name', 'like', "%{$search}%");
                    })
                    ->orWhereHas('tahunAjaran', function ($qu) use ($search) {
                        $qu->where('name', 'like', "%{$search}%");
                    });
            });
        }

        return Inertia::render('akademik/rombel/index', [
            'rombels' => $query->latest()->paginate(10)->withQueryString(),
            'tahunAjarans' => TahunAjaran::all(),
            'gurus' => Guru::with('user')->get(),
            'filters' => $request->only(['search']),
        ]);
    }

    public function show(Rombel $rombel, Request $request): Response
    {
        $query = $rombel->siswas()->with('user');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nis', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($qu) use ($search) {
                        $qu->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        return Inertia::render('akademik/rombel/show', [
            'rombel' => $rombel->load(['tahunAjaran', 'guru.user']),
            'siswas' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search']),
        ]);
    }

    public function store(StoreRombelRequest $request): RedirectResponse
    {
        Rombel::create($request->validated());

        return back()->with('success', 'Rombel berhasil ditambahkan.');
    }

    public function update(StoreRombelRequest $request, Rombel $rombel): RedirectResponse
    {
        $rombel->update($request->validated());

        return back()->with('success', 'Rombel berhasil diperbarui.');
    }

    public function destroy(Rombel $rombel): RedirectResponse
    {
        $rombel->delete();

        return back()->with('success', 'Rombel berhasil dihapus.');
    }
}
