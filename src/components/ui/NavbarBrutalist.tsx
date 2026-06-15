import { NavLink as RouterNavLink } from "react-router";
import { BookOpen, Trophy } from "lucide-react";

const links = [
  { to: "/dashboard/classes", label: "Classes", icon: BookOpen },
  { to: "/dashboard/ranking", label: "Ranking", icon: Trophy },
];

const base =
  "flex items-center gap-1.5 px-3 py-1.5 text-sm uppercase font-bold transition-all duration-200 border-2 border-stone-900";

const inactive =
  "bg-white text-stone-900 shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none";

const active =
  "bg-stone-900 text-white shadow-[3px_3px_0_0_#047857] cursor-default";

export function NavbarBrutalist() {
  return (
    <nav className="hidden md:flex items-center gap-3">
      {links.map((link) => (
        <RouterNavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `${base} ${isActive ? active : inactive}`
          }
        >
          <link.icon size={16} />
          {link.label}
        </RouterNavLink>
      ))}
    </nav>
  );
}
