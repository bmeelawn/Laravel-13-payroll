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
        Schema::create('staff_benefit_setups', function (Blueprint $table) {
            $table->id();
            $table->foreignId('staff_id')->constrained('staffs')->cascadeOnDelete();
            $table->date('effective_from');
            $table->date('effective_to')->nullable();
            $table->string('retirement_scheme')->default('none');
            $table->decimal('pf_employee_rate', 5, 2)->default(0);
            $table->decimal('pf_employer_rate', 5, 2)->default(0);
            $table->decimal('ssf_employee_rate', 5, 2)->default(0);
            $table->decimal('ssf_employer_rate', 5, 2)->default(0);
            $table->boolean('cit_enabled')->default(false);
            $table->decimal('cit_amount', 14, 2)->default(0);
            $table->boolean('insurance_enabled')->default(false);
            $table->decimal('insurance_amount', 14, 2)->default(0);
            $table->decimal('medical_insurance_amount', 14, 2)->default(0);
            $table->timestamps();

            $table->index(['staff_id', 'effective_from']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('staff_benefit_setups');
    }
};
