import dataBase from "../../db/index.ts";
import type { ResultSetHeader } from "mysql2";

export const queryLinkBookToAuthors = async (
  bookId: string,
  authorIds: string[],
) => {
  const [authorLink] = await dataBase.execute<ResultSetHeader>(
    `
        INSERT INTO books_authors (book_id, author_id)  
          VALUES ${authorIds.map(() => "(?,?)").join(",")};
        `,
    authorIds.flatMap((a) => [bookId, a]),
  );

  return authorLink.affectedRows === authorIds.length;
};
