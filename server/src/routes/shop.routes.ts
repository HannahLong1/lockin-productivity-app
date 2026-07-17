import { Router } from "express";
import { asyncHandler } from "../middleware/errorHandler.js";
import * as shopService from "../services/shopService.js";

export const shopRouter = Router();

shopRouter.get(
  "/items",
  asyncHandler(async (_req, res) => {
    const items = await shopService.listShopItems();
    res.json(items);
  })
);

shopRouter.post(
  "/items/:id/purchase",
  asyncHandler(async (req, res) => {
    const result = await shopService.purchaseItem(Number(req.params.id));
    res.json(result);
  })
);

shopRouter.post(
  "/items/:id/equip",
  asyncHandler(async (req, res) => {
    await shopService.equipItem(Number(req.params.id));
    res.status(204).send();
  })
);

shopRouter.post(
  "/items/:id/unequip",
  asyncHandler(async (req, res) => {
    await shopService.unequipItem(Number(req.params.id));
    res.status(204).send();
  })
);
