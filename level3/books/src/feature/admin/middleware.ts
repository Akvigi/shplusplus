import type { NextFunction, Request, Response } from "express";
import { checkAdminAuthorization } from "./helpers.ts";

export const adminAuthMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const credential = req.headers.authorization;
  if (typeof credential === "string" && checkAdminAuthorization(credential)) {
    return next();
  }

  res
    .status(401)
    .set({
      "WWW-Authenticate": 'realm="Admin"',
    })
    .send();
};
