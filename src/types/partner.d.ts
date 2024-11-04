export type PartnerDataType = {
  id: string;
  client: { _id: string; name: string };
  name: string;
  type: string;
  company: string;
  address: string;
  province: string;
  city: string;
  phone: string;
  email: string;
  pic: string;
  picPhone: string;
  package: string;
  currentPackage: string;
  packageData: {
    description: string;
    maxStore: number;
    maxCashier: number;
    maxProduct: number;
    maxVariant: number;
    expiredDays: number;
    expiredDaysDiscount: number;
    price: number;
    priceDiscount: number;
    annualPrice: number;
    annualPriceDiscount: number;
    isPublic: boolean;
    isDefault: boolean;
    isDefaultOnboarding: boolean;
    status: "active" | "inactive" | string;
    type: string;
    menus: [{ name: string; label: string; status: boolean }];
    deletedBy?: string | null;
    deletedAt?: string | null;
    _id: string;
    name: string;
    createdBy: string;
    createdAt: string;
    updatedAt: string;
  };
  expiredPackage: string;
  image: string;
  imageHeaderPrinter?: string | null;
  status: "active" | "inactive" | string;
  commission: number;
  referral?: Referral;
  percentTax: number;
  percentTaxName: string;
  userId: string;
  lastAccess: string;
  createdAt: string;
  totalOrder: number;
  kycId?: string | null;
  kycVerifiedStatus: string;
  stores: [
    {
      id: string;
      partnerId: string;
      name: string;
      category: string;
      createdAt: string;
    }
  ];
  currentStoreId?: string | null;
};

export type PartnerListResponseType = {
  data: {
    count: number;
    data: PartnerDataType[];
  };
};

type Referral = {
  type: string;
  relationId: string;
  code: string;
};

export type PartnerCategoryStoreType = {
  id: string;
  name: string;
  status: "active" | "inactive";
};

export type PartnerCategoryStoreResponseType = {
  message: string;
  data: PartnerCategoryStoreType[];
};

export type PartnerSummaryType = {
  lastUpdate: string;
  totalActiveUser: number;
  totalFreeUser: number;
  totalPaidUser: number;
  totalUserPartner: number;
};

export type PartnerSummaryResponseType = {
  data: PartnerSummaryType;
};

export type PartnerStoreType = {
  id: string;
  createdAt?: string;
  name: string;
  address: string;
  phone: string;
  pic: string;
  picPhone: string;
  category: string;
  isRetailStore: boolean;
  enablePpob: boolean;
  roundType: string;
  round: number;
  enableTaxStore: boolean;
  enableDailyLimit: boolean;
  taxStoreName: string;
  taxStorePercent: number;
  footerPrinters: string[];
  status: string;
};

