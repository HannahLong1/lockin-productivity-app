import { apiFetch } from "./client";
import type { Profile } from "./types";

export function fetchProfile(): Promise<Profile> {
  return apiFetch<Profile>("/profile");
}
