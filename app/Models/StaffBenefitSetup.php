<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StaffBenefitSetup extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'staff_id',
        'effective_from',
        'effective_to',
        'retirement_scheme',
        'pf_employee_rate',
        'pf_employer_rate',
        'ssf_employee_rate',
        'ssf_employer_rate',
        'cit_enabled',
        'cit_amount',
        'insurance_enabled',
        'insurance_amount',
        'medical_insurance_amount',
    ];

    /**
     * The attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'effective_from' => 'date',
            'effective_to' => 'date',
            'cit_enabled' => 'boolean',
            'insurance_enabled' => 'boolean',
            'pf_employee_rate' => 'decimal:2',
            'pf_employer_rate' => 'decimal:2',
            'ssf_employee_rate' => 'decimal:2',
            'ssf_employer_rate' => 'decimal:2',
            'cit_amount' => 'decimal:2',
            'insurance_amount' => 'decimal:2',
            'medical_insurance_amount' => 'decimal:2',
        ];
    }

    public function staff(): BelongsTo
    {
        return $this->belongsTo(Staff::class);
    }
}
