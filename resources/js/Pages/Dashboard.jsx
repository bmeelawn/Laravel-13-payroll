import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Payroll foundation
                            </h3>
                            <p className="mt-2 text-sm text-gray-600">
                                Manage staff master records, salary setup
                                history, benefit enrollment, and payroll
                                periods from one admin workflow.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link
                                    href={route('staffs.index')}
                                    className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white"
                                >
                                    Open staff
                                </Link>
                                <Link
                                    href={route('payroll-periods.index')}
                                    className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
                                >
                                    Open payroll periods
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Next build targets
                            </h3>
                            <ul className="mt-3 space-y-3 text-sm text-gray-600">
                                <li>Attendance summary by payroll month</li>
                                <li>Payroll generation service and payslip snapshots</li>
                                <li>YTD tax projection for Nepal payroll</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
