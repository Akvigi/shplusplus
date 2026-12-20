import { ServerError } from "../app/error.ts";
import type { Request } from "express";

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
export interface BookSearch {
  offset: number;
  search?: string;
  author?: string;
  year?: number;
  page?: number;
}

export const getBookSearchQuery = (query: Request["query"]): BookSearch => {
  if (!("offset" in query) || isNaN(Number(query.offset))) {
    throw new ServerError(400, "Invalid query");
  }

  return {
    search: typeof query.search === "string" ? query.search : undefined,
    author: typeof query.author === "string" ? query.author : undefined,
    offset: Number(query.offset),
    year: query.year ? Number(query.year) : undefined,
    page: query.page ? Number(query.page) : undefined,
  };
};
