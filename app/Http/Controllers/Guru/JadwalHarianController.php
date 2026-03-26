<?php

namespace App\Http\Controllers\Guru;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JadwalHarianController extends Controller
{
    public function index(Request $request)
    {
        $guru = auth()->user()->guru;

        // Determine current day in Indonesian for filtering
        $days = [
            'Sunday' => 'Minggu',
            'Monday' => 'Senin',
            'Tuesday' => 'Selasa',
            'Wednesday' => 'Rabu',
            'Thursday' => 'Kamis',
            'Friday' => 'Jumat',
            'Saturday' => 'Sabtu',
        ];

        // Let user pass date in query, fallback to today
        $date = $request->get('date', now()->format('Y-m-d'));
        $dayName = $days[date('l', strtotime($date))];

        $schedules = $guru->schedules()
            ->with(['subject', 'rombel'])
            ->where('day', $dayName)
            ->orderBy('start_time')
            ->get();

        return Inertia::render('guru/jadwal/index', [
            'schedules' => $schedules,
            'date' => $date,
            'dayName' => $dayName,
        ]);
    }
}
