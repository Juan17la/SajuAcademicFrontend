import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import type { AttendanceStatus } from "../../types/api";
import {
  ArrowLeft,
  Table2,
  Layers,
  CalendarPlus,
  Check,
  X,
  Clock,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { SwipeCard } from "../../components/ui/SwipeCard";
import { getClassById } from "../../services/class.service";
import { getStudentsByClassId } from "../../services/student.service";
import {
  getAttendanceSessions,
  getAttendanceRecords,
  createAttendanceSession,
  bulkUpdateAttendanceRecords,
} from "../../services/attendance.service";
import { ApiError } from "../../lib/api";
import type { ApiClass, ApiStudent, ApiAttendanceSession, ApiAttendanceRecord } from "../../types/api";

const statusConfig: Record<AttendanceStatus, { color: string; bg: string; label: string }> = {
  present: { color: "text-emerald-700", bg: "bg-emerald-100", label: "Present" },
  absent: { color: "text-red-700", bg: "bg-red-100", label: "Absent" },
  late: { color: "text-amber-700", bg: "bg-amber-100", label: "Late" },
  justified: { color: "text-blue-700", bg: "bg-blue-100", label: "Justified" },
};

export function AttendancePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"table" | "swipe">("table");
  const [selectedSessionIdx, setSelectedSessionIdx] = useState(0);
  const [swipeStatuses, setSwipeStatuses] = useState<Record<string, AttendanceStatus>>({});

  const [cls, setCls] = useState<ApiClass | null>(null);
  const [students, setStudents] = useState<ApiStudent[]>([]);
  const [sessions, setSessions] = useState<ApiAttendanceSession[]>([]);
  const [records, setRecords] = useState<ApiAttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creatingSession, setCreatingSession] = useState(false);

  useEffect(() => {
    if (!id) return;
    loadData(id);
  }, [id]);

  async function loadData(classId: string) {
    try {
      setLoading(true);
      setError(null);
      const [classData, classStudents, classSessions] = await Promise.all([
        getClassById(classId),
        getStudentsByClassId(classId),
        getAttendanceSessions(classId),
      ]);
      setCls(classData);
      setStudents(classStudents);
      setSessions(classSessions.sort((a, b) => b.sessionDate.localeCompare(a.sessionDate)));
      if (classSessions.length > 0) {
        const sessionRecords = await getAttendanceRecords(classId, classSessions[0].sessionDate);
        setRecords(sessionRecords);
      }
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError("Failed to load attendance data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!id || sessions.length === 0) return;
    const session = sessions[selectedSessionIdx];
    if (!session) return;
    getAttendanceRecords(id, session.sessionDate).then(setRecords).catch(console.error);
  }, [selectedSessionIdx, sessions, id]);

  const handleCreateSession = async () => {
    if (!id) return;
    setCreatingSession(true);
    try {
      const today = new Date().toISOString().split("T")[0];
      const session = await createAttendanceSession(id, today);
      setSessions((prev) => [session, ...prev].sort((a, b) => b.sessionDate.localeCompare(a.sessionDate)));
      setSelectedSessionIdx(0);
      setRecords([]);
    } catch (err) {
      console.error("Failed to create session", err);
    } finally {
      setCreatingSession(false);
    }
  };

  const handleStatusChange = async (studentId: string, status: AttendanceStatus) => {
    if (!id || !currentSession) return;
    setSwipeStatuses((prev) => ({ ...prev, [studentId]: status }));
    try {
      await bulkUpdateAttendanceRecords(currentSession.id, [{ studentId, status }]);
      const updated = await getAttendanceRecords(id, currentSession.sessionDate);
      setRecords(updated);
    } catch (err) {
      console.error("Failed to update attendance", err);
    }
  };

  const handleSwipe = (direction: string, studentId: string) => {
    let status: AttendanceStatus;
    if (direction === "right") status = "present";
    else if (direction === "left") status = "absent";
    else if (direction === "up") status = "late";
    else return;
    handleStatusChange(studentId, status);
  };

  const handleButtonStatus = (studentId: string, status: AttendanceStatus) => {
    handleStatusChange(studentId, status);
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
        <button onClick={() => navigate("/dashboard/classes")} className="mt-4 text-emerald-700 font-bold underline">
          Back to classes
        </button>
      </div>
    );
  }

  const currentSession = sessions[selectedSessionIdx];
  const sessionRecords = currentSession
    ? records.filter((r) => r.sessionId === currentSession.id)
    : [];

  const getStatus = (studentId: string): AttendanceStatus | null => {
    const record = sessionRecords.find((r) => r.studentId === studentId);
    return record ? record.status : null;
  };

  const remainingStudents = students.filter((s) => !getStatus(s.id));
  const currentSwipeStudent = remainingStudents[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(`/dashboard/classes/${cls.id}`)}
            className="p-2 border-2 border-stone-900 bg-white shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          >
            <ArrowLeft size={20} className="text-stone-900" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-stone-900 uppercase tracking-wide">{cls.name}</h2>
            <p className="text-xs text-stone-600">Attendance</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode("table")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase border-2 border-stone-900 transition-all ${
              mode === "table"
                ? "bg-stone-900 text-white shadow-[3px_3px_0_0_#047857]"
                : "bg-white text-stone-900 shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917]"
            }`}
          >
            <Table2 size={14} />
            Table
          </button>
          <button
            onClick={() => setMode("swipe")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase border-2 border-stone-900 transition-all ${
              mode === "swipe"
                ? "bg-stone-900 text-white shadow-[3px_3px_0_0_#047857]"
                : "bg-white text-stone-900 shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917]"
            }`}
          >
            <Layers size={14} />
            Swipe
          </button>
        </div>
      </div>

      {mode === "table" && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedSessionIdx((p) => Math.min(p + 1, sessions.length - 1))}
                disabled={selectedSessionIdx >= sessions.length - 1}
                className="p-1.5 border-2 border-stone-900 bg-white shadow-[2px_2px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} className="text-stone-900" />
              </button>
              <div className="bg-white border-2 border-stone-900 px-4 py-2 text-center">
                <p className="text-xs text-stone-600 uppercase font-bold">Session</p>
                <p className="text-sm font-bold text-stone-900">
                  {currentSession ? new Date(currentSession.sessionDate).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }) : "No sessions"}
                </p>
              </div>
              <button
                onClick={() => setSelectedSessionIdx((p) => Math.max(p - 1, 0))}
                disabled={selectedSessionIdx <= 0}
                className="p-1.5 border-2 border-stone-900 bg-white shadow-[2px_2px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={16} className="text-stone-900" />
              </button>
            </div>

            <button
              onClick={handleCreateSession}
              disabled={creatingSession}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-700 border-2 border-stone-900 text-sm font-semibold text-white shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-800 active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-50"
            >
              <CalendarPlus size={16} />
              {creatingSession ? "Creating..." : "New Session"}
            </button>
          </div>

          <div className="flex gap-4 text-xs font-bold mb-2">
            {Object.entries(statusConfig).map(([key, val]) => (
              <div key={key} className="flex items-center gap-1.5">
                <div className={`w-3 h-3 ${val.bg} border border-stone-900`} />
                <span className={val.color}>{val.label}</span>
              </div>
            ))}
          </div>

          <div className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-stone-900 bg-stone-50">
                  <th className="px-4 py-2 text-left font-bold text-stone-900 uppercase text-xs sticky left-0 bg-stone-50 z-10">#</th>
                  <th className="px-4 py-2 text-left font-bold text-stone-900 uppercase text-xs">Student</th>
                  <th className="px-4 py-2 text-left font-bold text-stone-900 uppercase text-xs">Code</th>
                  <th className="px-4 py-2 text-center font-bold text-stone-900 uppercase text-xs">Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, idx) => {
                  const status = getStatus(student.id);
                  const cfg = status ? statusConfig[status] : null;
                  return (
                    <tr key={student.id} className="border-b border-stone-200 hover:bg-emerald-700/5 transition-colors">
                      <td className="px-4 py-2 text-stone-600 font-mono text-xs sticky left-0 bg-white">{idx + 1}</td>
                      <td className="px-4 py-2 font-semibold text-stone-900">
                        {student.firstName}{student.lastName ? ` ${student.lastName}` : ''}
                      </td>
                      <td className="px-4 py-2 text-stone-600 font-mono text-xs">{student.studentCode}</td>
                      <td className="px-4 py-2 text-center">
                        {cfg ? (
                          <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-bold ${cfg.bg} ${cfg.color} border border-stone-900`}>
                            {status === "present" && <Check size={12} />}
                            {status === "absent" && <X size={12} />}
                            {status === "late" && <Clock size={12} />}
                            {cfg.label}
                          </span>
                        ) : (
                          <span className="text-xs text-stone-400">--</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {mode === "swipe" && (
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedSessionIdx((p) => Math.min(p + 1, sessions.length - 1))}
              disabled={selectedSessionIdx >= sessions.length - 1}
              className="p-1.5 border-2 border-stone-900 bg-white shadow-[2px_2px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all disabled:opacity-50"
            >
              <ChevronLeft size={16} className="text-stone-900" />
            </button>
            <div className="bg-white border-2 border-stone-900 px-4 py-2 text-center">
              <p className="text-xs text-stone-600 uppercase font-bold">Session</p>
              <p className="text-sm font-bold text-stone-900">
                {currentSession ? new Date(currentSession.sessionDate).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "No sessions"}
              </p>
            </div>
            <button
              onClick={() => setSelectedSessionIdx((p) => Math.max(p - 1, 0))}
              disabled={selectedSessionIdx <= 0}
              className="p-1.5 border-2 border-stone-900 bg-white shadow-[2px_2px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all disabled:opacity-50"
            >
              <ChevronRight size={16} className="text-stone-900" />
            </button>
          </div>

          <p className="text-xs text-stone-600 font-semibold">
            {remainingStudents.length} of {students.length} students remaining
          </p>

          <div className="flex gap-6 text-xs font-bold">
            <div className="flex items-center gap-1 text-red-700">
              <ChevronLeft size={14} /> Swipe left: Absent
            </div>
            <div className="flex items-center gap-1 text-emerald-700">
              Swipe right: Present <ChevronRight size={14} />
            </div>
            <div className="flex items-center gap-1 text-amber-700">
              Swipe up: Late
            </div>
          </div>

          <div className="relative w-72 h-96">
            {currentSwipeStudent ? (
              <SwipeCard
                key={currentSwipeStudent.id}
                onSwipe={(dir) => handleSwipe(dir, currentSwipeStudent.id)}
              >
                <div className="w-20 h-20 bg-emerald-700 border-2 border-stone-900 flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-white">
                    {currentSwipeStudent.firstName ? currentSwipeStudent.firstName[0] : ''}{currentSwipeStudent.lastName ? currentSwipeStudent.lastName[0] : ''}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 text-center">
                  {currentSwipeStudent.firstName}{currentSwipeStudent.lastName ? ` ${currentSwipeStudent.lastName}` : ''}
                </h3>
                <p className="text-xs text-stone-600 font-mono mt-1">{currentSwipeStudent.studentCode}</p>
                <div className="mt-6 flex flex-col items-center gap-1">
                  <span className="text-[10px] text-stone-400 uppercase font-bold">Swipe to mark</span>
                </div>
              </SwipeCard>
            ) : (
              <div className="w-72 h-96 bg-emerald-700/10 border-2 border-emerald-700 flex flex-col items-center justify-center">
                <Check size={48} className="text-emerald-700 mb-3" />
                <p className="text-lg font-bold text-emerald-700">All Done!</p>
                <p className="text-xs text-stone-600 mt-1">All students have been marked.</p>
              </div>
            )}
          </div>

          {currentSwipeStudent && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleButtonStatus(currentSwipeStudent.id, "absent")}
                className="flex items-center gap-2 px-4 py-2 bg-red-100 border-2 border-stone-900 text-sm font-bold text-red-700 shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                <X size={16} />
                Absent
              </button>
              <button
                onClick={() => handleButtonStatus(currentSwipeStudent.id, "late")}
                className="flex items-center gap-2 px-4 py-2 bg-amber-100 border-2 border-stone-900 text-sm font-bold text-amber-700 shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                <Clock size={16} />
                Late
              </button>
              <button
                onClick={() => handleButtonStatus(currentSwipeStudent.id, "present")}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-100 border-2 border-stone-900 text-sm font-bold text-emerald-700 shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                <Check size={16} />
                Present
              </button>
            </div>
          )}

          {Object.keys(swipeStatuses).length > 0 && (
            <div className="w-full max-w-md bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] p-4">
              <h4 className="text-xs font-bold text-stone-900 uppercase mb-3">Marked Students</h4>
              <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto">
                {students
                  .filter((s) => swipeStatuses[s.id])
                  .map((s) => {
                    const cfg = statusConfig[swipeStatuses[s.id]];
                    return (
                      <div key={s.id} className="flex items-center justify-between py-1 border-b border-stone-100 last:border-0">
                        <span className="text-xs font-semibold text-stone-900">{s.firstName}{s.lastName ? ` ${s.lastName}` : ''}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 ${cfg.bg} ${cfg.color} border border-stone-900`}>
                          {cfg.label}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
