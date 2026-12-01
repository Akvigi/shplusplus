import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { checkUserExistsById } from "./db.ts";
import { type NextFunction, type Request, type Response } from "express";

export const checkPassword = (pass: string, stored: string): boolean => {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(pass, salt, 64);
  return timingSafeEqual(candidate, Buffer.from(hash, "hex"));
};

export const hashPassword = (pass: string): string => {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(pass, salt, 64).toString("hex");
  return `${salt}:${hash}`;
};

export const authCheck = (req: Request) => {
  return !req.session.userId || !checkUserExistsById(req.session.userId);
};

export const middlewareAuthCheck = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (authCheck(req)) {
    res.status(401).send({ error: "forbidden" });
  } else {
    next();
  }
};
