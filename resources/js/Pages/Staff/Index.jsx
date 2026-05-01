import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ staffs, filters }) {
    const handleSearch = (event) => {
        router.get(
            route('staffs.index'),
            { search: event.target.value },
            { preserveState: true, replace: true },
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800">
                            Staff
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Maintain staff master, salary setup history, and
                            benefit enrollment.
                        </p>
                    </div>
                    <Link href={route('staffs.create')}>
                        <PrimaryButton>Add Staff</PrimaryButton>
                    </Link>
                </div>
            }
        >
            <Head title="Staff" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <TextInput
                                className="w-full sm:max-w-sm"
                                placeholder="Search by code, name, department, designation"
                                defaultValue={filters.search}
                                onChange={handleSearch}
                            />
                            <div className="text-sm text-gray-500">
                                {staffs.length} staff records
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 text-sm">
                                <thead>
                                    <tr className="text-left text-gray-500">
                                        <th className="px-4 py-3 font-medium">Code</th>
                                        <th className="px-4 py-3 font-medium">Name</th>
                                        <th className="px-4 py-3 font-medium">Role</th>
                                        <th className="px-4 py-3 font-medium">Latest Salary</th>
                                        <th className="px-4 py-3 font-medium">Retirement</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                        <th className="px-4 py-3 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {staffs.map((staff) => (
                                        <tr key={staff.id} className="text-gray-700">
                                            <td className="px-4 py-4 font-medium">
                                                {staff.staff_code}
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="font-medium text-gray-900">
                                                    {staff.full_name}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    Joined {staff.join_date}
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div>{staff.designation || '-'}</div>
                                                <div className="text-xs text-gray-500">
                                                    {staff.department || 'No department'}
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                {staff.latest_salary_setup
                                                    ? `NPR ${staff.latest_salary_setup.gross_monthly_salary}`
                                                    : 'Not set'}
                                            </td>
                                            <td className="px-4 py-4">
                                                {staff.latest_benefit_setup?.retirement_scheme || 'Not set'}
                                            </td>
                                            <td className="px-4 py-4">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                                                        staff.is_active
                                                            ? 'bg-emerald-100 text-emerald-700'
                                                            : 'bg-gray-100 text-gray-600'
                                                    }`}
                                                >
                                                    {staff.employment_status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="flex flex-wrap gap-3 text-sm">
                                                    <Link
                                                        href={route('staffs.edit', staff.id)}
                                                        className="text-gray-900 underline"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <Link
                                                        href={route('staffs.salary-setups.index', staff.id)}
                                                        className="text-gray-600 underline"
                                                    >
                                                        Salary
                                                    </Link>
                                                    <Link
                                                        href={route('staffs.benefit-setups.index', staff.id)}
                                                        className="text-gray-600 underline"
                                                    >
                                                        Benefits
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {staffs.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="7"
                                                className="px-4 py-10 text-center text-gray-500"
                                            >
                                                No staff records found yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
