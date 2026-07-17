import type { Prisma, PrismaClient } from "@prisma/client";
import { prisma } from "../lib/prismaClient.js";

type Tx = Prisma.TransactionClient | PrismaClient;

export async function getOrCreateProfile(tx: Tx = prisma) {
  const existing = await tx.userProfile.findUnique({ where: { id: 1 } });
  if (existing) return existing;
  return tx.userProfile.create({ data: { id: 1, currentBalance: 0, lifetimeEarned: 0 } });
}

export async function awardPoints(points: number, tx: Tx = prisma) {
  await getOrCreateProfile(tx);
  return tx.userProfile.update({
    where: { id: 1 },
    data: {
      currentBalance: { increment: points },
      lifetimeEarned: { increment: points },
    },
  });
}

export async function revokePoints(points: number, tx: Tx = prisma) {
  const profile = await getOrCreateProfile(tx);
  const nextBalance = Math.max(0, profile.currentBalance - points);
  return tx.userProfile.update({
    where: { id: 1 },
    data: { currentBalance: nextBalance },
  });
}

export async function deductPoints(points: number, tx: Tx = prisma) {
  return tx.userProfile.update({
    where: { id: 1 },
    data: { currentBalance: { decrement: points } },
  });
}
