import { UserType } from "./auth";

export type PackageType = {
  id: string;
  name: string;
  description: string;
  maxStore: number;
  maxCashier: number;
  maxProduct: number;
  maxVariant: number;
  expiredDays: number;
  expiredDaysDiscount: number;
  isPublic: boolean;
  isDefault: boolean;
  isDefaultOnboarding: boolean;
  price: number;
  priceDiscount: number;
  status: string;
  type: string;
  createdBy: string;
  deletedBy: string | null;
  deletedAt: string | null;
  createdAt: string;
  createdUser: UserType;
  countPartner: number;
  createdAt: string;
};

export type PackageResponseType = {
  data: PackageType[];
  count: number;
};
