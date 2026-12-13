import { ServerError } from "./helpers/error.ts";

process.loadEnvFile();

let checked = false;

export type Config = {
  serverPort: string;
  sessionSecret: string;
  mongoUsername: string;
  mongoPass: string;
  mongoName: string;
  mongoUri: string;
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
    config.mongoUsername &&
    config.mongoPass &&
    config.mongoName &&
    config.mongoUri
  ) {
    checked = true;
    return true;
  }
  return false;
};

export const getConfig = (): Config => {
  const config = {
    serverPort: process.env.SERVER_PORT,
    sessionSecret: process.env.SESSION_SECRET,
    mongoUsername: process.env.MONGODB_USERNAME,
    mongoPass: process.env.MONGODB_PASSWORD,
    mongoName: process.env.MONGODB_NAME,
    mongoUri: process.env.MONGODB_URI,
  };

  if (!checkConfig(config)) {
    throw new ServerError(500, "Something went wrong");
  }

  return config;
};
