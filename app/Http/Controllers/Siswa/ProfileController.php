<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateSiswaProfileRequest;
use Illuminate\Http\RedirectResponse;

class ProfileController extends Controller
{
    public function update(UpdateSiswaProfileRequest $request): RedirectResponse
    {
        $siswa = auth()->user()->siswa;

        if (! $siswa) {
            return back()->with('error', 'Data siswa tidak ditemukan.');
        }

        $siswa->profile()->updateOrCreate(
            ['siswa_id' => $siswa->id],
            $request->validated()
        );

        return back()->with('success', 'Profil berhasil diperbarui.');
    }
}
