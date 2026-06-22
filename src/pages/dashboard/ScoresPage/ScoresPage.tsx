import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useClassData } from "../../../contexts/ClassDataContext";
import { ScoresTable } from "./ScoresTable";
import { ScoresToolbar } from "./ScoresToolbar";
import { ActivityModal } from "./ActivityModal";
import { ArrowLeft, Download, Loader2 } from "lucide-react";
import { ExportModal } from "../../../components/ui/ExportModal";
import { getClassById } from "../../../services/class.service";
import { getStudentsByClassId } from "../../../services/student.service";
import { getActivitiesByClassId } from "../../../services/activity.service";
import { getScoresByClassId } from "../../../services/score.service";
import { createActivity } from "../../../services/activity.service";
import { ApiError } from "../../../lib/api";
import type { ApiClass, ApiActivity } from "../../../types/api";

function ScoresPageContent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { students, setClassData, setStudents, setActivities, setScores, addActivity } = useClassData();

  const [cls, setCls] = useState<ApiClass | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [finalScoreSort, setFinalScoreSort] = useState<"asc" | "desc" | null>(null);
  const [finalScoreThreshold, setFinalScoreThreshold] = useState<number | null>(null);
  const [activityTypeFilter, setActivityTypeFilter] = useState<string | null>(null);
  const [selectedColumnIds, setSelectedColumnIds] = useState<string[]>([]);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showExport, setShowExport] = useState(false);

  useEffect(() => {
    if (id) {
      loadScoresData(id);
    }
  }, [id]);

  async function loadScoresData(classId: string) {
    try {
      setLoading(true);
      setError(null);

      const [classData, studentsData, activitiesData, scoresData] = await Promise.all([
        getClassById(classId),
        getStudentsByClassId(classId),
        getActivitiesByClassId(classId),
        getScoresByClassId(classId),
      ]);

      setCls(classData);
      setClassData(classData);
      setStudents(studentsData);
      setActivities(activitiesData);
      setScores(scoresData);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Failed to load scores data");
      }
    } finally {
      setLoading(false);
    }
  }

  const handleAddActivities = async (newActivities: ApiActivity[]) => {
    try {
      for (const activity of newActivities) {
        const created = await createActivity(activity.classId, {
          name: activity.name,
          description: activity.description || undefined,
          weight: activity.weight || undefined,
          activityType: activity.activityType,
          parentId: activity.parentId || undefined,
          isGroup: activity.isGroup,
          calculationMode: activity.calculationMode || undefined,
          sortOrder: activity.sortOrder,
        });
        addActivity(created);
      }
    } catch (err) {
      console.error("Failed to create activities", err);
    }
  };

  const handleReset = () => {
    setSearchQuery("");
    setSortColumn(null);
    setSortDirection("desc");
    setFinalScoreSort(null);
    setFinalScoreThreshold(null);
    setActivityTypeFilter(null);
    setSelectedColumnIds([]);
  };

  const { activities } = useClassData();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-emerald-700 animate-spin" />
      </div>
    );
  }

  if (error || !cls) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <p className="text-lg font-bold text-stone-900">{error || "Class not found"}</p>
        <button onClick={() => navigate("/dashboard/classes")} className="mt-4 text-emerald-700 font-bold underline">
          Back to classes
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(`/dashboard/classes/${cls.id}`)}
            className="p-2 border-2 border-stone-900 bg-white shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          >
            <ArrowLeft size={20} className="text-stone-900" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-stone-900 uppercase tracking-wide">{cls.name}</h2>
            <p className="text-xs text-stone-600">
              Grade Sheet · {cls.scoreType} · {cls.calculationMode}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowExport(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-stone-900 text-sm font-semibold text-stone-900 shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-stone-50 active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <ScoresToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortColumn={sortColumn}
        onSortColumnChange={setSortColumn}
        sortDirection={sortDirection}
        onSortDirectionChange={setSortDirection}
        finalScoreSort={finalScoreSort}
        onFinalScoreSortChange={setFinalScoreSort}
        finalScoreThreshold={finalScoreThreshold}
        onFinalScoreThresholdChange={setFinalScoreThreshold}
        activityTypeFilter={activityTypeFilter}
        onActivityTypeFilterChange={setActivityTypeFilter}
        selectedColumnIds={selectedColumnIds}
        onSelectedColumnIdsChange={setSelectedColumnIds}
        allActivities={activities}
        onReset={handleReset}
        onAddActivity={() => setShowActivityModal(true)}
      />

      {/* Table */}
      <ScoresTable
        classId={cls.id}
        scoreType={cls.scoreType}
        calculationMode={cls.calculationMode}
        students={students}
        searchQuery={searchQuery}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        finalScoreSort={finalScoreSort}
        finalScoreThreshold={finalScoreThreshold}
        activityTypeFilter={activityTypeFilter}
        selectedColumnIds={selectedColumnIds}
      />

      {/* Activity Modal */}
      <ActivityModal
        isOpen={showActivityModal}
        onClose={() => setShowActivityModal(false)}
        onSave={handleAddActivities}
        classId={cls.id}
        classCalculationMode={cls.calculationMode}
      />

      {/* Export Modal */}
      <ExportModal isOpen={showExport} onClose={() => setShowExport(false)} />
    </div>
  );
}

export { ScoresPageContent as ScoresPage };
