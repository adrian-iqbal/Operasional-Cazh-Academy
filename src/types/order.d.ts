import { UserType } from './auth';
import { PartnerByIdType, PartnerStoreType } from './partner';

export type ItemOrderType = {
  id: string;
  name: string;
  type: string;
  price: number;
  qty: number;
  unit: string;
  discount: number;
  total: number;
  marginPrice: number;
  notes: string | null;
  result: string | null;
  status: string;
  recoveryStatus: string | null;
  params: string | null;
  discountSystemNames: string | null;
  discountSystems: string | null;
  printed: boolean;
  vendor: string;
};

export type CashierOrderType = {
  name: string;
  email: string;
  phoneNumber: string;
};

export type TransactionOrderType = {
  id: string;
  type: string;
  paymentMethod: string;
  cashierUserId: string | null;
  refId: string;
  total: number;
  lastBalance: number;
  createdAt: string;
  cashier: CashierOrderType | null;
  qrisVendor: string | null;
  status: string;
  recoveryStatus: string | null;
};

export type OrderType = {
  id: string;
  client: {
    name: string;
  };
  trxId: string;
  refId: string;
  type: string;
  category: string;
  paymentType: string;
  amount: number;
  discount: number;
  discountSystem: number;
  totalDiscountSystem: number;
  redeemPointId: string | null;
  redeemPointAmount: number;
  redeemPointNominal: number;
  pointAmount: number;
  tax: number;
  round: number;
  total: number;
  hpp: number;
  cash: number;
  change: number;
  unpaid: number;
  cardNo: string;
  walletId: string | null;
  notes: string;
  status: 'success' | 'pending' | 'failed';
  createdAt: string;
  cashierId: string | null;
  storeId: string;
  partnerId: string;
  partnerCommission: number;
  commission: number;
  commissionPercent: number;
  inquiryId: null;
  result: { name: string; value: number };
  dueDate: string | null;
  user: UserType;
  lastPayment: string | null;
  card: string | null;
  canceledAt: string | null;
  canceledUser: string | null;
  notesCanceled: string | null;
  canceledAmount: number;
  taxName: string;
  qrTransaction: false;
  qrCode: string | null;
  rewards: string | null;
  recoveryStatus: string | null;
  serverInfo: string;
  refundRefId: string | null;
  qrisVendor: string | null;
  cazhboxAccno: string | null;
  cashier: CashierOrderType | null;
  store: PartnerStoreType;
  partner: PartnerByIdType;
  transactions: TransactionOrderType[];
  items: ItemOrderType[];
  printed: boolean;
  brand: string | null;
  processId: string | null;
  processIds: string[];
};

export type OrderResponseType = {
  data: OrderType[];
  count: number;
};
