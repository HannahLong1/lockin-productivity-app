import { apiFetch } from "./client";
import type { CanvasSettings } from "./types";

export function fetchCanvasSettings(): Promise<CanvasSettings> {
  return apiFetch<CanvasSettings>("/canvas/settings");
}

export function saveCanvasSettings(data: {
  domain: string;
  accessToken: string;
  syncEnabled?: boolean;
}): Promise<CanvasSettings> {
  return apiFetch<CanvasSettings>("/canvas/settings", { method: "PUT", body: JSON.stringify(data) });
}

export function disconnectCanvas(): Promise<CanvasSettings> {
  return apiFetch<CanvasSettings>("/canvas/settings", { method: "DELETE" });
}

export function syncCanvas(): Promise<{ created: number; updated: number; archived: number; lastSyncedAt: string }> {
  return apiFetch("/canvas/sync", { method: "POST" });
}
