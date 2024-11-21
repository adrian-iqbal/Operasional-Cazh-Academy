import {PartnerByIdType} from "@/types/partner";

export type PaymentChannelType = {
  id: string;
  paymentChannel: string;
  name: string;
  type: string;
  transactionType: string;
  feeModel: string;
  fee: number;
  vendor: string;
  status: "active" | "inactive";
  sequence: number;
  availableVendor: string[];
  logo: string;
  minimumAmount: number;
  instructionLink: string | null;
  paymentLink: boolean;
  partner: PartnerByIdType;
};

export type VendorType = {
  id: string;
  _id?: string;
  partnerOverride?: string;
  partnerId?: string;
  name: string;
  type: string;
  settings: string;
  logo: string;
  status: string;
  partner: PartnerByIdType;
};

export type VendorResponseType = {
  count: number;
  data: VendorType[];
};

export type PaymentMethodType = {
  _id?: string;
  id: string;
  name: string;
  type: string;
  code: string;
  logo: string;
  status: string;
  vendors: VendorType[];
};

export type PaymentMethodResponseType = {
  count: number;
  data: PaymentMethodType[];
};

export type TransactionType = {
  _id?: string;
  id: string;
  paymentMethod: PaymentMethodType;
  paymentVendor: VendorType;
  type: string;
  feeModel: string;
  fee: number;
  minimumAmount: number;
  status: string;
  sequence: number;
  instructionLink: string | null;
  paymentLink: boolean;
  partner: PartnerByIdType;
};

export type TransactionResponseType = {
  count: number;
  data: TransactionType[];
};
