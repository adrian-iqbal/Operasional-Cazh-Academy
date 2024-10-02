import { toast } from '@/hooks';
import {
  block,
  redeem,
  setMaxBalanceWallet,
  topup,
  unblock,
  updateRfid,
} from '@/services';
import { formatCurrency } from '@/lib/helpers';

export default function useActions() {
  const setMaxBalanceWalletAction = async (
    formData: FormData,
    walletId: number,
  ) => {
    try {
      const data = {
        maximumBalance: formData.get('maximumBalance') as string,
      };
      const response = await setMaxBalanceWallet(walletId, data);

      if (!response) {
        throw Error('Failed to set maximum balance wallet');
      }

      toast({
        title: 'Success!',
        description: 'Maximum balance has been set.',
      });
    } catch (error) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  const updateRfidAction = async (formData: FormData, cardNo: string) => {
    try {
      const data = {
        rfid: formData.get('rfid') as string,
      };
      const response = await updateRfid(cardNo, data);

      if (!response) {
        throw Error('Failed to update RFID');
      }

      toast({
        title: 'Success!',
        description: 'RFID has been set.',
      });
    } catch (error) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  const topupAction = async (formData: FormData) => {
    try {
      const data = {
        amount: Number(formData.get('amountTopup')),
        walletId: Number(formData.get('walletTopup')),
      };
      const response = await topup(data);

      if (!response) {
        throw Error('Failed to topup');
      }

      toast({
        title: 'Success!',
        description: `Topup ${formatCurrency(data.amount)} successfully!`,
      });
    } catch (error) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  const redeemAction = async (formData: FormData) => {
    try {
      const data = {
        amount: Number(formData.get('amountRedeem')),
        walletId: Number(formData.get('walletRedeem')),
      };
      const response = await redeem(data);

      if (!response) {
        throw Error('Failed to redeem');
      }

      toast({
        title: 'Success!',
        description: `Redeem ${formatCurrency(data.amount)} successfully!`,
      });
    } catch (error) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  const blockAction = async (cardNo: string) => {
    try {
      const response = await block(cardNo);

      if (!response) {
        throw Error('Failed to block card');
      }

      toast({
        title: 'Success!',
        description: 'Card has been blocked.',
      });
    } catch (error) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  const unblockAction = async (cardNo: string) => {
    try {
      const response = await unblock(cardNo);

      if (!response) {
        throw Error('Failed to unblock card');
      }

      toast({
        title: 'Success!',
        description: 'Card has been unblocked.',
      });
    } catch (error) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  return {
    setMaxBalanceWalletAction,
    updateRfidAction,
    topupAction,
    redeemAction,
    blockAction,
    unblockAction,
  };
}
