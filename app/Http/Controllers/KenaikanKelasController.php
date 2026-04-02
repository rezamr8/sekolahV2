<?php

namespace App\Http\Controllers;

use App\Models\Rombel;
use App\Models\Siswa;
use App\Models\TahunAjaran;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class KenaikanKelasController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('akademik/kenaikan/index', [
            'tahunAjarans' => TahunAjaran::latest()->get(),
            'rombels' => Rombel::with('tahunAjaran')->get(),
        ]);
    }

    public function draft(Request $request)
    {
        $request->validate([
            'source_rombel_ids' => 'required|array',
            'source_rombel_ids.*' => 'exists:rombels,id',
            'target_rombel_ids' => 'required|array',
            'target_rombel_ids.*' => 'exists:rombels,id',
        ]);

        $siswas = Siswa::whereHas('rombels', function ($query) use ($request) {
            $query->whereIn('rombels.id', $request->source_rombel_ids);
        })->with(['profile', 'registration', 'user'])->get();

        $lakiLaki = [];
        $perempuan = [];

        foreach ($siswas as $siswa) {
            $gender = $siswa->profile?->jenis_kelamin ?? $siswa->registration?->jenis_kelamin ?? 'L';
            if ($gender === 'P') {
                $perempuan[] = $siswa;
            } else {
                $lakiLaki[] = $siswa;
            }
        }

        // Shuffle
        shuffle($lakiLaki);
        shuffle($perempuan);

        $placements = [];
        foreach ($request->target_rombel_ids as $id) {
            $placements[$id] = [];
        }

        $targetIds = $request->target_rombel_ids;
        $targetCount = count($targetIds);

        // Distribute Laki-laki
        foreach ($lakiLaki as $index => $siswa) {
            $targetId = $targetIds[$index % $targetCount];
            $placements[$targetId][] = $siswa;
        }

        // Distribute Perempuan
        $pOffset = count($lakiLaki);
        foreach ($perempuan as $index => $siswa) {
            $targetId = $targetIds[($index + $pOffset) % $targetCount];
            $placements[$targetId][] = $siswa;
        }

        return response()->json([
            'placements' => $placements,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'placements' => 'required|array',
        ]);

        foreach ($request->placements as $rombelId => $siswaIds) {
            $rombel = Rombel::findOrFail($rombelId);
            $rombel->siswas()->syncWithoutDetaching($siswaIds);
        }

        return redirect()->route('admin.academic.rombel.index')->with('success', 'Siswa berhasil dinaikkan/rolling kelas.');
    }
}
