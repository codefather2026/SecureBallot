import { Router } from "express";

import { getContractSnapshot } from "../services/contractSync.js";

export const syncRouter = Router();

syncRouter.get("/contract", async (_req, res, next) => {
  try {
    const snapshot = await getContractSnapshot();
    res.json({ snapshot });
  } catch (error) {
    next(error);
  }
});
