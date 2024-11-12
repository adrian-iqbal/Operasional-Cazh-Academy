export type CardDataWalletsType = {
  id: number;
  balance: string;
  maximumBalance: string;
  CampaignWallet: {
    id: number;
    name: string;
    unit: string;
    rate: string;
    autoShow: boolean;
    isSuffixUnit: boolean;
  };
};

export type CardType = {
  createdAt: string;
  type: string;
  rfid: string;
  version: "v1" | "v2";
  relation: string;
  identifyId: string;
  cardNo: string;
  cardPinDefault: string;
  status: "active" | "inactive";
  blockedBy: string | null;
  lastChangePin: string;
  dailyLimit: number;
  activatedAt: string;
  partner: {
    name: string;
  };
  user: {
    email: string;
    name: string;
    phoneNumber: string;
  };
  users?: {
    email: string;
    name: string;
    phoneNumber: string;
  }[];
  customer: {
    email: string;
    name: string;
    phoneNumber: string;
  };
  dataRelation: {
    walletBalances: number;
  };
  lastTransaction: {
    createdAt: string;
  };
  data: {
    Campaign: {
      id: 42;
      name: string;
      image: string;
      status: string;
    };
    MembershipBatch: {
      name: string;
    };
    Wallets: CardDataWalletsType[];
  };
};

export type CardDataType = {
  count: number;
  data: CardType[];
};

export type ListCardDataType = {
  data: CardDataType;
  message: string;
};

export type CardByNumberResponseType = {
  data: CardType;
  message: string;
};

export type CardTransactionByMembershipIdType = {
  id: number;
  refId: string;
  MembershipId: number;
  WalletId: number;
  type: "topup" | "redeem";
  description: string;
  transactionAmount: string;
  amount: string;
  rate: string;
  prevBalance: string;
  lastBalance: string;
  status: "success" | "failed";
  void: null;
  transactionBy: string;
  transactionStore: string;
  transactionCashier: string;
  createdAt: string;
  updatedAt: string;
  platform?: string;
  Wallet: {
    id: number;
    MembershipId: number;
    CampaignId: number;
    CampaignWalletId: number;
    balance: string;
    expired: string;
    status: "active" | "inactive";
    createdAt: string;
    updatedAt: string;
    CampaignWallet: {
      id: number;
      CampaignId: number;
      name: string;
      unit: string;
      rate: string;
      autoShow: boolean;
      isSuffixUnit: boolean;
      expiredType: string;
      expiredDays: number;
      expiredDate: string;
      status: "active" | "inactive";
      createdAt: string;
      updatedAt: string;
    };
  };
};

export type CardTransactionByMembershipIdResponseType = {
  data: {
    transactions: CardTransactionByMembershipIdType[];
  };
  message: string;
};
