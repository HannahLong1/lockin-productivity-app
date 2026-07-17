import { TaskSource } from "@prisma/client";
import { prisma } from "../lib/prismaClient.js";
import { AppError } from "../lib/AppError.js";
import {
  fetchActiveCourses,
  fetchAssignmentsForCourse,
  validateCanvasCredentials,
} from "../lib/canvasApiClient.js";

async function getOrCreateSettings() {
  const existing = await prisma.canvasSettings.findUnique({ where: { id: 1 } });
  if (existing) return existing;
  return prisma.canvasSettings.create({ data: { id: 1 } });
}

export async function getSettings() {
  const settings = await getOrCreateSettings();
  return {
    domain: settings.domain,
    hasToken: Boolean(settings.accessToken),
    lastSyncedAt: settings.lastSyncedAt,
    syncEnabled: settings.syncEnabled,
  };
}

export async function saveSettings(data: { domain: string; accessToken: string; syncEnabled?: boolean }) {
  try {
    await validateCanvasCredentials(data.domain, data.accessToken);
  } catch {
    throw new AppError(400, "Could not validate Canvas domain/token. Check both and try again.");
  }

  await prisma.canvasSettings.upsert({
    where: { id: 1 },
    update: { domain: data.domain, accessToken: data.accessToken, syncEnabled: data.syncEnabled ?? true },
    create: { id: 1, domain: data.domain, accessToken: data.accessToken, syncEnabled: data.syncEnabled ?? true },
  });

  return getSettings();
}

export async function disconnectSettings() {
  await prisma.canvasSettings.upsert({
    where: { id: 1 },
    update: { domain: null, accessToken: null, lastSyncedAt: null },
    create: { id: 1, domain: null, accessToken: null },
  });
  return getSettings();
}

export async function syncCanvas() {
  const settings = await getOrCreateSettings();
  if (!settings.domain || !settings.accessToken) {
    throw new AppError(400, "Canvas is not connected. Add a domain and access token in Settings first.");
  }
  if (!settings.syncEnabled) {
    throw new AppError(400, "Canvas sync is disabled in Settings.");
  }

  const courses = await fetchActiveCourses(settings.domain, settings.accessToken);

  const seenAssignmentIds = new Set<string>();
  let created = 0;
  let updated = 0;

  for (const course of courses) {
    const assignments = await fetchAssignmentsForCourse(settings.domain, settings.accessToken, course.id);
    for (const assignment of assignments) {
      const canvasAssignmentId = String(assignment.id);
      seenAssignmentIds.add(canvasAssignmentId);

      const existing = await prisma.task.findUnique({ where: { canvasAssignmentId } });
      if (existing) {
        await prisma.task.update({
          where: { canvasAssignmentId },
          data: {
            title: assignment.name,
            dueDate: assignment.due_at ? new Date(assignment.due_at) : null,
            canvasHtmlUrl: assignment.html_url,
            canvasCourseName: course.name,
            archivedFromCanvas: false,
          },
        });
        updated++;
      } else {
        await prisma.task.create({
          data: {
            title: assignment.name,
            dueDate: assignment.due_at ? new Date(assignment.due_at) : null,
            source: TaskSource.CANVAS,
            canvasAssignmentId,
            canvasCourseId: String(course.id),
            canvasCourseName: course.name,
            canvasHtmlUrl: assignment.html_url,
          },
        });
        created++;
      }
    }
  }

  const staleCanvasTasks = await prisma.task.findMany({
    where: { source: TaskSource.CANVAS, archivedFromCanvas: false },
  });
  let archived = 0;
  for (const task of staleCanvasTasks) {
    if (task.canvasAssignmentId && !seenAssignmentIds.has(task.canvasAssignmentId)) {
      await prisma.task.update({ where: { id: task.id }, data: { archivedFromCanvas: true } });
      archived++;
    }
  }

  const lastSyncedAt = new Date();
  await prisma.canvasSettings.update({ where: { id: 1 }, data: { lastSyncedAt } });

  return { created, updated, archived, lastSyncedAt };
}
