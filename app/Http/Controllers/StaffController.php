<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreStaffRequest;
use App\Http\Requests\UpdateStaffRequest;
use App\Models\Staff;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StaffController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));

        $staffs = Staff::query()
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($innerQuery) use ($search) {
                    $innerQuery
                        ->where('staff_code', 'like', "%{$search}%")
                        ->orWhere('first_name', 'like', "%{$search}%")
                        ->orWhere('middle_name', 'like', "%{$search}%")
                        ->orWhere('last_name', 'like', "%{$search}%")
                        ->orWhere('department', 'like', "%{$search}%")
                        ->orWhere('designation', 'like', "%{$search}%");
                });
            })
            ->with([
                'salarySetups:id,staff_id,effective_from,gross_monthly_salary',
                'benefitSetups:id,staff_id,effective_from,retirement_scheme',
            ])
            ->latest()
            ->get()
            ->map(fn (Staff $staff) => [
                'id' => $staff->id,
                'staff_code' => $staff->staff_code,
                'full_name' => $staff->full_name,
                'department' => $staff->department,
                'designation' => $staff->designation,
                'employment_status' => $staff->employment_status,
                'join_date' => optional($staff->join_date)->format('Y-m-d'),
                'is_active' => $staff->is_active,
                'latest_salary_setup' => $staff->salarySetups->first() ? [
                    'effective_from' => optional($staff->salarySetups->first()->effective_from)->format('Y-m-d'),
                    'gross_monthly_salary' => $staff->salarySetups->first()->gross_monthly_salary,
                ] : null,
                'latest_benefit_setup' => $staff->benefitSetups->first() ? [
                    'effective_from' => optional($staff->benefitSetups->first()->effective_from)->format('Y-m-d'),
                    'retirement_scheme' => $staff->benefitSetups->first()->retirement_scheme,
                ] : null,
            ]);

        return Inertia::render('Staff/Index', [
            'filters' => [
                'search' => $search,
            ],
            'staffs' => $staffs,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Staff/Create', [
            'options' => $this->staffOptions(),
        ]);
    }

    public function store(StoreStaffRequest $request): RedirectResponse
    {
        $staff = Staff::create($request->validated());

        return redirect()
            ->route('staffs.edit', $staff)
            ->with('success', 'Staff created successfully.');
    }

    public function show(Staff $staff): RedirectResponse
    {
        return redirect()->route('staffs.edit', $staff);
    }

    public function edit(Staff $staff): Response
    {
        $staff->load([
            'salarySetups' => fn ($query) => $query->latest('effective_from'),
            'benefitSetups' => fn ($query) => $query->latest('effective_from'),
        ]);

        return Inertia::render('Staff/Edit', [
            'options' => $this->staffOptions(),
            'staff' => [
                'id' => $staff->id,
                'staff_code' => $staff->staff_code,
                'first_name' => $staff->first_name,
                'middle_name' => $staff->middle_name,
                'last_name' => $staff->last_name,
                'email' => $staff->email,
                'phone' => $staff->phone,
                'gender' => $staff->gender,
                'marital_status' => $staff->marital_status,
                'date_of_birth' => optional($staff->date_of_birth)->format('Y-m-d'),
                'join_date' => optional($staff->join_date)->format('Y-m-d'),
                'employment_status' => $staff->employment_status,
                'department' => $staff->department,
                'designation' => $staff->designation,
                'pan_no' => $staff->pan_no,
                'cit_no' => $staff->cit_no,
                'ssf_no' => $staff->ssf_no,
                'pf_no' => $staff->pf_no,
                'bank_name' => $staff->bank_name,
                'bank_account_no' => $staff->bank_account_no,
                'branch_name' => $staff->branch_name,
                'is_active' => $staff->is_active,
                'salary_setups' => $staff->salarySetups->map(fn ($setup) => [
                    'id' => $setup->id,
                    'effective_from' => optional($setup->effective_from)->format('Y-m-d'),
                    'effective_to' => optional($setup->effective_to)->format('Y-m-d'),
                    'gross_monthly_salary' => $setup->gross_monthly_salary,
                ]),
                'benefit_setups' => $staff->benefitSetups->map(fn ($setup) => [
                    'id' => $setup->id,
                    'effective_from' => optional($setup->effective_from)->format('Y-m-d'),
                    'effective_to' => optional($setup->effective_to)->format('Y-m-d'),
                    'retirement_scheme' => $setup->retirement_scheme,
                    'cit_amount' => $setup->cit_amount,
                    'insurance_amount' => $setup->insurance_amount,
                ]),
            ],
        ]);
    }

    public function update(UpdateStaffRequest $request, Staff $staff): RedirectResponse
    {
        $staff->update($request->validated());

        return redirect()
            ->route('staffs.edit', $staff)
            ->with('success', 'Staff updated successfully.');
    }

    public function destroy(Staff $staff): RedirectResponse
    {
        $staff->delete();

        return redirect()
            ->route('staffs.index')
            ->with('success', 'Staff deleted successfully.');
    }

    private function staffOptions(): array
    {
        return [
            'employment_statuses' => [
                ['value' => 'active', 'label' => 'Active'],
                ['value' => 'probation', 'label' => 'Probation'],
                ['value' => 'resigned', 'label' => 'Resigned'],
                ['value' => 'terminated', 'label' => 'Terminated'],
            ],
            'genders' => [
                ['value' => 'male', 'label' => 'Male'],
                ['value' => 'female', 'label' => 'Female'],
                ['value' => 'other', 'label' => 'Other'],
            ],
            'marital_statuses' => [
                ['value' => 'single', 'label' => 'Single'],
                ['value' => 'married', 'label' => 'Married'],
                ['value' => 'other', 'label' => 'Other'],
            ],
        ];
    }
}
