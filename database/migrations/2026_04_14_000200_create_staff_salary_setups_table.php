<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('staff_salary_setups', function (Blueprint $table) {
            $table->id();
            $table->foreignId('staff_id')->constrained('staffs')->cascadeOnDelete();
            $table->date('effective_from');
            $table->date('effective_to')->nullable();
            $table->decimal('basic_salary', 14, 2)->default(0);
            $table->decimal('dearness_allowance', 14, 2)->default(0);
            $table->decimal('house_allowance', 14, 2)->default(0);
            $table->decimal('other_fixed_allowance', 14, 2)->default(0);
            $table->decimal('grade_amount', 14, 2)->default(0);
            $table->decimal('gross_monthly_salary', 14, 2)->default(0);
            $table->unsignedTinyInteger('payment_days_basis')->nullable();
            $table->string('remarks')->nullable();
            $table->timestamps();

            $table->index(['staff_id', 'effective_from']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('staff_salary_setups');
    }
};
