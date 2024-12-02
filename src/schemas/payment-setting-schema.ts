import { z } from "zod";

export const paymentChannelSchema = z.object({
  instructionLink: z.string({ required_error: "Instruction link is required" }),
  feeModel: z.string({ required_error: "Fee model is required" }),
  vendor: z.string({ required_error: "Vendor is required" }),
  status: z.string({ required_error: "Status is required" }),
  minimumAmount: z.number({ required_error: "Minimum amount is required" }),
  sequence: z.number({ required_error: "Sequence is required" }),
  fee: z.number({ required_error: "Fee is required" }),
});

export const vendorSchema = z.object({
  name: z.string({ required_error: "Name is required" }),
  type: z.string({ required_error: "Type is required" }),
  status: z.string({ required_error: "Status is required" }),
  settings: z.string({ required_error: "Setting is required" }),
  logo: z.string().optional(),
});

export const paymentMethodSchema = z.object({
  code: z.string({ required_error: "Code is required" }),
  name: z.string({ required_error: "Name is required" }),
  type: z.string({ required_error: "Type is required" }),
  logo: z.string().optional(),
  status: z.string({ required_error: "Status is required" }),
  vendorIds: z.array(z.string()).nonempty({ message: "Vendor is required" }),
});

export const transactionSchema = z.object({
  type: z.string({ required_error: "Type is required" }),
  paymentMethodId: z.string({ required_error: "Payment method is required" }),
  paymentVendorId: z.string({ required_error: "Payment vendor is required" }),
  sequence: z.number({ required_error: "Sequence is required" }),
  minimumAmount: z.number({ required_error: "Minimum amount is required" }),
  fee: z.number({ required_error: "Fee is required" }),
  feeModel: z.string({ required_error: "Fee model is required" }),
  status: z.string({ required_error: "Status is required" }),
  instructionLink: z.string().optional(),
  paymentLink: z.boolean().optional(),
});

export const partnerTransactionSchema = z.object({
  paymentMethodId: z.string({ required_error: "Payment method is required" }),
  paymentVendorId: z.string({ required_error: "Payment vendor is required" }),
  sequence: z.number({ required_error: "Sequence is required" }),
  minimumAmount: z.number({ required_error: "Minimum amount is required" }),
  fee: z.number({ required_error: "Fee is required" }),
  feeModel: z.string({ required_error: "Fee model is required" }),
  status: z.string({ required_error: "Status is required" }),
  instructionLink: z.string().optional(),
  paymentLink: z.boolean().optional(),
  type: z.string({ required_error: "Type is required" }),
});
