<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreStaffSalarySetupRequest;
use App\Http\Requests\UpdateStaffSalarySetupRequest;
use App\Models\Staff;
use App\Models\StaffSalarySetup;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class StaffSalarySetupController extends Controller
{
    public function index(Staff $staff): Response
    {
        return Inertia::render('Staff/SalarySetups/Index', [
            'staff' => $this->staffSummary($staff),
            'salarySetups' => $staff->salarySetups()
                ->latest('effective_from')
                ->get()
                ->map(fn (StaffSalarySetup $setup) => $this->serializeSetup($setup)),
        ]);
    }

    public function create(Staff $staff): Response
    {
        return Inertia::render('Staff/SalarySetups/Create', [
            'staff' => $this->staffSummary($staff),
        ]);
    }

    public function store(StoreStaffSalarySetupRequest $request, Staff $staff): RedirectResponse
    {
        $staff->salarySetups()->create($request->validated());

        return redirect()
            ->route('staffs.salary-setups.index', $staff)
            ->with('success', 'Salary setup saved successfully.');
    }

    public function edit(Staff $staff, StaffSalarySetup $salarySetup): Response
    {
        abort_unless($salarySetup->staff_id === $staff->id, 404);

        return Inertia::render('Staff/SalarySetups/Edit', [
            'staff' => $this->staffSummary($staff),
            'salarySetup' => $this->serializeSetup($salarySetup),
        ]);
    }

    public function update(UpdateStaffSalarySetupRequest $request, Staff $staff, StaffSalarySetup $salarySetup): RedirectResponse
    {
        abort_unless($salarySetup->staff_id === $staff->id, 404);
        $salarySetup->update($request->validated());

        return redirect()
            ->route('staffs.salary-setups.index', $staff)
            ->with('success', 'Salary setup updated successfully.');
    }

    public function destroy(Staff $staff, StaffSalarySetup $salarySetup): RedirectResponse
    {
        abort_unless($salarySetup->staff_id === $staff->id, 404);
        $salarySetup->delete();

        return redirect()
            ->route('staffs.salary-setups.index', $staff)
            ->with('success', 'Salary setup deleted successfully.');
    }

    private function serializeSetup(StaffSalarySetup $setup): array
    {
        return [
            'id' => $setup->id,
            'effective_from' => optional($setup->effective_from)->format('Y-m-d'),
            'effective_to' => optional($setup->effective_to)->format('Y-m-d'),
            'basic_salary' => $setup->basic_salary,
            'dearness_allowance' => $setup->dearness_allowance,
            'house_allowance' => $setup->house_allowance,
            'other_fixed_allowance' => $setup->other_fixed_allowance,
            'grade_amount' => $setup->grade_amount,
            'gross_monthly_salary' => $setup->gross_monthly_salary,
            'payment_days_basis' => $setup->payment_days_basis,
            'remarks' => $setup->remarks,
        ];
    }

    private function staffSummary(Staff $staff): array
    {
        return [
            'id' => $staff->id,
            'staff_code' => $staff->staff_code,
            'full_name' => $staff->full_name,
            'designation' => $staff->designation,
            'department' => $staff->department,
        ];
    }
}
