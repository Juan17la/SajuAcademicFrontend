import { useParams, useNavigate } from "react-router";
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
  classes,
  getStudentsByClass,
  getStudentAverage,
  getClassStats,
} from "../../data/mockData";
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
} from "lucide-react";
import { useState } from "react";
import { ExportModal } from "../../components/ui/ExportModal";
import { StudentModal } from "../../components/ui/StudentModal";
import { useClassData } from "../../contexts/ClassDataContext";
import type { Student } from "../../data/mockData";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export function ClassDetailDashboard() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showExport, setShowExport] = useState(false);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const { addStudent } = useClassData();

  const cls = classes.find((c) => c.id === id);
  if (!cls) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <p className="text-lg font-bold text-stone-900">Class not found</p>
        <button
          onClick={() => navigate("/dashboard/classes")}
          className="mt-4 text-emerald-700 font-bold underline"
        >
          Back to classes
        </button>
      </div>
    );
  }

  const stats = getClassStats(cls.id)!;
  const classStudents = getStudentsByClass(cls.id);
  const ranked = classStudents
    .map((s) => ({ student: s, average: getStudentAverage(s.id, cls.id) }))
    .sort((a, b) => b.average - a.average);

  const formatAvg = (val: number) => {
    if (cls.scoreType === "percentage") return `${val.toFixed(1)}%`;
    return val.toFixed(1);
  };

  const gradeChartData = {
    labels: ["Excellent (90+)", "Good (80-89)", "Average (70-79)", "Below (60-69)", "Failing (<60)"],
    datasets: [
      {
        data: [
          stats.gradeDistribution.excellent,
          stats.gradeDistribution.good,
          stats.gradeDistribution.average,
          stats.gradeDistribution.below,
          stats.gradeDistribution.failing,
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
        data: [
          stats.activityTypeBreakdown.exam,
          stats.activityTypeBreakdown.assignment,
          stats.activityTypeBreakdown.project,
          stats.activityTypeBreakdown.quiz,
          stats.activityTypeBreakdown.behavior,
        ],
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
    { icon: Users, label: "Students", value: stats.studentCount, color: "bg-emerald-700" },
    { icon: ClipboardList, label: "Activities", value: stats.activityCount, color: "bg-emerald-800" },
    { icon: TrendingUp, label: "Average", value: formatAvg(stats.overallAverage), color: "bg-amber-600" },
    { icon: CalendarCheck, label: "Attendance Sessions", value: stats.attendanceSessions, color: "bg-teal-700" },
  ];

  const handleAddStudents = (students: Student[]) => {
    students.forEach(s => addStudent(s));
  };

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
              {ranked.slice(0, 10).map((item, idx) => (
                <tr key={item.student.id} className="border-b border-stone-200 hover:bg-emerald-700/5 transition-colors">
                  <td className="px-4 py-2">
                    <span className={`inline-flex items-center justify-center w-6 h-6 border-2 border-stone-900 text-xs font-bold ${
                      idx === 0 ? "bg-yellow-400" : idx === 1 ? "bg-stone-300" : idx === 2 ? "bg-amber-600 text-white" : "bg-white"
                    }`}>
                      {idx + 1}
                    </span>
                  </td>
                  <td className="px-4 py-2 font-semibold text-stone-900">
                    {item.student.firstName} {item.student.lastName}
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
