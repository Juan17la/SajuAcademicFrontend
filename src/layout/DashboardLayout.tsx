import { Outlet } from "react-router";
// import { DashboardHeader } from "../components/ui/DashboardHeader";

export function DashboardLayout(){
    return(
        <div className="flex flex-col-reverse md:flex-row 2xl:flex min-h-screen w-full justify-center py-2 px-4 gap-8">
            {/* <DashboardHeader/> */}
            <Outlet/>
        </div>
    )
}