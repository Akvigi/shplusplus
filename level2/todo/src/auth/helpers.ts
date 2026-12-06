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

export const authCheck = async (req: Request) => {
  return (
    !req.session.userId || !(await checkUserExistsById(req.session.userId))
  );
};

export const middlewareAuthCheck = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (await authCheck(req)) {
    res.status(401).send({ error: "forbidden" });
  } else {
    next();
  }
};
