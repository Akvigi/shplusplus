import mysql from "mysql2/promise";
import config from "../config.ts";

export const createDBPool = (user: string, password: string) => {
  return mysql.createPool({
    user,
    socketPath: "/tmp/mysql.sock",
    password,
    database: config.dbName,
  });
};