export type PartnerByIdType = {
  id: string;
  client: {
    _id: string;
    name: string;
  };
  name: string;
  type: string;
  company: string;
  address: string;
  province: null;
  city: null;
  phone: string;
  email: string;
  pic: string;
  picPhone: string;
  package: string;
  currentPackage: string;
  packageData: {
    description: string;
    maxStore: number;
    maxCashier: number;
    maxProduct: number;
    maxVariant: number;
    expiredDays: number;
    expiredDaysDiscount: number;
    price: number;
    priceDiscount: number;
    annualPrice: number;
    annualPriceDiscount: number;
    isPublic: boolean;
    isDefault: boolean;
    isDefaultOnboarding: boolean;
    status: "active";
    type: string;
    menus: [
      {
        name: string;
        label: string;
        status: boolean;
      }
    ];
    deletedBy: string;
    deletedAt: string;
    _id: string;
    name: string;
    createdBy: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
  expiredPackage: string;
  image: string;
  imageHeaderPrinter: string | null;
  status: "active";
  commission: number;
  referral: null;
  referralData: null;
  percentTax: number;
  percentTaxName: string;
  userId: string;
  lastAccess: string;
  createdAt: string;
  kycId: string | null;
  kycVerifiedStatus: "NEED_KYC" | "WAITING_APPROVAL" | "APPROVED";
  currentStoreId: string | null;
  expiredDaysText: string;
  expiredDays: number;
  isExpired: boolean;
};

export type PartnerByIdResponseType = {
  message: string;
  data: PartnerByIdType;
};

export type PartnerBankingByIdType = {
  partnerId: string;
  type: string;
  clientId: string;
  clientSecret: string;
  url: string;
  username: string;
  password: string;
  createdAt: string;
  updatedAt: string;
};

export type PartnerBankingByIdResponseType = {
  message: string;
  data: PartnerBankingByIdType;
};

export type PartnerCampaignMembershipBatch = {
  id: number;
  CampaignId: number;
  name: string;
  qty: number;
  physicalCard: boolean;
  processedBy: string | null;
  processedAt: string | null;
  createdAt: string;
  updatedAt: string;
  totalBalance: string;
};

export type PartnerCampaignByIdType = {
  id: number;
  name: string;
  image: string;
  partner: string;
  defaultWallet: string | null;
  allowTopupPartners: [];
  allowRedeemPartners: [];
  status: "active";
  menu: {
    label: string;
    status: boolean;
  }[];
  createdAt: string;
  updatedAt: string;
  CampaignWallets: { id: string; name: string }[];
  MembershipBatches: PartnerCampaignMembershipBatch[];
};

export type PartnerCampaignByIdResponseType = {
  message: string;
  data: {
    data: PartnerCampaignByIdType[];
  };
};

export type PartnerCampaignDetailByIdResponseType = {
  message: string;
  data: PartnerCampaignByIdType;
};

export type PartnerCampaignDetailMembershipType = {
  id: number;
  MembershipBatchId: number;
  CampaignId: number;
  createdAt: string;
  card: {
    createdAt: string;
    type: string;
    version: string;
    partner: string;
    relation: string;
    identifyId: string;
    cardNo: string;
    cardPinDefault: string;
    user: {
      name: string;
      email: string;
      phoneNumber: string;
    };
    status: "active" | "inactive";
    blockedBy: string | null;
    lastChangePin: string | null;
    dailyLimit: number;
    activatedAt: string | null;
    qrcode: {
      code: string;
      type: "card";
      relation: string;
      status: "active" | "inactive";
    };
  };
  totalBalance: string;
};

export type PartnerCampaignDetailMembershipResponseType = {
  message: string;
  data: PartnerCampaignDetailMembershipType[];
};

export type PartnerCashierByIdType = {
  id: string;
  createdAt: string;
  status: "active" | "inactive";
  store: {
    name: string;
  };
  user: {
    name: string;
    phoneNumber: string;
    email: string;
  };
};

export type PartnerCashierByIdResponseType = {
  message: string;
  data: PartnerCashierByIdType[];
};

export type PartnerProductCategoryByIdType = {
  id: string;
  name: string;
  createdAt: string;
  status: "active" | "inactive";
};

export type PartnerProductCategoryByIdResponseType = {
  message: string;
  data: PartnerProductCategoryByIdType[];
};

export type PartnerProductByIdType = {
  id: string;
  name: string;
  category: string;
  store: {
    name: string;
    id: string;
  };
  createdAt: string;
  image?: string;
  status: "active" | "inactive";
};

export type PartnerProductVariant = {
  id: string;
  storeId: string;
  type: string;
  productId: string;
  name: string;
  sku: string;
  barcode: string;
  price: number;
  hpp: number;
  status: string;
  isOnlineVariant: boolean;
  withStock: boolean;
  stock: number;
  minStock: number;
  qty_order: number;
  unit: string;
  unitWeight: string;
  weight: number;
  precision: number;
  updatedAt: string;
};

export type PartnerProductByIdResponseType = {
  message: string;
  data: PartnerProductByIdType[];
};

export type PartnerSettingType = {
  collectionStore: PartnerStoreType[] | null;
  featureCard: boolean;
  topupCardFeeType: string;
  topupCardFeeModel: string;
  topupCardFeeAmount: number;
  redeemCardFeeType: string;
  redeemCardFeeModel: string;
  redeemCardFeeAmount: number;
  sharingFeePpobPercent: number;
  campaignCustomer: PartnerCampaignByIdType[] | null;
  campaignCustomerType: string;
  globalCustomer: boolean;
  allowMinusStockOrder: boolean;
  secretKeyBilling: string | null;
  campaignBilling: PartnerCampaignByIdType[] | null;
  campaignBillingType: string;
  invoiceTypeBilling: string | null;
  baseUrlBilling: string | null;
  tokenBilling: string | null;
  sharingFeeBilling: number;
  feeTransferBilling: number;
  feeOnlineBilling: number;
  feeDonationBilling: number;
  feeDonationBillingExternal: number;
  feeSavingsInternal: number;
  feeSavingsExternal: number;
  feeEwalletBilling: number;
  feeTopupCardQRISPercent: number;
  feeTopupBillingQRISPercent: number;
  emailTemplateCustomer: string | null;
  emailTemplateBilling: string | null;
  posTopupCardFeeAmount: number;
  sharingFeePosTopupCard: number;
  posRedeemCardFeeAmount: number;
  sharingFeePosRedeemCard: number;
  secretKeyCBS: string | null;
  baseUrlCBS: string | null;
  tokenCBS: string | null;
  commissionFee: number;
  pinMembershipCard: boolean;
  defaultPaymentType: string;
  installmentInvoiceBilling: boolean;
  isBniDirect: boolean;
  isBsiDirect: boolean;
  feeBniDirect: number;
  cidBniDirect: string | null;
  prefixBniDirect: string | null;
  secretKeyBniDirect: string | null;
  feeBsiDirect: number;
  activateCashPaymentBilling: boolean;
  enableWithdrawPosLite: boolean;
};

export type PartnerBankingAccountType = {
  id: string;
  bank: string;
  bankCode: string;
  default: boolean;
  accountHolderName: string;
  accountNumber: string;
  additionalAccount: boolean;
};

export type PartnerBankingAccountResponseType = {
  count: number;
  data: PartnerBankingAccountType[];
};

export type BankType = {
  id: string;
  name: string;
  code: string;
  canDisburse: boolean;
  canNameValidate: boolean;
};
