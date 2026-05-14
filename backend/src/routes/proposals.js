import { Router } from "express";
import { z } from "zod";

import {
  createProposalMetadata,
  getProposalById,
  listProposals,
  updateProposalMetadata
} from "../services/proposalStore.js";

export const proposalRouter = Router();

const metadataSchema = z.object({
  title: z.string().trim().min(3).max(120),
  summary: z.string().trim().min(10).max(600),
  body: z.string().trim().min(20).max(6000),
  proposer: z.string().trim().min(3).max(120),
  tags: z.array(z.string().trim().min(2).max(32)).max(8).default([])
});

proposalRouter.get("/", (req, res) => {
  const status = typeof req.query.status === "string" ? req.query.status : undefined;
  res.json({ proposals: listProposals({ status }) });
});

proposalRouter.get("/:id", (req, res) => {
  const proposal = getProposalById(req.params.id);
  if (!proposal) {
    return res.status(404).json({ error: "NotFound", message: "Proposal not found" });
  }

  return res.json({ proposal });
});

proposalRouter.post("/", (req, res, next) => {
  try {
    const input = metadataSchema.parse(req.body);
    const proposal = createProposalMetadata(input);
    return res.status(201).json({ proposal });
  } catch (error) {
    return next(error);
  }
});

proposalRouter.patch("/:id", (req, res, next) => {
  try {
    const input = metadataSchema.partial().parse(req.body);
    const proposal = updateProposalMetadata(req.params.id, input);

    if (!proposal) {
      return res.status(404).json({ error: "NotFound", message: "Proposal not found" });
    }

    return res.json({ proposal });
  } catch (error) {
    return next(error);
  }
});
