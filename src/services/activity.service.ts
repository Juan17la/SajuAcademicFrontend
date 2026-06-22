import { apiRequest } from '../lib/api.js';
import type { ApiActivity } from '../types/api.js';

export async function getActivitiesByClassId(classId: string) {
  const data = await apiRequest<{ activities: ApiActivity[] }>(`/classes/${classId}/activities`);
  return data.activities;
}

export async function createActivity(classId: string, activityData: {
  name: string;
  description?: string;
  weight?: number;
  activityType: string;
  parentId?: string;
  isGroup?: boolean;
  calculationMode?: string;
  sortOrder?: number;
}) {
  const data = await apiRequest<{ activity: ApiActivity }>(`/classes/${classId}/activities`, {
    method: 'POST',
    body: activityData,
  });
  return data.activity;
}

export async function updateActivity(id: string, activityData: Partial<ApiActivity>) {
  const data = await apiRequest<{ activity: ApiActivity }>(`/activities/${id}`, {
    method: 'PATCH',
    body: activityData,
  });
  return data.activity;
}

export async function deleteActivity(id: string) {
  await apiRequest<void>(`/activities/${id}`, {
    method: 'DELETE',
  });
}
