import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/layouts/app-layout";
import { ProtectedRoute } from "@/features/auth/components/protected-route";
import { PublicRoute } from "@/features/auth/components/public-route";
import { SignInPage } from "@/features/auth/pages/sign-in-page";
import { DashboardPage } from "@/features/dashboard/pages/dashboard-page";
import { EmployeesPage } from "@/features/employees/pages/employees-page";
import { PlaceholderPage } from "@/components/common/placeholder-page";
import { UserListPage } from "@/features/users/pages/user-list-page";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <PublicRoute />,
        children: [
            { path: "/login", element: <SignInPage /> },
        ],
    },
    {
        path: "/",
        element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
        children: [
            { index: true, element: <Navigate to="/dashboard" replace /> },
            { path: "dashboard", element: <DashboardPage /> },
            { path: "users", element: <UserListPage /> },
            { path: "employees", element: <EmployeesPage /> },
            { path: "departments", element: <PlaceholderPage title="Departments" description="Manage organizational departments and reporting structure." /> },
            { path: "roles", element: <PlaceholderPage title="Roles & Permissions" description="Configure roles and access policies." /> },
            { path: "reports", element: <PlaceholderPage title="Reports & Analytics" description="Explore operational reports and business analytics." /> },
            { path: "settings", element: <PlaceholderPage title="Settings" description="Manage application preferences and configuration." /> },
        ],
    },
]);
