import { FileText, FileSpreadsheet, X } from "lucide-react";

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export function ExportModal({ isOpen, onClose, className = "" }: ExportModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-stone-900/50" onClick={onClose} />
      <div className={`relative w-full max-w-md bg-white border-2 border-stone-900 shadow-[8px_8px_0_0_#1c1917] p-6 ${className}`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-stone-900 uppercase tracking-wide">
            Export Data
          </h2>
          <button
            onClick={onClose}
            className="p-1 border-2 border-stone-900 hover:bg-stone-100 transition-colors"
          >
            <X size={20} className="text-stone-900" />
          </button>
        </div>

        <p className="text-sm text-stone-600 mb-6">
          Choose your preferred format to export the data.
        </p>

        <div className="flex flex-col gap-4">
          <button className="flex items-center gap-4 p-4 bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-700/5 active:translate-x-1 active:translate-y-1 active:shadow-none">
            <div className="w-12 h-12 bg-emerald-700 border-2 border-stone-900 flex items-center justify-center">
              <FileText size={24} className="text-white" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-base font-bold text-stone-900 uppercase">CSV</span>
              <span className="text-xs text-stone-600">Comma-separated values</span>
            </div>
          </button>

          <button className="flex items-center gap-4 p-4 bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917] hover:bg-emerald-700/5 active:translate-x-1 active:translate-y-1 active:shadow-none">
            <div className="w-12 h-12 bg-emerald-700 border-2 border-stone-900 flex items-center justify-center">
              <FileSpreadsheet size={24} className="text-white" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-base font-bold text-stone-900 uppercase">Excel</span>
              <span className="text-xs text-stone-600">Microsoft Excel (.xlsx)</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
