import type { Task } from "../../api/types";
import { useTaskMutations } from "../../hooks/useTasks";

function formatDueDate(dueDate: string | null) {
  if (!dueDate) return null;
  return new Date(dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function TaskItem({ task }: { task: Task }) {
  const { complete, uncomplete, remove } = useTaskMutations();
  const isCanvas = task.source === "CANVAS";

  return (
    <li className="flex items-center gap-3 rounded-lg border border-neutral-200 px-3 py-2 dark:border-neutral-800">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => (task.completed ? uncomplete.mutate(task.id) : complete.mutate(task.id))}
        className="h-4 w-4 accent-[var(--color-accent)]"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`truncate text-sm ${task.completed ? "text-neutral-400 line-through" : ""}`}>
            {task.title}
          </span>
          {isCanvas && (
            <span className="shrink-0 rounded bg-blue-100 px-1.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
              Canvas
            </span>
          )}
          {task.archivedFromCanvas && (
            <span className="shrink-0 rounded bg-neutral-100 px-1.5 py-0.5 text-xs text-neutral-500 dark:bg-neutral-800">
              archived
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          {task.canvasCourseName && <span>{task.canvasCourseName}</span>}
          {task.dueDate && <span>Due {formatDueDate(task.dueDate)}</span>}
          {task.canvasHtmlUrl && (
            <a href={task.canvasHtmlUrl} target="_blank" rel="noreferrer" className="text-[var(--color-accent)] hover:underline">
              View on Canvas
            </a>
          )}
        </div>
      </div>
      {!isCanvas && (
        <button
          onClick={() => remove.mutate(task.id)}
          className="shrink-0 text-xs text-neutral-400 hover:text-red-500"
          aria-label="Delete task"
        >
          Delete
        </button>
      )}
    </li>
  );
}
