import { string, z } from "zod";

export const addPartnerSchema = z.object({
  name: z.string({ required_error: "Nama wajib diisi" }),
  address: z.string({ required_error: "Alamat wajib diisi" }),
  company: z.string({ required_error: "Perusahaan wajib diisi" }),
  phone: z.string({ required_error: "Nomor telepon wajib diisi" }),
  email: z
    .string({ required_error: "Email wajib diisi" })
    .email("Email tidak valid"),
  pic: z.string({ required_error: "PIC wajib diisi" }),
  picPhone: z.string({ required_error: "Nomor telepon PIC wajib diisi" }),
  image: z.string({ required_error: "Gambar wajib diisi" }),
});

export const editPartnerSchema = z.object({
  name: z.string({ required_error: "Nama wajib diisi" }),
  company: z.string({ required_error: "Perusahaan wajib diisi" }),
  address: z.string({ required_error: "Alamat wajib diisi" }),
  province: z.string({ required_error: "Provinsi wajib diisi" }),
  city: z.string({ required_error: "Kota wajib diisi" }),
  phone: z.string({ required_error: "Nomor telepon wajib diisi" }),
  email: z
    .string({ required_error: "Email wajib diisi" })
    .email("Email tidak valid"),
  pic: z.string({ required_error: "PIC wajib diisi" }),
  picPhone: z.string({ required_error: "Nomor telepon PIC wajib diisi" }),
  image: string({ required_error: "Gambar wajib diisi" }),
  imageHeaderPrinter: z.string({
    required_error: "Gambar header printer wajib diisi",
  }),
  package: z.string({ required_error: "Paket wajib diisi" }),
  status: z.string({ required_error: "Status wajib diisi" }),
});

export const addPartnerStoreSchema = z.object({
  name: z.string({ required_error: "Nama wajib diisi" }),
  address: z.string({ required_error: "Alamat wajib diisi" }),
  phone: z.string({ required_error: "Nomor telepon wajib diisi" }),
  pic: z.string({ required_error: "PIC wajib diisi" }),
  picPhone: z.string({ required_error: "Nomor telepon PIC wajib diisi" }),
  category: z.string({ required_error: "Kategori wajib diisi" }),
  isRetailStore: z
    .boolean({ required_error: "Toko wajib diisi" })
    .default(false),
  enablePpob: z.boolean({ required_error: "PPOB wajib diisi" }).default(false),
  roundType: z.string({ required_error: "Pembulatan wajib diisi" }),
  round: z.number({ required_error: "Pembulatan wajib diisi" }),
  enableTaxStore: z
    .boolean({ required_error: "Pajak wajib diisi" })
    .default(false),
  enableDailyLimit: z
    .boolean({ required_error: "Batas harian wajib diisi" })
    .default(false),
  taxStoreName: z.string({ required_error: "Pajak wajib diisi" }),
  taxStorePercent: z.number({ required_error: "Pajak wajib diisi" }),
  footerPrinters: z.string({ required_error: "Footer printer wajib diisi" }),
  status: z.string({ required_error: "Status wajib diisi" }),
});

export const partnerBankingSchema = z.object({
  type: z.string({ required_error: "Tipe wajib diisi" }),
  clientId: z.string({ required_error: "Client ID wajib diisi" }),
  clientSecret: z.string({ required_error: "Client Secret wajib diisi" }),
  url: z.string({ required_error: "URL wajib diisi" }),
});

export const addPartnerCashierSchema = z.object({
  name: z.string({ required_error: "Nama wajib diisi" }),
  email: z
    .string({ required_error: "Email wajib diisi" })
    .email("Email tidak valid"),
  store: z.string({ required_error: "Toko wajib diisi" }),
});

export const addPartnerProductCategorySchema = z.object({
  name: z.string({ required_error: "Nama wajib diisi" }),
  status: z.string({ required_error: "Status wajib diisi" }).default("active"),
});

export const partnerProductSchema = z.object({
  category: z.string({ required_error: "Kategori wajib diisi" }),
  name: z.string({ required_error: "Nama wajib diisi" }),
  store: z.string({ required_error: "Toko wajib diisi" }),
  image: z.string({ required_error: "Gambar wajib diisi" }),
  status: z.string().optional(),
});

export const partnerProductVariantSchema = z.object({
  name: z.string({ required_error: "Nama wajib diisi" }),
  hpp: z.number({ required_error: "HPP wajib diisi" }),
  price: z.number({ required_error: "Harga wajib diisi" }),
  stock: z.number({ required_error: "Stok wajib diisi" }),
  unit: z.string({ required_error: "Unit wajib diisi" }),
  precision: z.number({ required_error: "Presisi wajib diisi" }),
  status: z.string().optional(),
});

