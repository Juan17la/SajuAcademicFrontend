import { useState } from "react";
import { X, UserPlus } from "lucide-react";

interface StudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (names: string) => void | Promise<void>;
  classId: string;
}

export function StudentModal({ isOpen, onClose, onAdd, classId: _classId }: StudentModalProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!input.trim()) {
      setError("Please enter at least one student name");
      return;
    }

    try {
      onAdd(input);
      setInput("");
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid input");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white border-2 border-stone-900 shadow-[8px_8px_0_0_#1c1917] w-full max-w-lg mx-4">
        <div className="flex items-center justify-between px-4 py-3 bg-emerald-700 border-b-2 border-stone-900">
          <h2 className="text-sm font-bold text-white uppercase tracking-wide flex items-center gap-2">
            <UserPlus size={16} />
            Add Students
          </h2>
          <button onClick={onClose} className="text-white hover:text-stone-200 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-900 uppercase mb-1">
              Student Names
            </label>
            <p className="text-[11px] text-stone-600 mb-2">
              One student per line. Last name is optional.{" "}
              <code className="bg-stone-100 px-1 py-0.5 text-[10px]">FirstName</code>{" "}
              or{" "}
              <code className="bg-stone-100 px-1 py-0.5 text-[10px]">FirstName LastName</code>
            </p>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full h-48 px-3 py-2 border-2 border-stone-900 text-sm font-semibold text-stone-900 focus:outline-none focus:border-emerald-700 resize-none font-mono"
              placeholder={`Jose\nJuan\nSara\nCamilo\nAlan\nMaria Fernanda Lopez`}
              autoFocus
            />
          </div>

          {error && (
            <div className="bg-red-50 border-2 border-red-700 px-3 py-2 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border-2 border-stone-900 text-sm font-semibold text-stone-900 hover:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-700 border-2 border-stone-900 text-sm font-semibold text-white shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              Add Students
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
