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

const router = createBrowserRouter([

    {
        path : "/auth/",
        element : <AuthLayout/>,
        children : [
            {
                path : "sign-in",
                element : <SignIn/>
            },
            {
                path : "sign-up",
                element : <SignUp/>
            }
        ]
    },
    {
        path : "/dashboard/",
        element : <DashboardLayout/>,
        children : [
            {
                index : true,
                element : <Navigate to="classes" replace />
            },
            {
                path : "classes",
                element : <ClassesDashboard/>
            },
            {
                path : "classes/:id",
                element : <ClassDetailDashboard/>
            },
            {
                path : "classes/:id/scores",
                element : <ScoresPage/>
            },
            {
                path : "classes/:id/attendance",
                element : <AttendancePage/>
            },
            {
                path : "ranking",
                element : <RankingPage/>
            }
        ]
    },
    {
        path : "/",
        element : <ErrorLayout/>,
        children : [
            {
                path : "*",
                element : <Error404/>
            }
        ]
    }

])

export default router
