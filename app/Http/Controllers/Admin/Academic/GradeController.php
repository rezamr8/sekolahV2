<?php

namespace App\Http\Controllers\Admin\Academic;

use App\Http\Controllers\Controller;
use App\Models\Grade;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class GradeController extends Controller
{
    /**
     * Admin override nilai siswa (hanya Super Admin & Staf Akademik).
     * Route di-guard middleware role di routes/web.php.
     */
    public function update(Grade $grade, Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'score' => ['required', 'numeric', 'min:0', 'max:100'],
        ]);

        $grade->update([
            'score' => $validated['score'],
        ]);

        return redirect()->back()->with('success', 'Nilai berhasil diperbarui.');
    }
}
