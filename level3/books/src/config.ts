import { ServerError } from "./feature/app/error.ts";

let checked = false;

export type Config = {
  serverPort: string;
  sessionSecret: string;
  dbPort: string;
  dbUser: string;
  dbPassword: string;
  dbName: string;
};

const checkConfig = (
  config: Record<keyof Config, string | undefined>,
): config is Config => {
  if (checked) {
    return true;
  }
  if (
    config.sessionSecret &&
    config.serverPort &&
    config.dbName &&
    config.dbPassword &&
    config.dbPort &&
    config.dbPort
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
  const config = {
    serverPort: process.env.SERVER_PORT,
    sessionSecret: process.env.SESSION_SECRET,
    dbPort: process.env.DB_PORT,
    dbUser: process.env.DB_USER,
    dbPassword: process.env.DB_PASSWORD,
    dbName: process.env.DB_NAME,
  };

  if (!checkConfig(config)) {
    throw new ServerError(500, "Something went wrong");
  }

  return config;
};
