export type ClientType = {
  invoicePaymentProvider: string;
  senderName: string;
  partnerAdminUrl: string;
  _id: string;
  name: string;
  expiration: number;
  apiKey: string;
  apiSecret: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type ClientResponseType = {
  count: number;
  data: ClientType[];
};
