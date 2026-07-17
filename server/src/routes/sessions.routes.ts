import { Router } from "express";
import { asyncHandler } from "../middleware/errorHandler.js";
import * as pomodoroService from "../services/pomodoroService.js";

export const sessionsRouter = Router();

sessionsRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const sessions = await pomodoroService.listSessions(limit);
    res.json(sessions);
  })
);

sessionsRouter.post(
  "/start",
  asyncHandler(async (req, res) => {
    const session = await pomodoroService.startSession(req.body);
    res.status(201).json(session);
  })
);

sessionsRouter.patch(
  "/:id/complete",
  asyncHandler(async (req, res) => {
    const result = await pomodoroService.completeSession(Number(req.params.id), req.body.actualWorkSeconds);
    res.json(result);
  })
);

sessionsRouter.patch(
  "/:id/cancel",
  asyncHandler(async (req, res) => {
    const session = await pomodoroService.cancelSession(Number(req.params.id), req.body.actualWorkSeconds);
    res.json(session);
  })
);
