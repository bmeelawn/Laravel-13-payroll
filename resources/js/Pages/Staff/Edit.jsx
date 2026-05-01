import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import StaffForm from '@/Pages/Staff/Partials/StaffForm';

export default function Edit({ staff, options }) {
    const form = useForm({
        staff_code: staff.staff_code ?? '',
        first_name: staff.first_name ?? '',
        middle_name: staff.middle_name ?? '',
        last_name: staff.last_name ?? '',
        email: staff.email ?? '',
        phone: staff.phone ?? '',
        gender: staff.gender ?? '',
        marital_status: staff.marital_status ?? '',
        date_of_birth: staff.date_of_birth ?? '',
        join_date: staff.join_date ?? '',
        employment_status: staff.employment_status ?? 'active',
        department: staff.department ?? '',
        designation: staff.designation ?? '',
        pan_no: staff.pan_no ?? '',
        cit_no: staff.cit_no ?? '',
        ssf_no: staff.ssf_no ?? '',
        pf_no: staff.pf_no ?? '',
        bank_name: staff.bank_name ?? '',
        bank_account_no: staff.bank_account_no ?? '',
        branch_name: staff.branch_name ?? '',
        is_active: Boolean(staff.is_active),
    });

    const submit = (event) => {
        event.preventDefault();
        form.put(route('staffs.update', staff.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800">
                            Edit Staff
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            {staff.staff_code} • {staff.first_name} {staff.last_name}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href={route('staffs.salary-setups.index', staff.id)}
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
                        >
                            Salary history
                        </Link>
                        <Link
                            href={route('staffs.benefit-setups.index', staff.id)}
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
                        >
                            Benefit history
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={`Edit ${staff.first_name}`} />
            <StaffForm
                form={form}
                options={options}
                title="Staff profile"
                description="Keep the core staff record here. Salary setup and benefits stay separate so monthly history remains accurate."
                onSubmit={submit}
                submitLabel="Update Staff"
                aside={
                    <div className="grid gap-4">
                        <div className="rounded-2xl bg-white p-6 shadow-sm">
                            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                Salary setups
                            </h3>
                            <div className="mt-3 space-y-3">
                                {staff.salary_setups.length > 0 ? (
                                    staff.salary_setups.map((setup) => (
                                        <div key={setup.id} className="rounded-xl border border-gray-200 p-4">
                                            <div className="text-sm font-medium text-gray-900">
                                                Effective {setup.effective_from}
                                            </div>
                                            <div className="mt-1 text-sm text-gray-600">
                                                Gross NPR {setup.gross_monthly_salary}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        No salary setups yet.
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="rounded-2xl bg-white p-6 shadow-sm">
                            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                Benefit setups
                            </h3>
                            <div className="mt-3 space-y-3">
                                {staff.benefit_setups.length > 0 ? (
                                    staff.benefit_setups.map((setup) => (
                                        <div key={setup.id} className="rounded-xl border border-gray-200 p-4">
                                            <div className="text-sm font-medium text-gray-900">
                                                Effective {setup.effective_from}
                                            </div>
                                            <div className="mt-1 text-sm text-gray-600">
                                                {setup.retirement_scheme} • CIT NPR {setup.cit_amount}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        No benefit setups yet.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                }
            />
        </AuthenticatedLayout>
    );
}
