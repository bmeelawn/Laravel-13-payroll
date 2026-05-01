# Nepal Payroll Blueprint

## Goal

Build a minimal but production-leaning payroll system for Nepal in Laravel + Inertia + React without overengineering.

The first version should support:

- Staff master data
- Monthly attendance and unpaid leave input
- Enrollment in PF or SSF
- CIT and insurance deductions
- Monthly payroll generation with frozen payslip snapshots
- Staff-wise payroll reports
- Year-to-date tax and deduction reporting

## Core Design Principle

Keep `master data`, `monthly inputs`, `calculation rules`, and `generated payroll results` separate.

This matters because payroll is not just form data:

- master data changes over time
- legal/config values change by fiscal year
- a generated payslip must remain frozen even if future configs change
- tax withholding needs prior-month history

## Recommended Module Split

Use a small domain-oriented structure:

- `Staff`
  - personal and employment profile
  - salary setup
  - enrollment setup for PF / SSF / CIT / insurance
- `Attendance`
  - attendance summary for a payroll month
  - unpaid leave / absent days
- `Payroll`
  - payroll run
  - payroll line items
  - payslip snapshot
- `Tax`
  - slab/rule resolver
  - yearly tax projection
- `Reports`
  - staff ledger
  - monthly payroll summary
  - YTD tax and contribution summaries

In Laravel, a clean minimal structure is:

- `app/Models`
- `app/Http/Controllers`
- `app/Http/Requests`
- `app/Actions/Payroll`
- `app/Services/Payroll`
- `app/Data/Payroll` or simple DTO classes later if needed
- `config/payroll.php`

Do not start with a large repository pattern or many interfaces. For now:

- use Eloquent models for persistence
- use service/action classes for payroll calculation
- use Form Requests for validation

## Minimal Database Design

### 1. Staff

`staff`

- `id`
- `staff_code`
- `first_name`
- `middle_name`
- `last_name`
- `email`
- `phone`
- `gender`
- `marital_status`
- `date_of_birth`
- `join_date`
- `employment_status`
- `department`
- `designation`
- `pan_no`
- `cit_no`
- `ssf_no`
- `pf_no`
- `bank_name`
- `bank_account_no`
- `branch_name`
- `is_active`
- timestamps

### 2. Staff Salary Setup

`staff_salary_setups`

- `id`
- `staff_id`
- `effective_from`
- `effective_to`
- `basic_salary`
- `dearness_allowance`
- `house_allowance`
- `other_fixed_allowance`
- `grade_amount`
- `gross_monthly_salary`
- `payment_days_basis` nullable
- `remarks`
- timestamps

Why separate this from `staff`:

- salary changes over time
- payroll must pick the setup effective for the payroll month

### 3. Staff Benefit Enrollment

`staff_benefit_setups`

- `id`
- `staff_id`
- `effective_from`
- `effective_to`
- `retirement_scheme` enum: `none`, `pf`, `ssf`
- `pf_employee_rate`
- `pf_employer_rate`
- `ssf_employee_rate`
- `ssf_employer_rate`
- `cit_enabled`
- `cit_amount`
- `insurance_enabled`
- `insurance_amount`
- `medical_insurance_amount`
- timestamps

Keep rates copied here, even if defaults come from config, because individual staff can vary and history matters.

### 4. Payroll Period

`payroll_periods`

- `id`
- `fiscal_year`
- `month_no`
- `period_start`
- `period_end`
- `payment_date`
- `status` enum: `draft`, `processed`, `finalized`
- `locked_at` nullable
- timestamps

### 5. Monthly Attendance Summary

`attendance_summaries`

- `id`
- `staff_id`
- `payroll_period_id`
- `working_days`
- `present_days`
- `paid_leave_days`
- `unpaid_leave_days`
- `absent_days`
- `overtime_hours` nullable
- `notes`
- unique (`staff_id`, `payroll_period_id`)

For now, summary-level attendance is enough. Daily attendance can come later.

### 6. Monthly Adjustment Inputs

`payroll_adjustments`

- `id`
- `staff_id`
- `payroll_period_id`
- `type` enum:
  - `earning`
  - `deduction`
  - `reimbursement`
  
  - `tax_adjustment`
- `code`
- `title`
- `amount`
- `is_taxable`
- `is_recurring`
- `source`
- `remarks`
- timestamps

Use this for:

- bonus
- arrears
- penalties
- loan deduction
- one-off allowance

### 7. Payroll

`payrolls`

- `id`
- `staff_id`
- `payroll_period_id`
- `staff_salary_setup_id`
- `staff_benefit_setup_id`
- `currency`
- `working_days`
- `paid_days`
- `gross_salary`
- `taxable_salary`
- `employee_pf`
- `employer_pf`
- `employee_ssf`
- `employer_ssf`
- `cit_deduction`
- `insurance_deduction`
- `income_tax`
- `other_deductions`
- `net_salary`
- `ytd_taxable_salary`
- `ytd_income_tax`
- `ytd_employee_contribution`
- `ytd_employer_contribution`
- `calculation_version`
- `status` enum: `draft`, `finalized`, `void`
- `generated_at`
- timestamps

### 8. Payroll Line Items

`payroll_items`

- `id`
- `payroll_id`
- `category` enum:
  - `earning`
  - `deduction`
  - `employer_contribution`
  - `tax`
- `code`
- `title`
- `amount`
- `is_taxable`
- `sort_order`

This gives detailed payslip rows without hardcoding every field in the UI.

### 9. Payslip Snapshot

`payslip_snapshots`

- `id`
- `payroll_id`
- `snapshot_json`
- `generated_pdf_path` nullable
- timestamps

Store a frozen JSON snapshot of everything shown on the payslip, including:

