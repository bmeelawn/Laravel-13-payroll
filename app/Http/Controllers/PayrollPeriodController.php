<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePayrollPeriodRequest;
use App\Http\Requests\UpdatePayrollPeriodRequest;
use App\Models\PayrollPeriod;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PayrollPeriodController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('PayrollPeriods/Index', [
            'payrollPeriods' => PayrollPeriod::query()
                ->latest('period_start')
                ->get()
                ->map(fn (PayrollPeriod $period) => $this->serializePeriod($period)),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('PayrollPeriods/Create');
    }

    public function store(StorePayrollPeriodRequest $request): RedirectResponse
    {
        $period = PayrollPeriod::create($request->validated());

        return redirect()
            ->route('payroll-periods.edit', $period)
            ->with('success', 'Payroll period created successfully.');
    }

    public function edit(PayrollPeriod $payrollPeriod): Response
    {
        return Inertia::render('PayrollPeriods/Edit', [
            'payrollPeriod' => $this->serializePeriod($payrollPeriod),
        ]);
    }

    public function update(UpdatePayrollPeriodRequest $request, PayrollPeriod $payrollPeriod): RedirectResponse
    {
        $payrollPeriod->update($request->validated());

        return redirect()
            ->route('payroll-periods.edit', $payrollPeriod)
            ->with('success', 'Payroll period updated successfully.');
    }

    public function destroy(PayrollPeriod $payrollPeriod): RedirectResponse
    {
        $payrollPeriod->delete();

        return redirect()
            ->route('payroll-periods.index')
            ->with('success', 'Payroll period deleted successfully.');
    }

    private function serializePeriod(PayrollPeriod $period): array
    {
        return [
            'id' => $period->id,
            'fiscal_year' => $period->fiscal_year,
            'month_no' => $period->month_no,
            'period_start' => optional($period->period_start)->format('Y-m-d'),
            'period_end' => optional($period->period_end)->format('Y-m-d'),
            'payment_date' => optional($period->payment_date)->format('Y-m-d'),
            'status' => $period->status,
            'locked_at' => optional($period->locked_at)->format('Y-m-d H:i:s'),
        ];
    }
}
