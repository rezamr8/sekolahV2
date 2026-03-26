<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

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
}
