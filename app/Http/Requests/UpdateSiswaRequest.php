<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateSiswaRequest extends FormRequest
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
            'nis' => ['required', 'string', Rule::unique('siswas', 'nis')->ignore($this->route('siswa'))],
            'name' => ['sometimes', 'string', 'max:255'],
        ];
    }
}
