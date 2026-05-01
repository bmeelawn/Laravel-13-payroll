<?php

namespace App\Http\Controllers;

use App\Models\PayrollPeriod;
use App\Models\Staff;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AttendanceSummaryController extends Controller
{

    public function index(Request $rquest) {
        $staffs = Staff::latest()->get()->map(fn (Staff $staff) => [
                'id' => $staff->id,
                'staff_code' => $staff->staff_code,
                'full_name' => $staff->full_name
            ]);
        $payrollPeriods = PayrollPeriod::draft()->latest()->get();
        return Inertia::render('Attendance/Index', [
            'staffs' => $staffs,
            'payrollPeriods' => $payrollPeriods
        ]);
    }

    public function store(Request $request) {
        $validator = validator($request->all(), [
            'payroll_period_ids' => 'required',
        ]);

        if ($validator->fails()) {
            return redirect()->back()->withErrors($validator)->withInput();
        }
        dd($request->all());
    }
}
