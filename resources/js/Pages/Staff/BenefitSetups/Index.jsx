import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ staff, benefitSetups }) {
    const destroyRecord = (id) => {
        if (!window.confirm('Delete this benefit setup?')) {
            return;
        }

        router.delete(route('staffs.benefit-setups.destroy', [staff.id, id]));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800">
                            Benefit Setups
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            {staff.staff_code} • {staff.full_name}
                        </p>
                    </div>
                    <Link href={route('staffs.benefit-setups.create', staff.id)}>
                        <PrimaryButton>Add Benefit Setup</PrimaryButton>
                    </Link>
                </div>
            }
        >
            <Head title="Benefit Setups" />
            <div className="py-12">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="mb-6 flex gap-3 text-sm">
                            <Link href={route('staffs.edit', staff.id)} className="text-gray-600 underline">
                                Back to staff
                            </Link>
                            <span className="text-gray-300">/</span>
                            <Link href={route('staffs.salary-setups.index', staff.id)} className="text-gray-600 underline">
                                Salary setups
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {benefitSetups.map((setup) => (
                                <div
                                    key={setup.id}
                                    className="flex flex-col gap-4 rounded-2xl border border-gray-200 p-5 md:flex-row md:items-center md:justify-between"
                                >
                                    <div>
                                        <div className="text-base font-semibold text-gray-900">
                                            Effective {setup.effective_from}
                                            {setup.effective_to ? ` to ${setup.effective_to}` : ''}
                                        </div>
                                        <div className="mt-2 grid gap-1 text-sm text-gray-600 md:grid-cols-3 md:gap-6">
                                            <div>Retirement: {setup.retirement_scheme}</div>
                                            <div>CIT: NPR {setup.cit_amount}</div>
                                            <div>Insurance: NPR {setup.insurance_amount}</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-3 text-sm">
                                        <Link
                                            href={route('staffs.benefit-setups.edit', [staff.id, setup.id])}
                                            className="text-gray-900 underline"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => destroyRecord(setup.id)}
                                            className="text-red-600 underline"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {benefitSetups.length === 0 && (
                                <div className="rounded-2xl border border-dashed border-gray-300 p-10 text-center text-sm text-gray-500">
                                    No benefit setup history yet.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
