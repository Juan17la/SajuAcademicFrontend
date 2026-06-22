import { useState, useEffect } from "react";
import type { ApiStudent, ApiScore, ApiActivity, ScoreType, CalculationMode } from "../../../types/api";
import {
  getScoreValue,
  calculateFinalGrade,
  getGroupChildren,
  getTopLevelActivities,
  formatStudentNameLastFirst,
} from "../../../lib/calculations";
import { useClassData } from "../../../contexts/ClassDataContext";
import { ScoreCell, ScoreCellHeader } from "./ScoreCell";
import { FinalGradeCell, FinalGradeHeader } from "./FinalGradeCell";
import { GroupHeader, GroupChildHeader } from "./GroupHeader";
import { deleteActivity } from "../../../services/activity.service";

interface ScoresTableProps {
  classId: string;
  scoreType: ScoreType;
  calculationMode: CalculationMode;
  students: ApiStudent[];
  searchQuery: string;
  sortColumn: string | null;
  sortDirection: "asc" | "desc";
  finalScoreSort: "asc" | "desc" | null;
  finalScoreThreshold: number | null;
  activityTypeFilter: string | null;
  selectedColumnIds: string[];
}

export function ScoresTable({
  classId,
  scoreType,
  calculationMode,
  students,
  searchQuery,
  sortColumn,
  sortDirection,
  finalScoreSort,
  finalScoreThreshold,
  activityTypeFilter,
  selectedColumnIds,
}: ScoresTableProps) {
  const { activities, scores, classData, toggleGroupCollapse, updateScore, setActivities } = useClassData();
  const [editingCell, setEditingCell] = useState<{ studentId: string; activityId: string } | null>(null);

  // Get top-level activities from context (with correct isCollapsed state)
  const topLevel = getTopLevelActivities(classId, activities);

  // Build visible columns list
  // Each entry is: { activity: Activity, type: "top" | "group-avg" | "group-child" }
  const visibleColumns: Array<{ activity: ApiActivity; type: "top" | "group-avg" | "group-child" }> = [];

  topLevel.forEach((activity) => {
    const children = getGroupChildren(activity.id, activities);
    const isExpanded = activity.isGroup && !activity.isCollapsed;

    // Check if this column should be shown based on filters
    let showColumn = false;

    if (selectedColumnIds.length === 0) {
      // No specific columns selected - show all (subject to type filter)
      showColumn = true;
    } else {
      // Specific columns selected
      if (activity.isGroup) {
        // Group is shown if selected OR if any child is selected
        showColumn = selectedColumnIds.includes(activity.id) || children.some(c => selectedColumnIds.includes(c.id));
      } else {
        showColumn = selectedColumnIds.includes(activity.id);
      }
    }

    // Apply activity type filter
    if (showColumn && activityTypeFilter) {
      if (activity.isGroup) {
        // Group is shown if it matches type OR any visible child matches type
        const groupMatches = activity.activityType === activityTypeFilter;
        const hasMatchingChild = children.some(c => c.activityType === activityTypeFilter);
        showColumn = groupMatches || hasMatchingChild;
      } else {
        showColumn = activity.activityType === activityTypeFilter;
      }
    }

    if (!showColumn) return;

    // Add the column
    if (activity.isGroup) {
      // Always show group average when group is visible
      visibleColumns.push({ activity, type: "group-avg" });

      // Show children if expanded
      if (isExpanded) {
        children.forEach((child) => {
          // Check if child should be shown
          let showChild = true;
          if (selectedColumnIds.length > 0 && !selectedColumnIds.includes(child.id)) {
            showChild = false;
          }
          if (activityTypeFilter && child.activityType !== activityTypeFilter) {
            showChild = false;
          }
          if (showChild) {
            visibleColumns.push({ activity: child, type: "group-child" });
          }
        });
      }
    } else {
      visibleColumns.push({ activity, type: "top" });
    }
  });

  // Filter students by search
  let filteredStudents = students.filter((s) => {
    if (!searchQuery) return true;
    const searchLower = searchQuery.toLowerCase();
    const fullName = `${s.firstName}${s.lastName ? ` ${s.lastName}` : ''}`.toLowerCase();
    const code = s.studentCode.toLowerCase();

    // Search by student name
    if (fullName.includes(searchLower) || code.includes(searchLower)) return true;

    // Search by score value
    const scoreMatch = visibleColumns.some((col) => {
      const score = getScoreValue(col.activity.id, s.id, scores, activities);
      return String(score).includes(searchQuery);
    });

    return scoreMatch;
  });

  // Filter by final score threshold
  if (finalScoreThreshold !== null) {
    filteredStudents = filteredStudents.filter((s) => {
      const grade = calculateFinalGrade(s.id, classId, scores, activities, classData?.calculationMode);
      return grade <= finalScoreThreshold;
    });
  }

  // Sort by column
  if (sortColumn) {
    const activity = activities.find((a) => a.id === sortColumn);
    if (activity) {
      filteredStudents = [...filteredStudents].sort((a, b) => {
        const scoreA = getScoreValue(activity.id, a.id, scores, activities);
        const scoreB = getScoreValue(activity.id, b.id, scores, activities);
        return sortDirection === "asc" ? scoreA - scoreB : scoreB - scoreA;
      });
    }
  }

  // Sort by final score
  if (finalScoreSort) {
    filteredStudents = [...filteredStudents].sort((a, b) => {
      const gradeA = calculateFinalGrade(a.id, classId, scores, activities, classData?.calculationMode);
      const gradeB = calculateFinalGrade(b.id, classId, scores, activities, classData?.calculationMode);
      return finalScoreSort === "asc" ? gradeA - gradeB : gradeB - gradeA;
    });
  }

  const handleEdit = (studentId: string, activityId: string) => {
    setEditingCell({ studentId, activityId });
  };

  const handleSave = (studentId: string, activityId: string, value: number) => {
    const existingScore = scores.find((s: ApiScore) => s.activityId === activityId && s.studentId === studentId);
    if (existingScore) {
      updateScore({ ...existingScore, valueNumeric: value });
    } else {
      updateScore({
        id: `new-${Date.now()}`,
        activityId,
        studentId,
        valueNumeric: value,
        scoredBy: '',
        scoredAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
    setEditingCell(null);
  };

  const handleCancel = () => {
    setEditingCell(null);
  };

  const handleDeleteActivity = async (activityId: string) => {
    const activity = activities.find(a => a.id === activityId);
    const label = activity?.name || 'this activity';
    if (!window.confirm(`Delete "${label}"? This action cannot be undone.`)) return;
    try {
      await deleteActivity(activityId);
      setActivities(activities.filter(a => a.id !== activityId && a.parentId !== activityId));
    } catch (err) {
      console.error("Failed to delete activity", err);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!editingCell) return;

      const { studentId, activityId } = editingCell;
      const studentIdx = filteredStudents.findIndex((s) => s.id === studentId);
      const activityIdx = visibleColumns.findIndex((c) => c.activity.id === activityId);

      let nextStudentIdx = studentIdx;
      let nextActivityIdx = activityIdx;

      if (e.key === "ArrowDown") {
        nextStudentIdx = Math.min(studentIdx + 1, filteredStudents.length - 1);
      } else if (e.key === "ArrowUp") {
        nextStudentIdx = Math.max(studentIdx - 1, 0);
      } else if (e.key === "ArrowRight" && !e.shiftKey) {
        nextActivityIdx = Math.min(activityIdx + 1, visibleColumns.length - 1);
      } else if (e.key === "ArrowLeft" && !e.shiftKey) {
        nextActivityIdx = Math.max(activityIdx - 1, 0);
      } else if (e.key === "Tab") {
        e.preventDefault();
        if (e.shiftKey) {
          nextActivityIdx = Math.max(activityIdx - 1, 0);
        } else {
          nextActivityIdx = Math.min(activityIdx + 1, visibleColumns.length - 1);
        }
      }

      if (nextStudentIdx !== studentIdx || nextActivityIdx !== activityIdx) {
        setEditingCell({
          studentId: filteredStudents[nextStudentIdx].id,
          activityId: visibleColumns[nextActivityIdx].activity.id,
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editingCell, filteredStudents, visibleColumns]);

  // Calculate group header spans
  const groupSpans = topLevel
    .filter((a) => a.isGroup)
    .map((group) => {
      const children = getGroupChildren(group.id, activities);
      const isExpanded = !group.isCollapsed;

      let showGroup = false;
      if (selectedColumnIds.length === 0) {
        showGroup = true;
      } else {
        showGroup = selectedColumnIds.includes(group.id) || children.some((c) => selectedColumnIds.includes(c.id));
      }
      if (showGroup && activityTypeFilter) {
        const groupMatches = group.activityType === activityTypeFilter;
        const hasMatchingChild = children.some((c) => c.activityType === activityTypeFilter);
        showGroup = groupMatches || hasMatchingChild;
      }

      if (!showGroup) return null;

      let visibleChildren = children;
      if (isExpanded) {
        if (selectedColumnIds.length > 0) {
          visibleChildren = children.filter((c) => selectedColumnIds.includes(c.id));
        }
        if (activityTypeFilter) {
          visibleChildren = visibleChildren.filter((c) => c.activityType === activityTypeFilter);
        }
      }

      const span = isExpanded ? 1 + visibleChildren.length : 1;
      return { groupId: group.id, span, isExpanded };
    })
    .filter(Boolean);

  return (
    <div className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          {/* Main header row */}
          <tr className="border-b-2 border-stone-900">
            <th className="px-3 py-2 border-b-2 border-stone-900 bg-stone-100 sticky left-0 z-20 min-w-[160px]">
              <span className="text-xs font-bold text-stone-900 uppercase">Student</span>
            </th>
            {topLevel.map((activity) => {
              // Check if this activity should be shown
              let showActivity = false;
              if (selectedColumnIds.length === 0) {
                showActivity = true;
              } else {
                if (activity.isGroup) {
                  const children = getGroupChildren(activity.id, activities);
                  showActivity = selectedColumnIds.includes(activity.id) || children.some((c) => selectedColumnIds.includes(c.id));
                } else {
                  showActivity = selectedColumnIds.includes(activity.id);
                }
              }
              if (showActivity && activityTypeFilter) {
                if (activity.isGroup) {
                  const children = getGroupChildren(activity.id, activities);
                  const groupMatches = activity.activityType === activityTypeFilter;
                  const hasMatchingChild = children.some((c) => c.activityType === activityTypeFilter);
                  showActivity = groupMatches || hasMatchingChild;
                } else {
                  showActivity = activity.activityType === activityTypeFilter;
                }
              }

              if (!showActivity) return null;

              if (activity.isGroup) {
                const children = getGroupChildren(activity.id, activities);
                const isExpanded = !activity.isCollapsed;
                let visibleChildren = children;
                if (isExpanded) {
                  if (selectedColumnIds.length > 0) {
                    visibleChildren = children.filter((c) => selectedColumnIds.includes(c.id));
                  }
                  if (activityTypeFilter) {
                    visibleChildren = visibleChildren.filter((c) => c.activityType === activityTypeFilter);
                  }
                }
                const span = isExpanded ? 1 + visibleChildren.length : 1;

                return (
                  <GroupHeader
                    key={activity.id}
                    activity={activity}
                    childCount={visibleChildren.length}
                    isCollapsed={!isExpanded}
                    onToggle={() => toggleGroupCollapse(activity.id)}
                    colSpan={span}
                    onDelete={handleDeleteActivity}
                  />
                );
              }

              return (
                <th key={activity.id} className="px-3 py-2 border-b-2 border-stone-900 bg-stone-100 min-w-[100px]">
                  <ScoreCellHeader activity={activity} classCalculationMode={calculationMode} onDelete={handleDeleteActivity} />
                </th>
              );
            })}
            <th className="px-3 py-2 border-b-2 border-stone-900 bg-emerald-100 sticky right-0 z-20 min-w-[80px]">
              <FinalGradeHeader scoreType={scoreType} calculationMode={calculationMode} />
            </th>
          </tr>

          {/* Sub-activity header row (only for expanded groups) */}
          {groupSpans.some((g) => g?.isExpanded) && (
            <tr className="border-b border-stone-300">
              <th className="px-3 py-1 border-b border-stone-300 bg-stone-50 sticky left-0 z-20"></th>
              {topLevel.map((activity) => {
                let showActivity = false;
                if (selectedColumnIds.length === 0) {
                  showActivity = true;
                } else {
                  if (activity.isGroup) {
                    const children = getGroupChildren(activity.id, activities);
                    showActivity = selectedColumnIds.includes(activity.id) || children.some((c) => selectedColumnIds.includes(c.id));
                  } else {
                    showActivity = selectedColumnIds.includes(activity.id);
                  }
                }
                if (showActivity && activityTypeFilter) {
                  if (activity.isGroup) {
                    const children = getGroupChildren(activity.id, activities);
                    const groupMatches = activity.activityType === activityTypeFilter;
                    const hasMatchingChild = children.some((c) => c.activityType === activityTypeFilter);
                    showActivity = groupMatches || hasMatchingChild;
                  } else {
                    showActivity = activity.activityType === activityTypeFilter;
                  }
                }

                if (!showActivity) return null;

                if (activity.isGroup && !activity.isCollapsed) {
                  const children = getGroupChildren(activity.id, activities);
                  let visibleChildren = children;
                  if (selectedColumnIds.length > 0) {
                    visibleChildren = children.filter((c) => selectedColumnIds.includes(c.id));
                  }
                  if (activityTypeFilter) {
                    visibleChildren = visibleChildren.filter((c) => c.activityType === activityTypeFilter);
                  }
                  return (
                    <>
                      <th key={`group-${activity.id}-avg`} className="px-3 py-1 border-b border-stone-300 bg-emerald-50/30 min-w-[80px]">
                        <span className="text-[9px] font-bold text-emerald-700">Avg</span>
                      </th>
                      {visibleChildren.map((child) => (
                        <GroupChildHeader key={child.id} activity={child} classCalculationMode={calculationMode} groupCalculationMode={activity.calculationMode!} onDelete={handleDeleteActivity} />
                      ))}
                    </>
                  );
                }

                return <th key={activity.id} className="px-3 py-1 border-b border-stone-300 bg-stone-50"></th>;
              })}
              <th className="px-3 py-1 border-b border-stone-300 bg-emerald-50 sticky right-0 z-20"></th>
            </tr>
          )}
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id} className="border-b border-stone-200 hover:bg-stone-50/50 transition-colors">
              <td className="px-3 py-2 border-b border-stone-200 bg-white sticky left-0 z-10">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-stone-900">
                    {formatStudentNameLastFirst(student.firstName, student.lastName)}
                  </span>
                  <span className="text-[10px] text-stone-600 font-mono">{student.studentCode}</span>
                </div>
              </td>

              {visibleColumns.map((col) => {
                const { activity, type } = col;
                const isReadOnly = type === "group-avg";
                const scoreVal = getScoreValue(activity.id, student.id, scores, activities);
                const passingScore = classData?.passingScore ?? (scoreType === 'percentage' ? 70 : 6);
                const isPassing = scoreVal >= passingScore;

                return (
                  <ScoreCell
                    key={`${student.id}-${activity.id}`}
                    activity={activity}
                    
                    scoreType={scoreType}
                    score={scoreVal}
                    isEditing={editingCell?.studentId === student.id && editingCell?.activityId === activity.id}
                    onEdit={() => !isReadOnly && handleEdit(student.id, activity.id)}
                    onSave={(value) => handleSave(student.id, activity.id, value)}
                    onCancel={handleCancel}
                    isGroupChild={type === "group-child"}
                    readOnly={isReadOnly}
                    passingScore={passingScore}
                    isPassing={isPassing}
                  />
                );
              })}

              <FinalGradeCell
                    studentId={student.id}
                
                classId={classId}
                scoreType={scoreType}
              />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
