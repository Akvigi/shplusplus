import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { createDBPool } from "../index.ts";
import type { MigrationRow } from "./types.ts";
import type { RowDataPacket } from "mysql2";
import { getConfig } from "../../config.ts";

const db = createDBPool(
  getConfig().dbMigratorUser,
  getConfig().dbMigratorPassword,
);
try {
  const files = (await readdir(path.join(import.meta.dirname, "list"))).sort(
    (a, b) => a.localeCompare(b),
  );

  const migrations = await readFile(
    path.join(import.meta.dirname, "migrations.sql"),
    "utf-8",
  );

  await db.query(migrations);
  const [executedMigrations] = await db.query<
    (RowDataPacket & Pick<MigrationRow, "name">)[]
  >("SELECT name FROM executed_migrations");

  const filesToExecute = files.filter(
    (file) =>
      !executedMigrations.some((row) => file === row.name) &&
      file.includes(".sql"),
  );

  for (const file of filesToExecute) {
    await db.query(
      await readFile(path.join(import.meta.dirname, "list", file), "utf-8"),
    );
    await db.query(`INSERT INTO executed_migrations (name) VALUES (?)`, [file]);
    console.log(file, "success");
  }
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  await db.end();
}
