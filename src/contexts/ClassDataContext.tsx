import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { type Activity, type Score, type Student, type Class } from "../data/mockData";

interface ClassDataContextType {
  classData: Class | null;
  students: Student[];
  activities: Activity[];
  scores: Score[];
  setClassData: (data: Class) => void;
  setStudents: (students: Student[]) => void;
  setActivities: (activities: Activity[]) => void;
  setScores: (scores: Score[]) => void;
  addActivity: (activity: Activity) => void;
  updateActivity: (activity: Activity) => void;
  toggleGroupCollapse: (groupId: string) => void;
  updateScore: (score: Score) => void;
  addStudent: (student: Student) => void;
  loadClassData: (cls: Class, allStudents: Student[], allActivities: Activity[], allScores: Score[]) => void;
}

const ClassDataContext = createContext<ClassDataContextType | null>(null);

export function useClassData() {
  const context = useContext(ClassDataContext);
  if (!context) {
    throw new Error("useClassData must be used within a ClassDataProvider");
  }
  return context;
}

export function ClassDataProvider({ children }: { children: React.ReactNode }) {
  const [classData, setClassData] = useState<Class | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [scores, setScores] = useState<Score[]>([]);
  const addActivity = useCallback((activity: Activity) => {
    setActivities(prev => [...prev, activity].sort((a, b) => a.sortOrder - b.sortOrder));
  }, []);

  const updateActivity = useCallback((updatedActivity: Activity) => {
    setActivities(prev => prev.map(a => a.id === updatedActivity.id ? updatedActivity : a));
  }, []);

  const toggleGroupCollapse = useCallback((groupId: string) => {
    setActivities(prev => prev.map(a => {
      if (a.id === groupId) {
        return { ...a, isCollapsed: !a.isCollapsed };
      }
      return a;
    }));
  }, []);

  const updateScore = useCallback((updatedScore: Score) => {
    setScores(prev => {
      const existing = prev.findIndex(s => s.activityId === updatedScore.activityId && s.studentId === updatedScore.studentId);
      let newScores: Score[];
      if (existing >= 0) {
        newScores = [...prev];
        newScores[existing] = updatedScore;
      } else {
        newScores = [...prev, updatedScore];
      }
      return newScores;
    });
  }, []);

  const addStudent = useCallback((student: Student) => {
    setStudents(prev => [...prev, student]);
  }, []);

  const loadClassData = useCallback((cls: Class, allStudents: Student[], allActivities: Activity[], allScores: Score[]) => {
    setClassData(cls);
    setStudents(allStudents.filter(s => s.classId === cls.id));
    setActivities(allActivities.filter(a => a.classId === cls.id));
    setScores(allScores.filter(s => s.activityId && allActivities.find(a => a.id === s.activityId && a.classId === cls.id)));
  }, []);

  // Auto-save scores to localStorage whenever they change
  useEffect(() => {
    if (classData && scores.length > 0) {
      const key = `saju-scores-${classData.id}`;
      localStorage.setItem(key, JSON.stringify(scores));
    }
  }, [scores, classData]);

  // Auto-save activities to localStorage
  useEffect(() => {
    if (classData && activities.length > 0) {
      const key = `saju-activities-${classData.id}`;
      localStorage.setItem(key, JSON.stringify(activities));
    }
  }, [activities, classData]);

  // Auto-save students to localStorage
  useEffect(() => {
    if (classData && students.length > 0) {
      const key = `saju-students-${classData.id}`;
      localStorage.setItem(key, JSON.stringify(students));
    }
  }, [students, classData]);

  return (
    <ClassDataContext.Provider
      value={{
        classData,
        students,
        activities,
        scores,
        setClassData,
        setStudents,
        setActivities,
        setScores,
        addActivity,
        updateActivity,
        toggleGroupCollapse,
        updateScore,
        addStudent,
        loadClassData,
      }}
    >
      {children}
    </ClassDataContext.Provider>
  );
}
