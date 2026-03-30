<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateSiswaProfileRequest;
use App\Http\Requests\UpdateSiswaRequest;
use App\Models\Siswa;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SiswaController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Siswa::with(['user', 'registration', 'rombels.tahunAjaran']);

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

        $siswas = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('academic/siswa/index', [
            'siswas' => $siswas,
            'filters' => $request->only(['search']),
        ]);
    }

    public function show(Siswa $siswa): Response
    {
        $siswa->load(['user', 'registration', 'profile', 'rombels.tahunAjaran']);

        return Inertia::render('academic/siswa/show', [
            'siswa' => $siswa,
        ]);
    }

    public function update(UpdateSiswaRequest $request, Siswa $siswa): RedirectResponse
    {
        $siswa->update([
            'nis' => $request->nis,
        ]);

        if ($request->has('name')) {
            $siswa->user->update([
                'name' => $request->name,
            ]);
        }

        return back()->with('success', 'Data siswa berhasil diperbarui.');
    }

    public function updateProfile(UpdateSiswaProfileRequest $request, Siswa $siswa): RedirectResponse
    {
        $siswa->profile()->updateOrCreate(
            ['siswa_id' => $siswa->id],
            $request->validated()
        );

        return back()->with('success', 'Profil siswa berhasil diperbarui.');
    }

    public function destroy(Siswa $siswa): RedirectResponse
    {
        $user = $siswa->user;
        $siswa->rombels()->detach();
        $siswa->delete();

        if ($user) {
            $user->delete();
        }

        return redirect()->route('admin.siswa.index')->with('success', 'Siswa berhasil dihapus.');
    }
}
