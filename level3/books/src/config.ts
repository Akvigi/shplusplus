import { ServerError } from "./feature/app/error.ts";

let checked = false;

export type Config = {
  serverPort: string;
  sessionSecret: string;
  dbPort: string;
  dbUser: string;
  dbPassword: string;
  dbName: string;
  dbMigratorUser: string;
  dbMigratorPassword: string;
};

type ConfigCandidate = Record<keyof Config, string | undefined>;

const checkConfig = (config: ConfigCandidate): config is Config => {
  if (checked) {
    return true;
  }
  if (
    config.sessionSecret &&
    config.serverPort &&
    config.dbName &&
    config.dbPassword &&
    config.dbPort &&
    config.dbMigratorPassword &&
    config.dbMigratorUser
  ) {
    checked = true;
    return true;
  }
  return false;
};

export const getConfig = (): Config => {
  if (!checked) {
    process.loadEnvFile();
  }
  const config: ConfigCandidate = {
    serverPort: process.env.SERVER_PORT,
    sessionSecret: process.env.SESSION_SECRET,
    dbPort: process.env.DB_PORT,
    dbUser: process.env.DB_USER,
    dbPassword: process.env.DB_PASSWORD,
    dbName: process.env.DB_NAME,
    dbMigratorUser: process.env.DB_MIGRATOR_NAME,
    dbMigratorPassword: process.env.DB_MIGRATOR_PASSWORD,
  };

  if (!checkConfig(config)) {
    throw new ServerError(500, "Something went wrong");
  }

  return config;
};
