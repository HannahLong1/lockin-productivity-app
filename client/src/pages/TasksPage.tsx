import { useEffect, useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { useCanvasSettings, useCanvasMutations } from "../hooks/useCanvas";
import { TaskForm } from "../components/tasks/TaskForm";
import { TaskFilters, type TaskFilterState } from "../components/tasks/TaskFilters";
import { TaskList } from "../components/tasks/TaskList";

const STALE_SYNC_MS = 60 * 60 * 1000;

export function TasksPage() {
  const { data: tasks, isLoading } = useTasks();
  const { data: canvasSettings } = useCanvasSettings();
  const { sync } = useCanvasMutations();
  const [filters, setFilters] = useState<TaskFilterState>({
    source: "ALL",
    showCompleted: false,
    showArchived: false,
  });

  useEffect(() => {
    if (!canvasSettings?.hasToken || !canvasSettings.syncEnabled) return;
    const lastSynced = canvasSettings.lastSyncedAt ? new Date(canvasSettings.lastSyncedAt).getTime() : 0;
    if (Date.now() - lastSynced > STALE_SYNC_MS) {
      sync.mutate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasSettings?.hasToken]);

  if (isLoading || !tasks) {
    return <p className="text-sm text-neutral-400">Loading tasks…</p>;
  }

  const filtered = tasks.filter((task) => {
    if (filters.source !== "ALL" && task.source !== filters.source) return false;
    if (!filters.showCompleted && task.completed) return false;
    if (!filters.showArchived && task.archivedFromCanvas) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Tasks</h1>
        {canvasSettings?.hasToken && (
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            {canvasSettings.lastSyncedAt && (
              <span>Synced {new Date(canvasSettings.lastSyncedAt).toLocaleTimeString()}</span>
            )}
            <button
              onClick={() => sync.mutate()}
              disabled={sync.isPending}
              className="rounded-md border border-neutral-300 px-2 py-1 font-medium hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              {sync.isPending ? "Syncing…" : "Sync Now"}
            </button>
          </div>
        )}
      </div>

      <TaskForm />
      <TaskFilters state={filters} onChange={setFilters} />
      <TaskList tasks={filtered} />
    </div>
  );
}
