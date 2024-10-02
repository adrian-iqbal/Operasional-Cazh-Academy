import { z } from 'zod';

export const walletSchema = z.object({
  maximumBalance: z.string({ required_error: 'Limit is required' }),
});

export const rfidSchema = z.object({
  rfid: z.string({ required_error: 'RFID is required' }),
});

export const topupSchema = z.object({
  walletTopup: z.string({ required_error: 'Wallet Topup is required' }),
  amountTopup: z.string({ required_error: 'Amount Topup is required' }),
});

export const redeemSchema = z.object({
  walletRedeem: z.string({ required_error: 'Wallet Redeem is required' }),
  amountRedeem: z.string({ required_error: 'Amount Redeem is required' }),
});
