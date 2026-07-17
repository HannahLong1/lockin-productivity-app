import { TaskSource } from "@prisma/client";
import { prisma } from "../lib/prismaClient.js";
import { AppError } from "../lib/AppError.js";
import { CANVAS_TASK_COMPLETE, MANUAL_TASK_COMPLETE } from "../config/points.config.js";
import { awardPoints, getOrCreateProfile, revokePoints } from "./currencyService.js";

export interface ListTasksFilter {
  completed?: boolean;
  source?: TaskSource;
}

export function listTasks(filter: ListTasksFilter) {
  return prisma.task.findMany({
    where: {
      ...(filter.completed !== undefined ? { completed: filter.completed } : {}),
      ...(filter.source ? { source: filter.source } : {}),
    },
    orderBy: [{ completed: "asc" }, { dueDate: "asc" }],
  });
}

export function getTask(id: number) {
  return prisma.task.findUnique({ where: { id } });
}

export function createManualTask(data: { title: string; description?: string; dueDate?: string }) {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      source: TaskSource.MANUAL,
    },
  });
}

export async function updateTask(
  id: number,
  data: { title?: string; description?: string; dueDate?: string | null }
) {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) throw new AppError(404, "Task not found");
  if (task.source === TaskSource.CANVAS) {
    throw new AppError(403, "Canvas-sourced tasks cannot be edited locally");
  }
  return prisma.task.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      dueDate: data.dueDate === undefined ? undefined : data.dueDate ? new Date(data.dueDate) : null,
    },
  });
}

export async function deleteTask(id: number) {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) throw new AppError(404, "Task not found");
  if (task.source === TaskSource.CANVAS) {
    throw new AppError(403, "Canvas-sourced tasks cannot be deleted; they will archive on next sync");
  }
  await prisma.task.delete({ where: { id } });
}

export async function completeTask(id: number) {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) throw new AppError(404, "Task not found");
  if (task.completed) throw new AppError(409, "Task already completed");

  const points = task.source === TaskSource.CANVAS ? CANVAS_TASK_COMPLETE : MANUAL_TASK_COMPLETE;

  const result = await prisma.$transaction(async (tx) => {
    const updated = await tx.task.update({
      where: { id },
      data: { completed: true, completedAt: new Date(), pointsAwarded: points },
    });
    const profile = await awardPoints(points, tx);
    return { task: updated, profile };
  });

  return { task: result.task, pointsAwarded: points, newBalance: result.profile.currentBalance };
}

export async function uncompleteTask(id: number) {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) throw new AppError(404, "Task not found");
  if (!task.completed) throw new AppError(409, "Task is not completed");

  const pointsToRevoke = task.pointsAwarded ?? 0;

  const result = await prisma.$transaction(async (tx) => {
    const updated = await tx.task.update({
      where: { id },
      data: { completed: false, completedAt: null, pointsAwarded: null },
    });
    const profile = await revokePoints(pointsToRevoke, tx);
    return { task: updated, profile };
  });

  return { task: result.task, pointsRevoked: pointsToRevoke, newBalance: result.profile.currentBalance };
}

export async function ensureProfileExists() {
  await getOrCreateProfile();
}
