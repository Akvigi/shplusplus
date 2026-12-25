import type { RowDataPacket } from "mysql2";

export type DbRows<T> = (RowDataPacket & T)[];
