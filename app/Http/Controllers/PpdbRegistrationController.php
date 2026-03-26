<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePpdbRegistrationRequest;
use App\Models\PpdbRegistration;
use App\Models\Siswa;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PpdbRegistrationController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('ppdb/create');
    }

    public function store(StorePpdbRegistrationRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['registration_number'] = 'REG-'.date('Ymd').'-'.strtoupper(Str::random(5));

        $registration = PpdbRegistration::create($data);

        $mediaFields = ['ijazah', 'skhun', 'kartu_keluarga', 'akta_kelahiran', 'foto'];
        foreach ($mediaFields as $field) {
            if ($request->hasFile($field)) {
                $registration->addMediaFromRequest($field)->toMediaCollection($field);
            }
        }

        return redirect()->route('ppdb.success', ['registration_number' => $registration->registration_number]);
    }

    public function success(string $registration_number): Response
    {
        $registration = PpdbRegistration::where('registration_number', $registration_number)->firstOrFail();

        return Inertia::render('ppdb/success', [
            'registration' => $registration,
        ]);
    }

    public function index(): Response
    {
        $registrations = PpdbRegistration::latest()->paginate(10);

        return Inertia::render('ppdb/index', [
            'registrations' => $registrations,
        ]);
    }

    public function show(PpdbRegistration $ppdbRegistration): Response
    {
        $ppdbRegistration->load('media');

        return Inertia::render('ppdb/show', [
            'registration' => $ppdbRegistration,
        ]);
    }

    public function verify(PpdbRegistration $ppdbRegistration): RedirectResponse
    {
        $ppdbRegistration->update(['status' => 'verified']);

        return back()->with('success', 'Pendaftaran berhasil diverifikasi.');
    }

    public function accept(PpdbRegistration $ppdbRegistration): RedirectResponse
    {
        if ($ppdbRegistration->status !== 'verified') {
            return back()->with('error', 'Pendaftaran harus diverifikasi sebelum diterima.');
        }

        $nis = date('Y').str_pad($ppdbRegistration->id, 5, '0', STR_PAD_LEFT);

        $user = User::firstOrCreate(
            ['email' => strtolower($nis).'@siswa.sekolah.id'],
            [
                'name' => $ppdbRegistration->name,
                'password' => bcrypt('password'),
            ]
        );

        $user->assignRole('Siswa');

        $siswa = Siswa::firstOrCreate(
            ['user_id' => $user->id],
            [
                'ppdb_registration_id' => $ppdbRegistration->id,
                'nis' => $nis,
            ]
        );

        if ($ppdbRegistration->email_orang_tua && $ppdbRegistration->nama_orang_tua) {
            $orangTuaUser = User::firstOrCreate(
                ['email' => strtolower($ppdbRegistration->email_orang_tua)],
                [
                    'name' => $ppdbRegistration->nama_orang_tua,
                    'password' => bcrypt('password'),
                ]
            );
            $orangTuaUser->assignRole('Orang Tua');

            // Attach student to parent
            $orangTuaUser->anak()->syncWithoutDetaching([$siswa->id]);
        }

        $ppdbRegistration->update([
            'status' => 'accepted',
            'user_id' => $user->id,
        ]);

        return back()->with('success', 'Pendaftaran diterima dan akun pengguna siswa telah dibuat.');
    }

    public function reject(PpdbRegistration $ppdbRegistration): RedirectResponse
    {
        $this->cleanupAcceptedRegistration($ppdbRegistration);

        $ppdbRegistration->update(['status' => 'rejected']);

        return back()->with('success', 'Pendaftaran telah ditolak dan data akademik terkait telah dihapus.');
    }

    public function resetStatus(PpdbRegistration $ppdbRegistration): RedirectResponse
    {
        $this->cleanupAcceptedRegistration($ppdbRegistration);

        $ppdbRegistration->update(['status' => 'pending']);

        return back()->with('success', 'Status pendaftaran diatur ulang menjadi pending dan data akademik terkait telah dihapus.');
    }

    /**
     * Clean up user and student records if the registration was previously accepted.
     */
    private function cleanupAcceptedRegistration(PpdbRegistration $ppdbRegistration): void
    {
        if ($ppdbRegistration->status === 'accepted' && $ppdbRegistration->user_id) {
            $user = User::find($ppdbRegistration->user_id);
            if ($user) {
                $user->delete();
            }
            $ppdbRegistration->user_id = null;
        }
    }
}
