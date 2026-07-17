import type { Task } from "../../api/types";
import { TaskItem } from "./TaskItem";

function groupTasks(tasks: Task[]) {
  const groups: Record<string, Task[]> = {
    Overdue: [],
    Today: [],
    Upcoming: [],
    "No due date": [],
  };

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const startOfTomorrow = new Date(startOfToday);
  startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

  for (const task of tasks) {
    if (!task.dueDate) {
      groups["No due date"].push(task);
      continue;
    }
    const due = new Date(task.dueDate);
    if (due < startOfToday) groups.Overdue.push(task);
    else if (due < startOfTomorrow) groups.Today.push(task);
    else groups.Upcoming.push(task);
  }

  return groups;
}

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return <p className="py-8 text-center text-sm text-neutral-400">No tasks match these filters.</p>;
  }

  const groups = groupTasks(tasks);

  return (
    <div className="space-y-6">
      {Object.entries(groups).map(([label, groupTasks]) =>
        groupTasks.length === 0 ? null : (
          <div key={label}>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">{label}</h3>
            <ul className="space-y-2">
              {groupTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </ul>
          </div>
        )
      )}
    </div>
  );
}
