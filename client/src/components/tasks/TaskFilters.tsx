export type SourceFilter = "ALL" | "MANUAL" | "CANVAS";

export interface TaskFilterState {
  source: SourceFilter;
  showCompleted: boolean;
  showArchived: boolean;
}

export function TaskFilters({
  state,
  onChange,
}: {
  state: TaskFilterState;
  onChange: (next: TaskFilterState) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm">
      <div className="flex gap-1 rounded-md bg-neutral-100 p-1 dark:bg-neutral-800">
        {(["ALL", "MANUAL", "CANVAS"] as const).map((source) => (
          <button
            key={source}
            onClick={() => onChange({ ...state, source })}
            className={`rounded px-2 py-1 text-xs font-medium ${
              state.source === source
                ? "bg-white shadow-sm dark:bg-neutral-700"
                : "text-neutral-500 dark:text-neutral-400"
            }`}
          >
            {source === "ALL" ? "All" : source === "MANUAL" ? "Manual" : "Canvas"}
          </button>
        ))}
      </div>
      <label className="flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400">
        <input
          type="checkbox"
          checked={state.showCompleted}
          onChange={(e) => onChange({ ...state, showCompleted: e.target.checked })}
        />
        Show completed
      </label>
      <label className="flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400">
        <input
          type="checkbox"
          checked={state.showArchived}
          onChange={(e) => onChange({ ...state, showArchived: e.target.checked })}
        />
        Show archived
      </label>
    </div>
  );
}
