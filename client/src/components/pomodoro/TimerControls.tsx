export function TimerControls({
  showStart,
  startLabel,
  onStart,
  onCancel,
}: {
  showStart: boolean;
  startLabel: string;
  onStart: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="flex justify-center gap-3">
      {showStart && (
        <button
          onClick={onStart}
          className="rounded-md bg-[var(--color-accent)] px-6 py-2 font-medium text-white hover:bg-[var(--color-accent-hover)]"
        >
          {startLabel}
        </button>
      )}
      {!showStart && (
        <button
          onClick={onCancel}
          className="rounded-md border border-neutral-300 px-6 py-2 font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
        >
          Cancel
        </button>
      )}
    </div>
  );
}
