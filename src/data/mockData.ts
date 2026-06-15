export type ScoreType = 'percentage' | 'numeric';
export type ActivityType = 'exam' | 'assignment' | 'project' | 'quiz' | 'behavior';
export type CalculationMode = 'average' | 'accumulative';
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'justified';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Class {
  id: string;
  userId: string;
  name: string;
  scoreType: ScoreType;
  calculationMode: CalculationMode;
  minScore: number;
  maxScore: number;
  passingScore: number;
  studentCount: number;
  activityCount: number;
  createdAt: string;
}

export interface Student {
  id: string;
  classId: string;
  studentCode: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
}

export interface Activity {
  id: string;
  classId: string;
  parentId: string | null;
  name: string;
  description: string;
  weight: number;
  activityType: ActivityType;
  isGroup: boolean;
  calculationMode: CalculationMode | null;
  isCollapsed: boolean;
  sortOrder: number;
}

export interface Score {
  id: string;
  activityId: string;
  studentId: string;
  valueNumeric: number;
}

export interface AttendanceSession {
  id: string;
  classId: string;
  sessionDate: string;
}

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  studentId: string;
  status: AttendanceStatus;
}

export const currentUser: User = {
  id: 'u1',
  firstName: 'María',
  lastName: 'González',
  email: 'maria.gonzalez@saju.edu'
};

export const classes: Class[] = [
  { id: 'c1', userId: 'u1', name: 'Cálculo Diferencial', scoreType: 'percentage', calculationMode: 'average', minScore: 0, maxScore: 100, passingScore: 70, studentCount: 32, activityCount: 8, createdAt: '2026-01-15' },
  { id: 'c2', userId: 'u1', name: 'Álgebra Lineal', scoreType: 'numeric', calculationMode: 'average', minScore: 0, maxScore: 10, passingScore: 6, studentCount: 28, activityCount: 6, createdAt: '2026-01-16' },
  { id: 'c3', userId: 'u1', name: 'Física I', scoreType: 'percentage', calculationMode: 'accumulative', minScore: 0, maxScore: 100, passingScore: 70, studentCount: 35, activityCount: 10, createdAt: '2026-01-17' },
  { id: 'c4', userId: 'u1', name: 'Programación I', scoreType: 'percentage', calculationMode: 'average', minScore: 0, maxScore: 100, passingScore: 70, studentCount: 30, activityCount: 7, createdAt: '2026-01-18' },
  { id: 'c5', userId: 'u1', name: 'Estadística', scoreType: 'numeric', calculationMode: 'accumulative', minScore: 0, maxScore: 10, passingScore: 6, studentCount: 25, activityCount: 5, createdAt: '2026-01-19' },
  { id: 'c6', userId: 'u1', name: 'Base de Datos', scoreType: 'percentage', calculationMode: 'average', minScore: 0, maxScore: 100, passingScore: 70, studentCount: 27, activityCount: 9, createdAt: '2026-01-20' },
  { id: 'c7', userId: 'u1', name: 'Redes', scoreType: 'percentage', calculationMode: 'accumulative', minScore: 0, maxScore: 100, passingScore: 70, studentCount: 22, activityCount: 6, createdAt: '2026-01-21' },
  { id: 'c8', userId: 'u1', name: 'Inglés Técnico', scoreType: 'percentage', calculationMode: 'average', minScore: 0, maxScore: 100, passingScore: 70, studentCount: 40, activityCount: 12, createdAt: '2026-01-22' }
];

