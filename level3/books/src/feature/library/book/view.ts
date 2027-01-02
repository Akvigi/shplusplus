import type { BookSearch, SearchBookData } from "./type.ts";
import { SEARCH_BOOKS_LIMIT } from "./constants.ts";
import { renderPartial } from "../../../views/render.ts";
import type { AuthorData } from "../author/type.ts";
import { prepareBookForSearch } from "./helper.ts";

export const renderBookPagination = async (
  query: BookSearch,
  hasNext: boolean,
) => {
  const searchParams = new URLSearchParams(
    Object.entries(query).map(([k, i]) => [k, String(i)]),
  );
  searchParams.set("offset", String(query.offset - SEARCH_BOOKS_LIMIT));
  const previous =
    query.offset >= SEARCH_BOOKS_LIMIT
      ? await renderPartial("page-link", {
          url: `?${searchParams.toString()}`,
          label: "Назад",
        })
      : null;
  searchParams.set("offset", String(query.offset + SEARCH_BOOKS_LIMIT));
  const next = hasNext
    ? await renderPartial("page-link", {
        url: `?${searchParams.toString()}`,
        label: "Вперед",
      })
    : null;

  return { previous, next };
};

export const renderBookFilterOptionAuthors = async (
  authorsArr: AuthorData[],
  queryAuthor?: string,
): Promise<string> => {
  return (
    await Promise.all(
      authorsArr.map((author) =>
        renderPartial("author-option", {
          author: author.name,
          authorId: author.id,
          selected: queryAuthor === author.id ? "selected" : null,
        }),
      ),
    )
  ).join("");
};

export const renderBookSearchCards = async (data: SearchBookData[]) => {
  return (
    await Promise.all(
      data.map((b) => renderPartial("book-card", prepareBookForSearch(b))),
    )
  ).join("");
};
