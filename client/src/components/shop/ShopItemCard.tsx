import type { ShopItem, ThemePreview, AvatarAccentPreview } from "../../api/types";
import { useShopMutations } from "../../hooks/useShop";
import { AVATAR_ICONS } from "./icons";
import { ApiError } from "../../api/client";

export function ShopItemCard({ item }: { item: ShopItem }) {
  const { purchase, equip, unequip } = useShopMutations();
  const purchaseError = purchase.isError && purchase.variables === item.id
    ? purchase.error instanceof ApiError ? purchase.error.message : "Purchase failed"
    : null;

  const isTheme = item.category === "THEME";
  const themePreview = isTheme ? (item.previewData as ThemePreview) : null;
  const accentPreview = !isTheme ? (item.previewData as AvatarAccentPreview) : null;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
      <div className="flex items-center justify-between">
        <span className="font-medium">{item.name}</span>
        {isTheme && themePreview && (
          <div className="flex gap-1">
            {[themePreview["--color-accent"], themePreview["--color-accent-hover"], themePreview["--color-accent-soft"]].map(
              (color, i) => (
                <span key={i} className="h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: color }} />
              )
            )}
          </div>
        )}
        {accentPreview && <span className="text-2xl">{AVATAR_ICONS[accentPreview.icon] ?? "✨"}</span>}
      </div>

      <span className="text-sm text-neutral-500">{item.price} pts</span>

      {!item.owned && (
        <button
          onClick={() => purchase.mutate(item.id)}
          disabled={purchase.isPending}
          className="rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)] disabled:opacity-50"
        >
          Buy
        </button>
      )}
      {item.owned && !item.equipped && (
        <button
          onClick={() => equip.mutate(item.id)}
          disabled={equip.isPending}
          className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-700 dark:hover:bg-neutral-800"
        >
          Equip
        </button>
      )}
      {item.equipped && (
        <button
          onClick={() => unequip.mutate(item.id)}
          disabled={unequip.isPending}
          className="rounded-md bg-neutral-100 px-3 py-1.5 text-sm font-medium text-neutral-500 disabled:opacity-50 dark:bg-neutral-800"
        >
          Equipped ✓ (unequip)
        </button>
      )}
      {purchaseError && <span className="text-xs text-red-500">{purchaseError}</span>}
    </div>
  );
}
