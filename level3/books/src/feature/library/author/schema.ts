import { z } from "zod";

export const authorRowSchema = z.object({
  name: z.string(),
  id: z.uuid(),
});

export const authorArraySchema = z.array(authorRowSchema);
