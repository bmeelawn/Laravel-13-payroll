<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreStaffSalarySetupRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'effective_from' => ['required', 'date'],
            'effective_to' => ['nullable', 'date', 'after_or_equal:effective_from'],
            'basic_salary' => ['required', 'numeric', 'min:0'],
            'dearness_allowance' => ['nullable', 'numeric', 'min:0'],
            'house_allowance' => ['nullable', 'numeric', 'min:0'],
            'other_fixed_allowance' => ['nullable', 'numeric', 'min:0'],
            'grade_amount' => ['nullable', 'numeric', 'min:0'],
            'gross_monthly_salary' => ['required', 'numeric', 'min:0'],
            'payment_days_basis' => ['nullable', 'integer', 'between:1,31'],
            'remarks' => ['nullable', 'string', 'max:255'],
        ];
    }
}
