import { Router } from "express";
import { asyncHandler } from "../middleware/errorHandler.js";
import * as canvasService from "../services/canvasService.js";

export const canvasRouter = Router();

canvasRouter.get(
  "/settings",
  asyncHandler(async (_req, res) => {
    const settings = await canvasService.getSettings();
    res.json(settings);
  })
);

canvasRouter.put(
  "/settings",
  asyncHandler(async (req, res) => {
    const settings = await canvasService.saveSettings(req.body);
    res.json(settings);
  })
);

canvasRouter.delete(
  "/settings",
  asyncHandler(async (_req, res) => {
    const settings = await canvasService.disconnectSettings();
    res.json(settings);
  })
);

canvasRouter.post(
  "/sync",
  asyncHandler(async (_req, res) => {
    const result = await canvasService.syncCanvas();
    res.json(result);
  })
);
