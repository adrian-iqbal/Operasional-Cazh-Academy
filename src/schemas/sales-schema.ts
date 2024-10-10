import { z } from "zod";

export const salesSchema = z.object({
  name: z.string({ required_error: "Name is required" }),
  email: z.string({ required_error: "Email is required" }),
  phoneNumber: z.string({ required_error: "Phone number is required" }),
  status: z.string({ required_error: "Status is required" }),
  permissions: z.array(z.string({ required_error: "Permissions is required" })),
});
