import cors from "cors";
import express from "express";
import helmet from "helmet";

import { errorHandler } from "./middleware/errorHandler.js";
import { proposalRouter } from "./routes/proposals.js";
import { syncRouter } from "./routes/sync.js";

export function createApp(config) {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: config.frontendOrigin }));
  app.use(express.json({ limit: "64kb" }));

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: "secureballot-api" });
  });

  app.use("/api/proposals", proposalRouter);
  app.use("/api/sync", syncRouter);
  app.use(errorHandler);

  return app;
}
