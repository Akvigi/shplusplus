import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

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
