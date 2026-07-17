function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export function TimerDisplay({ secondsRemaining, label }: { secondsRemaining: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-10">
      <span className="text-sm font-medium uppercase tracking-wide text-neutral-400">{label}</span>
      <span className="text-6xl font-bold tabular-nums text-[var(--color-accent)]">
        {formatTime(secondsRemaining)}
      </span>
    </div>
  );
}
