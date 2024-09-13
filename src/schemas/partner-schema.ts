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

export const partnerBankingSchema = z.object({
  type: z.string({ required_error: 'Tipe wajib diisi' }),
  clientId: z.string({ required_error: 'Client ID wajib diisi' }),
  clientSecret: z.string({ required_error: 'Client Secret wajib diisi' }),
  url: z.string({ required_error: 'URL wajib diisi' }),
});
