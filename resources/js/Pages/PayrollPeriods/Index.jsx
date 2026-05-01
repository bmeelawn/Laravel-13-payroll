import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ payrollPeriods }) {
    const destroyRecord = (id) => {
        if (!window.confirm('Delete this payroll period?')) {
            return;
        }

        router.delete(route('payroll-periods.destroy', id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800">
                            Payroll Periods
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Create payroll months before attendance and payroll generation.
                        </p>
                    </div>
                    <Link href={route('payroll-periods.create')}>
                        <PrimaryButton>Add Payroll Period</PrimaryButton>
                    </Link>
                </div>
            }
        >
            <Head title="Payroll Periods" />
            <div className="py-12">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="space-y-4">
                            {payrollPeriods.map((period) => (
                                <div
                                    key={period.id}
                                    className="flex flex-col gap-4 rounded-2xl border border-gray-200 p-5 md:flex-row md:items-center md:justify-between"
                                >
                                    <div>
                                        <div className="text-base font-semibold text-gray-900">
                                            {period.fiscal_year} / Month {period.month_no}
                                        </div>
                                        <div className="mt-2 grid gap-1 text-sm text-gray-600 md:grid-cols-3 md:gap-6">
                                            <div>Start: {period.period_start}</div>
                                            <div>End: {period.period_end}</div>
                                            <div>Payment: {period.payment_date || '-'}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gray-600">
                                            {period.status}
                                        </span>
                                        <Link
                                            href={route('payroll-periods.edit', period.id)}
                                            className="text-sm text-gray-900 underline"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => destroyRecord(period.id)}
                                            className="text-sm text-red-600 underline"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {payrollPeriods.length === 0 && (
                                <div className="rounded-2xl border border-dashed border-gray-300 p-10 text-center text-sm text-gray-500">
                                    No payroll periods yet.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
