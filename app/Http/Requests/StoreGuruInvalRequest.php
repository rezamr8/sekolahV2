<?php

namespace App\Http\Requests;

use App\Models\Schedule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreGuruInvalRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'schedule_id' => [
                'required',
                'exists:schedules,id',
                Rule::unique('guru_invals')->where(function ($query) {
                    return $query->where('date', $this->date);
                }),
            ],
            'guru_id' => ['required', 'exists:gurus,id'],
            'date' => ['required', 'date'],
            'reason' => ['nullable', 'string', 'max:255'],
        ];
    }

    public function messages(): array
    {
        return [
            'schedule_id.unique' => 'Jadwal pada tanggal tersebut sudah memiliki guru inval.',
        ];
    }

    /**
     * Pastikan guru pengganti berbeda dari guru pemilik jadwal.
     */
    public function withValidator(Validator $validator): void
    {
        $validator->after(function ($validator) {
            $scheduleId = $this->schedule_id;
            $guruId = $this->guru_id;

            if (! $scheduleId || ! $guruId) {
                return;
            }

            $schedule = Schedule::find($scheduleId);

            if ($schedule && (int) $schedule->guru_id === (int) $guruId) {
                $validator->errors()->add(
                    'guru_id',
                    'Guru tidak dapat menjadi pengganti untuk jadwalnya sendiri.'
                );
            }
        });
    }
}
