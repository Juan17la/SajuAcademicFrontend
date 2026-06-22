import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Users,
  ClipboardList,
  TrendingUp,
  CalendarCheck,
  TableProperties,
  UserCheck,
  Download,
  ArrowLeft,
  Award,
  Loader2,
} from "lucide-react";
import { ExportModal } from "../../components/ui/ExportModal";
import { StudentModal } from "../../components/ui/StudentModal";
import { useClassData } from "../../contexts/ClassDataContext";
import { getClassById } from "../../services/class.service";
import { getStudentsByClassId } from "../../services/student.service";
import { getDashboard } from "../../services/dashboard.service";
import { importStudents } from "../../services/student.service";
import type { ApiClass, ApiStudent } from "../../types/api";
import { ApiError } from "../../lib/api";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export function ClassDetailDashboard() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showExport, setShowExport] = useState(false);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const { setClassData, setStudents, addStudent } = useClassData();

  const [cls, setCls] = useState<ApiClass | null>(null);
  const [classStudents, setClassStudents] = useState<ApiStudent[]>([]);
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadClassData(id);
    }
  }, [id]);

  async function loadClassData(classId: string) {
    try {
      setLoading(true);
      setError(null);

      const [classData, students, dashboardData] = await Promise.all([
        getClassById(classId),
        getStudentsByClassId(classId),
        getDashboard(classId),
      ]);

      setCls(classData);
      setClassStudents(students);
      setDashboard(dashboardData);
      setClassData(classData);
      setStudents(students);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Failed to load class data");
      }
    } finally {
      setLoading(false);
    }
  }

  const handleAddStudents = async (names: string) => {
    if (!id) return;
    try {
      const result = await importStudents(id, names);
      result.imported.forEach((student: ApiStudent) => addStudent(student));
      navigate(`/dashboard/classes/${id}/students`);
    } catch (err) {
      console.error("Failed to add students", err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-emerald-700 animate-spin" />
      </div>
    );
  }

  if (error || !cls) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <p className="text-lg font-bold text-stone-900">{error || "Class not found"}</p>
        <button
          onClick={() => navigate("/dashboard/classes")}
          className="mt-4 text-emerald-700 font-bold underline"
        >
          Back to classes
        </button>
      </div>
    );
  }

  const formatAvg = (val: number) => {
    if (cls.scoreType === "percentage") return `${val.toFixed(1)}%`;
    return val.toFixed(1);
  };

  const stats = dashboard?.summary || {
    totalStudents: classStudents.length,
    totalActivities: 0,
    totalAttendanceSessions: 0,
    classAverage: 0,
  };

  const ranked = dashboard?.topStudents || [];

  const gradeChartData = {
    labels: ["Excellent (90+)", "Good (80-89)", "Average (70-79)", "Below (60-69)", "Failing (<60)"],
    datasets: [
      {
        data: [
          ranked.filter((s: any) => s.average >= 90).length,
          ranked.filter((s: any) => s.average >= 80 && s.average < 90).length,
          ranked.filter((s: any) => s.average >= 70 && s.average < 80).length,
          ranked.filter((s: any) => s.average >= 60 && s.average < 70).length,
          ranked.filter((s: any) => s.average < 60).length,
        ],
        backgroundColor: ["#047857", "#059669", "#fbbf24", "#f97316", "#dc2626"],
        borderColor: "#1c1917",
        borderWidth: 2,
      },
    ],
  };

  const activityChartData = {
    labels: ["Exams", "Assignments", "Projects", "Quizzes", "Behavior"],
    datasets: [
      {
        data: [0, 0, 0, 0, 0], // Placeholder - will need to fetch activities
        backgroundColor: ["#047857", "#065f46", "#0d9488", "#14b8a6", "#eab308"],
        borderColor: "#1c1917",
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: { font: { size: 11, weight: "bold" as const }, color: "#1c1917" },
      },
    },
  };

  const statCards = [
    { icon: Users, label: "Students", value: stats.totalStudents, color: "bg-emerald-700" },
    { icon: ClipboardList, label: "Activities", value: stats.totalActivities, color: "bg-emerald-800" },
    { icon: TrendingUp, label: "Average", value: formatAvg(stats.classAverage), color: "bg-amber-600" },
    { icon: CalendarCheck, label: "Attendance Sessions", value: stats.totalAttendanceSessions, color: "bg-teal-700" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/dashboard/classes")}
          className="p-2 border-2 border-stone-900 bg-white shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
        >
          <ArrowLeft size={20} className="text-stone-900" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-stone-900 uppercase tracking-wide">{cls.name}</h2>
          <p className="text-sm text-stone-600">Score type: {cls.scoreType}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] p-4 flex flex-col"
          >
            <div className={`w-10 h-10 ${card.color} border-2 border-stone-900 flex items-center justify-center mb-2`}>
              <card.icon size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-stone-900">{card.value}</span>
            <span className="text-xs font-semibold text-stone-600 uppercase">{card.label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => navigate(`/dashboard/classes/${cls.id}/scores`)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-700 border-2 border-stone-900 text-sm font-semibold text-white shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-800 active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          <TableProperties size={16} />
          Scores
        </button>
        <button
          onClick={() => navigate(`/dashboard/classes/${cls.id}/attendance`)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-700 border-2 border-stone-900 text-sm font-semibold text-white shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-800 active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          <UserCheck size={16} />
          Attendance
        </button>
        <button
          onClick={() => navigate(`/dashboard/classes/${cls.id}/students`)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-700 border-2 border-stone-900 text-sm font-semibold text-white shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-800 active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          <Users size={16} />
          Students
        </button>
        <button
          onClick={() => setShowStudentModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-700 border-2 border-stone-900 text-sm font-semibold text-white shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-800 active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          <Users size={16} />
          Add Students
        </button>
        <button
          onClick={() => setShowExport(true)}
          className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-stone-900 text-sm font-semibold text-stone-900 shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-stone-50 active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          <Download size={16} />
          Export
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] p-4">
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wide mb-4 flex items-center gap-2">
            <Award size={16} className="text-emerald-700" />
            Grade Distribution
          </h3>
          <div className="h-64">
            <Doughnut data={gradeChartData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] p-4">
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wide mb-4">
            Activity Breakdown
          </h3>
          <div className="h-64">
            <Bar data={activityChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917]">
        <div className="flex items-center gap-2 px-4 py-3 bg-emerald-700 border-b-2 border-stone-900">
          <TrendingUp size={18} className="text-white" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Student Ranking
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-stone-900 bg-stone-50">
                <th className="px-4 py-2 text-left font-bold text-stone-900 uppercase text-xs">#</th>
                <th className="px-4 py-2 text-left font-bold text-stone-900 uppercase text-xs">Student</th>
                <th className="px-4 py-2 text-left font-bold text-stone-900 uppercase text-xs">Code</th>
                <th className="px-4 py-2 text-right font-bold text-stone-900 uppercase text-xs">Average</th>
              </tr>
            </thead>
            <tbody>
              {ranked.slice(0, 10).map((item: any, idx: number) => (
                <tr key={item.student.id} className="border-b border-stone-200 hover:bg-emerald-700/5 transition-colors">
                  <td className="px-4 py-2">
                    <span className={`inline-flex items-center justify-center w-6 h-6 border-2 border-stone-900 text-xs font-bold ${
                      idx === 0 ? "bg-yellow-400" : idx === 1 ? "bg-stone-300" : idx === 2 ? "bg-amber-600 text-white" : "bg-white"
                    }`}>
                      {idx + 1}
                    </span>
                  </td>
                  <td className="px-4 py-2 font-semibold text-stone-900">
                    {item.student.firstName}{item.student.lastName ? ` ${item.student.lastName}` : ''}
                  </td>
                  <td className="px-4 py-2 text-stone-600 font-mono text-xs">
                    {item.student.studentCode}
                  </td>
                  <td className="px-4 py-2 text-right font-bold text-emerald-700">
                    {formatAvg(item.average)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ExportModal isOpen={showExport} onClose={() => setShowExport(false)} />
      <StudentModal
        isOpen={showStudentModal}
        onClose={() => setShowStudentModal(false)}
        onAdd={handleAddStudents}
        classId={cls.id}
      />
    </div>
  );
}
