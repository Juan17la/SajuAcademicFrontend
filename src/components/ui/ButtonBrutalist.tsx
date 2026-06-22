import type React from "react";

interface ButtonBrutalistProps {
  name: string;
  icon: React.ComponentType<{ size?: number }>;
  iconSize?: number;
  className?: string;
  iconClassName?: string;
  disabled?: boolean;
}

export const ButtonBrutalist = ({
  name,
  icon: Icon,
  iconSize = 20,
  className = "",
  iconClassName = "",
  disabled = false,
}: ButtonBrutalistProps) => {
  return (
    <button
      disabled={disabled}
      className={`flex items-center justify-center gap-2 mt-1 px-4 py-2.5 bg-emerald-700 border-2 border-stone-900 text-sm font-semibold text-white shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-800 active:translate-x-1 active:translate-y- active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {name}
      <span className={iconClassName}>
        <Icon size={iconSize} />
      </span>
    </button>
  );
};
