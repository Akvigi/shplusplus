import { getConfig } from "../config.ts";
import mysql, { type Pool } from "mysql2/promise";

export const createDBPool = (user: string, password: string) => {
  return mysql.createPool({
    user,
    socketPath: "/tmp/mysql.sock",
    password,
    database: getConfig().dbName,
  });
};

const dataBase: Pool = createDBPool(getConfig().dbUser, getConfig().dbPassword);

export default dataBase;
