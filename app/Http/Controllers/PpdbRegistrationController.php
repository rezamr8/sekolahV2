<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePpdbRegistrationRequest;
use App\Http\Requests\UpdatePpdbRegistrationRequest;
use App\Http\Requests\UpdatePpdbScoreRequest;
use App\Models\PpdbRegistration;
use App\Models\Siswa;
use App\Models\SiswaProfile;
use App\Models\TahunAjaran;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PpdbRegistrationController extends Controller
{
    public function checkStatus(Request $request): Response
    {
        $registration = null;
        if ($request->has('registration_number')) {
            $registration = PpdbRegistration::where('registration_number', $request->registration_number)->first();
        }

        $tahunAjaran = TahunAjaran::where('is_active', true)->first();

        return Inertia::render('ppdb/check-status', [
            'registration' => $registration,
            'isSelective' => $tahunAjaran?->is_ppdb_selective ?? false,
            'filters' => $request->only('registration_number'),
        ]);
    }

    public function fetchStatus(Request $request): Response
    {
        $request->validate([
            'registration_number' => 'required|string',
        ]);

        $registration = PpdbRegistration::where('registration_number', $request->registration_number)->first();

        $tahunAjaran = TahunAjaran::where('is_active', true)->first();

        return Inertia::render('ppdb/check-status', [
            'registration' => $registration,
            'isSelective' => $tahunAjaran?->is_ppdb_selective ?? false,
            'filters' => $request->only('registration_number'),
        ]);
    }

    public function updateScore(UpdatePpdbScoreRequest $request, PpdbRegistration $ppdbRegistration): RedirectResponse
    {
        $tahunAjaran = TahunAjaran::where('is_active', true)->first();

        if (! ($tahunAjaran?->is_ppdb_selective)) {
            return back()->with('error', 'Fitur seleksi tidak aktif.');
        }

        if ($ppdbRegistration->status !== 'verified') {
            return back()->with('error', 'Pendaftaran harus diverifikasi admin sebelum input nilai.');
        }

        $ppdbRegistration->update($request->validated());

        return back()->with('success', 'Nilai rerata berhasil disimpan.');
    }

    public function ranking(): Response
    {
        $registrations = PpdbRegistration::where('status', 'verified')
            ->whereNotNull('average_score')
            ->orderBy('average_score', 'desc')
            ->get();

        return Inertia::render('ppdb/ranking', [
            'registrations' => $registrations,
        ]);
    }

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

    public function index(Request $request): Response
    {
        $query = PpdbRegistration::query();

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('registration_number', 'like', "%{$search}%")
                    ->orWhere('nik', 'like', "%{$search}%")
                    ->orWhere('nisn', 'like', "%{$search}%")
                    ->orWhere('asal_sekolah', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status') && in_array($request->status, ['pending', 'verified', 'accepted', 'rejected'], true)) {
            $query->where('status', $request->status);
        }

        $registrations = $query->latest()->paginate(10)->withQueryString();

        $statusCounts = [
            'all' => PpdbRegistration::count(),
            'pending' => PpdbRegistration::where('status', 'pending')->count(),
            'verified' => PpdbRegistration::where('status', 'verified')->count(),
            'accepted' => PpdbRegistration::where('status', 'accepted')->count(),
            'rejected' => PpdbRegistration::where('status', 'rejected')->count(),
        ];

        return Inertia::render('ppdb/index', [
            'registrations' => $registrations,
            'statusCounts' => $statusCounts,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function show(PpdbRegistration $ppdbRegistration): Response
    {
        $ppdbRegistration->load('media');

        return Inertia::render('ppdb/show', [
            'registration' => $ppdbRegistration,
        ]);
    }

    public function update(UpdatePpdbRegistrationRequest $request, PpdbRegistration $ppdbRegistration): RedirectResponse
    {
        $data = $request->validated();

        $ppdbRegistration->update($data);

        $mediaFields = ['ijazah', 'skhun', 'kartu_keluarga', 'akta_kelahiran', 'foto'];
        foreach ($mediaFields as $field) {
            if ($request->hasFile($field)) {
                $ppdbRegistration->clearMediaCollection($field);
                $ppdbRegistration->addMediaFromRequest($field)->toMediaCollection($field);
            }
        }

        return redirect()->route('admin.ppdb.show', $ppdbRegistration)->with('success', 'Data pendaftaran berhasil diperbarui.');
    }

    public function edit(PpdbRegistration $ppdbRegistration): Response
    {
        $ppdbRegistration->load('media');

        return Inertia::render('ppdb/edit', [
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

        SiswaProfile::create([
            'siswa_id' => $siswa->id,
            'nik' => $ppdbRegistration->nik,
            'nisn' => $ppdbRegistration->nisn,
            'tempat_lahir' => $ppdbRegistration->tempat_lahir,
            'tanggal_lahir' => $ppdbRegistration->tanggal_lahir,
            'jenis_kelamin' => $ppdbRegistration->jenis_kelamin,
            'alamat' => $ppdbRegistration->alamat,
            'asal_sekolah' => $ppdbRegistration->asal_sekolah,
            'npsn_sekolah_asal' => $ppdbRegistration->npsn_sekolah_asal,
            'tahun_lulus' => $ppdbRegistration->tahun_lulus,
            'nama_orang_tua' => $ppdbRegistration->nama_orang_tua,
            'pekerjaan_orang_tua' => $ppdbRegistration->pekerjaan_orang_tua,
            'nomor_hp_orang_tua' => $ppdbRegistration->nomor_hp_orang_tua,
            'email_orang_tua' => $ppdbRegistration->email_orang_tua,
        ]);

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
