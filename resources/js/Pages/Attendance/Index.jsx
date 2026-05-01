import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import SelectInput from "@/Components/SelectInput";
import TextInput from "@/Components/TextInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import React from "react";

const AttendanceInputField = ({ type = 'number', form, staff, name }) => {
    return (
        <TextInput
            type={type}
            value={form.data.staffs[staff.id][name]}
            onChange={(e) =>
                form.setData("staffs." + staff.id + "." + name, e.target.value)
            }
            required
        />
    );
};

const Index = ({ staffs, payrollPeriods }) => {
    //staffwise attendance summary create
    const staffsData = Object.fromEntries(
        staffs.map((staff) => {
            return [
                staff.id,
                {
                    ...staff,
                    working_days: 0,
                    present_days: 0,
                    paid_leave_days: 0,
                    unpaid_leave_days: 0,
                    absent_days: 0,
                    overtime_hours: 0,
                    notes: ""
                },
            ];
        }),
    );

    const [selectedPayrollPeriod, setSelectedPayrollPeriod] =
        React.useState(payrollPeriods?.[0].id);

    const form = useForm({
        staffs: staffsData,
        payroll_period_id: "",
    });

    const submit = (event) => {
        event.preventDefault();
        console.log(form);
        form.data.payroll_period_id = selectedPayrollPeriod;
        form.post(route("attendance-summaries.store"));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800">
                            Attendance Summaries
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage Staff Attendance Summaries
                        </p>
                    </div>
                    <Link href={route("attendance-summaries.create")}>
                        <PrimaryButton>Add Attendance Summary</PrimaryButton>
                    </Link>
                </div>
            }
        >
            <Head title="Attendance Summaries" />
            <div className="py-4">
                <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mt-6 bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <div>
                                <InputLabel
                                    htmlFor="payroll_period_id"
                                    value="Payroll Period"
                                />
                                <SelectInput onChange={(e) => setSelectedPayrollPeriod(e.target.value)}>
                                    {payrollPeriods.map((payrollPeriod) => (
                                        <option
                                            key={payrollPeriod.id}
                                            value={payrollPeriod.id}
                                        >
                                            {payrollPeriod.fiscal_year}/
                                            {payrollPeriod.month_no}
                                        </option>
                                    ))}
                                </SelectInput>
                            </div>
                        </div>
                        <form onSubmit={submit} className="p-6">
                        <div className="hover:overflow-x-auto overflow-x-hidden">
                            <table className="min-w-full divide-y divide-gray-200 text-sm">
                                <thead>
                                    <tr className="text-left text-gray-500">
                                        <th className="px-4 py-3 font-medium">
                                            S.N
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Staff
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Working Days
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Present Days
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Paid Leave Days
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Unpaid Leave Days
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Absent Days
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Over Time Hours
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Notes
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {staffs.map((staff, index) => (
                                        <tr
                                            key={staff.id}
                                            className="text-gray-700"
                                        >
                                            <td className="px-4">
                                                {index + 1}
                                            </td>
                                            <td className="px-4 py-4 font-medium">
                                                {staff.full_name}
                                            </td>
                                            <td className="px-4 py-4">
                                                <TextInput
                                                    type="number"
                                                    value={
                                                        form.data.staffs[
                                                            staff.id
                                                        ].working_days
                                                    }
                                                    onChange={(e) =>
                                                        form.setData(
                                                            "staffs." +
                                                                staff.id +
                                                                ".working_days",
                                                            e.target.value,
                                                        )
                                                    }
                                                    required
                                                />
                                            </td>
                                            <td className="px-4 py-4">
                                                <div>
                                                    <TextInput
                                                        type="number"
                                                        value={
                                                            form.data.staffs[
                                                                staff.id
                                                            ].present_days
                                                        }
                                                        onChange={(e) =>
                                                            form.setData(
                                                                "staffs." +
                                                                    staff.id +
                                                                    ".present_days",
                                                                e.target.value,
                                                            )
                                                        }
                                                        required
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div>
                                                    <TextInput
                                                        type="number"
                                                        value={
                                                            form.data.staffs[
                                                                staff.id
                                                            ].paid_leave_days
                                                        }
                                                        onChange={(e) =>
                                                            form.setData(
                                                                "staffs." +
                                                                    staff.id +
                                                                    ".paid_leave_days",
                                                                e.target.value,
                                                            )
                                                        }
                                                        required
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <AttendanceInputField form={form} staff={staff} name="unpaid_leave_days" />
                                            </td>
                                            <td className="px-4 py-4">
                                                <AttendanceInputField form={form} staff={staff} name="absent_days" />
                                            </td>
                                            <td className="px-4 py-4">
                                                <AttendanceInputField form={form} staff={staff} name="overtime_hours" />
                                            </td>
                                            <td className="px-4 py-4">
                                               <AttendanceInputField form={form} staff={staff} name="notes" type="text" />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="pb-6 m-6 flex items-center justify-end gap-4">
                            <PrimaryButton type="submit">
                                Save Attendance
                            </PrimaryButton>
                        </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Index;
