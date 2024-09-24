import { z } from 'zod';

export const partnerCampaignSchema = z.object({
  name: z.string({ required_error: 'Nama wajib diisi' }),
  image: z.string({ required_error: 'Gambar wajib diisi' }),
  defaultWallet: z.string({ required_error: 'Dompet wajib diisi' }),
  status: z.string({ required_error: 'Status wajib diisi' }),
});

export const partnerCampaignWalletSchema = z.object({
  name: z.string({ required_error: 'Nama wajib diisi' }),
  unit: z.string({ required_error: 'Unit wajib diisi' }),
  rate: z.number({ required_error: 'Rate wajib diisi' }),
  autoShow: z.boolean({ required_error: 'Auto show wajib diisi' }),
  isSuffixUnit: z.boolean({ required_error: 'Suffix unit wajib diisi' }),
  expiredType: z.string({ required_error: 'Tipe kadaluarsa wajib diisi' }),
  expiredDays: z.number({ required_error: 'Hari kadaluarsa wajib diisi' }),
  status: z.string({ required_error: 'Status wajib diisi' }),
});

export const partnerCampaignMembershipQtySchema = z.object({
  qty: z.number({ required_error: 'Qty wajib diisi' }),
  physicalCard: z.boolean({ required_error: 'Physical card wajib diisi' }),
});

export const partnerCampaignMembershipCustomNumberSchema = z.object({
  file: z.string({ required_error: 'File wajib diisi' }),
  physicalCard: z.boolean({ required_error: 'Physical card wajib diisi' }),
});
