import { z } from 'zod';

export const addPartnerSchema = z.object({
  name: z.string({ required_error: 'Nama wajib diisi' }),
  company: z.string({ required_error: 'Perusahaan wajib diisi' }),
  phone: z.string({ required_error: 'Nomor telepon wajib diisi' }),
  email: z
    .string({ required_error: 'Email wajib diisi' })
    .email('Email tidak valid'),
  pic: z.string({ required_error: 'PIC wajib diisi' }),
  picPhone: z.string({ required_error: 'Nomor telepon PIC wajib diisi' }),
  image: z.string({ required_error: 'Gambar wajib diisi' }),
});

export const editPartnerSchema = z.object({
  name: z.string({ required_error: 'Nama wajib diisi' }),
  company: z.string({ required_error: 'Perusahaan wajib diisi' }),
  address: z.string({ required_error: 'Alamat wajib diisi' }),
  province: z.string({ required_error: 'Provinsi wajib diisi' }),
  city: z.string({ required_error: 'Kota wajib diisi' }),
  phone: z.string({ required_error: 'Nomor telepon wajib diisi' }),
  email: z
    .string({ required_error: 'Email wajib diisi' })
    .email('Email tidak valid'),
  pic: z.string({ required_error: 'PIC wajib diisi' }),
  picPhone: z.string({ required_error: 'Nomor telepon PIC wajib diisi' }),
  image: z.string({ required_error: 'Gambar wajib diisi' }),
  imageHeaderPrinter: z.string({
    required_error: 'Gambar header printer wajib diisi',
  }),
  package: z.string({ required_error: 'Paket wajib diisi' }),
  status: z.string({ required_error: 'Status wajib diisi' }),
});

export const addPartnerStoreSchema = z.object({
  name: z.string({ required_error: 'Nama wajib diisi' }),
  address: z.string({ required_error: 'Alamat wajib diisi' }),
  phone: z.string({ required_error: 'Nomor telepon wajib diisi' }),
  pic: z.string({ required_error: 'PIC wajib diisi' }),
  picPhone: z.string({ required_error: 'Nomor telepon PIC wajib diisi' }),
  category: z.string({ required_error: 'Kategori wajib diisi' }),
  isRetailStore: z
    .boolean({ required_error: 'Toko wajib diisi' })
    .default(false),
  enablePpob: z.boolean({ required_error: 'PPOB wajib diisi' }).default(false),
  roundType: z.string({ required_error: 'Pembulatan wajib diisi' }),
  round: z.number({ required_error: 'Pembulatan wajib diisi' }),
  enableTaxStore: z
    .boolean({ required_error: 'Pajak wajib diisi' })
    .default(false),
  enableDailyLimit: z
    .boolean({ required_error: 'Batas harian wajib diisi' })
    .default(false),
  taxStoreName: z.string({ required_error: 'Pajak wajib diisi' }),
  taxStorePercent: z.number({ required_error: 'Pajak wajib diisi' }),
  footerPrinter: z.string({ required_error: 'Footer printer wajib diisi' }),
  status: z.string({ required_error: 'Status wajib diisi' }),
});

export const partnerBankingSchema = z.object({
  type: z.string({ required_error: 'Tipe wajib diisi' }),
  clientId: z.string({ required_error: 'Client ID wajib diisi' }),
  clientSecret: z.string({ required_error: 'Client Secret wajib diisi' }),
  url: z.string({ required_error: 'URL wajib diisi' }),
});

export const addPartnerCashierSchema = z.object({
  name: z.string({ required_error: 'Nama wajib diisi' }),
  email: z
    .string({ required_error: 'Email wajib diisi' })
    .email('Email tidak valid'),
  store: z.string({ required_error: 'Toko wajib diisi' }),
});

export const addPartnerProductCategorySchema = z.object({
  name: z.string({ required_error: 'Nama wajib diisi' }),
  status: z.string({ required_error: 'Status wajib diisi' }).default('active'),
});

export const partnerProductSchema = z.object({
  category: z.string({ required_error: 'Kategori wajib diisi' }),
  name: z.string({ required_error: 'Nama wajib diisi' }),
  store: z.string({ required_error: 'Toko wajib diisi' }),
  image: z.string({ required_error: 'Gambar wajib diisi' }),
});

export const partnerCampaignSchema = z.object({
  name: z.string({ required_error: 'Nama wajib diisi' }),
  image: z.string({ required_error: 'Gambar wajib diisi' }),
  defaultWallet: z.string({ required_error: 'Dompet wajib diisi' }),
  status: z.string({ required_error: 'Status wajib diisi' }),
});
