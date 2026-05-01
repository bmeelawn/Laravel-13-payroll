<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreStaffBenefitSetupRequest extends FormRequest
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
            'retirement_scheme' => ['required', Rule::in(array_keys(config('payroll.retirement_schemes', [])))],
            'pf_employee_rate' => ['nullable', 'numeric', 'min:0'],
            'pf_employer_rate' => ['nullable', 'numeric', 'min:0'],
            'ssf_employee_rate' => ['nullable', 'numeric', 'min:0'],
            'ssf_employer_rate' => ['nullable', 'numeric', 'min:0'],
            'cit_enabled' => ['required', 'boolean'],
            'cit_amount' => ['nullable', 'numeric', 'min:0'],
            'insurance_enabled' => ['required', 'boolean'],
            'insurance_amount' => ['nullable', 'numeric', 'min:0'],
            'medical_insurance_amount' => ['nullable', 'numeric', 'min:0'],
        ];
    }
}
