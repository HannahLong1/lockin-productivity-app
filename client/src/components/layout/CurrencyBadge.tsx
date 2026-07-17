import { useProfile } from "../../hooks/useProfile";
import type { AvatarAccentPreview } from "../../api/types";
import { AVATAR_ICONS } from "../shop/icons";

export function CurrencyBadge() {
  const { data: profile } = useProfile();
  if (!profile) return null;

  const accent = profile.equipped.avatarAccent?.previewData as AvatarAccentPreview | undefined;

  return (
    <div className="flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1.5 dark:bg-neutral-800">
      {accent && <span aria-hidden>{AVATAR_ICONS[accent.icon] ?? "✨"}</span>}
      <span className="font-semibold text-[var(--color-accent)]">{profile.currentBalance}</span>
      <span className="text-sm text-neutral-500 dark:text-neutral-400">pts</span>
    </div>
  );
}
