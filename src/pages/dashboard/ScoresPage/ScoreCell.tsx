import { useRef, useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import type { ApiActivity, ScoreType } from "../../../types/api";
import { getScoreColor, formatScore, activityTypeLabels, activityTypeColors } from "../../../lib/calculations";

interface ScoreCellProps {
  activity: ApiActivity;
  scoreType: ScoreType;
  score: number;
  isEditing: boolean;
  onEdit: () => void;
  onSave: (value: number) => void;
  onCancel: () => void;
  isGroupChild?: boolean;
  readOnly?: boolean;
  passingScore?: number;
  isPassing?: boolean;
}

export function ScoreCell({
  activity,
  scoreType,
  score,
  isEditing,
  onEdit,
  onSave,
  onCancel,
  isGroupChild = false,
  readOnly = false,
  passingScore,
  isPassing,
}: ScoreCellProps) {
  const [editValue, setEditValue] = useState(String(score));
  const inputRef = useRef<HTMLInputElement>(null);

  // Reset edit value when editing starts
  useEffect(() => {
    if (isEditing) {
      setEditValue(String(score));
      // Focus the input after a short delay to ensure it's mounted
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isEditing, score]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      const val = parseFloat(editValue);
      if (!isNaN(val)) {
        onSave(val);
      }
    } else if (e.key === "Escape") {
      onCancel();
    }
  };

  const handleBlur = () => {
    const val = parseFloat(editValue);
    if (!isNaN(val)) {
      onSave(val);
    } else {
      onCancel();
    }
  };

  // Read-only cells (group averages, final grade)
  if (readOnly) {
    return (
      <td
        className={`px-3 py-2 border-b border-stone-200 ${
          isGroupChild ? "bg-stone-50/50" : "bg-white"
        } ${getScoreColor(score, scoreType)}`}
      >
        <div className="flex items-center justify-center gap-1">
          <span className="text-sm font-semibold">
            {formatScore(score, scoreType)}
          </span>
          {activity.isGroup && (
            <span className="text-[8px] text-stone-500 uppercase font-bold">calc</span>
          )}
        </div>
      </td>
    );
  }

  // Pass/fail indicator
  const passFailIndicator = isPassing !== undefined && passingScore !== undefined ? (
    <span className={`inline-block w-1.5 h-1.5 rounded-full ml-1 ${isPassing ? 'bg-emerald-500' : 'bg-red-500'}`} />
  ) : null;

  if (isEditing) {
    return (
      <td
        className={`px-3 py-2 border-b border-stone-200 ${isGroupChild ? "bg-stone-50/50" : "bg-white"}`}
      >
        <input
          ref={inputRef}
          type="number"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          className="w-full px-2 py-1 text-sm font-semibold text-stone-900 border-2 border-emerald-700 bg-white focus:outline-none"
          autoFocus
          step="0.1"
        />
      </td>
    );
  }

  return (
    <td
      onDoubleClick={onEdit}
      className={`px-3 py-2 border-b border-stone-200 cursor-pointer hover:bg-emerald-700/5 transition-colors ${
        isGroupChild ? "bg-stone-50/50" : "bg-white"
      } ${getScoreColor(score, scoreType)}`}
    >
      <div className="flex items-center justify-center gap-1">
        <span className="text-sm font-semibold">
          {formatScore(score, scoreType)}
        </span>
        {passFailIndicator}
      </div>
    </td>
  );
}

export function ScoreCellHeader({ activity, classCalculationMode, onDelete }: { activity: ApiActivity; classCalculationMode: import("../../../types/api").CalculationMode; onDelete?: (id: string) => void }) {
  const showWeight = classCalculationMode === "accumulative";
  return (
    <div className="flex flex-col items-center gap-1 relative group/header">
      {onDelete && (
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(activity.id); }}
          className="absolute -top-1 -right-1 z-10 p-0.5 bg-white border border-red-700 text-red-700 opacity-0 group-hover/header:opacity-100 hover:bg-red-50 transition-all"
          title="Delete activity"
        >
          <Trash2 size={10} />
        </button>
      )}
      <span className="text-xs font-bold text-stone-900 truncate max-w-[100px]">
        {activity.name}
      </span>
      <span className={`text-[9px] font-bold px-1.5 py-0.5 border uppercase ${activityTypeColors[activity.activityType]}`}>
        {activityTypeLabels[activity.activityType]}
      </span>
      {showWeight && activity.weight !== null && (
        <span className="text-[9px] text-stone-600 font-semibold">
          {(activity.weight * 100).toFixed(0)}%
        </span>
      )}
    </div>
  );
}
