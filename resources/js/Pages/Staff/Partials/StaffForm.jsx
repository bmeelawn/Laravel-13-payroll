import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

function SelectField({ id, label, value, onChange, options, error }) {
    return (
        <div>
            <InputLabel htmlFor={id} value={label} />
            <select
                id={id}
                value={value}
                onChange={onChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
                <option value="">Select</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <InputError message={error} className="mt-2" />
        </div>
    );
}

function TextField({ id, label, form, type = 'text' }) {
    return (
        <div>
            <InputLabel htmlFor={id} value={label} />
            <TextInput
                id={id}
                type={type}
                className="mt-1 block w-full"
                value={form.data[id]}
                onChange={(event) => form.setData(id, event.target.value)}
            />
            <InputError message={form.errors[id]} className="mt-2" />
        </div>
    );
}

export default function StaffForm({
    form,
    options,
    title,
    description,
    onSubmit,
    submitLabel,
    aside = null,
}) {
    return (
        <div className="py-12">
            <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr),minmax(280px,1fr)] lg:px-8">
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                        <p className="mt-1 text-sm text-gray-600">{description}</p>
                    </div>

                    <form onSubmit={onSubmit} className="space-y-8">
                        <div className="grid gap-4 md:grid-cols-2">
                            <TextField id="staff_code" label="Staff Code" form={form} />
                            <TextField id="join_date" label="Join Date" form={form} type="date" />
                            <TextField id="first_name" label="First Name" form={form} />
                            <TextField id="middle_name" label="Middle Name" form={form} />
                            <TextField id="last_name" label="Last Name" form={form} />
                            <TextField id="email" label="Email" form={form} type="email" />
                            <TextField id="phone" label="Phone" form={form} />
                            <TextField id="date_of_birth" label="Date of Birth" form={form} type="date" />
                            <SelectField
                                id="gender"
                                label="Gender"
                                value={form.data.gender}
                                onChange={(event) => form.setData('gender', event.target.value)}
                                options={options.genders}
                                error={form.errors.gender}
                            />
                            <SelectField
                                id="marital_status"
                                label="Marital Status"
                                value={form.data.marital_status}
                                onChange={(event) => form.setData('marital_status', event.target.value)}
                                options={options.marital_statuses}
                                error={form.errors.marital_status}
                            />
                            <SelectField
                                id="employment_status"
                                label="Employment Status"
                                value={form.data.employment_status}
                                onChange={(event) =>
                                    form.setData('employment_status', event.target.value)
                                }
                                options={options.employment_statuses}
                                error={form.errors.employment_status}
                            />
                            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                                <input
                                    id="is_active"
                                    type="checkbox"
                                    checked={form.data.is_active}
                                    onChange={(event) =>
                                        form.setData('is_active', event.target.checked)
                                    }
                                    className="rounded border-gray-300 text-gray-900 shadow-sm focus:ring-gray-900"
                                />
                                <div>
                                    <InputLabel htmlFor="is_active" value="Active record" />
                                    <p className="text-xs text-gray-500">
                                        Disable this if the employee should no longer appear as active.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                Work details
                            </h4>
                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                <TextField id="department" label="Department" form={form} />
                                <TextField id="designation" label="Designation" form={form} />
                                <TextField id="pan_no" label="PAN No" form={form} />
                                <TextField id="cit_no" label="CIT No" form={form} />
                                <TextField id="ssf_no" label="SSF No" form={form} />
                                <TextField id="pf_no" label="PF No" form={form} />
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                Bank details
                            </h4>
                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                <TextField id="bank_name" label="Bank Name" form={form} />
                                <TextField id="bank_account_no" label="Bank Account No" form={form} />
                                <TextField id="branch_name" label="Branch Name" form={form} />
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <PrimaryButton disabled={form.processing}>
                                {submitLabel}
                            </PrimaryButton>
                        </div>
                    </form>
                </div>

                <div>{aside}</div>
            </div>
        </div>
    );
}
