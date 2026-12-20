import type { BookData, BookPageData, BookSearch } from "./type.ts";

export const queryBooks = (query: BookSearch): Promise<BookData[]> => {
  return [];
};

export const queryBook = (query: BookData["id"]): Promise<BookPageData> => {
  return [];
};
