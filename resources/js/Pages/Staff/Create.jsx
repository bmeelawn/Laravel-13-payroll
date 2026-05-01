import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import StaffForm from '@/Pages/Staff/Partials/StaffForm';

export default function Create({ options }) {
    const form = useForm({
        staff_code: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        email: '',
        phone: '',
        gender: '',
        marital_status: '',
        date_of_birth: '',
        join_date: '',
        employment_status: 'active',
        department: '',
        designation: '',
        pan_no: '',
        cit_no: '',
        ssf_no: '',
        pf_no: '',
        bank_name: '',
        bank_account_no: '',
        branch_name: '',
        is_active: true,
    });

    const submit = (event) => {
        event.preventDefault();
        form.post(route('staffs.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Create Staff</h2>}
        >
            <Head title="Create Staff" />
            <StaffForm
                form={form}
                options={options}
                title="Staff profile"
                description="Create the employee master record first. Salary and benefit enrollment can be added right after this."
                onSubmit={submit}
                submitLabel="Create Staff"
            />
        </AuthenticatedLayout>
    );
}
