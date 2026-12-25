import { z } from "zod";
import { numberFromStringSchema } from "../../shared/validation.ts";

export const bookSearchSchema = z.object({
  offset: numberFromStringSchema(z.number().nonnegative().int()),
  search: z.string().trim().min(1).optional(),
  author: z.string().trim().min(1).optional(),
  year: numberFromStringSchema(z.number().positive().int()).optional(),
  page: numberFromStringSchema(z.number().positive().int()).optional(),
});
