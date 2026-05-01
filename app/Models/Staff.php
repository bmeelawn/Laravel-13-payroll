<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Staff extends Model
{
    use HasFactory;

    protected $table = 'staffs';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'staff_code',
        'first_name',
        'middle_name',
        'last_name',
        'email',
        'phone',
        'gender',
        'marital_status',
        'date_of_birth',
        'join_date',
        'employment_status',
        'department',
        'designation',
        'pan_no',
        'cit_no',
        'ssf_no',
        'pf_no',
        'bank_name',
        'bank_account_no',
        'branch_name',
        'is_active',
    ];

    /**
     * The attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date',
            'join_date' => 'date',
            'is_active' => 'boolean',
        ];
    }

    public function salarySetups(): HasMany
    {
        return $this->hasMany(StaffSalarySetup::class)->latest('effective_from');
    }

    public function benefitSetups(): HasMany
    {
        return $this->hasMany(StaffBenefitSetup::class)->latest('effective_from');
    }

    public function attendanceSummaries(): HasMany
    {
        return $this->hasMany(AttendanceSummary::class);
    }

    public function getFullNameAttribute(): string
    {
        return trim(implode(' ', array_filter([
            $this->first_name,
            $this->middle_name,
            $this->last_name,
        ])));
    }
}