const studentNames = [
  ['Ana', 'Martínez'], ['Carlos', 'Rodríguez'], ['Sofía', 'López'], ['Diego', 'Hernández'],
  ['Valentina', 'García'], ['Mateo', 'Sánchez'], ['Isabella', 'Pérez'], ['Sebastián', 'Ramírez'],
  ['Camila', 'Torres'], ['Santiago', 'Flores'], ['Mariana', 'Rivera'], ['Andrés', 'Gómez'],
  ['Daniela', 'Díaz'], ['Nicolás', 'Reyes'], ['Luciana', 'Cruz'], ['Emiliano', 'Morales'],
  ['Gabriela', 'Ortiz'], ['Alejandro', 'Gutiérrez'], ['Paula', 'Chávez'], ['Fernando', 'Ramos'],
  ['Catalina', 'Vargas'], ['Javier', 'Castro'], ['Renata', 'Mendoza'], ['Ricardo', 'Medina'],
  ['Victoria', 'Aguilar'], ['Tomás', 'Herrera'], ['Antonella', 'Rojas'], ['Matías', 'Delgado'],
  ['Valeria', 'Suárez'], ['Emilio', 'Ponce'], ['Bianca', 'León'], ['Hugo', 'Silva'],
  ['Clara', 'Vega'], ['Iván', 'Campos'], ['Elena', 'Santos'], ['Óscar', 'Jiménez'],
  ['Natalia', 'Acosta'], ['Raúl', 'Figueroa'], ['Adriana', 'Córdoba'], ['Luis', 'Miranda']
];

export const students: Student[] = [];
let studentIdCounter = 1;

classes.forEach(cls => {
  for (let i = 0; i < cls.studentCount; i++) {
    const nameIdx = (studentIdCounter - 1) % studentNames.length;
    const [firstName, lastName] = studentNames[nameIdx];
    students.push({
      id: `s${studentIdCounter}`,
      classId: cls.id,
      studentCode: `STU${String(studentIdCounter).padStart(4, '0')}`,
      firstName,
      lastName,
      isActive: true
    });
    studentIdCounter++;
  }
});

