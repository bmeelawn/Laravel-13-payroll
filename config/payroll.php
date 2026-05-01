<?php

return [
    'country' => 'NP',
    'currency' => 'NPR',
    'default_rounding' => 2,

    'fiscal_year' => [
        'start_month' => 7,
        'start_day' => 16,
    ],

    'retirement_schemes' => [
        'none' => [
            'label' => 'None',
        ],
        'pf' => [
            'label' => 'Provident Fund',
            'employee_rate' => 10,
            'employer_rate' => 10,
            'contribution_basis' => 'basic_salary',
        ],
        'ssf' => [
            'label' => 'Social Security Fund',
            'employee_rate' => 11,
            'employer_rate' => 20,
            'contribution_basis' => 'basic_salary',
        ],
    ],

    'deductions' => [
        'cit' => [
            'label' => 'Citizen Investment Trust',
            'input_type' => 'fixed_amount',
            'tax_treatment' => 'policy_driven',
        ],
        'insurance' => [
            'label' => 'Insurance',
            'input_type' => 'fixed_amount',
            'tax_treatment' => 'policy_driven',
        ],
        'medical_insurance' => [
            'label' => 'Medical Insurance',
            'input_type' => 'fixed_amount',
            'tax_treatment' => 'policy_driven',
        ],
    ],

    'item_codes' => [
        'earnings' => [
            'basic_salary' => 'Basic Salary',
            'dearness_allowance' => 'Dearness Allowance',
            'house_allowance' => 'House Allowance',
            'grade_amount' => 'Grade Amount',
            'other_fixed_allowance' => 'Other Fixed Allowance',
            'bonus' => 'Bonus',
            'arrears' => 'Arrears',
            'reimbursement' => 'Reimbursement',
        ],
        'deductions' => [
            'unpaid_leave' => 'Unpaid Leave',
            'employee_pf' => 'Employee PF',
            'employee_ssf' => 'Employee SSF',
            'cit' => 'CIT',
            'insurance' => 'Insurance',
            'income_tax' => 'Income Tax',
            'loan' => 'Loan',
            'penalty' => 'Penalty',
        ],
        'employer_contributions' => [
            'employer_pf' => 'Employer PF',
            'employer_ssf' => 'Employer SSF',
        ],
    ],
];
