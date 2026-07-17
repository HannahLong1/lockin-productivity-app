import { useState } from "react";
import { useTaskMutations } from "../../hooks/useTasks";

export function TaskForm() {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const { create } = useTaskMutations();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    create.mutate(
      { title: title.trim(), dueDate: dueDate || undefined },
      { onSuccess: () => { setTitle(""); setDueDate(""); } }
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task…"
        className="flex-1 rounded-md border border-neutral-300 px-3 py-1.5 text-sm outline-none focus:border-[var(--color-accent)] dark:border-neutral-700 dark:bg-neutral-900"
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="rounded-md border border-neutral-300 px-2 py-1.5 text-sm outline-none focus:border-[var(--color-accent)] dark:border-neutral-700 dark:bg-neutral-900"
      />
      <button
        type="submit"
        disabled={create.isPending}
        className="rounded-md bg-[var(--color-accent)] px-4 py-1.5 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)] disabled:opacity-50"
      >
        Add
      </button>
    </form>
  );
}