export const activities: Activity[] = [
  { id: 'a1', classId: 'c1', parentId: null, name: 'Parcial 1', description: 'Primer examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a2', classId: 'c1', parentId: null, name: 'Parcial 2', description: 'Segundo examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a3', classId: 'c1', parentId: null, name: 'Final', description: 'Examen final', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'a4', classId: 'c1', parentId: null, name: 'Tareas', description: 'Promedio de tareas', weight: 1, activityType: 'assignment', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 4 },
  { id: 'a5', classId: 'c1', parentId: null, name: 'Quiz 1', description: 'Primer quiz', weight: 1, activityType: 'quiz', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 5 },

  { id: 'a6', classId: 'c2', parentId: null, name: 'Parcial 1', description: 'Primer examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a7', classId: 'c2', parentId: null, name: 'Parcial 2', description: 'Segundo examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a8', classId: 'c2', parentId: null, name: 'Proyecto', description: 'Proyecto final', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'a9', classId: 'c2', parentId: null, name: 'Tareas', description: 'Promedio de tareas', weight: 1, activityType: 'assignment', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 4 },

  { id: 'a10', classId: 'c3', parentId: null, name: 'Parcial 1', description: 'Primer examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a11', classId: 'c3', parentId: null, name: 'Parcial 2', description: 'Segundo examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a12', classId: 'c3', parentId: null, name: 'Final', description: 'Examen final', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'g1', classId: 'c3', parentId: null, name: 'Laboratorios', description: 'Grupo de laboratorios', weight: 1, activityType: 'project', isGroup: true, calculationMode: 'average', isCollapsed: false, sortOrder: 4 },
  { id: 'a13', classId: 'c3', parentId: 'g1', name: 'Lab 1', description: 'Práctica 1', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a14', classId: 'c3', parentId: 'g1', name: 'Lab 2', description: 'Práctica 2', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a15', classId: 'c3', parentId: 'g1', name: 'Lab 3', description: 'Práctica 3', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'a16', classId: 'c3', parentId: null, name: 'Tareas', description: 'Promedio de tareas', weight: 1, activityType: 'assignment', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 5 },

  { id: 'a17', classId: 'c4', parentId: null, name: 'Parcial 1', description: 'Primer examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a18', classId: 'c4', parentId: null, name: 'Parcial 2', description: 'Segundo examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a19', classId: 'c4', parentId: null, name: 'Proyecto Final', description: 'Proyecto de programación', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'a20', classId: 'c4', parentId: null, name: 'Quices', description: 'Promedio de quices', weight: 1, activityType: 'quiz', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 4 },
  { id: 'a21', classId: 'c4', parentId: null, name: 'Tareas', description: 'Promedio de tareas', weight: 1, activityType: 'assignment', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 5 },
  { id: 'a22', classId: 'c4', parentId: null, name: 'Comportamiento', description: 'Nota de comportamiento', weight: 1, activityType: 'behavior', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 6 },

  { id: 'a23', classId: 'c5', parentId: null, name: 'Parcial 1', description: 'Primer examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a24', classId: 'c5', parentId: null, name: 'Parcial 2', description: 'Segundo examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a25', classId: 'c5', parentId: null, name: 'Proyecto', description: 'Proyecto de estadística', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'a26', classId: 'c5', parentId: null, name: 'Tareas', description: 'Promedio de tareas', weight: 1, activityType: 'assignment', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 4 },

  { id: 'a27', classId: 'c6', parentId: null, name: 'Parcial 1', description: 'Primer examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a28', classId: 'c6', parentId: null, name: 'Parcial 2', description: 'Segundo examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a29', classId: 'c6', parentId: null, name: 'Proyecto BD', description: 'Proyecto de base de datos', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'g2', classId: 'c6', parentId: null, name: 'Laboratorios', description: 'Grupo de prácticas', weight: 1, activityType: 'project', isGroup: true, calculationMode: 'accumulative', isCollapsed: false, sortOrder: 4 },
  { id: 'a30', classId: 'c6', parentId: 'g2', name: 'Lab 1', description: 'Práctica 1', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a31', classId: 'c6', parentId: 'g2', name: 'Lab 2', description: 'Práctica 2', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a32', classId: 'c6', parentId: 'g2', name: 'Lab 3', description: 'Práctica 3', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'a33', classId: 'c6', parentId: 'g2', name: 'Quiz', description: 'Quiz de conceptos', weight: 1, activityType: 'quiz', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 4 },
  { id: 'a34', classId: 'c6', parentId: null, name: 'Comportamiento', description: 'Nota de comportamiento', weight: 1, activityType: 'behavior', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 5 },

  { id: 'a35', classId: 'c7', parentId: null, name: 'Parcial 1', description: 'Primer examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a36', classId: 'c7', parentId: null, name: 'Parcial 2', description: 'Segundo examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a37', classId: 'c7', parentId: null, name: 'Laboratorio', description: 'Prácticas de laboratorio', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'a38', classId: 'c7', parentId: null, name: 'Tareas', description: 'Promedio de tareas', weight: 1, activityType: 'assignment', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 4 },

  { id: 'a39', classId: 'c8', parentId: null, name: 'Parcial 1', description: 'Primer examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a40', classId: 'c8', parentId: null, name: 'Parcial 2', description: 'Segundo examen parcial', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a41', classId: 'c8', parentId: null, name: 'Final', description: 'Examen final', weight: 1, activityType: 'exam', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'g3', classId: 'c8', parentId: null, name: 'Participación', description: 'Grupo de participación', weight: 1, activityType: 'behavior', isGroup: true, calculationMode: 'average', isCollapsed: false, sortOrder: 4 },
  { id: 'a42', classId: 'c8', parentId: 'g3', name: 'Part. 1', description: 'Participación semana 1', weight: 1, activityType: 'behavior', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 1 },
  { id: 'a43', classId: 'c8', parentId: 'g3', name: 'Part. 2', description: 'Participación semana 2', weight: 1, activityType: 'behavior', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 2 },
  { id: 'a44', classId: 'c8', parentId: 'g3', name: 'Part. 3', description: 'Participación semana 3', weight: 1, activityType: 'behavior', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 3 },
  { id: 'a45', classId: 'c8', parentId: null, name: 'Presentación', description: 'Presentación oral', weight: 1, activityType: 'project', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 5 },
  { id: 'a46', classId: 'c8', parentId: null, name: 'Tareas', description: 'Promedio de tareas', weight: 1, activityType: 'assignment', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 6 },
  { id: 'a47', classId: 'c8', parentId: null, name: 'Quiz Vocab', description: 'Quiz de vocabulario', weight: 1, activityType: 'quiz', isGroup: false, calculationMode: null, isCollapsed: false, sortOrder: 7 }
];

const generateScores = (): Score[] => {
  const scores: Score[] = [];
  let scoreId = 1;

  classes.forEach(cls => {
    const classActivities = activities.filter(a => a.classId === cls.id);
    const classStudents = students.filter(s => s.classId === cls.id);

    classStudents.forEach(student => {
      classActivities.forEach(activity => {
        const max = cls.scoreType === 'percentage' ? 100 : 10;
        const base = cls.scoreType === 'percentage' ? 65 : 6.5;
        const valueNumeric = Math.round((base + Math.random() * (max - base)) * 100) / 100;

        scores.push({
          id: `sc${scoreId++}`,
          activityId: activity.id,
          studentId: student.id,
          valueNumeric
        });
      });
    });
  });

  return scores;
};

export const scores: Score[] = generateScores();

export const attendanceSessions: AttendanceSession[] = [
  { id: 'as1', classId: 'c1', sessionDate: '2026-03-01' },
  { id: 'as2', classId: 'c1', sessionDate: '2026-03-03' },
  { id: 'as3', classId: 'c1', sessionDate: '2026-03-05' },
  { id: 'as4', classId: 'c1', sessionDate: '2026-03-08' },
  { id: 'as5', classId: 'c1', sessionDate: '2026-03-10' },
  { id: 'as6', classId: 'c2', sessionDate: '2026-03-02' },
  { id: 'as7', classId: 'c2', sessionDate: '2026-03-04' },
  { id: 'as8', classId: 'c2', sessionDate: '2026-03-06' },
  { id: 'as9', classId: 'c3', sessionDate: '2026-03-01' },
  { id: 'as10', classId: 'c3', sessionDate: '2026-03-03' },
  { id: 'as11', classId: 'c3', sessionDate: '2026-03-05' },
  { id: 'as12', classId: 'c3', sessionDate: '2026-03-08' },
  { id: 'as13', classId: 'c4', sessionDate: '2026-03-02' },
  { id: 'as14', classId: 'c4', sessionDate: '2026-03-04' },
  { id: 'as15', classId: 'c4', sessionDate: '2026-03-06' },
  { id: 'as16', classId: 'c4', sessionDate: '2026-03-09' },
  { id: 'as17', classId: 'c5', sessionDate: '2026-03-01' },
  { id: 'as18', classId: 'c5', sessionDate: '2026-03-03' },
  { id: 'as19', classId: 'c6', sessionDate: '2026-03-02' },
  { id: 'as20', classId: 'c6', sessionDate: '2026-03-04' },
  { id: 'as21', classId: 'c6', sessionDate: '2026-03-06' },
  { id: 'as22', classId: 'c7', sessionDate: '2026-03-01' },
  { id: 'as23', classId: 'c7', sessionDate: '2026-03-03' },
  { id: 'as24', classId: 'c8', sessionDate: '2026-03-02' },
  { id: 'as25', classId: 'c8', sessionDate: '2026-03-04' },
  { id: 'as26', classId: 'c8', sessionDate: '2026-03-06' },
  { id: 'as27', classId: 'c8', sessionDate: '2026-03-09' }
];

const generateAttendanceRecords = (): AttendanceRecord[] => {
  const records: AttendanceRecord[] = [];
  let recordId = 1;

  attendanceSessions.forEach(session => {
    const sessionStudents = students.filter(s => s.classId === session.classId);

    sessionStudents.forEach(student => {
      const rand = Math.random();
      let status: AttendanceStatus;

      if (rand < 0.80) status = 'present';
      else if (rand < 0.90) status = 'late';
      else if (rand < 0.97) status = 'absent';
      else status = 'justified';

      records.push({
        id: `ar${recordId++}`,
        sessionId: session.id,
        studentId: student.id,
        status
      });
    });
  });

  return records;
};

export const attendanceRecords: AttendanceRecord[] = generateAttendanceRecords();

export const getStudentsByClass = (classId: string): Student[] =>
  students.filter(s => s.classId === classId);

export const getActivitiesByClass = (classId: string): Activity[] =>
  activities.filter(a => a.classId === classId).sort((a, b) => a.sortOrder - b.sortOrder);

export const getScoresByClass = (classId: string): Score[] => {
  const activityIds = activities.filter(a => a.classId === classId).map(a => a.id);
  return scores.filter(s => activityIds.includes(s.activityId));
};

export const getAttendanceByClass = (classId: string): AttendanceRecord[] => {
  const sessionIds = attendanceSessions.filter(s => s.classId === classId).map(s => s.id);
  return attendanceRecords.filter(r => sessionIds.includes(r.sessionId));
};

export const getGroupChildren = (groupId: string, allActivities?: Activity[]): Activity[] => {
  const acts = allActivities || activities;
  return acts.filter(a => a.parentId === groupId).sort((a, b) => a.sortOrder - b.sortOrder);
};

export const getTopLevelActivities = (classId: string, allActivities?: Activity[]): Activity[] => {
  const acts = allActivities || activities;
  return acts.filter(a => a.classId === classId && a.parentId === null).sort((a, b) => a.sortOrder - b.sortOrder);
};

export const getVisibleActivities = (classId: string, allActivities?: Activity[]): Activity[] => {
  const acts = allActivities || activities;
  const result: Activity[] = [];
  const topLevel = acts.filter(a => a.classId === classId && a.parentId === null).sort((a, b) => a.sortOrder - b.sortOrder);

  topLevel.forEach(activity => {
    result.push(activity);
    if (activity.isGroup && !activity.isCollapsed) {
      const children = acts.filter(a => a.parentId === activity.id).sort((a, b) => a.sortOrder - b.sortOrder);
      result.push(...children);
    }
  });

  return result;
};

export const calculateGroupScore = (groupId: string, studentId: string, allScores?: Score[]): number => {
  const group = activities.find(a => a.id === groupId);
  if (!group || !group.isGroup) return 0;

  const children = getGroupChildren(groupId);
  if (children.length === 0) return 0;

  const scoreArray = allScores ?? scores;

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
      if (score) {
        totalWeighted += score.valueNumeric * child.weight;
        totalWeight += child.weight;
      }
    });
    return totalWeight === 0 ? 0 : totalWeighted;
  }
};