export const partnerSettingSchema = z.object({
  collectionStore: z.string().optional(),
  featureCard: z.boolean({ required_error: "Fitur kartu wajib diisi" }),
  topupCardFeeType: z.string({
    required_error: "Tipe biaya topup kartu wajib diisi",
  }),
  topupCardFeeModel: z.string({
    required_error: "Model biaya topup kartu wajib diisi",
  }),
  topupCardFeeAmount: z.number({
    required_error: "Jumlah biaya topup kartu wajib diisi",
  }),
  redeemCardFeeType: z.string({
    required_error: "Tipe biaya redeem kartu wajib diisi",
  }),
  redeemCardFeeModel: z.string({
    required_error: "Model biaya redeem kartu wajib diisi",
  }),
  redeemCardFeeAmount: z.number({
    required_error: "Jumlah biaya redeem kartu wajib diisi",
  }),
  sharingFeePpobPercent: z.number({
    required_error: "Persentase biaya sharing PPOB wajib diisi",
  }),
  campaignCustomer: z.string().optional(),
  campaignCustomerType: z.string({
    required_error: "Tipe kampanye pelanggan wajib diisi",
  }),
  globalCustomer: z.boolean({ required_error: "Pelanggan global wajib diisi" }),
  allowMinusStockOrder: z.boolean({
    required_error: "Izinkan stok minus wajib diisi",
  }),
  secretKeyBilling: z.string().optional(),
  campaignBilling: z.string().optional(),
  campaignBillingType: z.string({
    required_error: "Tipe kampanye billing wajib diisi",
  }),
  invoiceTypeBilling: z.string().optional(),
  baseUrlBilling: z.string().optional(),
  tokenBilling: z.string().optional(),
  sharingFeeBilling: z.number({
    required_error: "Biaya sharing billing wajib diisi",
  }),
  feeTransferBilling: z.number({
    required_error: "Biaya transfer billing wajib diisi",
  }),
  feeOnlineBilling: z.number({
    required_error: "Biaya online billing wajib diisi",
  }),
  feeDonationBilling: z.number({
    required_error: "Biaya donasi billing wajib diisi",
  }),
  feeDonationBillingExternal: z.number({
    required_error: "Biaya donasi billing eksternal wajib diisi",
  }),
  feeSavingsInternal: z.number({
    required_error: "Biaya simpanan internal wajib diisi",
  }),
  feeSavingsExternal: z.number({
    required_error: "Biaya simpanan eksternal wajib diisi",
  }),
  feeEwalletBilling: z.number({
    required_error: "Biaya ewallet billing wajib diisi",
  }),
  feeTopupCardQRISPercent: z.number({
    required_error: "Persentase biaya topup kartu QRIS wajib diisi",
  }),
  feeTopupBillingQRISPercent: z.number({
    required_error: "Persentase biaya topup billing QRIS wajib diisi",
  }),
  emailTemplateCustomer: z.string().optional(),
  emailTemplateBilling: z.string().optional(),
  posTopupCardFeeAmount: z.number({
    required_error: "Jumlah biaya topup kartu POS wajib diisi",
  }),
  sharingFeePosTopupCard: z.number({
    required_error: "Biaya sharing POS topup kartu wajib diisi",
  }),
  posRedeemCardFeeAmount: z.number({
    required_error: "Jumlah biaya redeem kartu POS wajib diisi",
  }),
  sharingFeePosRedeemCard: z.number({
    required_error: "Biaya sharing POS redeem kartu wajib diisi",
  }),
  secretKeyCBS: z.string().optional(),
  baseUrlCBS: z.string().optional(),
  tokenCBS: z.string().optional(),
  commissionFee: z.number({ required_error: "Biaya komisi wajib diisi" }),
  pinMembershipCard: z.boolean({
    required_error: "PIN kartu keanggotaan wajib diisi",
  }),
  defaultPaymentType: z.string({
    required_error: "Tipe pembayaran default wajib diisi",
  }),
  installmentInvoiceBilling: z.boolean({
    required_error: "Cicilan invoice billing wajib diisi",
  }),
  isBniDirect: z.boolean({ required_error: "BNI Direct wajib diisi" }),
  isBsiDirect: z.boolean({ required_error: "BSI Direct wajib diisi" }),
  feeBniDirect: z.number({ required_error: "Biaya BNI Direct wajib diisi" }),
  cidBniDirect: z.string().optional(),
  prefixBniDirect: z.string().optional(),
  secretKeyBniDirect: z.string().optional(),
  feeBsiDirect: z.number({ required_error: "Biaya BSI Direct wajib diisi" }),
  activateCashPaymentBilling: z.boolean({
    required_error: "Aktifkan pembayaran tunai billing wajib diisi",
  }),
  enableWithdrawPosLite: z.boolean({
    required_error: "Aktifkan penarikan POS Lite wajib diisi",
  }),
});

export const partnerBankingAccountSchema = z.object({
  default: z.boolean().optional(),
  accountHolderName: z.string({
    required_error: "Nama pemilik rekening wajib diisi",
  }),
  accountNumber: z.string({ required_error: "Nomor rekening wajib diisi" }),
  bankCode: z.string({ required_error: "Bank wajib diisi" }),
  bank: z.string({ required_error: "Bank wajib diisi" }),
});
