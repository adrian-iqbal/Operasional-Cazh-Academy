import { z } from "zod";

export const userSchema = z.object({
  name: z.string({ required_error: "Name is required" }),
  email: z.string({ required_error: "Email is required" }),
  phoneNumber: z.string({ required_error: "Phone is required" }),
  status: z.string({ required_error: "Status is required" }),
  allowedPartners: z.string({ required_error: "Allowed Partner is required" }),
  allowedStores: z.string({ required_error: "Allowed Store is required" }),
  showBalanceUser: z.boolean({
    required_error: "Show Balance User is required",
  }),
  permissions: z.array(z.string({ required_error: "Permissions is required" })),
});
