<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreStaffBenefitSetupRequest;
use App\Http\Requests\UpdateStaffBenefitSetupRequest;
use App\Models\Staff;
use App\Models\StaffBenefitSetup;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class StaffBenefitSetupController extends Controller
{
    public function index(Staff $staff): Response
    {
        return Inertia::render('Staff/BenefitSetups/Index', [
            'staff' => $this->staffSummary($staff),
            'benefitSetups' => $staff->benefitSetups()
                ->latest('effective_from')
                ->get()
                ->map(fn (StaffBenefitSetup $setup) => $this->serializeSetup($setup)),
            'retirementSchemes' => config('payroll.retirement_schemes'),
        ]);
    }

    public function create(Staff $staff): Response
    {
        return Inertia::render('Staff/BenefitSetups/Create', [
            'staff' => $this->staffSummary($staff),
            'retirementSchemes' => config('payroll.retirement_schemes'),
        ]);
    }

    public function store(StoreStaffBenefitSetupRequest $request, Staff $staff): RedirectResponse
    {
        $staff->benefitSetups()->create($request->validated());

        return redirect()
            ->route('staffs.benefit-setups.index', $staff)
            ->with('success', 'Benefit setup saved successfully.');
    }

    public function edit(Staff $staff, StaffBenefitSetup $benefitSetup): Response
    {
        abort_unless($benefitSetup->staff_id === $staff->id, 404);

        return Inertia::render('Staff/BenefitSetups/Edit', [
            'staff' => $this->staffSummary($staff),
            'benefitSetup' => $this->serializeSetup($benefitSetup),
            'retirementSchemes' => config('payroll.retirement_schemes'),
        ]);
    }

    public function update(UpdateStaffBenefitSetupRequest $request, Staff $staff, StaffBenefitSetup $benefitSetup): RedirectResponse
    {
        abort_unless($benefitSetup->staff_id === $staff->id, 404);
        $benefitSetup->update($request->validated());

        return redirect()
            ->route('staffs.benefit-setups.index', $staff)
            ->with('success', 'Benefit setup updated successfully.');
    }

    public function destroy(Staff $staff, StaffBenefitSetup $benefitSetup): RedirectResponse
    {
        abort_unless($benefitSetup->staff_id === $staff->id, 404);
        $benefitSetup->delete();

        return redirect()
            ->route('staffs.benefit-setups.index', $staff)
            ->with('success', 'Benefit setup deleted successfully.');
    }

    private function serializeSetup(StaffBenefitSetup $setup): array
    {
        return [
            'id' => $setup->id,
            'effective_from' => optional($setup->effective_from)->format('Y-m-d'),
            'effective_to' => optional($setup->effective_to)->format('Y-m-d'),
            'retirement_scheme' => $setup->retirement_scheme,
            'pf_employee_rate' => $setup->pf_employee_rate,
            'pf_employer_rate' => $setup->pf_employer_rate,
            'ssf_employee_rate' => $setup->ssf_employee_rate,
            'ssf_employer_rate' => $setup->ssf_employer_rate,
            'cit_enabled' => $setup->cit_enabled,
            'cit_amount' => $setup->cit_amount,
            'insurance_enabled' => $setup->insurance_enabled,
            'insurance_amount' => $setup->insurance_amount,
            'medical_insurance_amount' => $setup->medical_insurance_amount,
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
