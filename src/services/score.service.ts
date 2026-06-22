import { apiRequest } from '../lib/api.js';
import type { ApiScore } from '../types/api.js';

export async function getScoresByClassId(classId: string) {
  const data = await apiRequest<{ scores: ApiScore[] }>(`/classes/${classId}/scores`);
  return data.scores;
}

export async function getScoresByActivityId(activityId: string) {
  const data = await apiRequest<{ scores: ApiScore[] }>(`/activities/${activityId}/scores`);
  return data.scores;
}

export async function getScoresByStudentId(studentId: string) {
  const data = await apiRequest<{ scores: ApiScore[] }>(`/students/${studentId}/scores`);
  return data.scores;
}

export async function bulkUpdateScores(activityId: string, scores: Array<{ studentId: string; value: number }>) {
  const data = await apiRequest<{ results: ApiScore[] }>(`/activities/${activityId}/scores`, {
    method: 'PUT',
    body: { scores },
  });
  return data.results;
}
