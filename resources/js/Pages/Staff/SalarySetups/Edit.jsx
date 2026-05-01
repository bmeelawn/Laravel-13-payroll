import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import SalarySetupForm from '@/Pages/Staff/SalarySetups/Partials/SalarySetupForm';

export default function Edit({ staff, salarySetup }) {
    const form = useForm({
        effective_from: salarySetup.effective_from ?? '',
        effective_to: salarySetup.effective_to ?? '',
        basic_salary: salarySetup.basic_salary ?? '0',
        dearness_allowance: salarySetup.dearness_allowance ?? '0',
        house_allowance: salarySetup.house_allowance ?? '0',
        other_fixed_allowance: salarySetup.other_fixed_allowance ?? '0',
        grade_amount: salarySetup.grade_amount ?? '0',
        gross_monthly_salary: salarySetup.gross_monthly_salary ?? '0',
        payment_days_basis: salarySetup.payment_days_basis ?? '',
        remarks: salarySetup.remarks ?? '',
    });

    const submit = (event) => {
        event.preventDefault();
        form.put(route('staffs.salary-setups.update', [staff.id, salarySetup.id]));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Salary Setup</h2>}>
            <Head title="Edit Salary Setup" />
            <SalarySetupForm
                staff={staff}
                form={form}
                onSubmit={submit}
                submitLabel="Update Salary Setup"
            />
        </AuthenticatedLayout>
    );
}
