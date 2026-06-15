// import { NavbarBrutalist } from "./NavbarBrutalist";

export function DashboardHeader() {
  return (
    <header className="w-full bg-emerald-700/95 border-b-4 border-emerald-700 shadow-[0px_4px_0_0_#1c1917] py-1 px-6 flex items-center justify-between">
      <a className="text-3xl text-black/80 font-extrabold tracking-tight" href="/dashboard/classes">
        SajuAcademic
      </a>
      {/* <NavbarBrutalist /> */}
    </header>
  );
}
