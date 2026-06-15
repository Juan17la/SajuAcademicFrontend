import { Outlet } from "react-router";
import { DashboardHeader } from "../components/ui/DashboardHeader";
import { ClassDataProvider } from "../contexts/ClassDataContext";

export function DashboardLayout() {
  return (
    <ClassDataProvider>
      <div className="flex flex-col min-h-screen w-full bg-stone-50">
        <DashboardHeader />
        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 py-6">
          <Outlet />
        </main>
      </div>
    </ClassDataProvider>
  );
}