export const getScoreValue = (activityId: string, studentId: string, allScores?: Score[]): number => {
  const activity = activities.find(a => a.id === activityId);
  if (!activity) return 0;

  const scoreArray = allScores ?? scores;

  if (activity.isGroup) {
    return calculateGroupScore(activityId, studentId, scoreArray);
  }

  const score = scoreArray.find(s => s.activityId === activityId && s.studentId === studentId);
  return score ? score.valueNumeric : 0;
};

export const calculateFinalGrade = (studentId: string, classId: string, allScores?: Score[]): number => {
  const cls = classes.find(c => c.id === classId);
  if (!cls) return 0;

  const scoreArray = allScores ?? scores;
  const topLevel = getTopLevelActivities(classId);
  if (topLevel.length === 0) return 0;

  if (cls.calculationMode === 'average') {
    // Simple arithmetic mean - ignore weights
    let total = 0;
    let count = 0;
    topLevel.forEach(activity => {
      const score = getScoreValue(activity.id, studentId, scoreArray);
      total += score;
      count++;
    });
    return count === 0 ? 0 : total / count;
  } else {
    // Accumulative - use weights
    let totalWeighted = 0;
    let totalWeight = 0;
    topLevel.forEach(activity => {
      const score = getScoreValue(activity.id, studentId, scoreArray);
      totalWeighted += score * activity.weight;
      totalWeight += activity.weight;
    });
    return totalWeight === 0 ? 0 : totalWeighted;
  }
};

