export type OTPType = {
  id: string;
  type: string;
  relation: string;
  otp: number;
  userRelation: {
    id: string;
    identifyId: string;
    name: string;
    email: string;
    status: string;
    phoneNumber: string;
    phoneNumberDana: number | null;
    lastChangePassword: string | null;
    lastChangePin: string | null;
    lastAccess: string | null;
    kycId: string | null;
    kycVerifiedStatus: string;
    allowedPartners: string[];
    allowedStores: string[];
    showBalance: boolean;
    brand: string | null;
    country: string;
    language: string;
    utcOffset: string;
  };
  userRelationEmail: string | null;
  status: string;
  requestedBy: string;
  userRequest: {
    id: string;
    identifyId: string;
    name: string;
    email: string;
    status: string;
    phoneNumber: string;
    phoneNumberDana: number | null;
    lastChangePassword: string | null;
    lastChangePin: string | null;
    lastAccess: string | null;
    kycId: string | null;
    kycVerifiedStatus: string;
    allowedPartners: string[];
    allowedStores: string[];
    showBalance: boolean;
    brand: string | null;
    country: string;
    language: string;
    utcOffset: string;
  };
  createdAt: string;
};

export type OTPListResponseType = {
  count: number;
  data: OTPType[];
};
