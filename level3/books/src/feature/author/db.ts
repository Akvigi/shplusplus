import type { AuthorData } from "./type.ts";
import dataBase from "../../db/index.ts";
import { authorArraySchema } from "./schema.ts";

export const queryAuthors = async (ids?: string[]): Promise<AuthorData[]> => {
  const [rows] = await dataBase.execute(
    `
        SELECT id, name from authors ORDER BY name;
        `,
    ids,
  );

  return authorArraySchema.parse(rows);
};