export const getStudentAverage = (studentId: string, classId: string): number => {
  return calculateFinalGrade(studentId, classId);
};

export const getTopStudents = (limit: number = 10): Array<{ student: Student; className: string; average: number }> => {
  const allStudentAverages: Array<{ student: Student; className: string; average: number }> = [];

  classes.forEach(cls => {
    const classStudents = students.filter(s => s.classId === cls.id);
    classStudents.forEach(student => {
      const average = calculateFinalGrade(student.id, cls.id);
      allStudentAverages.push({ student, className: cls.name, average });
    });
  });

  return allStudentAverages
    .sort((a, b) => b.average - a.average)
    .slice(0, limit);
};

export const getClassStats = (classId: string) => {
  const cls = classes.find(c => c.id === classId);
  if (!cls) return null;

  const classStudents = students.filter(s => s.classId === classId);
  const classActivities = activities.filter(a => a.classId === classId);
  const classSessions = attendanceSessions.filter(s => s.classId === classId);
  const classAttendance = attendanceRecords.filter(r => classSessions.some(s => s.id === r.sessionId));

  const averages = classStudents.map(s => calculateFinalGrade(s.id, classId));
  const overallAverage = averages.length > 0 ? averages.reduce((a, b) => a + b, 0) / averages.length : 0;

  const presentCount = classAttendance.filter(r => r.status === 'present').length;
  const attendanceRate = classAttendance.length > 0 ? (presentCount / classAttendance.length) * 100 : 0;

  const gradeDistribution = {
    excellent: averages.filter(a => a >= 90).length,
    good: averages.filter(a => a >= 80 && a < 90).length,
    average: averages.filter(a => a >= 70 && a < 80).length,
    below: averages.filter(a => a >= 60 && a < 70).length,
    failing: averages.filter(a => a < 60).length
  };

  const activityTypeBreakdown = {
    exam: classActivities.filter(a => a.activityType === 'exam').length,
    assignment: classActivities.filter(a => a.activityType === 'assignment').length,
    project: classActivities.filter(a => a.activityType === 'project').length,
    quiz: classActivities.filter(a => a.activityType === 'quiz').length,
    behavior: classActivities.filter(a => a.activityType === 'behavior').length
  };

  return {
    studentCount: classStudents.length,
    activityCount: classActivities.length,
    attendanceSessions: classSessions.length,
    overallAverage,
    attendanceRate,
    gradeDistribution,
    activityTypeBreakdown
  };
};