- staff details
- salary breakdown
- deductions
- tax basis
- YTD values
- config version/rates used

## Calculation Flow

For one payroll month:

1. Resolve payroll period
2. Resolve active salary setup for each staff
3. Resolve active benefit setup
4. Read attendance summary
5. Calculate payable salary after unpaid leave impact
6. Add taxable and non-taxable adjustments
7. Calculate employee contributions
8. Calculate employer contributions
9. Calculate monthly tax withholding using YTD paid values and projected annual taxable income
10. Save payroll rows and line items
11. Freeze payslip snapshot
12. Lock the period when approved

## Nepal Payroll Rules To Support

The system should not hardcode one single formula everywhere. Instead support these rules as configurable/versioned policy:

- PF and SSF are different schemes and a staff member should normally belong to one active retirement scheme at a time
- employee and employer contribution percentages must be stored separately
- contribution basis should be configurable, but default it to `basic_salary`
- CIT is usually a fixed monthly deduction at payroll level
- insurance deduction can be employee-side and may also have tax treatment rules
- tax should be computed on annualized taxable income and adjusted by prior paid tax in the same fiscal year
- one-off bonus/arrears must affect both monthly and YTD taxable totals correctly

## Accurate Bonus Handling

This is the part that usually breaks in simple payroll apps.

Do not calculate tax only on the current month in isolation.

Instead, for each finalized payroll:

- sum actual taxable income paid from fiscal year start up to current month
- add projected taxable income for remaining months based on current effective salary setup
- include one-time taxable items like bonus in the current month only
- compute annual tax from the applicable slab/rules
- subtract tax already withheld in previous finalized payrolls
- withhold the balance proportionately or fully in current payroll according to your payroll policy

This makes bonus additions stay accurate for Nepal payroll reporting and year-end reconciliation.

## Config vs Database

Use both.

### Keep in `config/payroll.php`

- supported retirement schemes
- default PF/SSF contribution rates
- deduction code definitions
- earnings/deduction labels
- rounding rules
- fiscal year settings

### Keep in database tables

- tax slabs by fiscal year
- insurance limits
- CIT limits if your policy needs them
- company-specific overrides
- per-staff enrolled rates and fixed amounts

Why not keep tax slabs only in config:

- they change by fiscal year
- historical payroll must preserve past rules
- admin may need a UI to manage them later

## Recommended Tax Tables

### `tax_regimes`

- `id`
- `name`
- `country_code`
- `fiscal_year`
- `filing_status` enum: `single`, `couple`
- `gender_relief_enabled`
- `medical_insurance_relief_limit`
- `endowment_insurance_relief_limit`
- `remote_area_relief_enabled`
- `active`

### `tax_slabs`

- `id`
- `tax_regime_id`
- `sequence`
- `min_amount`
- `max_amount` nullable
- `base_tax`
- `rate`

This keeps the formula auditable and future-proof.

## Service Layer Recommendation

Start with these classes:

- `App\Services\Payroll\PayrollCalculator`
- `App\Services\Payroll\TaxCalculator`
- `App\Services\Payroll\ContributionCalculator`
- `App\Actions\Payroll\GeneratePayrollForPeriodAction`
- `App\Actions\Payroll\FinalizePayrollAction`

Responsibility split:

- `ContributionCalculator`
  - PF / SSF / CIT / insurance numbers
- `TaxCalculator`
  - taxable annual income and monthly withholding
- `PayrollCalculator`
  - orchestrates the full payroll for one staff + month
- action classes
  - period-wide generation/finalization workflows

## UI Recommendation

Keep the first version admin-first and task-based.

### Admin Pages

- `Staff`
  - list
  - create/edit
  - salary setup history
  - benefit enrollment history
- `Payroll Periods`
  - create period
  - import/fill attendance summary
  - add adjustments
  - generate payroll
  - review results
  - finalize
- `Payslips`
  - staff wise monthly payslip
- `Reports`
  - monthly payroll register
  - staff ledger
  - tax deducted report
  - PF/SSF/CIT/insurance summary

### Do Not Put Everything In One Staff Form

Split forms by concern:

- Staff profile
- Salary setup
- Benefit setup
- Monthly attendance
- Monthly adjustments

This keeps audit history clean and avoids destructive edits.

## Reporting Requirements For Minimal Version

Minimum reports that are genuinely useful:

- staff-wise monthly payslip
- monthly payroll register
- month-wise salary, deductions, net pay
- YTD tax withheld by staff
- YTD employer and employee PF/SSF contributions
- CIT and insurance deduction summary

## Locking and Audit

Production-safe minimum:

- finalized payroll cannot be edited directly
- any change after finalization must happen through regeneration or adjustment entry in next month
- store `generated_by`, `finalized_by`, `finalized_at`
- store snapshot JSON for every finalized payroll

## Suggested Implementation Order

### Phase 1

- staff master
- salary setup
- benefit setup
- payroll periods
- attendance summary
- payroll generation
- payslip snapshot

### Phase 2

- tax regime tables 
- adjustment entries
- YTD reports
- locked/finalized workflow

### Phase 3

- imports
- PDF payslips
- loan deductions
- approval workflow
- audit log

## Recommended First Deliverable In This Repo

Implement in this order:

1. `staffs` table and CRUD
2. `staff_salary_setups`
3. `staff_benefit_setups`
4. `payroll_periods`
5. `attendance_summaries`
6. `payrolls` + `payroll_items`
7. payroll calculation services
8. report screens

## Important Practical Note

This blueprint is Nepal-oriented, but legal/tax numbers change by fiscal year. Treat contribution rates, tax slabs, and relief thresholds as versioned policy data and verify them per fiscal year before going live.
