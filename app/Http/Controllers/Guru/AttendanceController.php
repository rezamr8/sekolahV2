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
        $guru = $request->user()->guru;

        // Guru utama atau guru pengganti (inval) untuk tanggal tersebut boleh akses.
        if (! $schedule->isTaughtBy($guru, $date)) {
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
        $guru = $request->user()->guru;

        if (! $schedule->isTaughtBy($guru, $date)) {
            abort(403, 'Akses ditolak.');
        }

        // Catat guru yang benar-benar mengisi absen (bisa guru utama atau pengganti).
        $guruId = $guru->id;

        // Batch upsert untuk performa lebih baik dibanding loop updateOrCreate per siswa.
        $rows = array_map(fn ($student) => [
            'schedule_id' => $schedule->id,
            'guru_id' => $guruId,
            'siswa_id' => $student['id'],
            'date' => $date,
            'status' => $student['status'],
            'notes' => $student['notes'],
            'updated_at' => now(),
            'created_at' => now(),
        ], $request->input('students'));

        Attendance::upsert(
            $rows,
            ['schedule_id', 'siswa_id', 'date'],
            ['guru_id', 'status', 'notes', 'updated_at']
        );

        return redirect()->back()->with('success', 'Absensi berhasil disimpan.');
    }
}
