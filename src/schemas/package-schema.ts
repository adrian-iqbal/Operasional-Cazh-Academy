import { z } from "zod";

export const packageSchema = z.object({
  name: z.string({ required_error: "Name is required" }),
  type: z.string({ required_error: "Type is required" }),
  description: z.string({ required_error: "Description is required" }),
  maxStore: z.number({ required_error: "Max Store is required" }),
  maxCashier: z.number({ required_error: "Max Cashier is required" }),
  maxProduct: z.number({ required_error: "Max Product is required" }),
  maxVariant: z.number({ required_error: "Max Variant is required" }),
  expiredDays: z.number({ required_error: "Expired Days is required" }),
  expiredDaysDiscount: z.number({
    required_error: "Expired Days Discount is required",
  }),
  price: z.number({ required_error: "Price is required" }),
  priceDiscount: z.number({ required_error: "Price Discount is required" }),
  status: z.string({ required_error: "Status is required" }),
  isPublic: z.boolean({ required_error: "Is Public is required" }),
  isDefault: z.boolean({ required_error: "Is Default is required" }),
  isDefaultOnboarding: z.boolean().optional(),
});
