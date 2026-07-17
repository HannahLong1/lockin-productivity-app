import { PrismaClient, ShopItemCategory } from "@prisma/client";

const prisma = new PrismaClient();

const THEMES = [
  { name: "Sunset Orange", price: 150, accent: "#f97316", hover: "#ea580c", soft: "#fed7aa" },
  { name: "Forest Green", price: 150, accent: "#16a34a", hover: "#15803d", soft: "#bbf7d0" },
  { name: "Rose Pink", price: 200, accent: "#e11d48", hover: "#be123c", soft: "#fecdd3" },
  { name: "Cyberpunk Purple", price: 250, accent: "#a855f7", hover: "#9333ea", soft: "#e9d5ff" },
];

const AVATAR_ACCENTS = [
  { name: "Flame", price: 50, icon: "flame" },
  { name: "Crown", price: 100, icon: "crown" },
  { name: "Star", price: 50, icon: "star" },
  { name: "Robot", price: 75, icon: "robot" },
  { name: "Cat", price: 75, icon: "cat" },
  { name: "Rocket", price: 100, icon: "rocket" },
];

async function main() {
  await prisma.userProfile.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, currentBalance: 0, lifetimeEarned: 0 },
  });

  await prisma.canvasSettings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, domain: null, accessToken: null },
  });

  for (const theme of THEMES) {
    const existing = await prisma.shopItem.findFirst({ where: { name: theme.name } });
    if (existing) continue;
    await prisma.shopItem.create({
      data: {
        name: theme.name,
        category: ShopItemCategory.THEME,
        price: theme.price,
        previewData: JSON.stringify({
          "--color-accent": theme.accent,
          "--color-accent-hover": theme.hover,
          "--color-accent-soft": theme.soft,
        }),
      },
    });
  }

  for (const accent of AVATAR_ACCENTS) {
    const existing = await prisma.shopItem.findFirst({ where: { name: accent.name } });
    if (existing) continue;
    await prisma.shopItem.create({
      data: {
        name: accent.name,
        category: ShopItemCategory.AVATAR_ACCENT,
        price: accent.price,
        previewData: JSON.stringify({ icon: accent.icon }),
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
