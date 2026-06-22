import { useState } from "react";
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Filter, X, Plus, ChevronDown } from "lucide-react";
import { activityTypeLabels } from "../../../lib/calculations";
import type { ApiActivity } from "../../../types/api";

interface ScoresToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortColumn: string | null;
  onSortColumnChange: (column: string | null) => void;
  sortDirection: "asc" | "desc";
  onSortDirectionChange: (direction: "asc" | "desc") => void;
  finalScoreSort: "asc" | "desc" | null;
  onFinalScoreSortChange: (direction: "asc" | "desc" | null) => void;
  finalScoreThreshold: number | null;
  onFinalScoreThresholdChange: (threshold: number | null) => void;
  activityTypeFilter: string | null;
  onActivityTypeFilterChange: (type: string | null) => void;
  selectedColumnIds: string[];
  onSelectedColumnIdsChange: (ids: string[]) => void;
  allActivities: ApiActivity[];
  onReset: () => void;
  onAddActivity: () => void;
}

export function ScoresToolbar({
  searchQuery,
  onSearchChange,
  sortColumn,
  onSortColumnChange,
  sortDirection,
  onSortDirectionChange,
  finalScoreSort,
  onFinalScoreSortChange,
  finalScoreThreshold,
  onFinalScoreThresholdChange,
  activityTypeFilter,
  onActivityTypeFilterChange,
  selectedColumnIds,
  onSelectedColumnIdsChange,
  allActivities,
  onReset,
  onAddActivity,
}: ScoresToolbarProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [showColumnSelect, setShowColumnSelect] = useState(false);

  const hasActiveFilters = sortColumn || finalScoreSort || finalScoreThreshold !== null || activityTypeFilter || selectedColumnIds.length > 0;

  // Build list of all selectable columns (top-level + sub-activities)
  const topLevel = allActivities.filter((a) => a.parentId === null).sort((a, b) => a.sortOrder - b.sortOrder);
  const selectableColumns: Array<{ id: string; name: string; type: string; indent: number }> = [];

  topLevel.forEach((activity) => {
    selectableColumns.push({ id: activity.id, name: activity.name, type: activity.activityType, indent: 0 });
    if (activity.isGroup) {
      const children = allActivities.filter((a) => a.parentId === activity.id).sort((a, b) => a.sortOrder - b.sortOrder);
      children.forEach((child) => {
        selectableColumns.push({ id: child.id, name: child.name, type: child.activityType, indent: 1 });
      });
    }
  });

  const toggleColumn = (id: string) => {
    if (selectedColumnIds.includes(id)) {
      onSelectedColumnIdsChange(selectedColumnIds.filter((cid) => cid !== id));
    } else {
      onSelectedColumnIdsChange([...selectedColumnIds, id]);
    }
  };

  const selectAllColumns = () => {
    onSelectedColumnIdsChange([]);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Main toolbar row */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Search */}
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <div className="flex items-center gap-2 px-3 py-2 bg-white border-2 border-stone-900 shadow-[3px_3px_0_0_#1c1917] flex-1">
            <Search size={14} className="text-stone-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search student or score..."
              className="flex-1 text-sm text-stone-900 bg-transparent focus:outline-none"
            />
            {searchQuery && (
              <button onClick={() => onSearchChange("")} className="text-stone-400 hover:text-stone-600">
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Column Select */}
        <div className="relative">
          <button
            onClick={() => setShowColumnSelect(!showColumnSelect)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase border-2 border-stone-900 transition-all ${
              showColumnSelect || selectedColumnIds.length > 0
                ? "bg-stone-900 text-white shadow-[3px_3px_0_0_#047857]"
                : "bg-white text-stone-900 shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917]"
            }`}
          >
            <span>Columns</span>
            {selectedColumnIds.length > 0 && (
              <span className="ml-1 w-4 h-4 bg-emerald-700 text-white text-[8px] flex items-center justify-center">
                {selectedColumnIds.length}
              </span>
            )}
            <ChevronDown size={12} className={`transition-transform ${showColumnSelect ? "rotate-180" : ""}`} />
          </button>

          {showColumnSelect && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] z-50 max-h-80 overflow-y-auto">
              <div className="p-3 border-b border-stone-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900 uppercase">Show Columns</span>
                  <button
                    onClick={selectAllColumns}
                    className="text-[10px] font-bold text-emerald-700 uppercase hover:underline"
                  >
                    All
                  </button>
                </div>
              </div>
              <div className="p-2 flex flex-col gap-1">
                {selectableColumns.map((col) => {
                  const isChecked = selectedColumnIds.length === 0 || selectedColumnIds.includes(col.id);
                  return (
                    <label
                      key={col.id}
                      className="flex items-center gap-2 px-2 py-1.5 hover:bg-stone-50 cursor-pointer transition-colors"
                      style={{ paddingLeft: `${8 + col.indent * 16}px` }}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleColumn(col.id)}
                        className="w-4 h-4 border-2 border-stone-900 accent-emerald-700"
                      />
                      <span className="text-xs font-semibold text-stone-900">{col.name}</span>
                      <span className="text-[9px] text-stone-500 uppercase">{col.type}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase border-2 border-stone-900 transition-all ${
            showFilters || hasActiveFilters
              ? "bg-stone-900 text-white shadow-[3px_3px_0_0_#047857]"
              : "bg-white text-stone-900 shadow-[3px_3px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917]"
          }`}
        >
          <Filter size={14} />
          Filters
          {hasActiveFilters && <span className="ml-1 w-4 h-4 bg-emerald-700 text-white text-[8px] flex items-center justify-center">!</span>}
        </button>

        {/* Add Activity */}
        <button
          onClick={onAddActivity}
          className="flex items-center gap-1.5 px-3 py-2 bg-emerald-700 border-2 border-stone-900 text-xs font-bold text-white uppercase shadow-[3px_3px_0_0_#1c1917] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_#1c1917] hover:bg-emerald-800 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          <Plus size={14} />
          Add Activity
        </button>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="flex flex-wrap items-center gap-3 p-3 bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917]">
          {/* Column Sort */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-900 uppercase">Sort By:</span>
            <select
              value={sortColumn ?? ""}
              onChange={(e) => onSortColumnChange(e.target.value || null)}
              className="px-2 py-1 text-sm text-stone-900 border-2 border-stone-900 bg-white focus:outline-none focus:border-emerald-700"
            >
              <option value="">None</option>
              {selectableColumns.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.name}
                </option>
              ))}
            </select>
            <button
              onClick={() => onSortDirectionChange(sortDirection === "asc" ? "desc" : "asc")}
              className="p-1 border border-stone-300 hover:bg-stone-100 transition-colors"
              disabled={!sortColumn}
            >
              {sortDirection === "asc" ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            </button>
          </div>

          {/* Final Score Sort */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-900 uppercase">Final Grade:</span>
            <button
              onClick={() => onFinalScoreSortChange(finalScoreSort === "asc" ? "desc" : "asc")}
              className={`flex items-center gap-1 px-2 py-1 text-xs font-bold border-2 border-stone-900 transition-all ${
                finalScoreSort
                  ? "bg-stone-900 text-white"
                  : "bg-white text-stone-900 shadow-[2px_2px_0_0_#1c1917] hover:translate-x-0.5 hover:translate-y-0.5"
              }`}
            >
              <ArrowUpDown size={12} />
              {finalScoreSort === "asc" ? "Low-High" : finalScoreSort === "desc" ? "High-Low" : "Sort"}
            </button>
          </div>

          {/* Final Score Threshold */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-900 uppercase">Max Grade:</span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-stone-600">≤</span>
              <input
                type="number"
                value={finalScoreThreshold ?? ""}
                onChange={(e) => {
                  const val = e.target.value ? parseFloat(e.target.value) : null;
                  onFinalScoreThresholdChange(val);
                }}
                placeholder="0.0"
                className="w-16 px-2 py-1 text-sm text-stone-900 border-2 border-stone-900 bg-white focus:outline-none focus:border-emerald-700"
              />
            </div>
          </div>

          {/* Activity Type Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-900 uppercase">Type:</span>
            <select
              value={activityTypeFilter ?? ""}
              onChange={(e) => onActivityTypeFilterChange(e.target.value || null)}
              className="px-2 py-1 text-sm text-stone-900 border-2 border-stone-900 bg-white focus:outline-none focus:border-emerald-700"
            >
              <option value="">All Types</option>
              {Object.entries(activityTypeLabels).map(([type, label]) => (
                <option key={type} value={type}>{label}</option>
              ))}
            </select>
          </div>

          {/* Reset */}
          <button
            onClick={onReset}
            className="flex items-center gap-1 px-2 py-1 text-xs font-bold text-red-700 border-2 border-red-700 bg-white hover:bg-red-50 transition-colors"
          >
            <X size={12} />
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
