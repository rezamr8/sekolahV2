<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreGuruRequest;
use App\Models\Guru;
use App\Models\Subject;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GuruController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Guru::with(['user', 'subjects']);

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nip', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($qu) use ($search) {
                        $qu->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        return Inertia::render('academic/guru/index', [
            'gurus' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('academic/guru/create', [
            'subjects' => Subject::orderBy('name')->get(),
        ]);
    }

    public function store(StoreGuruRequest $request): RedirectResponse
    {
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt('password'),
        ]);

        $user->assignRole('Guru');

        $guru = Guru::create([
            'user_id' => $user->id,
            'nip' => $request->nip,
        ]);

        if ($request->has('subject_ids')) {
            $guru->subjects()->sync($request->subject_ids);
        }

        return redirect()->route('admin.guru.index')->with('success', 'Guru berhasil ditambahkan.');
    }

    public function show(Guru $guru): Response
    {
        $guru->load(['user', 'rombels.tahunAjaran', 'subjects']);

        return Inertia::render('academic/guru/show', [
            'guru' => $guru,
            'subjects' => Subject::orderBy('name')->get(),
        ]);
    }

    public function update(StoreGuruRequest $request, Guru $guru): RedirectResponse
    {
        $guru->user->update([
            'name' => $request->name,
            'email' => $request->email,
        ]);

        $guru->update([
            'nip' => $request->nip,
            'is_active' => $request->boolean('is_active', true),
        ]);

        if ($request->has('subject_ids')) {
            $guru->subjects()->sync($request->subject_ids);
        } else {
            $guru->subjects()->detach();
        }

        return back()->with('success', 'Data guru berhasil diperbarui.');
    }

    public function destroy(Guru $guru): RedirectResponse
    {
        $guru->update(['is_active' => false]);

        return redirect()->route('admin.guru.index')->with('success', 'Guru berhasil dinonaktifkan.');
    }
}
