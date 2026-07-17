import { apiFetch } from "./client";
import type { PomodoroSession } from "./types";

export function fetchSessions(limit = 20): Promise<PomodoroSession[]> {
  return apiFetch<PomodoroSession[]>(`/sessions?limit=${limit}`);
}

export function startSession(data: {
  plannedWorkMinutes: number;
  plannedBreakMinutes: number;
  linkedTaskId?: number;
}): Promise<PomodoroSession> {
  return apiFetch<PomodoroSession>("/sessions/start", { method: "POST", body: JSON.stringify(data) });
}

export function completeSession(
  id: number,
  actualWorkSeconds: number
): Promise<{ session: PomodoroSession; pointsAwarded: number; newBalance: number }> {
  return apiFetch(`/sessions/${id}/complete`, {
    method: "PATCH",
    body: JSON.stringify({ actualWorkSeconds }),
  });
}

export function cancelSession(id: number, actualWorkSeconds?: number): Promise<PomodoroSession> {
  return apiFetch(`/sessions/${id}/cancel`, {
    method: "PATCH",
    body: JSON.stringify({ actualWorkSeconds }),
  });
}
