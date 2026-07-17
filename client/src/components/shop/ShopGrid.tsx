import type { ShopItem } from "../../api/types";
import { ShopItemCard } from "./ShopItemCard";

export function ShopGrid({ items }: { items: ShopItem[] }) {
  const themes = items.filter((i) => i.category === "THEME");
  const accents = items.filter((i) => i.category === "AVATAR_ACCENT");

  return (
    <div className="space-y-8">
      <section>
        <h2 className="mb-3 text-sm font-semibold text-neutral-500">Themes</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {themes.map((item) => (
            <ShopItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-sm font-semibold text-neutral-500">Avatar Accents</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {accents.map((item) => (
            <ShopItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
