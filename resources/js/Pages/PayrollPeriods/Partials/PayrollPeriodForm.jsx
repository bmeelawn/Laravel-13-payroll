import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Link } from '@inertiajs/react';

export default function PayrollPeriodForm({ form, onSubmit, submitLabel }) {
    return (
        <div className="py-12">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Payroll month definition
                            </h3>
                            <p className="mt-1 text-sm text-gray-600">
                                Set the fiscal year, payroll month, date range, and current workflow status.
                            </p>
                        </div>
                        <Link
                            href={route('payroll-periods.index')}
                            className="text-sm text-gray-600 underline"
                        >
                            Back to payroll periods
                        </Link>
                    </div>

                    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="fiscal_year" value="Fiscal Year" />
                            <TextInput
                                id="fiscal_year"
                                className="mt-1 block w-full"
                                value={form.data.fiscal_year}
                                onChange={(event) => form.setData('fiscal_year', event.target.value)}
                            />
                            <InputError message={form.errors.fiscal_year} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="month_no" value="Month No" />
                            <TextInput
                                id="month_no"
                                type="number"
                                min="1"
                                max="12"
                                className="mt-1 block w-full"
                                value={form.data.month_no}
                                onChange={(event) => form.setData('month_no', event.target.value)}
                            />
                            <InputError message={form.errors.month_no} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="period_start" value="Period Start" />
                            <TextInput
                                id="period_start"
                                type="date"
                                className="mt-1 block w-full"
                                value={form.data.period_start}
                                onChange={(event) => form.setData('period_start', event.target.value)}
                            />
                            <InputError message={form.errors.period_start} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="period_end" value="Period End" />
                            <TextInput
                                id="period_end"
                                type="date"
                                className="mt-1 block w-full"
                                value={form.data.period_end}
                                onChange={(event) => form.setData('period_end', event.target.value)}
                            />
                            <InputError message={form.errors.period_end} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="payment_date" value="Payment Date" />
                            <TextInput
                                id="payment_date"
                                type="date"
                                className="mt-1 block w-full"
                                value={form.data.payment_date}
                                onChange={(event) => form.setData('payment_date', event.target.value)}
                            />
                            <InputError message={form.errors.payment_date} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="status" value="Status" />
                            <select
                                id="status"
                                value={form.data.status}
                                onChange={(event) => form.setData('status', event.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="draft">Draft</option>
                                <option value="processed">Processed</option>
                                <option value="finalized">Finalized</option>
                            </select>
                            <InputError message={form.errors.status} className="mt-2" />
                        </div>

                        <div className="md:col-span-2">
                            <PrimaryButton disabled={form.processing}>{submitLabel}</PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
