import { createContext, useContext, useState, useCallback } from "react";
import type { ApiClass, ApiStudent, ApiActivity, ApiScore } from "../types/api";

interface ClassDataContextType {
  classData: ApiClass | null;
  students: ApiStudent[];
  activities: ApiActivity[];
  scores: ApiScore[];
  loading: boolean;
  error: string | null;
  setClassData: (data: ApiClass) => void;
  setStudents: (students: ApiStudent[]) => void;
  setActivities: (activities: ApiActivity[]) => void;
  setScores: (scores: ApiScore[]) => void;
  addActivity: (activity: ApiActivity) => void;
  updateActivity: (activity: ApiActivity) => void;
  toggleGroupCollapse: (groupId: string) => void;
  updateScore: (score: ApiScore) => void;
  addStudent: (student: ApiStudent) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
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
  const [classData, setClassData] = useState<ApiClass | null>(null);
  const [students, setStudents] = useState<ApiStudent[]>([]);
  const [activities, setActivities] = useState<ApiActivity[]>([]);
  const [scores, setScores] = useState<ApiScore[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addActivity = useCallback((activity: ApiActivity) => {
    setActivities(prev => [...prev, activity].sort((a, b) => a.sortOrder - b.sortOrder));
  }, []);

  const updateActivity = useCallback((updatedActivity: ApiActivity) => {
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

  const updateScore = useCallback((updatedScore: ApiScore) => {
    setScores(prev => {
      const existing = prev.findIndex(s => s.activityId === updatedScore.activityId && s.studentId === updatedScore.studentId);
      let newScores: ApiScore[];
      if (existing >= 0) {
        newScores = [...prev];
        newScores[existing] = updatedScore;
      } else {
        newScores = [...prev, updatedScore];
      }
      return newScores;
    });
  }, []);

  const addStudent = useCallback((student: ApiStudent) => {
    setStudents(prev => [...prev, student]);
  }, []);

  return (
    <ClassDataContext.Provider
      value={{
        classData,
        students,
        activities,
        scores,
        loading,
        error,
        setClassData,
        setStudents,
        setActivities,
        setScores,
        addActivity,
        updateActivity,
        toggleGroupCollapse,
        updateScore,
        addStudent,
        setLoading,
        setError,
      }}
    >
      {children}
    </ClassDataContext.Provider>
  );
}
