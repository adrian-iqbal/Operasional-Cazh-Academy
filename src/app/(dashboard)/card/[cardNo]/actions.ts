import { toast } from "@/hooks";
import {
  block,
  redeem,
  setMaxBalanceWallet,
  topup,
  unblock,
  updateRfid,
} from "@/services";
import { formatCurrency } from "@/lib/helpers";
import { ResponseType } from "@/types/general";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";

export default function useActions() {
  const setMaxBalanceWalletAction = async (
    formData: FormData,
    walletId: number
  ) => {
    const data = {
      maximumBalance: formData.get("maximumBalance") as string,
    };
    const response = (await setMaxBalanceWallet(
      walletId,
      data
    )) as ResponseType<unknown>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success!",
      description: "Maximum balance has been set.",
    });
  };

  const updateRfidAction = async (formData: FormData, cardNo: string) => {
    const data = {
      rfid: formData.get("rfid") as string,
    };
    const response = (await updateRfid(cardNo, data)) as ResponseType<unknown>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success!",
      description: "RFID has been set.",
    });
  };

  const topupAction = async (formData: FormData) => {
    const data = {
      amount: Number(formData.get("amountTopup")),
      walletId: Number(formData.get("walletTopup")),
    };
    const response = (await topup(data)) as ResponseType<unknown>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success!",
      description: `Topup ${formatCurrency(data.amount)} successfully!`,
    });
  };

  const redeemAction = async (formData: FormData) => {
    const data = {
      amount: Number(formData.get("amountRedeem")),
      walletId: Number(formData.get("walletRedeem")),
    };
    const response = (await redeem(data)) as ResponseType<unknown>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success!",
      description: `Redeem ${formatCurrency(data.amount)} successfully!`,
    });
  };

  const blockAction = async (cardNo: string) => {
    const response = (await block(cardNo)) as ResponseType<unknown>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success!",
      description: "Card has been blocked.",
    });
  };

  const unblockAction = async (cardNo: string) => {
    try {
      const response = (await unblock(cardNo)) as ResponseType<unknown>;

      const errorMessage = handleErrorMessage(response);

      if (errorMessage) {
        toast({
          title: "An error occured!",
          description: errorMessage,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Success!",
        description: "Card has been unblocked.",
      });
    } catch (error) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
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
