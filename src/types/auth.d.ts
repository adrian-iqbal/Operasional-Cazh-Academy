export type UserType = {
  id: string;
  identifyId: null | string;
  name: string;
  email: string;
  status: "active" | "inactive";
  phoneNumber: string;
  phoneNumberDana: null | string;
  lastChangePassword: null | Date;
  lastAccess: Date;
  kycId: null | Date;
  kycVerifiedStatus: KYCStatus;
  allowedPartners: string[];
  allowedStores: string[];
  showBalance: boolean;
  brand: null | string;
  country: string;
  language: string;
  utcOffset: string;
  googleId: null | string;
  appleId: null | string;
  permissions: string[];
};

export type UserResponseType = {
  count: number;
  data: UserType[];
};

export type KYCStatus = "NEED_KYC" | "WAITING_APPROVAL" | "APPROVED";

export type TokenType = {
  tokenType: string;
  accessToken: string;
  refreshToken: string;
  expiresIn: Date;
};
