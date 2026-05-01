import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import SalarySetupForm from '@/Pages/Staff/SalarySetups/Partials/SalarySetupForm';

export default function Create({ staff }) {
    const form = useForm({
        effective_from: '',
        effective_to: '',
        basic_salary: '0',
        dearness_allowance: '0',
        house_allowance: '0',
        other_fixed_allowance: '0',
        grade_amount: '0',
        gross_monthly_salary: '0',
        payment_days_basis: '',
        remarks: '',
    });

    const submit = (event) => {
        event.preventDefault();
        form.post(route('staffs.salary-setups.store', staff.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Add Salary Setup</h2>}>
            <Head title="Add Salary Setup" />
            <SalarySetupForm
                staff={staff}
                form={form}
                onSubmit={submit}
                submitLabel="Save Salary Setup"
            />
        </AuthenticatedLayout>
    );
}
