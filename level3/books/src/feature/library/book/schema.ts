import { z } from "zod";
import { numberFromStringSchema } from "../../../shared/validation.ts";

export const bookSearchSchema = z.object({
  offset: numberFromStringSchema(z.number().nonnegative().int()).default(0),
  search: z.string().trim().min(1).optional(),
  author: z.uuid().optional(),
  year: numberFromStringSchema(z.number().positive().int()).optional(),
});

export const bookRowSchema = z.object({
  name: z.string(),
  year: numberFromStringSchema(z.number().int().positive()),
  id: z.uuid(),
  image: z.string().nullable().optional(),
  clicks: numberFromStringSchema(z.number().int().nonnegative()),
  views: numberFromStringSchema(z.number().int().nonnegative()),
  description: z.string().nullable(),
  pages: numberFromStringSchema(z.number().int().positive()),
  isbn: z.string().nullable(),
  softDelete: z.literal([0, 1]),
  createdAt: z.date(),
});

export const searchBookDataSchema = bookRowSchema
  .pick({
    name: true,
    year: true,
    id: true,
    image: true,
  })
  .extend({
    authors: z.array(z.string()),
  });
export const pageBookDataSchema = bookRowSchema
  .pick({
    name: true,
    year: true,
    id: true,
    image: true,
    pages: true,
    isbn: true,
    description: true,
  })
  .extend({
    authors: z.array(z.string()),
  });
export const createBookParams = bookRowSchema
  .pick({
    name: true,
    year: true,
    image: true,
    pages: true,
    isbn: true,
    description: true,
  })
  .extend({
    authors: z.array(z.string().nonempty()).default([]),
  });

export const searchBooksArraySchema = z.array(searchBookDataSchema);
export const rowsPageBookArraySchema = z.array(pageBookDataSchema).max(1);
