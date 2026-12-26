import type { PageBookData } from "./type.ts";

export const prepareBookForPage = (book: PageBookData): PageBookData => {
  return {
    ...book,
    image: book.image || "/images/books/no-cover.svg",
    isbn: book.isbn || "-",
  };
};
