import { useNavigate } from "react-router";
import { BookOpen, Calculator, FlaskConical, Code2, BarChart3, Database, Wifi, Languages } from "lucide-react";

const classIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'c1': Calculator,
  'c2': Calculator,
  'c3': FlaskConical,
  'c4': Code2,
  'c5': BarChart3,
  'c6': Database,
  'c7': Wifi,
  'c8': Languages,
};

const scoreTypeLabels: Record<string, string> = {
  numeric: 'Numeric',
  percentage: '%',
};

interface ClassCardProps {
  id: string;
  name: string;
  scoreType: string;
  studentCount: number;
  activityCount: number;
}

export function ClassCard({ id, name, scoreType, studentCount, activityCount }: ClassCardProps) {
  const navigate = useNavigate();
  const Icon = classIcons[id] || BookOpen;

  return (
    <div
      onClick={() => navigate(`/dashboard/classes/${id}`)}
      className="w-full h-full bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer flex flex-col overflow-hidden"
    >
      <div className="flex-1 flex items-center justify-center bg-emerald-700/5 border-b-2 border-stone-900">
        <Icon size={64} className="text-emerald-700" />
      </div>
      <div className="p-3 flex flex-col gap-1.5">
        <h3 className="text-base font-bold text-stone-900 uppercase tracking-wide truncate">
          {name}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-white bg-emerald-700 px-2 py-0.5 uppercase">
            {scoreTypeLabels[scoreType]}
          </span>
          <div className="flex items-center gap-3 text-xs text-stone-600">
            <span className="font-medium">{studentCount} students</span>
            <span className="font-medium">{activityCount} activities</span>
          </div>
        </div>
      </div>
    </div>
  );
}
