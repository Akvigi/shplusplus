import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import dataBase from "../index.ts";
import type { MigrationRow } from "./types.ts";

const files = (await readdir(path.join(import.meta.dirname, "list"))).sort(
  (a, b) => a.localeCompare(b),
);

const migrations = await readFile(
  path.join(import.meta.dirname, "migrations.sql"),
  "utf-8",
);

await dataBase.query(migrations);
const [executedMigrations] = await dataBase.query<MigrationRow[]>(
  "SELECT name FROM executed_migrations",
);

files
  .filter((file) => executedMigrations.some((row) => file === row.name))
  .forEach(async (file) => {
    await dataBase.query(
      await readFile(path.join(import.meta.dirname, file), "utf-8"),
    );
    await dataBase.query(`INSERT INTO executed_migrations (name) VALUES (?)`, [
      file,
    ]);
  });
