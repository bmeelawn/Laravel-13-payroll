import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import PayrollPeriodForm from '@/Pages/PayrollPeriods/Partials/PayrollPeriodForm';

export default function Edit({ payrollPeriod }) {
    const form = useForm({
        fiscal_year: payrollPeriod.fiscal_year ?? '',
        month_no: payrollPeriod.month_no ?? '',
        period_start: payrollPeriod.period_start ?? '',
        period_end: payrollPeriod.period_end ?? '',
        payment_date: payrollPeriod.payment_date ?? '',
        status: payrollPeriod.status ?? 'draft',
    });

    const submit = (event) => {
        event.preventDefault();
        form.put(route('payroll-periods.update', payrollPeriod.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Payroll Period</h2>}>
            <Head title="Edit Payroll Period" />
            <PayrollPeriodForm form={form} onSubmit={submit} submitLabel="Update Payroll Period" />
        </AuthenticatedLayout>
    );
}
