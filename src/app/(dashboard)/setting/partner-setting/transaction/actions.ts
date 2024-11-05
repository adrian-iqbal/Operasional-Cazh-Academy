import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import {
  partnerListTransactionDelete,
  partnerListTransactionUpdate,
} from "@/services";
import { ResponseType } from "@/types/general";
import { TransactionType } from "@/types/payment-setting";

export default function useActions() {
  const editPartnerListTransactionAction = async (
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
    const response = (await partnerListTransactionUpdate(
      transactionId,
      data
    )) as ResponseType<TransactionType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success!",
      description: "Transaction updated successfully",
    });
  };

  const deletePartnerListTransactionAction = async (
    formData: FormData,
    transactionId: string
  ) => {
    const data = {
      name: formData.get("name"),
      forceDelete: formData.get("forceDelete") == "on",
    };
    const response = (await partnerListTransactionDelete(
      transactionId,
      data
    )) as ResponseType<TransactionType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success!",
      description: "Transaction deleted successfully",
    });
  };

  return {
    editPartnerListTransactionAction,
    deletePartnerListTransactionAction,
  };
}
