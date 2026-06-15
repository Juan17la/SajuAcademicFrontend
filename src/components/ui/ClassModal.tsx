import { useState } from "react";
import { X } from "lucide-react";
import type { Class } from "../../data/mockData";

interface ClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (cls: Class) => void;
}

export function ClassModal({ isOpen, onClose, onCreate }: ClassModalProps) {
  const [name, setName] = useState("");
  const [scoreType, setScoreType] = useState<"percentage" | "numeric">("percentage");
  const [calculationMode, setCalculationMode] = useState<"average" | "accumulative">("average");
  const [minScore, setMinScore] = useState(0);
  const [maxScore, setMaxScore] = useState(100);
  const [passingScore, setPassingScore] = useState(70);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const cls: Class = {
      id: `c-${Date.now()}`,
      userId: "u1",
      name: name.trim(),
      scoreType,
      calculationMode,
      minScore: scoreType === "percentage" ? 0 : minScore,
      maxScore: scoreType === "percentage" ? 100 : maxScore,
      passingScore: scoreType === "percentage" ? passingScore : passingScore,
      studentCount: 0,
      activityCount: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };

    onCreate(cls);
    setName("");
    setScoreType("percentage");
    setCalculationMode("average");
    setMinScore(0);
    setMaxScore(100);
    setPassingScore(70);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white border-2 border-stone-900 shadow-[8px_8px_0_0_#1c1917] w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-4 py-3 bg-emerald-700 border-b-2 border-stone-900">
          <h2 className="text-sm font-bold text-white uppercase tracking-wide">Create New Class</h2>
          <button onClick={onClose} className="text-white hover:text-stone-200 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-900 uppercase mb-1">Class Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border-2 border-stone-900 text-sm font-semibold text-stone-900 focus:outline-none focus:border-emerald-700"
              placeholder="e.g., Calculus III"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-900 uppercase mb-1">Score Type</label>
              <select
                value={scoreType}
                onChange={(e) => {
                  setScoreType(e.target.value as "percentage" | "numeric");
                  if (e.target.value === "percentage") {
                    setMinScore(0);
                    setMaxScore(100);
                    setPassingScore(70);
                  } else {
                    setMinScore(0);
                    setMaxScore(10);
                    setPassingScore(6);
                  }
                }}
                className="w-full px-3 py-2 border-2 border-stone-900 text-sm font-semibold text-stone-900 focus:outline-none focus:border-emerald-700"
              >
                <option value="percentage">Percentage</option>
                <option value="numeric">Numeric</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-900 uppercase mb-1">Calculation Mode</label>
              <select
                value={calculationMode}
                onChange={(e) => setCalculationMode(e.target.value as "average" | "accumulative")}
                className="w-full px-3 py-2 border-2 border-stone-900 text-sm font-semibold text-stone-900 focus:outline-none focus:border-emerald-700"
              >
                <option value="average">Average</option>
                <option value="accumulative">Accumulative</option>
              </select>
            </div>
          </div>

          {scoreType !== "percentage" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-900 uppercase mb-1">Min Score</label>
                <input
                  type="number"
                  value={minScore}
                  onChange={(e) => setMinScore(Number(e.target.value))}
                  className="w-full px-3 py-2 border-2 border-stone-900 text-sm font-semibold text-stone-900 focus:outline-none focus:border-emerald-700"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-900 uppercase mb-1">Max Score</label>
                <input
                  type="number"
                  value={maxScore}
                  onChange={(e) => setMaxScore(Number(e.target.value))}
                  className="w-full px-3 py-2 border-2 border-stone-900 text-sm font-semibold text-stone-900 focus:outline-none focus:border-emerald-700"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-stone-900 uppercase mb-1">
              Passing Score {scoreType === "percentage" ? "(%)" : ""}
            </label>
            <input
              type="number"
              value={passingScore}
              onChange={(e) => setPassingScore(Number(e.target.value))}
              className="w-full px-3 py-2 border-2 border-stone-900 text-sm font-semibold text-stone-900 focus:outline-none focus:border-emerald-700"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border-2 border-stone-900 text-sm font-semibold text-stone-900 hover:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-700 border-2 border-stone-900 text-sm font-semibold text-white shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
