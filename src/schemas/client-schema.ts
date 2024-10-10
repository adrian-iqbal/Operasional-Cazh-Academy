import { z } from "zod";

export const clientSchema = z.object({
  name: z.string({ required_error: "Name is required" }),
  expiration: z.number({ required_error: "Expiration is required" }),
  apiKey: z.string({ required_error: "API Key is required" }),
  apiSecret: z.string({ required_error: "API Secret is required" }),
});
