<?php

namespace App\Http\Requests;

use App\Models\Schedule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreScheduleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'rombel_id' => ['required', 'exists:rombels,id'],
            'subject_id' => ['required', 'exists:subjects,id'],
            'guru_id' => ['required', 'exists:gurus,id'],
            'day' => ['required', Rule::in(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'])],
            'start_time' => ['required', 'date_format:H:i'],
            'end_time' => ['required', 'date_format:H:i', 'after:start_time'],
        ];
    }

    /**
     * Additional validation for schedule conflicts.
     */
    public function withValidator(Validator $validator): void
    {
        $validator->after(function ($validator) {
            if ($validator->errors()->isNotEmpty()) {
                return;
            }

            $scheduleId = $this->route('schedule')?->id;

            $guruConflict = Schedule::where('guru_id', $this->guru_id)
                ->where('day', $this->day)
                ->where(function ($query) {
                    $query->where(function ($q) {
                        $q->where('start_time', '<', $this->end_time)
                            ->where('end_time', '>', $this->start_time);
                    });
                })
                ->when($scheduleId, fn ($q) => $q->where('id', '!=', $scheduleId))
                ->exists();

            if ($guruConflict) {
                $validator->errors()->add('guru_id', 'Guru sudah memiliki jadwal di waktu yang sama.');
            }

            $rombelConflict = Schedule::where('rombel_id', $this->rombel_id)
                ->where('day', $this->day)
                ->where(function ($query) {
                    $query->where(function ($q) {
                        $q->where('start_time', '<', $this->end_time)
                            ->where('end_time', '>', $this->start_time);
                    });
                })
                ->when($scheduleId, fn ($q) => $q->where('id', '!=', $scheduleId))
                ->exists();

            if ($rombelConflict) {
                $validator->errors()->add('rombel_id', 'Kelas sudah memiliki jadwal di waktu yang sama.');
            }
        });
    }
}
