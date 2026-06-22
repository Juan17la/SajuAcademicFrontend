export type ScoreType = 'percentage' | 'numeric';
export type ActivityType = 'exam' | 'assignment' | 'project' | 'quiz' | 'behavior';
export type CalculationMode = 'average' | 'accumulative';
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'justified';

export interface ApiUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface ApiClass {
  id: string;
  userId: string;
  name: string;
  scoreType: ScoreType;
  calculationMode: CalculationMode;
  minScore: number | null;
  maxScore: number | null;
  passingScore: number | null;
  isDeleted: boolean;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ApiStudent {
  id: string;
  classId: string;
  studentCode: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  addedAt: string;
}

export interface ApiActivity {
  id: string;
  classId: string;
  parentId: string | null;
  name: string;
  description: string | null;
  weight: number | null;
  activityType: ActivityType;
  isGroup: boolean;
  calculationMode: CalculationMode | null;
  isDeleted: boolean;
  deletedAt: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  isCollapsed?: boolean; // UI-only, not stored in DB
}

export interface ApiScore {
  id: string;
  activityId: string;
  studentId: string;
  valueNumeric: number;
  scoredBy: string;
  scoredAt: string;
  updatedAt: string;
}

export interface ApiAttendanceSession {
  id: string;
  classId: string;
  sessionDate: string;
  createdBy: string;
  createdAt: string;
}

export interface ApiAttendanceRecord {
  id: string;
  sessionId: string;
  studentId: string;
  status: AttendanceStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ApiExtraPoints {
  id: string;
  studentId: string;
  classId: string;
  points: number;
  reason: string | null;
  awardedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: ApiUser;
}

export interface DashboardResponse {
  class: ApiClass;
  summary: {
    totalStudents: number;
    totalActivities: number;
    totalAttendanceSessions: number;
    classAverage: number;
  };
  attendanceBreakdown: {
    present: number;
    absent: number;
    late: number;
    justified: number;
  };
  topStudents: Array<{
    student: ApiStudent;
    average: number;
    attendancePercentage: number;
    extraPointsTotal: number;
    totalSessions: number;
    presentCount: number;
    absentCount: number;
    lateCount: number;
    rank: number;
  }>;
  atRiskStudents: Array<{
    student: ApiStudent;
    average: number;
    attendancePercentage: number;
    extraPointsTotal: number;
    totalSessions: number;
    presentCount: number;
    absentCount: number;
    lateCount: number;
  }>;
}

