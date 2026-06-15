import { NavbarBrutalist } from "./NavbarBrutalist";
import { UserMenu } from "./UserMenu";
import { GraduationCap } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="w-full bg-emerald-700 border-b-4 border-stone-900 shadow-[0px_4px_0_0_#1c1917] px-6 py-2 flex items-center justify-between">
      <a href="/dashboard/classes" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
        <GraduationCap size={28} />
        <span className="text-2xl font-extrabold tracking-tight hidden sm:inline">
          SajuAcademic
        </span>
      </a>
      <div className="flex items-center gap-4">
        <NavbarBrutalist />
        <UserMenu />
      </div>
    </header>
  );
}
