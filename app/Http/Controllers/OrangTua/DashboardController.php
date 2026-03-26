<?php

namespace App\Http\Controllers\OrangTua;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = auth()->user();
        $anakList = $user->anak()->with([
            'rombels' => function ($query) {
                $query->whereHas('tahunAjaran', function ($q) {
                    $q->where('is_active', true);
                })->with(['schedules.subject', 'schedules.guru.user']);
            },
        ])->get();

        return Inertia::render('orang-tua/dashboard', [
            'anakList' => $anakList,
        ]);
    }
}
