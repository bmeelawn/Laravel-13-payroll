import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import BenefitSetupForm from '@/Pages/Staff/BenefitSetups/Partials/BenefitSetupForm';

export default function Edit({ staff, benefitSetup, retirementSchemes }) {
    const form = useForm({
        effective_from: benefitSetup.effective_from ?? '',
        effective_to: benefitSetup.effective_to ?? '',
        retirement_scheme: benefitSetup.retirement_scheme ?? 'none',
        pf_employee_rate: benefitSetup.pf_employee_rate ?? '0',
        pf_employer_rate: benefitSetup.pf_employer_rate ?? '0',
        ssf_employee_rate: benefitSetup.ssf_employee_rate ?? '0',
        ssf_employer_rate: benefitSetup.ssf_employer_rate ?? '0',
        cit_enabled: Boolean(benefitSetup.cit_enabled),
        cit_amount: benefitSetup.cit_amount ?? '0',
        insurance_enabled: Boolean(benefitSetup.insurance_enabled),
        insurance_amount: benefitSetup.insurance_amount ?? '0',
        medical_insurance_amount: benefitSetup.medical_insurance_amount ?? '0',
    });

    const submit = (event) => {
        event.preventDefault();
        form.put(route('staffs.benefit-setups.update', [staff.id, benefitSetup.id]));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Benefit Setup</h2>}>
            <Head title="Edit Benefit Setup" />
            <BenefitSetupForm
                staff={staff}
                form={form}
                retirementSchemes={retirementSchemes}
                onSubmit={submit}
                submitLabel="Update Benefit Setup"
            />
        </AuthenticatedLayout>
    );
}
