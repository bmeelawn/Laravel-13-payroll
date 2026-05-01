<?php

namespace App\Http\Requests;

use App\Models\PayrollPeriod;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePayrollPeriodRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        /** @var PayrollPeriod $payrollPeriod */
        $payrollPeriod = $this->route('payroll_period');

        return [
            'fiscal_year' => ['required', 'string', 'max:50'],
            'month_no' => [
                'required',
                'integer',
                'between:1,12',
                Rule::unique('payroll_periods', 'month_no')
                    ->ignore($payrollPeriod)
                    ->where(fn ($query) => $query->where('fiscal_year', $this->input('fiscal_year'))),
            ],
            'period_start' => ['required', 'date'],
            'period_end' => ['required', 'date', 'after_or_equal:period_start'],
            'payment_date' => ['nullable', 'date'],
            'status' => ['required', Rule::in(['draft', 'processed', 'finalized'])],
        ];
    }
}
