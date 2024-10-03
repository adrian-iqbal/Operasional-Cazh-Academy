export type PaymentChannelType = {
  id: string;
  paymentChannel: string;
  name: string;
  type: string;
  transactionType: string;
  feeModel: string;
  fee: number;
  vendor: string;
  status: 'active' | 'inactive';
  sequence: number;
  availableVendor: string[];
  logo: string;
  minimumAmount: number;
  instructionLink: string | null;
  paymentLink: boolean;
};
