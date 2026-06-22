import { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import type { ApiActivity, ActivityType, CalculationMode } from "../../../types/api";

interface ActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (activities: ApiActivity[]) => void;
  classId: string;
  classCalculationMode: CalculationMode;
}

const activityTypes: ActivityType[] = ["exam", "assignment", "project", "quiz", "behavior"];

export function ActivityModal({ isOpen, onClose, onSave, classId, classCalculationMode }: ActivityModalProps) {
  const [isGroup, setIsGroup] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [activityType, setActivityType] = useState<ActivityType>("exam");
  const [weight, setWeight] = useState("1");
  const [calculationMode, setCalculationMode] = useState<CalculationMode>("average");
  const [subActivities, setSubActivities] = useState<Array<{ name: string; type: ActivityType; weight: string; description: string }>>([]);

  // When class is average, top-level activities don't need weights
  const showMainWeight = classCalculationMode === "accumulative";
  // When class is average and group is average, sub-activities don't need weights
  // When class is average and group is accumulative, sub-activities DO need weights
  // When class is accumulative and group is average, sub-activities don't need weights
  // When class is accumulative and group is accumulative, sub-activities DO need weights
  const showSubWeight = (groupMode: CalculationMode) => {
    return (classCalculationMode === "average" && groupMode === "accumulative") ||
           (classCalculationMode === "accumulative" && groupMode === "accumulative");
  };

  const handleAddSubActivity = () => {
    setSubActivities([...subActivities, { name: "", type: "exam", weight: "1", description: "" }]);
  };

  const handleRemoveSubActivity = (idx: number) => {
    setSubActivities(subActivities.filter((_, i) => i !== idx));
  };

  const handleSubActivityChange = (idx: number, field: string, value: string) => {
    const newSubs = [...subActivities];
    (newSubs[idx] as Record<string, string>)[field] = value;
    setSubActivities(newSubs);
  };

  const handleSave = () => {
    const parsedWeight = parseFloat(weight) || 1;
    const groupId = `new-${Date.now()}`;

    const now = new Date().toISOString();
    const newGroup: ApiActivity = {
      id: groupId,
      classId,
      parentId: null,
      name,
      description,
      weight: parsedWeight,
      activityType,
      isGroup: isGroup,
      calculationMode: isGroup ? calculationMode : null,
      isCollapsed: false,
      sortOrder: 999,
      isDeleted: false,
      deletedAt: null,
      createdAt: now,
      updatedAt: now,
    };

    const newActivities: ApiActivity[] = [newGroup];

    // Create sub-activities with parentId pointing to the group
    if (isGroup && subActivities.length > 0) {
      subActivities.forEach((sub, idx) => {
        const subWeight = parseFloat(sub.weight) || 1;
        newActivities.push({
          id: `new-${Date.now()}-${idx}`,
          classId,
          parentId: groupId,
          name: sub.name || `Sub ${idx + 1}`,
          description: sub.description,
          weight: subWeight,
          activityType: sub.type,
          isGroup: false,
          calculationMode: null,
          isCollapsed: false,
          sortOrder: idx + 1,
          isDeleted: false,
          deletedAt: null,
          createdAt: now,
          updatedAt: now,
        });
      });
    }

    onSave(newActivities);

    // Reset form
    setName("");
    setDescription("");
    setActivityType("exam");
    setWeight("1");
    setCalculationMode("average");
    setSubActivities([]);
    setIsGroup(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-stone-900/50" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white border-2 border-stone-900 shadow-[8px_8px_0_0_#1c1917] max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b-2 border-stone-900 bg-emerald-700">
          <h2 className="text-lg font-bold text-white uppercase tracking-wide">Add Activity</h2>
          <button onClick={onClose} className="p-1 bg-white border-2 border-stone-900 hover:bg-stone-100 transition-colors">
            <X size={16} className="text-stone-900" />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-4">
          {/* Group toggle */}
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isGroup}
                onChange={(e) => setIsGroup(e.target.checked)}
                className="w-4 h-4 border-2 border-stone-900 accent-emerald-700"
              />
              <span className="text-sm font-bold text-stone-900">This is a group of scores</span>
            </label>
          </div>

          {/* Name */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-stone-900 uppercase">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Parcial 1, Laboratorios..."
              className="px-3 py-2 text-sm text-stone-900 border-2 border-stone-900 bg-white focus:outline-none focus:border-emerald-700"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-stone-900 uppercase">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description..."
              rows={2}
              className="px-3 py-2 text-sm text-stone-900 border-2 border-stone-900 bg-white focus:outline-none focus:border-emerald-700 resize-none"
            />
          </div>

          {/* Type and Weight */}
          <div className="flex gap-3">
            <div className="flex flex-col gap-1 flex-1">
              <label className="text-xs font-bold text-stone-900 uppercase">Type</label>
              <select
                value={activityType}
                onChange={(e) => setActivityType(e.target.value as ActivityType)}
                className="px-3 py-2 text-sm text-stone-900 border-2 border-stone-900 bg-white focus:outline-none focus:border-emerald-700"
              >
                {activityTypes.map(type => (
                  <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                ))}
              </select>
            </div>
            {showMainWeight && (
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-xs font-bold text-stone-900 uppercase">Weight</label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="1.0"
                    className="px-3 py-2 text-sm text-stone-900 border-2 border-stone-900 bg-white focus:outline-none focus:border-emerald-700 w-full"
                  />
                  <span className="text-xs text-stone-600">%</span>
                </div>
              </div>
            )}
          </div>

          {/* Group-specific fields */}
          {isGroup && (
            <div className="flex flex-col gap-3 p-3 border-2 border-stone-900 bg-stone-50">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-stone-900 uppercase">Calculation Mode</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCalculationMode("average")}
                    className={`flex-1 px-3 py-2 text-xs font-bold uppercase border-2 border-stone-900 transition-all ${
                      calculationMode === "average"
                        ? "bg-stone-900 text-white"
                        : "bg-white text-stone-900 hover:bg-stone-100"
                    }`}
                  >
                    Average
                  </button>
                  <button
                    onClick={() => setCalculationMode("accumulative")}
                    className={`flex-1 px-3 py-2 text-xs font-bold uppercase border-2 border-stone-900 transition-all ${
                      calculationMode === "accumulative"
                        ? "bg-stone-900 text-white"
                        : "bg-white text-stone-900 hover:bg-stone-100"
                    }`}
                  >
                    Accumulative
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900 uppercase">Sub-activities</span>
                  <button
                    onClick={handleAddSubActivity}
                    className="flex items-center gap-1 px-2 py-1 bg-emerald-700 border border-stone-900 text-xs font-bold text-white hover:bg-emerald-800 transition-colors"
                  >
                    <Plus size={12} />
                    Add
                  </button>
                </div>

                {subActivities.map((sub, idx) => (
                  <div key={idx} className="flex flex-col gap-2 p-2 border border-stone-300 bg-white">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={sub.name}
                        onChange={(e) => handleSubActivityChange(idx, "name", e.target.value)}
                        placeholder="Sub-activity name"
                        className="flex-1 px-2 py-1 text-sm text-stone-900 border border-stone-900 bg-white focus:outline-none focus:border-emerald-700"
                      />
                      <button
                        onClick={() => handleRemoveSubActivity(idx)}
                        className="p-1 text-red-700 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <select
                        value={sub.type}
                        onChange={(e) => handleSubActivityChange(idx, "type", e.target.value)}
                        className="px-2 py-1 text-sm text-stone-900 border border-stone-900 bg-white"
                      >
                        {activityTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      {showSubWeight(calculationMode) && (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            value={sub.weight}
                            onChange={(e) => handleSubActivityChange(idx, "weight", e.target.value)}
                            placeholder="1.0"
                            className="w-20 px-2 py-1 text-sm text-stone-900 border border-stone-900 bg-white"
                          />
                          <span className="text-xs text-stone-600">%</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={!name}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-emerald-700 border-2 border-stone-900 text-sm font-bold text-white uppercase shadow-[4px_4px_0_0_#1c1917] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-800 active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={16} />
            Save Activity
          </button>
        </div>
      </div>
    </div>
  );
}
