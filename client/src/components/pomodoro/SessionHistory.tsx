import { useSessionHistory } from "../../hooks/useSessions";

export function SessionHistory() {
  const { data: sessions } = useSessionHistory();
  if (!sessions || sessions.length === 0) {
    return <p className="text-sm text-neutral-400">No sessions yet — finish one to see it here.</p>;
  }

  return (
    <ul className="space-y-2">
      {sessions.map((session) => (
        <li
          key={session.id}
          className="flex items-center justify-between rounded-lg border border-neutral-200 px-3 py-2 text-sm dark:border-neutral-800"
        >
          <span>{new Date(session.startedAt).toLocaleString()}</span>
          <span className="text-neutral-500">
            {session.completed
              ? `${Math.round((session.actualWorkSeconds ?? 0) / 60)} min`
              : "cancelled"}
          </span>
          {session.completed && (
            <span className="font-medium text-[var(--color-accent)]">+{session.pointsAwarded} pts</span>
          )}
        </li>
      ))}
    </ul>
  );
}
