import { toast } from "@/hooks";
import { paymentMethodUpdate } from "@/services";

export default function useActions() {
  const editPaymentMethodAction = async (
    formData: FormData,
    vendorIds: string[],
    logo: string,
    paymentMethodId: string
  ) => {
    try {
      const data = {
        name: formData.get("name") as string,
        type: formData.get("type") as string,
        code: formData.get("code") as string,
        status: formData.get("status") as string,
        logo,
        vendorIds,
      };

      const response = await paymentMethodUpdate(paymentMethodId, data);

      if (!response) {
        throw new Error("Failed to update Payment Method");
      }

      toast({
        title: "Payment Method updated",
        description: "Payment Method has been updated successfully",
      });
    } catch (error) {
      toast({
        title: "An error occured",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  return { editPaymentMethodAction };
}
