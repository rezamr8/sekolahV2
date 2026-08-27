<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreSemesterRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'tahun_ajaran_id' => ['required', 'exists:tahun_ajarans,id'],
            'name' => ['required', 'string', 'max:255'],
            'sequence' => [
                'required',
                'integer',
                'in:1,2',
                Rule::unique('semesters', 'sequence')
                    ->where('tahun_ajaran_id', $this->input('tahun_ajaran_id'))
                    ->ignore($this->route('semester')),
            ],
            'start_date' => ['required', 'date', 'before_or_equal:end_date'],
            'end_date' => ['required', 'date', 'after_or_equal:start_date'],
            'is_active' => ['boolean'],
            'grade_weights' => ['required', 'array'],
            'grade_weights.harian' => ['required', 'integer', 'min:0', 'max:100'],
            'grade_weights.uts' => ['required', 'integer', 'min:0', 'max:100'],
            'grade_weights.uas' => ['required', 'integer', 'min:0', 'max:100'],
        ];
    }

    public function messages(): array
    {
        return [
            'sequence.unique' => 'Semester untuk tahun ajaran ini sudah ada.',
            'start_date.before_or_equal' => 'Tanggal mulai harus sebelum atau sama dengan tanggal selesai.',
            'end_date.after_or_equal' => 'Tanggal selesai harus setelah atau sama dengan tanggal mulai.',
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator) {
            if ($validator->errors()->isNotEmpty()) {
                return;
            }

            $weights = $this->input('grade_weights', []);
            $totalWeight = (int) ($weights['harian'] ?? 0)
                + (int) ($weights['uts'] ?? 0)
                + (int) ($weights['uas'] ?? 0);

            if ($totalWeight !== 100) {
                $validator->errors()->add('grade_weights', 'Bobot penilaian harus berjumlah 100%.');
            }
        });
    }
}
