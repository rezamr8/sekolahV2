<?php

namespace App\Http\Controllers\Guru;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Schedule;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AttendanceController extends Controller
{
    public function show(Schedule $schedule, Request $request)
    {
        $date = $request->get('date', now()->format('Y-m-d'));

        // Pastikan jadwal ini milik guru yang sedang login
        // Di fase selanjutnya bisa ditambahkan logic untuk Inval
        if ($schedule->guru_id !== auth()->user()->guru->id) {
            abort(403, 'Anda tidak memiliki akses untuk mengisi absen kelas ini.');
        }

        $schedule->load('rombel', 'subject');

        // Dapatkan semua siswa di rombongan belajar ini, sertakan data absen mereka untuk tanggal yang relevan.
        $students = $schedule->rombel->siswas()->with(['user', 'attendances' => function ($query) use ($schedule, $date) {
            $query->where('schedule_id', $schedule->id)->where('date', $date);
        }])->orderBy('nis')->get()->map(function ($siswa) {
            $attendance = $siswa->attendances->first();

            return [
                'id' => $siswa->id,
                'nis' => $siswa->nis,
                'name' => $siswa->user->name,
                'status' => $attendance ? $attendance->status : 'hadir',
                'notes' => $attendance ? $attendance->notes : '',
            ];
        });

        return Inertia::render('guru/attendance/form', [
            'schedule' => $schedule,
            'date' => $date,
            'students' => $students,
        ]);
    }

    public function store(Schedule $schedule, Request $request)
    {
        $request->validate([
            'date' => ['required', 'date'],
            'students' => ['required', 'array'],
            'students.*.id' => ['required', 'exists:siswas,id'],
            'students.*.status' => ['required', 'in:hadir,izin,sakit,alpa,terlambat'],
            'students.*.notes' => ['nullable', 'string'],
        ]);

        $date = $request->input('date');
        $guruId = auth()->user()->guru->id;

        if ($schedule->guru_id !== $guruId) {
            abort(403, 'Akses ditolak.');
        }

        foreach ($request->input('students') as $student) {
            Attendance::updateOrCreate(
                [
                    'schedule_id' => $schedule->id,
                    'siswa_id' => $student['id'],
                    'date' => $date,
                ],
                [
                    'guru_id' => $guruId,
                    'status' => $student['status'],
                    'notes' => $student['notes'],
                ]
            );
        }

        return redirect()->back()->with('success', 'Absensi berhasil disimpan.');
    }
}
