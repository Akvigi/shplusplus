declare module "express-session" {
  interface SessionData {
    userId: string | undefined;
  }
}

process.loadEnvFile();
