import { useEffect, useRef, useState } from "react";
import { TimerDisplay } from "../components/pomodoro/TimerDisplay";
import { TimerControls } from "../components/pomodoro/TimerControls";
import { SessionHistory } from "../components/pomodoro/SessionHistory";
import { useSessionMutations } from "../hooks/useSessions";
import { playChime, primeAudio } from "../lib/notifySound";

type Phase = "idle" | "work" | "break";

const DURATION_PRESETS = [
  { label: "25 / 5", work: 25, breakMin: 5 },
  { label: "50 / 10", work: 50, breakMin: 10 },
  { label: "15 / 3", work: 15, breakMin: 3 },
];

export function PomodoroPage() {
  const [preset, setPreset] = useState(DURATION_PRESETS[0]);
  const [phase, setPhase] = useState<Phase>("idle");
  // When a work interval finishes, we pause in the idle phase and wait for
  // the user to press Start before the break countdown begins (and likewise
  // after a break, before the next work interval begins).
  const [pendingBreak, setPendingBreak] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(preset.work * 60);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const elapsedWorkSecondsRef = useRef(0);
  const { start, complete, cancel } = useSessionMutations();

  // Tick the countdown every second. The setState updater must stay a pure
  // decrement — React's StrictMode invokes it twice in dev, so any side
  // effect placed here (ref mutation, mutate calls) would double-fire.
  useEffect(() => {
    if (phase === "idle") return;
    const interval = setInterval(() => {
      if (phase === "work") elapsedWorkSecondsRef.current += 1;
      setSecondsRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  // React to the countdown reaching zero: chime, log the session, and pause
  // — the user has to press Start again to move into the next phase.
  useEffect(() => {
    if (phase === "idle" || secondsRemaining > 0) return;
    playChime();
    if (phase === "work") {
      if (sessionId) {
        complete.mutate({ id: sessionId, actualWorkSeconds: elapsedWorkSecondsRef.current });
      }
      setSessionId(null);
      setPhase("idle");
      setPendingBreak(true);
      setSecondsRemaining(preset.breakMin * 60);
    } else {
      setPhase("idle");
      setPendingBreak(false);
      setSecondsRemaining(preset.work * 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsRemaining]);

  function handleStart() {
    primeAudio();

    if (pendingBreak) {
      setPendingBreak(false);
      setPhase("break");
      return;
    }

    elapsedWorkSecondsRef.current = 0;
    start.mutate(
      { plannedWorkMinutes: preset.work, plannedBreakMinutes: preset.breakMin },
      {
        onSuccess: (session) => {
          setSessionId(session.id);
          setPhase("work");
          setSecondsRemaining(preset.work * 60);
        },
      }
    );
  }

  function handleCancel() {
    if (sessionId) {
      cancel.mutate({ id: sessionId, actualWorkSeconds: elapsedWorkSecondsRef.current });
    }
    setPhase("idle");
    setPendingBreak(false);
    setSessionId(null);
    setSecondsRemaining(preset.work * 60);
  }

  const showPresets = phase === "idle" && !pendingBreak;
  const label = phase === "work" ? "Focus" : phase === "break" ? "Break" : pendingBreak ? "Break ready" : "Ready";
  const startLabel = pendingBreak ? "Start Break" : "Start";

  return (
    <div className="space-y-8">
      <h1 className="text-xl font-bold">Pomodoro</h1>

      <div className="flex flex-col items-center gap-6 rounded-xl border border-neutral-200 py-4 dark:border-neutral-800">
        {showPresets && (
          <div className="flex gap-2">
            {DURATION_PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => {
                  setPreset(p);
                  setSecondsRemaining(p.work * 60);
                }}
                className={`rounded-md px-3 py-1 text-sm font-medium ${
                  preset.label === p.label
                    ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                    : "text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        <TimerDisplay secondsRemaining={secondsRemaining} label={label} />
        <TimerControls
          showStart={phase === "idle"}
          startLabel={startLabel}
          onStart={handleStart}
          onCancel={handleCancel}
        />
      </div>

      <div>
        <h2 className="mb-2 text-sm font-semibold text-neutral-500">History</h2>
        <SessionHistory />
      </div>
    </div>
  );
}
