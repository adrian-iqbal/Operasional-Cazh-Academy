import { z } from "zod";

export const clientSchema = z.object({
  name: z.string({ required_error: "Name is required" }),
  expiration: z.number({ required_error: "Expiration is required" }),
  apiKey: z.string().optional(),
  apiSecret: z.string().optional(),
});
