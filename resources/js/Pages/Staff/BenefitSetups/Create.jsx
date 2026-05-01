import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import BenefitSetupForm from '@/Pages/Staff/BenefitSetups/Partials/BenefitSetupForm';

export default function Create({ staff, retirementSchemes }) {
    const form = useForm({
        effective_from: '',
        effective_to: '',
        retirement_scheme: 'none',
        pf_employee_rate: '0',
        pf_employer_rate: '0',
        ssf_employee_rate: '0',
        ssf_employer_rate: '0',
        cit_enabled: false,
        cit_amount: '0',
        insurance_enabled: false,
        insurance_amount: '0',
        medical_insurance_amount: '0',
    });

    const submit = (event) => {
        event.preventDefault();
        form.post(route('staffs.benefit-setups.store', staff.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Add Benefit Setup</h2>}>
            <Head title="Add Benefit Setup" />
            <BenefitSetupForm
                staff={staff}
                form={form}
                retirementSchemes={retirementSchemes}
                onSubmit={submit}
                submitLabel="Save Benefit Setup"
            />
        </AuthenticatedLayout>
    );
}
