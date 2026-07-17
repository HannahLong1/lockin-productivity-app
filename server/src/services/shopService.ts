import { prisma } from "../lib/prismaClient.js";
import { AppError } from "../lib/AppError.js";
import { deductPoints, getOrCreateProfile } from "./currencyService.js";

export async function listShopItems() {
  const items = await prisma.shopItem.findMany({
    where: { isActive: true },
    include: { inventoryItem: true },
    orderBy: [{ category: "asc" }, { price: "asc" }],
  });
  return items.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.description,
    category: item.category,
    price: item.price,
    previewData: JSON.parse(item.previewData),
    owned: item.inventoryItem !== null,
    equipped: item.inventoryItem?.isEquipped ?? false,
  }));
}

export async function purchaseItem(shopItemId: number) {
  const item = await prisma.shopItem.findUnique({
    where: { id: shopItemId },
    include: { inventoryItem: true },
  });
  if (!item || !item.isActive) throw new AppError(404, "Shop item not found");
  if (item.inventoryItem) throw new AppError(409, "Item already owned");

  const profile = await getOrCreateProfile();
  if (profile.currentBalance < item.price) {
    throw new AppError(409, "Insufficient funds");
  }

  const result = await prisma.$transaction(async (tx) => {
    const inventoryItem = await tx.inventoryItem.create({
      data: { shopItemId: item.id },
    });
    const updatedProfile = await deductPoints(item.price, tx);
    return { inventoryItem, profile: updatedProfile };
  });

  return { newBalance: result.profile.currentBalance };
}

export async function equipItem(shopItemId: number) {
  const item = await prisma.shopItem.findUnique({
    where: { id: shopItemId },
    include: { inventoryItem: true },
  });
  if (!item) throw new AppError(404, "Shop item not found");
  if (!item.inventoryItem) throw new AppError(409, "Item not owned");

  await prisma.$transaction(async (tx) => {
    await tx.inventoryItem.updateMany({
      where: { shopItem: { category: item.category }, isEquipped: true },
      data: { isEquipped: false },
    });
    await tx.inventoryItem.update({
      where: { shopItemId: item.id },
      data: { isEquipped: true },
    });
  });
}

export async function unequipItem(shopItemId: number) {
  const item = await prisma.shopItem.findUnique({
    where: { id: shopItemId },
    include: { inventoryItem: true },
  });
  if (!item || !item.inventoryItem) throw new AppError(404, "Owned item not found");

  await prisma.inventoryItem.update({
    where: { shopItemId: item.id },
    data: { isEquipped: false },
  });
}

export async function getEquipped() {
  const equipped = await prisma.inventoryItem.findMany({
    where: { isEquipped: true },
    include: { shopItem: true },
  });
  const theme = equipped.find((e) => e.shopItem.category === "THEME");
  const avatarAccent = equipped.find((e) => e.shopItem.category === "AVATAR_ACCENT");
  return {
    theme: theme
      ? { id: theme.shopItem.id, name: theme.shopItem.name, previewData: JSON.parse(theme.shopItem.previewData) }
      : null,
    avatarAccent: avatarAccent
      ? {
          id: avatarAccent.shopItem.id,
          name: avatarAccent.shopItem.name,
          previewData: JSON.parse(avatarAccent.shopItem.previewData),
        }
      : null,
  };
}
