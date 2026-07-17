import { Router } from "express";
import { asyncHandler } from "../middleware/errorHandler.js";
import { getOrCreateProfile } from "../services/currencyService.js";
import { getEquipped } from "../services/shopService.js";

export const profileRouter = Router();

profileRouter.get(
  "/",
  asyncHandler(async (_req, res) => {
    const profile = await getOrCreateProfile();
    const equipped = await getEquipped();
    res.json({
      currentBalance: profile.currentBalance,
      lifetimeEarned: profile.lifetimeEarned,
      equipped,
    });
  })
);
