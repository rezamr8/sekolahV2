<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $siswa = auth()->user()->siswa;

        $rombel = null;
        $schedules = [];

        if ($siswa) {
            $rombel = $siswa->rombels()->whereHas('tahunAjaran', function ($q) {
                $q->where('is_active', true);
            })->with(['schedules.subject', 'schedules.guru.user'])->first();

            if ($rombel) {
                $schedules = $rombel->schedules;
            }
        }

        return Inertia::render('siswa/dashboard', [
            'rombel' => $rombel,
            'schedules' => $schedules,
            'siswa' => $siswa,
        ]);
    }
}
