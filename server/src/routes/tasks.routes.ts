import { Router } from "express";
import { TaskSource } from "@prisma/client";
import { asyncHandler } from "../middleware/errorHandler.js";
import * as taskService from "../services/taskService.js";

export const tasksRouter = Router();

tasksRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    const completed =
      req.query.completed === "true" ? true : req.query.completed === "false" ? false : undefined;
    const source =
      req.query.source === "MANUAL" || req.query.source === "CANVAS"
        ? (req.query.source as TaskSource)
        : undefined;
    const tasks = await taskService.listTasks({ completed, source });
    res.json(tasks);
  })
);

tasksRouter.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const task = await taskService.getTask(Number(req.params.id));
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(task);
  })
);

tasksRouter.post(
  "/",
  asyncHandler(async (req, res) => {
    const task = await taskService.createManualTask(req.body);
    res.status(201).json(task);
  })
);

tasksRouter.patch(
  "/:id",
  asyncHandler(async (req, res) => {
    const task = await taskService.updateTask(Number(req.params.id), req.body);
    res.json(task);
  })
);

tasksRouter.patch(
  "/:id/complete",
  asyncHandler(async (req, res) => {
    const result = await taskService.completeTask(Number(req.params.id));
    res.json(result);
  })
);

tasksRouter.patch(
  "/:id/uncomplete",
  asyncHandler(async (req, res) => {
    const result = await taskService.uncompleteTask(Number(req.params.id));
    res.json(result);
  })
);

tasksRouter.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    await taskService.deleteTask(Number(req.params.id));
    res.status(204).send();
  })
);
