import type { Activity, CalculationMode } from "../../../data/mockData";

interface GroupHeaderProps {
  activity: Activity;
  childCount: number;
  isCollapsed: boolean;
  onToggle: () => void;
  colSpan?: number;
}

export function GroupHeader({ activity, childCount, isCollapsed, onToggle, colSpan }: GroupHeaderProps) {
  const computedSpan = colSpan ?? (isCollapsed ? 1 : childCount + 1);

  return (
    <th
      colSpan={computedSpan}
      className="px-3 py-2 border-b-2 border-stone-900 bg-emerald-700/10 cursor-pointer hover:bg-emerald-700/20 transition-colors"
      onClick={onToggle}
    >
      <div className="flex items-center justify-center gap-2">
        <span className="text-xs font-bold text-stone-900 uppercase">
          {activity.name}
        </span>
        <span className="text-[9px] text-stone-600 font-semibold">
          {activity.calculationMode === "average" ? "Avg" : "Sum"}
        </span>
        <span className="text-[9px] text-stone-600">
          {isCollapsed ? "▶" : "▼"}
        </span>
      </div>
    </th>
  );
}

interface GroupChildHeaderProps {
  activity: Activity;
  classCalculationMode: CalculationMode;
  groupCalculationMode: CalculationMode;
}

export function GroupChildHeader({ activity, classCalculationMode, groupCalculationMode }: GroupChildHeaderProps) {
  // Show weight when:
  // (class is average AND group is accumulative) OR (class is accumulative AND group is accumulative)
  const showWeight = (classCalculationMode === "average" && groupCalculationMode === "accumulative") ||
                     (classCalculationMode === "accumulative" && groupCalculationMode === "accumulative");

  return (
    <th className="px-3 py-2 border-b-2 border-stone-900 bg-stone-100/50 min-w-[100px]">
      <div className="flex flex-col items-center gap-0.5">
        <span className="text-[10px] font-bold text-stone-700 truncate max-w-[80px]">
          {activity.name}
        </span>
        {showWeight && (
          <span className="text-[8px] text-stone-500 font-semibold">
            {(activity.weight * 100).toFixed(0)}%
          </span>
        )}
      </div>
    </th>
  );
}
