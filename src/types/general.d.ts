export type ResponseType<T> = {
  status: boolean;
  code: number;
  errors?: {
    field: string;
    location: string;
    messages: string[];
  }[];
  message: string;
  data: T;
};

export type SearchParamsType = {
  [key: string]: string | undefined;
};

export type ErrorResponseType = {
  code: number;
  message: string;
  errors?: {
    field: string;
    location: string;
    messages: string[];
  }[];
};

export type SettingType = {
  withdrawBankFee: number;
  minimumTopupPartnerCard: number;
  footerPrinter: string;
  tolerancePackageExpiredDays: number;
  commisionInvitationPartnerFromPartner: number;
  minimumWithdrawCazhboxPartner: number;
  minimumTopupCazhboxViaVA: number;
  feeTopupCazhboxViaVA: number;
  feeTransferCazhbox: number;
  showAdsForFreeUser: boolean;
  smsVendor: string;
  whatsappVendor: string;
  availableVa: string[];
  availableEwallet: string[];
  mdrOVOBasic: number;
  mdrOVOPaid: number;
  mdrGOPAYBasic: number;
  mdrGOPAYPaid: number;
  mdrLINKAJABasic: number;
  mdrLINKAJAPaid: number;
  mdrDANABasic: number;
  mdrDANAPaid: number;
  mdrQRSTOREBasic: number;
  mdrQRSTOREPaid: number;
  expiredQRIS: number;
  qrisVendor: string;
  mdrSHOPEEBasic: number;
  mdrSHOPEEPaid: number;
  feeTopupCardViaCazhbox: number;
  availableShippingMethod: {
    name: string;
    type: string;
    status: boolean;
  }[];
  menuPPOB: { label: string; status: boolean }[];
  feeTopupCazhboxViaDanaPercent: number;
  feeTopupCazhboxViaQRISPercent: number;
  feeTopupCardViaDanaPercent: number;
  feeDisbursementDana: number;
  defaultOTP: string;
};

export type InfoType = {
  id: string;
  identifyId: string | null;
  name: string;
  email: string;
  status: string;
  phoneNumber: string;
  phoneNumberDana: string | null;
  lastChangePassword: string | null;
  lastAccess: string;
  kycId: string | null;
  kycVerifiedStatus: string;
  allowedPartners: string[];
  allowedStores: string[];
  showBalance: boolean;
  brand: string | null;
  country: string;
  language: string;
  utcOffset: string;
  googleId: string | null;
  appleId: string | null;
  permissions: string[];
  partner: string | null;
  setting: SettingType;
  referral: {
    type: string;
    relationId: string;
    code: string;
  };
  isOwner: boolean;
  isPartner: boolean;
  isManager: boolean;
  isInvestor: boolean;
  hasPin: boolean;
  isPinSecure: boolean;
  cazhbox: {
    balance: number;
    limit: number;
    type: string;
    level: string;
    accno: string;
    accname: string;
    virtualAccounts: {
      bank: string;
      bankCode: string;
      virtualAccount: stirng;
    };
  };
  bankAccount: string | null;
  countNotifUnRead: number;
};

export type InfoResponseType = ResponseType<InfoType>;
