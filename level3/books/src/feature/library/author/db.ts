import type { AuthorData } from "./type.ts";
import dataBase from "../../../db/index.ts";
import { authorArraySchema } from "./schema.ts";
import type { ResultSetHeader } from "mysql2";

export const queryAuthors = async (ids?: string[]): Promise<AuthorData[]> => {
  const filter = `WHERE name in (${ids?.map(() => "?").join(",")})`;
  const [rows] = await dataBase.execute(
    `
        SELECT id, name 
        from authors
        ${ids && ids.length ? filter : ""}
        ORDER BY name;
        `,
    ids,
  );

  return authorArraySchema.parse(rows);
};

export const queryAddAuthors = async (authors: string[]) => {
  const newAuthors = authors.map((i) => ({
    name: i,
    id: crypto.randomUUID(),
  }));
  const [result] = await dataBase.execute<ResultSetHeader>(
    `
        INSERT INTO authors (id, name)  
          VALUES ${authors.flatMap(() => "(?, ?)").join(",")};
        `,
    newAuthors.flatMap((a) => [a.id, a.name]),
  );

  return { newAuthors, success: result.affectedRows === authors.length };
};
