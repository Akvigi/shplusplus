import { getConfig } from "../config.ts";
import mysql, { type Pool } from "mysql2/promise";

const dataBase: Pool = mysql.createPool({
  user: getConfig().dbUser,
  socketPath: "/tmp/mysql.sock",
  password: getConfig().dbPassword,
  database: getConfig().dbName,
});

export default dataBase;
