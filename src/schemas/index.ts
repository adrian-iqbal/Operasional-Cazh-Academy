import { loginSchema } from "./auth-schema";

import {
  addPartnerSchema,
  editPartnerSchema,
  addPartnerStoreSchema,
  partnerBankingSchema,
  addPartnerCashierSchema,
  addPartnerProductCategorySchema,
  partnerProductSchema,
  partnerSettingSchema,
  partnerBankingAccountSchema,
  partnerProductVariantSchema,
} from "./partner-schema";
import {
  partnerCampaignSchema,
  partnerCampaignWalletSchema,
  partnerCampaignMembershipQtySchema,
  partnerCampaignMembershipCustomNumberSchema,
} from "./partner-campaign-schema";
import {
  walletSchema,
  rfidSchema,
  topupSchema,
  redeemSchema,
} from "./card-schema";
import {
  paymentChannelSchema,
  vendorSchema,
  paymentMethodSchema,
  transactionSchema,
  partnerTransactionSchema,
} from "./payment-setting-schema";
import { userSchema } from "./user-schema";

export {
  loginSchema,
  addPartnerSchema,
  editPartnerSchema,
  addPartnerStoreSchema,
  partnerBankingSchema,
  addPartnerCashierSchema,
  addPartnerProductCategorySchema,
  partnerProductSchema,
  partnerCampaignSchema,
  partnerCampaignWalletSchema,
  partnerCampaignMembershipQtySchema,
  partnerCampaignMembershipCustomNumberSchema,
  walletSchema,
  rfidSchema,
  topupSchema,
  redeemSchema,
  paymentChannelSchema,
  vendorSchema,
  paymentMethodSchema,
  transactionSchema,
  partnerTransactionSchema,
  partnerSettingSchema,
  partnerBankingAccountSchema,
  userSchema,
  partnerProductVariantSchema,
};
