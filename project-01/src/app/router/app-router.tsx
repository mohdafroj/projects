
import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

import { AppLayout } from "@/components/layouts/app-layout";
import { ProtectedRoute } from "@/features/auth/components/protected-route";
import { PublicRoute } from "@/features/auth/components/public-route";
import PageLoader from "@/components/common/page-loader";
import { PageEndponts } from "@/constants/page-endpoints";
import Page404 from "@/components/common/page-404";
import PageError from "@/components/common/page-error";

// Lazy-loaded pages
const SignInPage = lazy(() =>
    import("@/features/auth/pages/sign-in-page").then(m => ({
        default: m.SignInPage
    }))
);

const DashboardPage = lazy(() =>
    import("@/features/dashboard/pages/dashboard-page").then(m => ({
        default: m.DashboardPage
    }))
);

const EmployeesPage = lazy(() =>
    import("@/features/employees/pages/employees-page").then(m => ({
        default: m.EmployeesPage
    }))
);

const UserListPage = lazy(() =>
    import("@/features/users/pages/user-list-page").then(m => ({
        default: m.UserListPage
    }))
);

const PlaceholderPage = lazy(() =>
    import("@/components/common/placeholder-page").then(m => ({
        default: m.PlaceholderPage
    }))
);

// Suspense wrapper
const withSuspense = (element: React.ReactNode) => (
    <Suspense fallback={<PageLoader />}>
        {element}
    </Suspense>
);

export const router = createBrowserRouter([
    {
        path: PageEndponts.LOGIN_URL,
        element: <PublicRoute />,
        errorElement: <PageError />,
        children: [
            {
                index: true,
                element: withSuspense(<SignInPage />)
            },
        ],
    },
    {
        path: PageEndponts.ROOT_URL,
        element: (
            <ProtectedRoute>
                <AppLayout />
            </ProtectedRoute>
        ),
        errorElement: <PageError />,
        children: [
            {
                index: true,
                element: <Navigate to={PageEndponts.DASHBOARD_URL} replace />
            },
            {
                path: PageEndponts.DASHBOARD_URL,
                element: withSuspense(<DashboardPage />)
            },
            {
                path: PageEndponts.USERS_URL,
                element: withSuspense(<UserListPage />)
            },
            {
                path: "employees",
                element: withSuspense(<EmployeesPage />)
            },
            {
                path: PageEndponts.DEPARTMENTS_URL,
                element: withSuspense(
                    <PlaceholderPage
                        title="Departments"
                        description="Manage organizational departments and reporting structure."
                    />
                )
            },
            {
                path: PageEndponts.ROLES_URL,
                element: withSuspense(
                    <PlaceholderPage
                        title="Roles & Permissions"
                        description="Configure roles and access policies."
                    />
                )
            },
            {
                path: PageEndponts.REPORTS_URL,
                element: withSuspense(
                    <PlaceholderPage
                        title="Reports & Analytics"
                        description="Explore operational reports and business analytics."
                    />
                )
            },
            {
                path: PageEndponts.SETTINGS_URL,
                element: withSuspense(
                    <PlaceholderPage
                        title="Settings"
                        description="Manage application preferences and configuration."
                    />
                )
            },
        ],
    },
    {
        path: "*",
        element: <Page404 />,
        errorElement: <PageError />
    }
]);
