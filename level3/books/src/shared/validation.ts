import { z } from "zod";

export const numberFromStringSchema = (schema: z.ZodNumber) =>
  z.string().trim().min(1).transform(Number).pipe(schema);
export const portNumberSchema = () =>
  z.number().int().positive().min(1000).max(10000);
