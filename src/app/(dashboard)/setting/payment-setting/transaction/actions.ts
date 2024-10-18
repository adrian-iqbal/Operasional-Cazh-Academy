import { toast } from "@/hooks";
import { transactionUpdate } from "@/services";

export default function useActions() {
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

  return { editTransactionAction };
}
