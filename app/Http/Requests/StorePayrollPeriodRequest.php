<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StorePayrollPeriodRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'fiscal_year' => ['required', 'string', 'max:50'],
            'month_no' => ['required', 'integer', 'between:1,12', 'unique:payroll_periods,month_no,NULL,id,fiscal_year,' . $this->input('fiscal_year')],
            'period_start' => ['required', 'date'],
            'period_end' => ['required', 'date', 'after_or_equal:period_start'],
            'payment_date' => ['nullable', 'date'],
            'status' => ['required', Rule::in(['draft', 'processed', 'finalized'])],
        ];
    }
}
