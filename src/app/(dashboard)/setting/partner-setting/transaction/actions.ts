import { toast } from "@/hooks";
import {
  partnerListTransactionDelete,
  partnerListTransactionUpdate,
} from "@/services";

interface ResponseType {
  code: number;
  message: string;
  errors?: {
    field: string;
    location: string;
    messages: string[];
  }[];
}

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
    )) as ResponseType;

    if (!response || response.code === 400) {
      const errors = response.errors
        ?.map((error) => `• ${error.messages.join(", ")}`)
        .join("\n");
      toast({
        title: "Error",
        description:
          errors ?? response?.message ?? "Failed to update transaction",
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
    )) as ResponseType;

    if (!response || response.code === 400) {
      const errors = response.errors
        ?.map((error) => `• ${error.messages.join(", ")}`)
        .join("\n");
      toast({
        title: "Error",
        description:
          errors ?? response?.message ?? "Failed to delete transaction",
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
