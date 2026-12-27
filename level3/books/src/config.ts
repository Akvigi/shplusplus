import { z } from "zod";
import {
  numberFromStringSchema,
  portNumberSchema,
} from "./shared/validation.ts";

export const configSchema = z
  .object({
    serverPort: numberFromStringSchema(portNumberSchema()),
    sessionSecret: z.string().nonempty(),
    dbPort: numberFromStringSchema(portNumberSchema()),
    dbUser: z.string().nonempty(),
    dbPassword: z.string().nonempty(),
    dbName: z.string().nonempty(),
    adminUser: z.string().nonempty(),
    adminPassword: z.string().nonempty(),
  })
  .readonly();

export type Config = z.infer<typeof configSchema>;
type ConfigCandidate = Record<keyof Config, string | undefined>;

const rawConfig: ConfigCandidate = {
  serverPort: process.env.SERVER_PORT,
  sessionSecret: process.env.SESSION_SECRET,
  dbPort: process.env.DB_PORT,
  dbUser: process.env.DB_USER,
  dbPassword: process.env.DB_PASSWORD,
  dbName: process.env.DB_NAME,
  adminUser: process.env.ADMIN_USER,
  adminPassword: process.env.ADMIN_PASS,
};
const config = configSchema.safeParse(rawConfig);

if (!config.success) {
  throw new Error(z.prettifyError(config.error));
}

export default config.data;
