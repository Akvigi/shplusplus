import type { Request } from "express";
import { z } from "zod";
import { bookSearchSchema } from "./schema.ts";
import { ServerError } from "../../shared/error.type.ts";

export interface BookRowData {
  name: string;
  author: string;
  year: number;
  id: string;
  image: string | null;
  clicks: number;
  description: string | null;
  pages: number;
  isbn: string | null;
  softDelete: 0 | 1;
  createdAt: Date;
}
export type SearchBookData = Pick<
  BookRowData,
  "author" | "name" | "year" | "id" | "image"
>;
export type PageBookData = Pick<
  BookRowData,
  | "name"
  | "author"
  | "year"
  | "id"
  | "image"
  | "pages"
  | "isbn"
  | "description"
  | "clicks"
>;

export interface CreateBookDataParams {}

export type BookSearch = z.infer<typeof bookSearchSchema>;

export const getBookSearchQuery = (query: Request["query"]): BookSearch => {
  const parsedQuery = bookSearchSchema.safeParse(query);
  if (!parsedQuery.success) {
    throw new ServerError(400, "Invalid query");
  }

  return parsedQuery.data;
};
