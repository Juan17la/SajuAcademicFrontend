import { apiRequest } from '../lib/api.js';
import type { ApiClass } from '../types/api.js';

export async function getClasses() {
  const data = await apiRequest<{ classes: ApiClass[] }>('/classes');
  return data.classes;
}

export async function getClassById(id: string) {
  const data = await apiRequest<{ class: ApiClass }>(`/classes/${id}`);
  return data.class;
}

export async function createClass(data: {
  name: string;
  scoreType: string;
  calculationMode: string;
  minScore?: number;
  maxScore?: number;
  passingScore?: number;
}) {
  const response = await apiRequest<{ class: ApiClass }>('/classes', {
    method: 'POST',
    body: data,
  });
  return response.class;
}

export async function updateClass(id: string, data: Partial<ApiClass>) {
  const response = await apiRequest<{ class: ApiClass }>(`/classes/${id}`, {
    method: 'PATCH',
    body: data,
  });
  return response.class;
}

export async function deleteClass(id: string) {
  await apiRequest<void>(`/classes/${id}`, {
    method: 'DELETE',
  });
}
