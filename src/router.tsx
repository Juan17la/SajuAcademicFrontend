import { createBrowserRouter, Navigate } from "react-router";

import { AuthLayout } from "./layout/AuthLayout";
import { ErrorLayout } from "./layout/ErrorLayout";

import SignIn from "./pages/auth/SignIn";
import SignUp from "./pages/auth/SignUp";

import { Error404 } from "./pages/errors/Error404";
import { DashboardLayout } from "./layout/DashboardLayout";
import { ClassesDashboard } from "./pages/dashboard/ClassesDashboard";
import { ClassDetailDashboard } from "./pages/dashboard/ClassDetailDashboard";
import { ScoresPage } from "./pages/dashboard/ScoresPage";
import { AttendancePage } from "./pages/dashboard/AttendancePage";
import { RankingPage } from "./pages/dashboard/RankingPage";
import { StudentsPage } from "./pages/dashboard/StudentsPage";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { PublicRoute } from "./routes/PublicRoute";

const router = createBrowserRouter([

    {
        path : "/auth/",
        element : <PublicRoute />,
        children : [
            {
                element : <AuthLayout />,
                children : [
                    {
                        path : "sign-in",
                        element : <SignIn />
                    },
                    {
                        path : "sign-up",
                        element : <SignUp />
                    }
                ]
            }
        ]
    },
    {
        path : "/dashboard/",
        element : (
            <ProtectedRoute>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children : [
            {
                index : true,
                element : <Navigate to="classes" replace />
            },
            {
                path : "classes",
                element : <ClassesDashboard />
            },
            {
                path : "classes/:id",
                element : <ClassDetailDashboard />
            },
            {
                path : "classes/:id/scores",
                element : <ScoresPage />
            },
            {
                path : "classes/:id/attendance",
                element : <AttendancePage />
            },
            {
                path : "classes/:id/students",
                element : <StudentsPage />
            },
            {
                path : "ranking",
                element : <RankingPage />
            }
        ]
    },
    {
        path : "/",
        element : <ErrorLayout />,
        children : [
            {
                path : "*",
                element : <Error404 />
            }
        ]
    }

])

export default router
