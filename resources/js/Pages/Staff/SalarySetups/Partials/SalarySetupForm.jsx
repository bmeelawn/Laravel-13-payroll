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

export default function SalarySetupForm({ staff, form, onSubmit, submitLabel }) {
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
                            href={route('staffs.salary-setups.index', staff.id)}
                            className="text-sm text-gray-600 underline"
                        >
                            Back to salary history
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
                            <MoneyField id="basic_salary" label="Basic Salary" form={form} />
                            <MoneyField id="dearness_allowance" label="Dearness Allowance" form={form} />
                            <MoneyField id="house_allowance" label="House Allowance" form={form} />
                            <MoneyField id="other_fixed_allowance" label="Other Fixed Allowance" form={form} />
                            <MoneyField id="grade_amount" label="Grade Amount" form={form} />
                            <MoneyField id="gross_monthly_salary" label="Gross Monthly Salary" form={form} />
                            <div>
                                <InputLabel htmlFor="payment_days_basis" value="Payment Days Basis" />
                                <TextInput
                                    id="payment_days_basis"
                                    type="number"
                                    min="1"
                                    max="31"
                                    className="mt-1 block w-full"
                                    value={form.data.payment_days_basis}
                                    onChange={(event) =>
                                        form.setData('payment_days_basis', event.target.value)
                                    }
                                />
                                <InputError message={form.errors.payment_days_basis} className="mt-2" />
                            </div>
                        </div>

                        <div>
                            <InputLabel htmlFor="remarks" value="Remarks" />
                            <textarea
                                id="remarks"
                                value={form.data.remarks}
                                onChange={(event) => form.setData('remarks', event.target.value)}
                                className="mt-1 block min-h-28 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <InputError message={form.errors.remarks} className="mt-2" />
                        </div>

                        <PrimaryButton disabled={form.processing}>{submitLabel}</PrimaryButton>
                    </form>
                </div>
            </div>
        </div>
    );
}
