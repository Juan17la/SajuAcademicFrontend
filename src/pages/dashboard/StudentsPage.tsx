import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { ArrowLeft, Users, Trash2, Loader2 } from "lucide-react";
import { getClassById } from "../../services/class.service";
import { getStudentsByClassId, deleteStudent } from "../../services/student.service";
import { ApiError } from "../../lib/api";
import type { ApiClass, ApiStudent } from "../../types/api";

export function StudentsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [cls, setCls] = useState<ApiClass | null>(null);
  const [students, setStudents] = useState<ApiStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (id) loadData(id);
  }, [id]);

  async function loadData(classId: string) {
    try {
      setLoading(true);
      setError(null);
      const [classData, classStudents] = await Promise.all([
        getClassById(classId),
        getStudentsByClassId(classId),
      ]);
      setCls(classData);
      setStudents(classStudents);
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError("Failed to load students");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(studentId: string) {
    if (!window.confirm("Delete this student? This action cannot be undone.")) return;
    setDeletingId(studentId);
    try {
      await deleteStudent(studentId);
      setStudents((prev) => prev.filter((s) => s.id !== studentId));
    } catch (err) {
      console.error("Failed to delete student", err);
    } finally {
      setDeletingId(null);
    }
  }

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

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(`/dashboard/classes/${cls.id}`)}
          className="p-2 border-2 border-stone-900 bg-white shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
        >
          <ArrowLeft size={20} className="text-stone-900" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-stone-900 uppercase tracking-wide">{cls.name}</h2>
          <p className="text-xs text-stone-600">Students · {students.length} enrolled</p>
        </div>
      </div>

      <div className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-stone-900 bg-stone-50">
              <th className="px-4 py-3 text-left font-bold text-stone-900 uppercase text-xs w-12">#</th>
              <th className="px-4 py-3 text-left font-bold text-stone-900 uppercase text-xs">Name</th>
              <th className="px-4 py-3 text-left font-bold text-stone-900 uppercase text-xs">Code</th>
              <th className="px-4 py-3 text-center font-bold text-stone-900 uppercase text-xs">Status</th>
              <th className="px-4 py-3 text-center font-bold text-stone-900 uppercase text-xs w-20">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center">
                  <Users size={32} className="mx-auto text-stone-300 mb-2" />
                  <p className="text-sm font-semibold text-stone-500">No students yet</p>
                  <p className="text-xs text-stone-400 mt-1">Add students to get started</p>
                </td>
              </tr>
            ) : (
              students.map((student, idx) => (
                <tr key={student.id} className="border-b border-stone-200 hover:bg-emerald-700/5 transition-colors">
                  <td className="px-4 py-3 text-stone-600 font-mono text-xs">{idx + 1}</td>
                  <td className="px-4 py-3 font-semibold text-stone-900">
                    {student.firstName}{student.lastName ? ` ${student.lastName}` : ''}
                  </td>
                  <td className="px-4 py-3 text-stone-600 font-mono text-xs">{student.studentCode}</td>
                  <td className="px-4 py-3 text-center">
                    {student.isActive ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-700 uppercase">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold bg-red-100 text-red-700 border border-red-700 uppercase">
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => handleDelete(student.id)}
                      disabled={deletingId === student.id}
                      className="inline-flex items-center gap-1 px-2 py-1 text-red-700 border-2 border-red-700 bg-white shadow-[2px_2px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all disabled:opacity-50 text-xs font-bold"
                    >
                      {deletingId === student.id ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Trash2 size={12} />
                      )}
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
