import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import PayrollPeriodForm from '@/Pages/PayrollPeriods/Partials/PayrollPeriodForm';

export default function Create() {
    const form = useForm({
        fiscal_year: '',
        month_no: '',
        period_start: '',
        period_end: '',
        payment_date: '',
        status: 'draft',
    });

    const submit = (event) => {
        event.preventDefault();
        form.post(route('payroll-periods.store'));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Create Payroll Period</h2>}>
            <Head title="Create Payroll Period" />
            <PayrollPeriodForm form={form} onSubmit={submit} submitLabel="Create Payroll Period" />
        </AuthenticatedLayout>
    );
}
