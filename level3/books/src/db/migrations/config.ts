import { z } from "zod";

const configSchema = z
  .object({
    dbMigratorUser: z.string().nonempty(),
    dbMigratorPassword: z.string().nonempty(),
  })
  .readonly();

type Config = z.infer<typeof configSchema>;
type ConfigCandidate = Record<keyof Config, string | undefined>;

const rawConfig: ConfigCandidate = {
  dbMigratorUser: process.env.DB_MIGRATOR_NAME,
  dbMigratorPassword: process.env.DB_MIGRATOR_PASSWORD,
};
const config = configSchema.safeParse(rawConfig);

if (!config.success) {
  throw new Error(z.prettifyError(config.error));
}

export default config.data;
