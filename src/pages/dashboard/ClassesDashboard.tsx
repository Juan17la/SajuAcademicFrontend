import { useState, useEffect } from "react";
import { ClassCard } from "../../components/ui/ClassCard";
import { ClassModal } from "../../components/ui/ClassModal";
import { getClasses, deleteClass } from "../../services/class.service";
import { getDashboard } from "../../services/dashboard.service";
import type { ApiClass } from "../../types/api";
import { Plus, TrendingUp, Medal, Loader2 } from "lucide-react";
import { ApiError } from "../../lib/api";

export function ClassesDashboard() {
  const [classList, setClassList] = useState<ApiClass[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [topStudents, setTopStudents] = useState<any[]>([]);

  useEffect(() => {
    loadClasses();
  }, []);

  async function loadClasses() {
    try {
      setLoading(true);
      const classes = await getClasses();
      setClassList(classes);
      
      // Load top students from all classes
      const allTopStudents: any[] = [];
      for (const cls of classes.slice(0, 3)) {
        try {
          const dashboard = await getDashboard(cls.id);
          if (dashboard.topStudents) {
            allTopStudents.push(
              ...dashboard.topStudents.slice(0, 3).map((s: any) => ({
                student: s.student,
                className: cls.name,
                average: s.average,
              }))
            );
          }
        } catch {
          // Ignore errors for individual class dashboards
        }
      }
      setTopStudents(allTopStudents.sort((a, b) => b.average - a.average).slice(0, 5));
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Failed to load classes");
      }
    } finally {
      setLoading(false);
    }
  }

  const handleCreateClass = async (cls: ApiClass) => {
    setClassList(prev => [...prev, cls]);
    setIsModalOpen(false);
  };

  const handleDeleteClass = async (classId: string) => {
    if (!window.confirm("Delete this class? All associated data will be removed. This action cannot be undone.")) return;
    try {
      await deleteClass(classId);
      setClassList(prev => prev.filter(c => c.id !== classId));
    } catch (err) {
      console.error("Failed to delete class", err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-emerald-700 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-700 font-bold">{error}</p>
          <button
            onClick={loadClasses}
            className="mt-2 text-emerald-700 font-bold underline"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-stone-900 uppercase tracking-wide">
            Your Classes
          </h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-700 border-2 border-stone-900 text-sm font-semibold text-white shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-800 active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            <Plus size={16} />
            New Class
          </button>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] auto-rows-[220px] gap-4">
          {classList.map((cls) => (
            <ClassCard
              key={cls.id}
              id={cls.id}
              name={cls.name}
              scoreType={cls.scoreType}
              studentCount={0}
              activityCount={0}
              onDelete={handleDeleteClass}
            />
          ))}
        </div>
      </div>

      <aside className="w-full lg:w-80 shrink-0">
        <div className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917]">
          <div className="flex items-center gap-2 px-4 py-3 bg-emerald-700 border-b-2 border-stone-900">
            <TrendingUp size={18} className="text-white" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wide">
              Top Students
            </h3>
          </div>
          <div className="p-3 flex flex-col gap-2">
            {topStudents.map((item, idx) => (
              <div
                key={`${item.student.id}-${idx}`}
                className="flex items-center gap-3 p-2 border-b border-stone-200 last:border-b-0"
              >
                <div className={`w-7 h-7 flex items-center justify-center border-2 border-stone-900 font-bold text-xs ${
                  idx === 0 ? "bg-yellow-400" : idx === 1 ? "bg-stone-300" : idx === 2 ? "bg-amber-600 text-white" : "bg-white"
                }`}>
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-stone-900 truncate">
                    {item.student.firstName}{item.student.lastName ? ` ${item.student.lastName}` : ''}
                  </p>
                  <p className="text-[10px] text-stone-600 truncate">{item.className}</p>
                </div>
                <span className="text-sm font-bold text-emerald-700">
                  {item.average.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
          <div className="px-4 py-2 border-t-2 border-stone-900 bg-stone-50">
            <a
              href="/dashboard/ranking"
              className="text-xs font-bold text-emerald-700 uppercase hover:text-emerald-800 flex items-center gap-1"
            >
              <Medal size={12} />
              View full ranking
            </a>
          </div>
        </div>
      </aside>

      <ClassModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateClass}
      />
    </div>
  );
}
