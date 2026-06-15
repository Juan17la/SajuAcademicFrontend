import { NavLink as RouterNavLink } from "react-router";

const links = [
  { to: "/dashboard/classes", label: "Classes" },
  { to: "/dashboard/assignments", label: "Assignments" },
  { to: "/dashboard/calendar", label: "Calendar" },
];

const base =
  "px-4 py-2 text-black/80 uppercase font-bold transition-all duration-200";

const inactive =
  "text-black/80 hover:text-black hover:translate-x-0.5 hover:translate-y-0.5 active:translate-x-1 active:translate-y-1";

const active = "font-extrabold underline hover:text-black hover:translate-x-0.5 hover:translate-y-0.5 active:translate-x-1 active:translate-y-1";

export function NavbarBrutalist() {
  return (
    <nav className="flex items-center gap-3">
      {links.map((link) => (
        <RouterNavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `${base} ${isActive ? active : inactive}`
          }
        >
          {link.label}
        </RouterNavLink>
      ))}
    </nav>
  );
}
