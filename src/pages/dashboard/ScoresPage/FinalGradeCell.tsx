import type { ScoreType, CalculationMode } from "../../../types/api";
import { calculateFinalGrade, formatFinalGrade, getScoreColor } from "../../../lib/calculations";
import { useClassData } from "../../../contexts/ClassDataContext";

interface FinalGradeCellProps {
  studentId: string;
  classId: string;
  scoreType: ScoreType;
}

export function FinalGradeCell({ studentId, classId, scoreType }: FinalGradeCellProps) {
  const { scores, activities, classData } = useClassData();
  const grade = calculateFinalGrade(studentId, classId, scores, activities, classData?.calculationMode);
  const passingScore = classData?.passingScore ?? (scoreType === 'percentage' ? 70 : 6);
  const isPassing = grade >= passingScore;

  return (
    <td className={`px-3 py-2 border-b border-stone-200 bg-emerald-700/5 sticky right-0 z-10 ${getScoreColor(grade, scoreType)}`}>
      <div className="flex items-center justify-center gap-1">
        <span className="text-sm font-bold">
          {formatFinalGrade(grade, scoreType)}
        </span>
        <span className={`inline-block w-2 h-2 rounded-full ${isPassing ? 'bg-emerald-500' : 'bg-red-500'}`} />
      </div>
    </td>
  );
}

interface FinalGradeHeaderProps {
  scoreType: ScoreType;
  calculationMode: CalculationMode;
}

export function FinalGradeHeader({ scoreType, calculationMode }: FinalGradeHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs font-bold text-emerald-800 uppercase">Final</span>
      <span className="text-[9px] text-stone-600 font-semibold">
        {scoreType === "percentage" ? "%" : "Num"}
      </span>
      <span className="text-[9px] text-emerald-700 font-bold uppercase">
        {calculationMode}
      </span>
    </div>
  );
}
