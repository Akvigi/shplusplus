import { z } from "zod";
import { authorRowSchema } from "./schema.ts";

export type AuthorData = z.infer<typeof authorRowSchema>;
