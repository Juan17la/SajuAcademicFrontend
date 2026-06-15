import type { Activity, Student } from "../../../data/mockData";

/**
 * Calculate the number of visible columns in the table
 * Accounts for group expansion/collapse
 */
export function calculateVisibleColumns(topLevelActivities: Activity[]): number {
  let count = 0;
  topLevelActivities.forEach(activity => {
    if (activity.isGroup && !activity.isCollapsed) {
      // Group average + children
      const children = getGroupChildrenFromList(topLevelActivities, activity.id);
      count += 1 + children.length;
    } else {
      count += 1;
    }
  });
  return count;
}

function getGroupChildrenFromList(activities: Activity[], groupId: string): Activity[] {
  return activities.filter(a => a.parentId === groupId).sort((a, b) => a.sortOrder - b.sortOrder);
}

/**
 * Get all visible columns for the table
 * Returns a flat list of column definitions
 */
export interface TableColumn {
  id: string;
  name: string;
  type: "group" | "standalone" | "group-child";
  activity: Activity;
  parentId?: string;
}

export function getTableColumns(topLevelActivities: Activity[], allActivities: Activity[]): TableColumn[] {
  const columns: TableColumn[] = [];

  topLevelActivities.forEach(activity => {
    if (activity.isGroup) {
      columns.push({
        id: activity.id,
        name: activity.name,
        type: "group",
        activity,
      });

      if (!activity.isCollapsed) {
        const children = allActivities.filter(a => a.parentId === activity.id).sort((a, b) => a.sortOrder - b.sortOrder);
        children.forEach(child => {
          columns.push({
            id: child.id,
            name: child.name,
            type: "group-child",
            activity: child,
            parentId: activity.id,
          });
        });
      }
    } else {
      columns.push({
        id: activity.id,
        name: activity.name,
        type: "standalone",
        activity,
      });
    }
  });

  return columns;
}

/**
 * Filter activities by type for the table view
 */
export function filterActivitiesByType(
  activities: Activity[],
  type: string | null
): Activity[] {
  if (!type) return activities;
  return activities.filter(a => a.activityType === type || a.isGroup);
}

/**
 * Sort students by a specific column score
 */
export function sortStudentsByScore(
  students: Student[],
  activityId: string,
  direction: "asc" | "desc",
  getScore: (activityId: string, studentId: string) => number
): Student[] {
  return [...students].sort((a, b) => {
    const scoreA = getScore(activityId, a.id);
    const scoreB = getScore(activityId, b.id);
    return direction === "asc" ? scoreA - scoreB : scoreB - scoreA;
  });
}

/**
 * Sort students by final grade
 */
export function sortStudentsByFinalGrade(
  students: Student[],
  direction: "asc" | "desc",
  getFinalGrade: (studentId: string) => number
): Student[] {
  return [...students].sort((a, b) => {
    const gradeA = getFinalGrade(a.id);
    const gradeB = getFinalGrade(b.id);
    return direction === "asc" ? gradeA - gradeB : gradeB - gradeA;
  });
}

/**
 * Filter students by final grade threshold
 */
export function filterStudentsByThreshold(
  students: Student[],
  threshold: number,
  getFinalGrade: (studentId: string) => number
): Student[] {
  return students.filter(s => getFinalGrade(s.id) <= threshold);
}

/**
 * Search students by name, code, score, or activity name
 */
export function searchStudents(
  students: Student[],
  query: string,
  activities: Activity[],
  getScore: (activityId: string, studentId: string) => number
): Student[] {
  if (!query) return students;
  const searchLower = query.toLowerCase();

  return students.filter(s => {
    const fullName = `${s.firstName} ${s.lastName}`.toLowerCase();
    const code = s.studentCode.toLowerCase();

    if (fullName.includes(searchLower) || code.includes(searchLower)) return true;

    const scoreMatch = activities.some(a => {
      const score = getScore(a.id, s.id);
      return String(score).includes(query);
    });

    const activityMatch = activities.some(a =>
      a.name.toLowerCase().includes(searchLower)
    );

    return scoreMatch || activityMatch;
  });
}

/**
 * Get default weight for an activity
 */
export function getDefaultWeight(): number {
  return 1; // 100%
}

/**
 * Normalize weights so they sum to 1.0
 */
export function normalizeWeights(weights: number[]): number[] {
  const total = weights.reduce((a, b) => a + b, 0);
  if (total === 0) return weights.map(() => 0);
  return weights.map(w => w / total);
}

/**
 * Format percentage display
 */
export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(0)}%`;
}

/**
 * Validate activity weights
 */
export function validateWeights(weights: number[]): { valid: boolean; message: string } {
  const total = weights.reduce((a, b) => a + b, 0);
  if (total === 0) {
    return { valid: false, message: "Total weight cannot be 0" };
  }
  return { valid: true, message: "" };
}
