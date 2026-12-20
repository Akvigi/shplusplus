import type { RowDataPacket } from "mysql2";

export type MigrationRow = RowDataPacket & { name: string; executedAt: string };
