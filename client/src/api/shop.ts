import { apiFetch } from "./client";
import type { ShopItem } from "./types";

export function fetchShopItems(): Promise<ShopItem[]> {
  return apiFetch<ShopItem[]>("/shop/items");
}

export function purchaseItem(id: number): Promise<{ newBalance: number }> {
  return apiFetch(`/shop/items/${id}/purchase`, { method: "POST" });
}

export function equipItem(id: number): Promise<void> {
  return apiFetch(`/shop/items/${id}/equip`, { method: "POST" });
}

export function unequipItem(id: number): Promise<void> {
  return apiFetch(`/shop/items/${id}/unequip`, { method: "POST" });
}
