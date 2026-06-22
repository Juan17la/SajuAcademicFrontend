// Local type aliases for backward compatibility during the transition
import type {
  ApiUser as User,
  ApiClass as Class,
  ApiStudent as Student,
  ApiActivity as Activity,
  ApiScore as Score,
  ApiAttendanceSession as AttendanceSession,
  ApiAttendanceRecord as AttendanceRecord,
} from '../types/api';

// Re-export all types from the single source of truth
export type { ScoreType, ActivityType, CalculationMode, AttendanceStatus } from '../types/api';
export type { User, Class, Student, Activity, Score, AttendanceSession, AttendanceRecord };

// Re-export pure utilities from lib/calculations.ts
export {
  getScoreValue,
  calculateFinalGrade,
  getGroupChildren,
  getTopLevelActivities,
  getVisibleActivities,
  calculateGroupScore,
  getScoreColor,
  formatScore,
  formatFinalGrade,
  activityTypeLabels,
  activityTypeColors,
} from '../lib/calculations';

// Legacy mock data — DO NOT USE. All data must come from the backend API.
// These are kept only to prevent import errors during the transition.
// Each component must be updated to use real API calls instead.
export const currentUser = { id: 'u1', firstName: 'María', lastName: 'González', email: 'maria.gonzalez@saju.edu' };
export const classes: Class[] = [];
export const students: Student[] = [];
export const activities: Activity[] = [];
export const scores: Score[] = [];
export const attendanceSessions: AttendanceSession[] = [];
export const attendanceRecords: AttendanceRecord[] = [];

// Legacy stateful helpers — DO NOT USE. Use the pure versions from lib/calculations.ts instead.
export function getStudentsByClass(_classId: string): Student[] { return []; }
export function getActivitiesByClass(_classId: string): Activity[] { return []; }
export function getScoresByClass(_classId: string): Score[] { return []; }
export function getAttendanceByClass(_classId: string): AttendanceRecord[] { return []; }
export function getStudentAverage(_studentId: string, _classId: string): number { return 0; }
export function getTopStudents(_limit: number = 10): Array<{ student: Student; className: string; average: number }> { return []; }
export function getClassStats(_classId: string) { return null; }
