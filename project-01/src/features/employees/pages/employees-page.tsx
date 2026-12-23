import { useMemo, useState } from "react";
import { Search, UserPlus, Download } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import type { Employee } from "@/features/employees/employee-types";

const demoEmployees: Employee[] = [
  { id: "1", employeeCode: "EMP-1001", fullName: "Priya Sharma", email: "priya.sharma@example.com", department: "Engineering", designation: "Senior Developer", status: "Active" },
  { id: "2", employeeCode: "EMP-1002", fullName: "Rahul Verma", email: "rahul.verma@example.com", department: "Finance", designation: "Finance Analyst", status: "On leave" },
  { id: "3", employeeCode: "EMP-1003", fullName: "Ananya Singh", email: "ananya.singh@example.com", department: "Human Resources", designation: "HR Manager", status: "Active" },
  { id: "4", employeeCode: "EMP-1004", fullName: "Arjun Mehta", email: "arjun.mehta@example.com", department: "Operations", designation: "Operations Lead", status: "Active" },
  { id: "5", employeeCode: "EMP-1005", fullName: "Neha Kapoor", email: "neha.kapoor@example.com", department: "Engineering", designation: "QA Engineer", status: "Inactive" },
];

export function EmployeesPage() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => demoEmployees.filter((employee) =>
    `${employee.fullName} ${employee.employeeCode} ${employee.department} ${employee.email}`.toLowerCase().includes(search.toLowerCase())
  ), [search]);

  return (
    <>
      <PageHeader title="Employees" description="Manage employee records, roles, and organizational information." action={<Button onClick={() => window.alert("Connect this action to your employee create form/API.")}><UserPlus size={16} /> Add employee</Button>} />
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-semibold">All employees</p><p className="mt-0.5 text-xs text-slate-500">{filtered.length} records shown · demo data</p></div>
          <div className="flex gap-2"><div className="relative w-full sm:w-72"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><Input aria-label="Search employees" placeholder="Search employees..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} /></div><Button variant="outline" size="sm" onClick={() => window.alert("Add CSV export using your approved export service.")}><Download size={15} /> Export</Button></div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr>{["Employee", "Employee ID", "Department", "Designation", "Status"].map((heading) => <th key={heading} className="px-5 py-3 font-semibold">{heading}</th>)}</tr></thead>
            <tbody className="divide-y">
              {filtered.map((employee) => <tr key={employee.id} className="hover:bg-slate-50/80">
                <td className="px-5 py-4"><p className="font-medium text-slate-900">{employee.fullName}</p><p className="mt-0.5 text-xs text-slate-500">{employee.email}</p></td>
                <td className="px-5 py-4 text-slate-600">{employee.employeeCode}</td><td className="px-5 py-4 text-slate-600">{employee.department}</td><td className="px-5 py-4 text-slate-600">{employee.designation}</td>
                <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${employee.status === "Active" ? "bg-emerald-50 text-emerald-700" : employee.status === "On leave" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{employee.status}</span></td>
              </tr>)}
              {filtered.length === 0 && <tr><td colSpan={5} className="px-5 py-12 text-center text-slate-500">No employees match your search.</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
