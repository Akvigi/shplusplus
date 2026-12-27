import type { NextFunction, Request, Response } from "express";
import { ServerError } from "../../shared/error.type.ts";

export const errorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof ServerError) {
    const error = err as ServerError;

    return res.status(error.status).send({
      error: error.message,
      ok: false,
    });
  }
  console.error(err);
  return res.status(500).send({
    error: "Something went wrong",
    ok: false,
  });
};
