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
