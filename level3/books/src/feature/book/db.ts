import type {
  BookRowData,
  BookSearch,
  BookStat,
  PageBookData,
  SearchBookData,
} from "./type.ts";
import dataBase from "../../db/index.ts";
import { ServerError } from "../../shared/error.type.ts";
import { rowsPageBookArraySchema, searchBooksArraySchema } from "./schema.ts";
import { escapeLike } from "../../db/helpers.ts";
import type { ResultSetHeader } from "mysql2";

export const queryBooks = async (
  query: BookSearch,
): Promise<SearchBookData[]> => {
  const params: (string | number)[] = [];
  const conditions: string[] = ["softDelete = false"];

  if (query.search) {
    conditions.push(`name LIKE ? ESCAPE '!'`);
    params.push(`%${escapeLike(query.search)}%`);
  }
  if (query.year) {
    conditions.push(`year = ?`);
    params.push(query.year);
  }
  if (query.author) {
    conditions.push(`author LIKE ? ESCAPE '!'`);
    params.push(`%${escapeLike(query.author)}%`);
  }

  const [rows] = await dataBase.execute(
    `
        SELECT id, name, author, year, image from books
        WHERE ${conditions.join(" AND ")}
        LIMIT ${query.limit} OFFSET ${query.offset};
        `,
    params,
  );

  return searchBooksArraySchema.parse(rows);
};

export const queryBook = async (
  id: BookRowData["id"],
): Promise<PageBookData> => {
  const [rows] = await dataBase.execute(
    `
        SELECT id, name, author, year, pages, image, description, isbn from books
        WHERE id = ? AND softDelete = false
        `,
    [id],
  );

  const [book] = rowsPageBookArraySchema.parse(rows);

  if (!book) {
    throw new ServerError(404, "No data");
  }

  return book;
};

export const queryBookStatCounter = async (
  id: string,
  field: BookStat,
): Promise<boolean> => {
  const [result] = await dataBase.execute<ResultSetHeader>(
    `
    UPDATE books
    SET ${field} = ${field} + 1
    WHERE id = ? AND softDelete = false;
   `,
    [id],
  );

  if (result.affectedRows > 1) {
    throw new ServerError(500, "Something went wrong");
  }

  return result.affectedRows > 0;
};
