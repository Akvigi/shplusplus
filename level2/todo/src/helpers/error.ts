import type { NextFunction, Request, Response } from "express";

export class ServerError extends Error {
  status: number;
  constructor(status: number, text: string) {
    super(text);
    this.name = "ServerError";
    this.status = status;
  }
}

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
