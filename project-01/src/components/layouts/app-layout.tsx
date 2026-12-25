import { NavLink, Outlet } from "react-router-dom";
import { Bell, Building2, ChevronDown, LayoutDashboard, Users, UserKey, Network, ShieldCheck, ChartNoAxesCombined, Settings, LogOut, Menu } from "lucide-react";
import { useAppSelector } from "@/app/hooks";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useState } from "react";
import { PageEndponts } from "@/constants/page-endpoints";
const navigation = [
  { label: "Overview", to: PageEndponts.DASHBOARD_URL, icon: LayoutDashboard },
  { label: "Users", to: PageEndponts.USERS_URL, icon: Users },
  { label: "Departments", to: PageEndponts.DEPARTMENTS_URL, icon: Network },
  { label: "Roles", to: PageEndponts.ROLES_URL, icon: UserKey },
  { label: "Permissions", to: PageEndponts.PERMISSIONS_URL, icon: ShieldCheck },
  { label: "Reports", to: PageEndponts.REPORTS_URL, icon: ChartNoAxesCombined },
  { label: "Projects", to: PageEndponts.PROJECTS_URL, icon: ShieldCheck },
  { label: "Settings", to: PageEndponts.SETTINGS_URL, icon: Settings },
];

export function AppLayout() {
  const user = useAppSelector((state) => state.auth);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { doLogout } = useAuth();
  return (
    <div className="min-h-screen bg-slate-50">
      {mobileOpen && <button aria-label="Close navigation" className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r bg-white transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-14 items-center gap-3 border-b px-5">
          <div className="rounded-lg bg-blue-600 p-2 text-white"><Building2 size={20} /></div>
          <div><p className="font-bold tracking-tight">Enterprise ERP</p><p className="text-xs text-slate-500">Management suite</p></div>
        </div>
        <div className="px-4 pt-6 text-xs font-semibold uppercase tracking-wider text-slate-400">Workspace</div>
        <nav className="mt-3 flex-1 space-y-1 px-3">
          {navigation.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}`}>
              <Icon size={18} />{label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t p-4"><div className="rounded-lg bg-slate-50 p-3"><p className="text-xs font-semibold">ERP Workspace</p><p className="mt-1 text-xs text-slate-500">Starter environment</p></div></div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button aria-label="Open navigation" onClick={() => setMobileOpen(true)} className="rounded-md p-2 hover:bg-slate-100 lg:hidden"><Menu size={20} /></button>
            <div className="hidden text-sm text-slate-500 sm:block">Workspace <span className="mx-2">/</span><span className="font-medium text-slate-900">Management</span></div>
            <span className="text-sm font-semibold sm:hidden">Management</span>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100"><Bell size={19} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" /></button>
            <div className="hidden h-8 w-px bg-slate-200 sm:block" />
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">{user?.full_name?.split(" ").map((part) => part[0]).slice(0, 2).join("") ?? "U"}</div>
              <div className="hidden sm:block"><p className="text-sm font-medium">{user?.full_name}</p><p className="text-xs text-slate-500">{user?.roles?.[0] ?? "User"}</p></div>
              <button aria-label="Sign out" title="Sign out" onClick={doLogout} className="ml-1 rounded-md p-2 text-slate-500 hover:bg-slate-100"><LogOut size={17} /></button>
              <ChevronDown size={14} className="hidden text-slate-400 sm:block" />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1600px] p-1"><Outlet /></main>
      </div>
    </div>
  );
}