export const activityTypeLabels: Record<ActivityType, string> = {
  exam: 'Exam',
  assignment: 'Assignment',
  project: 'Project',
  quiz: 'Quiz',
  behavior: 'Behavior'
};

export const activityTypeColors: Record<ActivityType, string> = {
  exam: 'bg-red-100 text-red-800 border-red-300',
  assignment: 'bg-blue-100 text-blue-800 border-blue-300',
  project: 'bg-purple-100 text-purple-800 border-purple-300',
  quiz: 'bg-amber-100 text-amber-800 border-amber-300',
  behavior: 'bg-yellow-100/75 text-yellow-800 border-yellow-300'
};

export const getScoreColor = (score: number, scoreType: ScoreType): string => {
  const max = scoreType === 'percentage' ? 100 : 10;
  const ratio = score / max;

  if (ratio >= 0.9) return 'bg-emerald-100/70 text-emerald-800';
  if (ratio >= 0.8) return 'bg-emerald-50/70 text-emerald-700';
  if (ratio >= 0.7) return 'bg-yellow-100/70 text-yellow-800';
  if (ratio >= 0.6) return 'bg-orange-100/70 text-orange-800';
  return 'bg-red-100/70 text-red-800';
};

export const formatScore = (score: number, scoreType: ScoreType): string => {
  if (scoreType === 'percentage') {
    return `${score.toFixed(1)}%`;
  }
  return score.toFixed(1);
};

export const formatFinalGrade = (grade: number, scoreType: ScoreType): string => {
  if (scoreType === 'percentage') {
    return `${grade.toFixed(1)}%`;
  }
  return grade.toFixed(1);
};
