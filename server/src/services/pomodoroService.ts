import { prisma } from "../lib/prismaClient.js";
import { AppError } from "../lib/AppError.js";
import { pomodoroPointsForDuration } from "../config/points.config.js";
import { awardPoints } from "./currencyService.js";

export function listSessions(limit?: number) {
  return prisma.pomodoroSession.findMany({
    orderBy: { startedAt: "desc" },
    take: limit ?? 50,
  });
}

export function startSession(data: {
  plannedWorkMinutes: number;
  plannedBreakMinutes: number;
  linkedTaskId?: number;
}) {
  return prisma.pomodoroSession.create({
    data: {
      plannedWorkMinutes: data.plannedWorkMinutes,
      plannedBreakMinutes: data.plannedBreakMinutes,
      linkedTaskId: data.linkedTaskId,
    },
  });
}

export async function completeSession(id: number, actualWorkSeconds: number) {
  const session = await prisma.pomodoroSession.findUnique({ where: { id } });
  if (!session) throw new AppError(404, "Session not found");
  if (session.completed) throw new AppError(409, "Session already completed");

  const points = pomodoroPointsForDuration(actualWorkSeconds);

  const result = await prisma.$transaction(async (tx) => {
    const updated = await tx.pomodoroSession.update({
      where: { id },
      data: {
        completed: true,
        endedAt: new Date(),
        actualWorkSeconds,
        pointsAwarded: points,
      },
    });
    const profile = await awardPoints(points, tx);
    return { session: updated, profile };
  });

  return { session: result.session, pointsAwarded: points, newBalance: result.profile.currentBalance };
}

export async function cancelSession(id: number, actualWorkSeconds?: number) {
  const session = await prisma.pomodoroSession.findUnique({ where: { id } });
  if (!session) throw new AppError(404, "Session not found");
  if (session.completed) throw new AppError(409, "Session already completed");

  return prisma.pomodoroSession.update({
    where: { id },
    data: { endedAt: new Date(), actualWorkSeconds },
  });
}
