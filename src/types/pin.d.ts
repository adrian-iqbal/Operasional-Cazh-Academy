export type PinType = {
  id: string;
  cardNo: string | null;
  userId: string;
  oldPin: string;
  newPin: string;
  revertAt: string | null;
  revertBy: string | null;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
  };
};

export type PinResponseType = {
  count: number;
  data: PinType[];
};

export type CardPinType = {
  id: string;
  cardNo: string | null;
  userId: string;
  oldPin: string;
  newPin: string;
  revertAt: string | null;
  revertBy: string | null;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
  };
};
