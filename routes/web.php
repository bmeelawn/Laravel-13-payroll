<?php

use App\Http\Controllers\AttendanceSummaryController;
use App\Http\Controllers\PayrollPeriodController;
use App\Http\Controllers\StaffController;
use App\Http\Controllers\StaffBenefitSetupController;
use App\Http\Controllers\StaffSalarySetupController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::prefix('dashboard')->middleware(['auth'])->group(function () {
    Route::resource('staffs', StaffController::class);
    Route::resource('staffs.salary-setups', StaffSalarySetupController::class)->except('show');
    Route::resource('staffs.benefit-setups', StaffBenefitSetupController::class)->except('show');
    Route::resource('payroll-periods', PayrollPeriodController::class)->except('show');

    Route::resources([
        'attendance-summaries' => AttendanceSummaryController::class
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
