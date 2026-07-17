import express from "express";
import cors from "cors";
import { tasksRouter } from "./routes/tasks.routes.js";
import { canvasRouter } from "./routes/canvas.routes.js";
import { sessionsRouter } from "./routes/sessions.routes.js";
import { profileRouter } from "./routes/profile.routes.js";
import { shopRouter } from "./routes/shop.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/tasks", tasksRouter);
  app.use("/api/canvas", canvasRouter);
  app.use("/api/sessions", sessionsRouter);
  app.use("/api/profile", profileRouter);
  app.use("/api/shop", shopRouter);

  app.use(errorHandler);

  return app;
}
