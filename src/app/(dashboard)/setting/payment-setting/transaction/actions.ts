import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import {
  transactionCreate,
  transactionUpdate,
  transactionDelete,
} from "@/services";
import { ResponseType } from "@/types/general";
import { TransactionType } from "@/types/payment-setting";

export default function useActions() {
  const addTransactionAction = async (formData: FormData) => {
    const data = {
      sequence: formData.get("sequence"),
      type: formData.get("type"),
      paymentMethodId: formData.get("paymentMethodId"),
      paymentVendorId: formData.get("paymentVendorId"),
      minimumAmount: formData.get("minimumAmount"),
      fee: formData.get("fee"),
      feeModel: formData.get("feeModel"),
      instructionLink: formData.get("instructionLink"),
      paymentLink: formData.get("paymentLink") == "on",
      status: formData.get("status"),
    };

    const fee = Number(data.fee);
    if (data.feeModel == "percent" && !isNaN(fee) && fee > 100) {
      toast({
        title: "An error occured",
        description: "Fee should be less than 100%",
        variant: "destructive",
      });

      return;
    }

    const response = (await transactionCreate(
      data
    )) as ResponseType<TransactionType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Transaction added",
      description: "Transaction has been add successfully",
    });
  };

  const editTransactionAction = async (
    formData: FormData,
    transactionId: string
  ) => {
    const data = {
      sequence: formData.get("sequence"),
      type: formData.get("type"),
      paymentMethodId: formData.get("paymentMethodId"),
      paymentVendorId: formData.get("paymentVendorId"),
      minimumAmount: formData.get("minimumAmount"),
      fee: formData.get("fee"),
      feeModel: formData.get("feeModel"),
      instructionLink: formData.get("instructionLink"),
      paymentLink: formData.get("paymentLink") == "on",
      status: formData.get("status"),
    };

    const fee = Number(data.fee);
    if (data.feeModel == "percent" && !isNaN(fee) && fee > 100) {
      toast({
        title: "An error occured",
        description: "Fee should be less than 100%",
        variant: "destructive",
      });

      return;
    }

    const response = (await transactionUpdate(
      transactionId,
      data
    )) as ResponseType<TransactionType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Transaction updated",
      description: "Transaction has been updated successfully",
    });
  };

  const deleteTransactionAction = async (
    formData: FormData,
    transactionId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      forceDelete: formData.get("forceDelete") == "on",
    };

    const response = (await transactionDelete(
      transactionId,
      data
    )) as ResponseType<TransactionType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Transaction deleted",
      description: "Transaction has been deleted successfully",
    });
  };

  return {
    editTransactionAction,
    addTransactionAction,
    deleteTransactionAction,
  };
}
