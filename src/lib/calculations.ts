import type { ApiActivity, ApiScore } from "../types/api";

export function getGroupChildren(groupId: string, allActivities?: ApiActivity[]): ApiActivity[] {
  const acts = allActivities || [];
  return acts.filter(a => a.parentId === groupId).sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getTopLevelActivities(classId: string, allActivities?: ApiActivity[]): ApiActivity[] {
  const acts = allActivities || [];
  return acts.filter(a => a.classId === classId && a.parentId === null).sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getVisibleActivities(classId: string, allActivities?: ApiActivity[]): ApiActivity[] {
  const acts = allActivities || [];
  const result: ApiActivity[] = [];
  const topLevel = acts.filter(a => a.classId === classId && a.parentId === null).sort((a, b) => a.sortOrder - b.sortOrder);

  topLevel.forEach(activity => {
    result.push(activity);
    if (activity.isGroup && !activity.isCollapsed) {
      const children = acts.filter(a => a.parentId === activity.id).sort((a, b) => a.sortOrder - b.sortOrder);
      result.push(...children);
    }
  });

  return result;
}

export const calculateGroupScore = (groupId: string, studentId: string, allScores?: ApiScore[], allActivities?: ApiActivity[]): number => {
  const group = allActivities?.find(a => a.id === groupId);
  if (!group || !group.isGroup) return 0;

  const children = getGroupChildren(groupId, allActivities);
  if (children.length === 0) return 0;

  const scoreArray = allScores || [];

  if (group.calculationMode === 'average') {
    // Simple arithmetic mean - ignore weights
    let total = 0;
    let count = 0;
    children.forEach(child => {
      const score = scoreArray.find(s => s.activityId === child.id && s.studentId === studentId);
      if (score) {
        total += score.valueNumeric;
        count++;
      }
    });
    return count === 0 ? 0 : total / count;
  } else {
    // Accumulative - use weights
    let totalWeighted = 0;
    let totalWeight = 0;
    children.forEach(child => {
      const score = scoreArray.find(s => s.activityId === child.id && s.studentId === studentId);
      if (score && child.weight) {
        totalWeighted += score.valueNumeric * child.weight;
        totalWeight += child.weight;
      }
    });
    return totalWeight === 0 ? 0 : totalWeighted;
  }
};

export const getScoreValue = (activityId: string, studentId: string, allScores?: ApiScore[], allActivities?: ApiActivity[]): number => {
  const activity = allActivities?.find(a => a.id === activityId);
  if (!activity) return 0;

  const scoreArray = allScores || [];

  if (activity.isGroup) {
    return calculateGroupScore(activityId, studentId, scoreArray, allActivities);
  }

  const score = scoreArray.find(s => s.activityId === activityId && s.studentId === studentId);
  return score ? score.valueNumeric : 0;
};

export const calculateFinalGrade = (studentId: string, classId: string, allScores?: ApiScore[], allActivities?: ApiActivity[], calculationMode?: string): number => {
  const scoreArray = allScores || [];
  const topLevel = getTopLevelActivities(classId, allActivities);
  if (topLevel.length === 0) return 0;

  if (calculationMode === 'average') {
    // Simple arithmetic mean - ignore weights
    let total = 0;
    let count = 0;
    topLevel.forEach(activity => {
      const score = getScoreValue(activity.id, studentId, scoreArray, allActivities);
      total += score;
      count++;
    });
    return count === 0 ? 0 : total / count;
  } else {
    // Accumulative - use weights
    let totalWeighted = 0;
    let totalWeight = 0;
    topLevel.forEach(activity => {
      const score = getScoreValue(activity.id, studentId, scoreArray, allActivities);
      if (activity.weight) {
        totalWeighted += score * activity.weight;
        totalWeight += activity.weight;
      }
    });
    return totalWeight === 0 ? 0 : totalWeighted;
  }
};

export const getScoreColor = (score: number, scoreType: 'percentage' | 'numeric'): string => {
  const max = scoreType === 'percentage' ? 100 : 10;
  const ratio = score / max;

  if (ratio >= 0.9) return 'bg-emerald-100/70 text-emerald-800';
  if (ratio >= 0.8) return 'bg-emerald-50/70 text-emerald-700';
  if (ratio >= 0.7) return 'bg-yellow-100/70 text-yellow-800';
  if (ratio >= 0.6) return 'bg-orange-100/70 text-orange-800';
  return 'bg-red-100/70 text-red-800';
};

export const formatScore = (score: number, scoreType: 'percentage' | 'numeric'): string => {
  if (scoreType === 'percentage') {
    return `${score.toFixed(1)}%`;
  }
  return score.toFixed(1);
};

export const formatFinalGrade = (grade: number, scoreType: 'percentage' | 'numeric'): string => {
  if (scoreType === 'percentage') {
    return `${grade.toFixed(1)}%`;
  }
  return grade.toFixed(1);
};

export const activityTypeLabels: Record<string, string> = {
  exam: 'Exam',
  assignment: 'Assignment',
  project: 'Project',
  quiz: 'Quiz',
  behavior: 'Behavior'
};

export function formatStudentName(firstName: string, lastName: string): string {
  if (!lastName) return firstName;
  return `${firstName} ${lastName}`;
}

export function formatStudentNameLastFirst(firstName: string, lastName: string): string {
  if (!lastName) return firstName;
  return `${lastName}, ${firstName}`;
}

export function formatStudentInitials(firstName: string, lastName: string): string {
  return `${firstName ? firstName[0] : ''}${lastName ? lastName[0] : ''}` || '?';
}

export const activityTypeColors: Record<string, string> = {
  exam: 'bg-red-100 text-red-800 border-red-300',
  assignment: 'bg-blue-100 text-blue-800 border-blue-300',
  project: 'bg-purple-100 text-purple-800 border-purple-300',
  quiz: 'bg-amber-100 text-amber-800 border-amber-300',
  behavior: 'bg-yellow-100/75 text-yellow-800 border-yellow-300'
};
