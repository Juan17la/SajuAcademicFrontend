import { Navigate, Outlet } from "react-router";
import { isAuthenticated } from "../lib/auth";

export function PublicRoute() {
  if (isAuthenticated()) {
    return <Navigate to="/dashboard/classes" replace />;
  }

  return <Outlet />;
}
