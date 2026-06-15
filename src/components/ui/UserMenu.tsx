import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { HelpCircle, Info, Settings, LogOut, ChevronDown, User } from "lucide-react";
import { currentUser } from "../../data/mockData";

export function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const initials = `${currentUser.firstName[0]}${currentUser.lastName[0]}`;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { icon: HelpCircle, label: "Help", action: () => {} },
    { icon: Info, label: "About", action: () => {} },
    { icon: Settings, label: "Settings", action: () => {} },
  ];

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-white/10 border-2 border-stone-900 shadow-[3px_3px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none"
      >
        <div className="w-8 h-8 bg-emerald-800 border-2 border-stone-900 flex items-center justify-center">
          <span className="text-sm font-bold text-white">{initials}</span>
        </div>
        <div className="hidden sm:flex flex-col items-start">
          <span className="text-xs font-bold text-stone-900 leading-tight">
            {currentUser.firstName} {currentUser.lastName}
          </span>
          <span className="text-[10px] text-stone-600 leading-tight">
            {currentUser.email}
          </span>
        </div>
        <ChevronDown size={16} className={`text-stone-900 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] z-50">
          <div className="p-3 border-b-2 border-stone-900 bg-emerald-700/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-700 border-2 border-stone-900 flex items-center justify-center">
                <User size={20} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-stone-900">
                  {currentUser.firstName} {currentUser.lastName}
                </span>
                <span className="text-xs text-stone-600">
                  {currentUser.email}
                </span>
              </div>
            </div>
          </div>

          <div className="py-1">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => { item.action(); setIsOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-stone-900 hover:bg-emerald-700/10 transition-colors"
              >
                <item.icon size={16} className="text-emerald-700" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="border-t-2 border-stone-900 py-1">
            <button
              onClick={() => { setIsOpen(false); navigate("/auth/sign-in"); }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 transition-colors"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
