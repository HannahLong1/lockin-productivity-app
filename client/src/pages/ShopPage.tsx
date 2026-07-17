import { useShopItems } from "../hooks/useShop";
import { useProfile } from "../hooks/useProfile";
import { ShopGrid } from "../components/shop/ShopGrid";

export function ShopPage() {
  const { data: items, isLoading } = useShopItems();
  const { data: profile } = useProfile();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Shop</h1>
        {profile && <span className="text-sm text-neutral-500">Balance: {profile.currentBalance} pts</span>}
      </div>
      {isLoading || !items ? (
        <p className="text-sm text-neutral-400">Loading shop…</p>
      ) : (
        <ShopGrid items={items} />
      )}
    </div>
  );
}
