import type {
  BookRowData,
  BookSearch,
  PageBookData,
  SearchBookData,
} from "./type.ts";

export const queryBooks = (query: BookSearch): Promise<SearchBookData[]> => {
  return [];
};

export const queryBook = (query: BookRowData["id"]): Promise<PageBookData> => {
  return [];
};
