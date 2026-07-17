import { useEffect, useState } from "react";
import { useCanvasSettings, useCanvasMutations } from "../../hooks/useCanvas";
import { ApiError } from "../../api/client";

export function CanvasSettingsForm() {
  const { data: settings } = useCanvasSettings();
  const { save, disconnect } = useCanvasMutations();
  const [domain, setDomain] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (settings?.domain) setDomain(settings.domain);
  }, [settings?.domain]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    save.mutate(
      { domain, accessToken },
      {
        onError: (err) => setError(err instanceof ApiError ? err.message : "Failed to save"),
        onSuccess: () => setAccessToken(""),
      }
    );
  }

  return (
    <div className="space-y-4 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
      <h2 className="font-semibold">Canvas LMS</h2>
      <p className="text-sm text-neutral-500">
        Connect your Canvas account to sync assignments into your task list. Generate a personal access token
        from your Canvas Account → Settings → New Access Token.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-neutral-500">Canvas domain</label>
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="school.instructure.com"
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-1.5 text-sm outline-none focus:border-[var(--color-accent)] dark:border-neutral-700 dark:bg-neutral-900"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-neutral-500">
            Access token {settings?.hasToken && <span className="text-green-600">(connected)</span>}
          </label>
          <input
            type="password"
            value={accessToken}
            onChange={(e) => setAccessToken(e.target.value)}
            placeholder={settings?.hasToken ? "•••••••• (enter new token to replace)" : "Paste your token"}
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-1.5 text-sm outline-none focus:border-[var(--color-accent)] dark:border-neutral-700 dark:bg-neutral-900"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={save.isPending || !domain || !accessToken}
            className="rounded-md bg-[var(--color-accent)] px-4 py-1.5 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)] disabled:opacity-50"
          >
            {save.isPending ? "Saving…" : "Save & Validate"}
          </button>
          {settings?.hasToken && (
            <button
              type="button"
              onClick={() => disconnect.mutate()}
              className="rounded-md border border-neutral-300 px-4 py-1.5 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Disconnect
            </button>
          )}
        </div>
      </form>

      {settings?.lastSyncedAt && (
        <p className="text-xs text-neutral-400">Last synced {new Date(settings.lastSyncedAt).toLocaleString()}</p>
      )}
    </div>
  );
}
