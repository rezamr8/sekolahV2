<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreRombelSiswaRequest;
use App\Models\Rombel;
use App\Models\Siswa;
use App\Models\TahunAjaran;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class RombelSiswaController extends Controller
{
    public function index(): Response
    {
        $activeTahunAjaran = TahunAjaran::where('is_active', true)->first();

        if (! $activeTahunAjaran) {
            return Inertia::render('akademik/penempatan/index', [
                'error' => 'Tidak ada tahun ajaran aktif. Silakan aktifkan tahun ajaran terlebih dahulu.',
            ]);
        }

        $rombels = Rombel::where('tahun_ajaran_id', $activeTahunAjaran->id)->get();

        // Siswa status 'accepted' and not yet in any rombel for the active year
        $siswas = Siswa::with('user', 'registration')
            ->whereHas('registration', function ($query) {
                $query->where('status', 'accepted');
            })
            ->whereDoesntHave('rombels', function ($query) use ($activeTahunAjaran) {
                $query->where('tahun_ajaran_id', $activeTahunAjaran->id);
            })
            ->get();

        return Inertia::render('akademik/penempatan/index', [
            'activeTahunAjaran' => $activeTahunAjaran,
            'rombels' => $rombels,
            'siswas' => $siswas,
        ]);
    }

    public function store(StoreRombelSiswaRequest $request): RedirectResponse
    {
        $rombel = Rombel::findOrFail($request->rombel_id);

        // Attach students to rombel
        $rombel->siswas()->syncWithoutDetaching($request->siswa_ids);

        return back()->with('success', 'Siswa berhasil ditempatkan ke kelas.');
    }
}
