import { type Pool } from "mysql2/promise";
import config from "../config.ts";
import { createDBPool } from "./connection.ts";

const dataBase: Pool = createDBPool(config.dbUser, config.dbPassword);

export default dataBase;
