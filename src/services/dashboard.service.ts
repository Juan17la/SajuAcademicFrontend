import { apiRequest } from '../lib/api.js';
import type { DashboardResponse } from '../types/api.js';

export async function getDashboard(classId: string) {
  const data = await apiRequest<DashboardResponse>(`/classes/${classId}/dashboard`);
  return data;
}
