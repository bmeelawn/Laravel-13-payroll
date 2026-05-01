import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Link } from '@inertiajs/react';

function MoneyField({ id, label, form }) {
    return (
        <div>
            <InputLabel htmlFor={id} value={label} />
            <TextInput
                id={id}
                type="number"
                step="0.01"
                min="0"
                className="mt-1 block w-full"
                value={form.data[id]}
                onChange={(event) => form.setData(id, event.target.value)}
            />
            <InputError message={form.errors[id]} className="mt-2" />
        </div>
    );
}

export default function BenefitSetupForm({
    staff,
    form,
    retirementSchemes,
    onSubmit,
    submitLabel,
}) {
    return (
        <div className="py-12">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                {staff.full_name}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {staff.staff_code} • {staff.designation || 'No designation'}
                            </p>
                        </div>
                        <Link
                            href={route('staffs.benefit-setups.index', staff.id)}
                            className="text-sm text-gray-600 underline"
                        >
                            Back to benefit history
                        </Link>
                    </div>

                    <form onSubmit={onSubmit} className="space-y-8">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <InputLabel htmlFor="effective_from" value="Effective From" />
                                <TextInput
                                    id="effective_from"
                                    type="date"
                                    className="mt-1 block w-full"
                                    value={form.data.effective_from}
                                    onChange={(event) => form.setData('effective_from', event.target.value)}
                                />
                                <InputError message={form.errors.effective_from} className="mt-2" />
                            </div>
                            <div>
                                <InputLabel htmlFor="effective_to" value="Effective To" />
                                <TextInput
                                    id="effective_to"
                                    type="date"
                                    className="mt-1 block w-full"
                                    value={form.data.effective_to}
                                    onChange={(event) => form.setData('effective_to', event.target.value)}
                                />
                                <InputError message={form.errors.effective_to} className="mt-2" />
                            </div>
                            <div>
                                <InputLabel htmlFor="retirement_scheme" value="Retirement Scheme" />
                                <select
                                    id="retirement_scheme"
                                    value={form.data.retirement_scheme}
                                    onChange={(event) =>
                                        form.setData('retirement_scheme', event.target.value)
                                    }
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    {Object.entries(retirementSchemes).map(([value, scheme]) => (
                                        <option key={value} value={value}>
                                            {scheme.label}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={form.errors.retirement_scheme} className="mt-2" />
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                Contribution rates
                            </h4>
                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                <MoneyField id="pf_employee_rate" label="PF Employee Rate %" form={form} />
                                <MoneyField id="pf_employer_rate" label="PF Employer Rate %" form={form} />
                                <MoneyField id="ssf_employee_rate" label="SSF Employee Rate %" form={form} />
                                <MoneyField id="ssf_employer_rate" label="SSF Employer Rate %" form={form} />
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                Monthly deductions
                            </h4>
                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                <div className="rounded-xl border border-gray-200 p-4">
                                    <label className="flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            checked={form.data.cit_enabled}
                                            onChange={(event) =>
                                                form.setData('cit_enabled', event.target.checked)
                                            }
                                            className="rounded border-gray-300 text-gray-900 shadow-sm focus:ring-gray-900"
                                        />
                                        <span className="text-sm font-medium text-gray-900">
                                            CIT enabled
                                        </span>
                                    </label>
                                    <div className="mt-4">
                                        <MoneyField id="cit_amount" label="CIT Amount" form={form} />
                                    </div>
                                </div>
                                <div className="rounded-xl border border-gray-200 p-4">
                                    <label className="flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            checked={form.data.insurance_enabled}
                                            onChange={(event) =>
                                                form.setData('insurance_enabled', event.target.checked)
                                            }
                                            className="rounded border-gray-300 text-gray-900 shadow-sm focus:ring-gray-900"
                                        />
                                        <span className="text-sm font-medium text-gray-900">
                                            Insurance enabled
                                        </span>
                                    </label>
                                    <div className="mt-4 space-y-4">
                                        <MoneyField id="insurance_amount" label="Insurance Amount" form={form} />
                                        <MoneyField
                                            id="medical_insurance_amount"
                                            label="Medical Insurance Amount"
                                            form={form}
                                        />
                                    </div>
                                </div>
                            </div>
                            <InputError message={form.errors.cit_enabled} className="mt-2" />
                            <InputError message={form.errors.insurance_enabled} className="mt-2" />
                        </div>

                        <PrimaryButton disabled={form.processing}>{submitLabel}</PrimaryButton>
                    </form>
                </div>
            </div>
        </div>
    );
}
