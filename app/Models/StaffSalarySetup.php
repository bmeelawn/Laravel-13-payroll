<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StaffSalarySetup extends Model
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
        'basic_salary',
        'dearness_allowance',
        'house_allowance',
        'other_fixed_allowance',
        'grade_amount',
        'gross_monthly_salary',
        'payment_days_basis',
        'remarks',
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
            'basic_salary' => 'decimal:2',
            'dearness_allowance' => 'decimal:2',
            'house_allowance' => 'decimal:2',
            'other_fixed_allowance' => 'decimal:2',
            'grade_amount' => 'decimal:2',
            'gross_monthly_salary' => 'decimal:2',
        ];
    }

    public function staff(): BelongsTo
    {
        return $this->belongsTo(Staff::class);
    }
}
