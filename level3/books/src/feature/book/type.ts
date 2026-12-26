import type { Request } from "express";
import { z } from "zod";
import {
  bookRowSchema,
  bookSearchSchema,
  pageBookDataSchema,
  searchBookDataSchema,
} from "./schema.ts";
import { ServerError } from "../../shared/error.type.ts";

export type BookRowData = z.infer<typeof bookRowSchema>;
export type SearchBookData = z.infer<typeof searchBookDataSchema>;
export type PageBookData = z.infer<typeof pageBookDataSchema>;

export type BookStat = "clicks" | "views";

export interface CreateBookDataParams {}

export type BookSearch = z.infer<typeof bookSearchSchema>;

export const getBookSearchQuery = (query: Request["query"]): BookSearch => {
  const parsedQuery = bookSearchSchema.safeParse(query);
  if (!parsedQuery.success) {
    throw new ServerError(400, "Invalid query");
  }

  return parsedQuery.data;
};

export const getBookId = (req: Request) => {
  const id = z.uuid().safeParse(req.params.id);

  if (!id.success) {
    throw new ServerError(400, "Invalid book id");
  }

  return id.data;
};
