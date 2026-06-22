import { apiRequest } from '../lib/api.js';
import type { ApiStudent } from '../types/api.js';

export async function getStudentsByClassId(classId: string) {
  const data = await apiRequest<{ students: ApiStudent[] }>(`/classes/${classId}/students`);
  return data.students;
}

export async function createStudent(classId: string, studentData: {
  studentCode: string;
  firstName: string;
  lastName: string;
}) {
  const data = await apiRequest<{ student: ApiStudent }>(`/classes/${classId}/students`, {
    method: 'POST',
    body: studentData,
  });
  return data.student;
}

export async function importStudents(classId: string, studentsText: string) {
  const data = await apiRequest<{ imported: ApiStudent[]; errors: Array<{ line: string; error: string }> }>(`/classes/${classId}/students/import`, {
    method: 'POST',
    body: { students: studentsText },
  });
  return data;
}

export async function updateStudent(id: string, studentData: Partial<ApiStudent>) {
  const data = await apiRequest<{ student: ApiStudent }>(`/students/${id}`, {
    method: 'PATCH',
    body: studentData,
  });
  return data.student;
}

export async function deleteStudent(id: string) {
  await apiRequest<void>(`/students/${id}`, {
    method: 'DELETE',
  });
}
