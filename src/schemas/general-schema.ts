import { z } from "zod";

export const infoSchema = z.object({
  withdrawBankFee: z.number({
    required_error: "Withdraw bank fee is required",
  }),
  minimumWithdrawCazhboxPartner: z.number({
    required_error: "Minimum withdraw cazhbox partner is required",
  }),
  minimumTopupPartnerCard: z.number({
    required_error: "Minimum topup partner card is required",
  }),
  footerPrinter: z.string({ required_error: "Footer printer is required" }),
  tolerancePackageExpiredDays: z.number({
    required_error: "Tolerance package expired days is required",
  }),
  commisionInvitationPartnerFromPartner: z.number({
    required_error: "Commision invitation partner from partner is required",
  }),
  minimumTopupCazhboxViaVA: z.number({
    required_error: "Minimum topup cazhbox via VA is required",
  }),
  feeTopupCazhboxViaVA: z.number({
    required_error: "Fee topup cazhbox via VA is required",
  }),
  feeTopupCazhboxViaQRISPercent: z.number({
    required_error: "Fee topup cazhbox via QRIS percent is required",
  }),
  feeTopupCardViaDanaPercent: z.number({
    required_error: "Fee topup card via Dana percent is required",
  }),
  feeTransferCazhbox: z.number({
    required_error: "Fee transfer cazhbox is required",
  }),
  feeDisbursementDana: z.number({
    required_error: "Fee disbursement Dana is required",
  }),
  showAdsForFreeUser: z.boolean({
    required_error: "Show add for free user is required",
  }),
  smsVendor: z.string({ required_error: "SMS vendor is required" }),
  availableVa: z.array(
    z.string({ required_error: "Available VA is required" })
  ),
  qrisVendor: z.string({ required_error: "QRIS vendor is required" }),
  availableEwallet: z.array(
    z.string({ required_error: "Available Ewallet is required" })
  ),
  mdrGOPAYBasic: z.number({ required_error: "MDR GOPAY basic is required" }),
  mdrGOPAYPaid: z.number({ required_error: "MDR GOPAY paid is required" }),
  mdrOVOBasic: z.number({ required_error: "MDR OVO basic is required" }),
  mdrOVOPaid: z.number({ required_error: "MDR OVO paid is required" }),
  mdrLINKAJABasic: z.number({
    required_error: "MDR LINKAJA basic is required",
  }),
  mdrLINKAJAPaid: z.number({ required_error: "MDR LINKAJA paid is required" }),
  mdrDANABasic: z.number({ required_error: "MDR DANA basic is required" }),
  mdrDANAPaid: z.number({ required_error: "MDR DANA paid is required" }),
  mdrSHOPEEBasic: z.number({ required_error: "MDR SHOPEE basic is required" }),
  mdrSHOPEEPaid: z.number({ required_error: "MDR SHOPEE paid is required" }),
  mdrQRStoreBasic: z.number({
    required_error: "MDR QR Store basic is required",
  }),
  mdrQRStorePaid: z.number({ required_error: "MDR QR Store paid is required" }),
  expiredQRIS: z.number({ required_error: "Expired QRIS is required" }),
  whatsappVendor: z.string({ required_error: "Whatsapp vendor is required" }),
  defaultOTP: z.string({ required_error: "Default OTP is required" }),
  menuPPOB: z.array(
    z.object({
      label: z.string({ required_error: "label is required" }),
      status: z.boolean({ required_error: "Status is required" }),
    })
  ),
});
