import { Activity, ArrowDownRight, ArrowUpRight, BriefcaseBusiness, CircleDollarSign, Users, UserCheck } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { label: "Total employees", value: "1,284", change: "+8.2%", positive: true, icon: Users },
  { label: "Active departments", value: "18", change: "+2 this quarter", positive: true, icon: BriefcaseBusiness },
  { label: "Attendance rate", value: "96.8%", change: "+1.4%", positive: true, icon: UserCheck },
  { label: "Monthly payroll", value: "₹84.6L", change: "-2.1%", positive: false, icon: CircleDollarSign },
];

const activities = [
  { title: "New employee onboarded", detail: "Priya Sharma · Product & Engineering", time: "10 minutes ago", color: "bg-blue-500" },
  { title: "Leave request approved", detail: "Rahul Verma · Finance", time: "42 minutes ago", color: "bg-emerald-500" },
  { title: "Department updated", detail: "People Operations", time: "2 hours ago", color: "bg-violet-500" },
  { title: "Monthly report generated", detail: "Finance & Payroll", time: "Yesterday", color: "bg-amber-500" },
];

export function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Here's what's happening across your organization today." />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, change, positive, icon: Icon }) => (
          <Card key={label}><CardContent className="p-5">
            <div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{label}</p><span className="rounded-lg bg-slate-100 p-2 text-slate-600"><Icon size={18} /></span></div>
            <div className="mt-4 flex items-end justify-between"><p className="text-2xl font-bold tracking-tight">{value}</p><span className={`flex items-center gap-1 text-xs font-medium ${positive ? "text-emerald-600" : "text-rose-600"}`}>{positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{change}</span></div>
          </CardContent></Card>
        ))}
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader className="flex-row items-center justify-between"><div><CardTitle>Workforce overview</CardTitle><p className="mt-1 text-sm text-slate-500">Employee distribution by status</p></div><Activity className="text-slate-400" size={19} /></CardHeader>
          <CardContent>
            <div className="grid gap-5 sm:grid-cols-3">
              {[{name:"Active",count:"1,196",pct:93,color:"bg-blue-600"},{name:"On leave",count:"62",pct:5,color:"bg-amber-500"},{name:"Inactive",count:"26",pct:2,color:"bg-slate-400"}].map((item) => <div key={item.name}><div className="flex items-center justify-between text-sm"><span className="text-slate-500">{item.name}</span><strong>{item.count}</strong></div><div className="mt-3 h-2 rounded-full bg-slate-100"><div className={`h-2 rounded-full ${item.color}`} style={{width:`${item.pct}%`}} /></div><p className="mt-2 text-xs text-slate-400">{item.pct}% of workforce</p></div>)}
            </div>
            <div className="mt-8 rounded-lg border border-dashed bg-slate-50 p-5 text-center"><p className="text-sm font-medium text-slate-700">Analytics visualization area</p><p className="mt-1 text-xs text-slate-500">Connect Recharts to workforce API data when available.</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Recent activity</CardTitle><p className="text-sm text-slate-500">Latest organization updates</p></CardHeader>
          <CardContent><div className="space-y-5">{activities.map((item) => <div key={item.title} className="flex gap-3"><span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`} /><div className="min-w-0 flex-1"><p className="text-sm font-medium">{item.title}</p><p className="mt-0.5 truncate text-xs text-slate-500">{item.detail}</p><p className="mt-1 text-xs text-slate-400">{item.time}</p></div></div>)}</div></CardContent>
        </Card>
      </section>
    </>
  );
}
