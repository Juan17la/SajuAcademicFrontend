import { apiRequest } from '../lib/api.js';
import type { ApiAttendanceSession, ApiAttendanceRecord } from '../types/api.js';

export async function getAttendanceSessions(classId: string) {
  const data = await apiRequest<{ sessions: ApiAttendanceSession[] }>(`/classes/${classId}/attendance-sessions`);
  return data.sessions;
}

export async function createAttendanceSession(classId: string, sessionDate: string) {
  const data = await apiRequest<{ session: ApiAttendanceSession }>(`/classes/${classId}/attendance-sessions`, {
    method: 'POST',
    body: { sessionDate },
  });
  return data.session;
}

export async function getAttendanceSessionById(sessionId: string) {
  const data = await apiRequest<{ session: ApiAttendanceSession & { records: ApiAttendanceRecord[] } }>(`/attendance-sessions/${sessionId}`);
  return data.session;
}

export async function bulkUpdateAttendanceRecords(sessionId: string, records: Array<{ studentId: string; status: string }>) {
  const data = await apiRequest<{ results: ApiAttendanceRecord[] }>(`/attendance-sessions/${sessionId}/records`, {
    method: 'PUT',
    body: { records },
  });
  return data.results;
}

export async function getAttendanceRecords(classId: string, date?: string, studentId?: string) {
  const params = new URLSearchParams();
  if (date) params.append('date', date);
  if (studentId) params.append('student_id', studentId);
  const query = params.toString() ? `?${params.toString()}` : '';
  const data = await apiRequest<{ records: ApiAttendanceRecord[] }>(`/classes/${classId}/attendance-records${query}`);
  return data.records;
}

export async function updateAttendanceRecord(id: string, status: string) {
  const data = await apiRequest<{ record: ApiAttendanceRecord }>(`/attendance-records/${id}`, {
    method: 'PATCH',
    body: { status },
  });
  return data.record;
}
