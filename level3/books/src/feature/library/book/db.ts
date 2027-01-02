import type {
  BookRowData,
  BookSearch,
  BookStat,
  CreateBookDataParams,
  PageBookData,
  SearchBookData,
} from "./type.ts";
import dataBase from "../../../db/index.ts";
import { ServerError } from "../../../shared/error.type.ts";
import { rowsPageBookArraySchema, searchBooksArraySchema } from "./schema.ts";
import { escapeLike } from "../../../db/helpers.ts";
import type { ResultSetHeader } from "mysql2";
import { SEARCH_BOOKS_LIMIT } from "./constants.ts";

export const queryBooks = async (
  query: BookSearch,
): Promise<{ data: SearchBookData[]; hasNext: boolean }> => {
  const params: (string | number)[] = [],
    conditions: string[] = ["softDelete = false"];

  if (query.search) {
    conditions.push(`b.name LIKE ? ESCAPE '!'`);
    params.push(`%${escapeLike(query.search)}%`);
  }
  if (query.year) {
    conditions.push(`b.year = ?`);
    params.push(query.year);
  }
  if (query.author) {
    conditions.push(`EXISTS (
      SELECT 1
      FROM books_authors as ba
      WHERE ba.author_id = ? AND ba.book_id = b.id
    )`);
    params.push(query.author);
  }

  const [rows] = await dataBase.execute(
      `
        SELECT b.id, b.name, b.year, b.image,
               JSON_ARRAYAGG(a.name) as authors
        FROM books AS b
         LEFT JOIN books_authors as b_a ON b_a.book_id = b.id
         LEFT JOIN authors as a ON b_a.author_id = a.id
        WHERE ${conditions.join(" AND ")}
        GROUP BY b.id, b.createdAt
        ORDER BY b.createdAt DESC, b.id DESC
        LIMIT ${SEARCH_BOOKS_LIMIT + 1} OFFSET ${query.offset};
        `,
      params,
    ),
    data = searchBooksArraySchema.parse(rows);

  return {
    data: data.slice(0, SEARCH_BOOKS_LIMIT),
    hasNext: data.length > SEARCH_BOOKS_LIMIT,
  };
};

export const queryBook = async (
  id: BookRowData["id"],
): Promise<PageBookData> => {
  const [rows] = await dataBase.execute(
      `
        SELECT 
          b.id, b.name, b.year, b.pages, b.image, b.description, b.isbn,
          JSON_ARRAYAGG(authors.name) as authors
        FROM books as b
        INNER JOIN books_authors ON b.id = books_authors.book_id
        INNER JOIN authors ON books_authors.author_id = authors.id
        WHERE b.id = ? AND softDelete = false
        GROUP BY b.id;
        `,
      [id],
    ),
    [book] = rowsPageBookArraySchema.parse(rows);

  if (!book) {
    throw new ServerError(404, "No data");
  }

  return book;
};

export const queryAddBook = async (
  bookData: CreateBookDataParams,
): Promise<{ ok: boolean; id: string }> => {
  const { name, year, pages, image, description, isbn } = bookData,
    id = crypto.randomUUID(),
    [bookRes] = await dataBase.execute<ResultSetHeader>(
      `
        INSERT INTO books (id, name, year, pages, image, description, isbn)  
          VALUES (?, ?, ?, ?, ?, ?, ?);
        `,
      [id, name, year, pages, image || null, description, isbn],
    );

  return { ok: bookRes.affectedRows > 0, id };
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
