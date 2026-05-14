import { ZodError } from "zod";

export function errorHandler(error, _req, res, _next) {
  if (error instanceof ZodError) {
    return res.status(400).json({
      error: "ValidationError",
      details: error.errors.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message
      }))
    });
  }

  const status = error.statusCode || 500;
  const message = status === 500 ? "Internal server error" : error.message;

  return res.status(status).json({
    error: error.name || "ServerError",
    message
  });
}
