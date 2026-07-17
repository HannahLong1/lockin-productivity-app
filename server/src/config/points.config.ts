export const MANUAL_TASK_COMPLETE = 10;
export const CANVAS_TASK_COMPLETE = 15;

export const POMODORO_POINTS_PER_MINUTE = 1;
export const POMODORO_MIN_AWARD = 5;

export function pomodoroPointsForDuration(actualWorkSeconds: number): number {
  const raw = Math.round((actualWorkSeconds / 60) * POMODORO_POINTS_PER_MINUTE);
  return Math.max(raw, POMODORO_MIN_AWARD);
}
