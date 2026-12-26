import { z } from "zod";
import { numberFromStringSchema } from "../../shared/validation.ts";

export const bookSearchSchema = z.object({
  offset: numberFromStringSchema(z.number().nonnegative().int()),
  limit: numberFromStringSchema(z.number().nonnegative().int().max(40)),
  search: z.string().trim().min(1).optional(),
  author: z.string().trim().min(1).optional(),
  year: numberFromStringSchema(z.number().positive().int()).optional(),
});

export const bookRowSchema = z.object({
  name: z.string(),
  author: z.string(),
  year: z.number().int().positive(),
  id: z.uuid(),
  image: z.string().nullable(),
  clicks: z.number().int().nonnegative(),
  views: z.number().int().nonnegative(),
  description: z.string().nullable(),
  pages: z.number().int().positive(),
  isbn: z.string().nullable(),
  softDelete: z.literal([0, 1]),
  createdAt: z.date(),
});

export const searchBookDataSchema = bookRowSchema.pick({
  author: true,
  name: true,
  year: true,
  id: true,
  image: true,
});
export const pageBookDataSchema = bookRowSchema.pick({
  author: true,
  name: true,
  year: true,
  id: true,
  image: true,
  pages: true,
  isbn: true,
  description: true,
});

export const searchBooksArraySchema = z.array(searchBookDataSchema);
export const rowsPageBookArraySchema = z.array(pageBookDataSchema).max(1);
