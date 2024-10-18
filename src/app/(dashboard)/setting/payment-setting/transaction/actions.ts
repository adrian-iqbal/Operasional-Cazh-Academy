import { toast } from "@/hooks";
import {
  transactionCreate,
  transactionUpdate,
  transactionDelete,
} from "@/services";

export default function useActions() {
  const addTransactionAction = async (formData: FormData) => {
    try {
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
        throw new Error("Fee should be less than 100%");
      }

      const response = await transactionCreate(data);

      if (!response) {
        throw new Error("Failed to add transaction");
      }

      toast({
        title: "Transaction added",
        description: "Transaction has been add successfully",
      });
    } catch (error) {
      toast({
        title: "An error occured",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  const editTransactionAction = async (
    formData: FormData,
    transactionId: string
  ) => {
    try {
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
        throw new Error("Fee should be less than 100%");
      }

      const response = await transactionUpdate(transactionId, data);

      if (!response) {
        throw new Error("Failed to update transaction");
      }

      toast({
        title: "Transaction updated",
        description: "Transaction has been updated successfully",
      });
    } catch (error) {
      toast({
        title: "An error occured",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  const deleteTransactionAction = async (
    formData: FormData,
    transactionId: string
  ) => {
    try {
      const data = {
        name: formData.get("name") as string,
        forceDelete: formData.get("forceDelete") == "on",
      };

      const response = await transactionDelete(transactionId, data);

      if (!response) {
        throw new Error("Failed to delete transaction");
      }

      toast({
        title: "Transaction deleted",
        description: "Transaction has been deleted successfully",
      });
    } catch (error) {
      toast({
        title: "An error occured",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  return {
    editTransactionAction,
    addTransactionAction,
    deleteTransactionAction,
  };
}
