import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import {
  paymentMethodCreate,
  paymentMethodDelete,
  paymentMethodUpdate,
} from "@/services";
import { ResponseType } from "@/types/general";
import { PaymentMethodType } from "@/types/payment-setting";

export default function useActions() {
  const addPaymentMethodAction = async (
    formData: FormData,
    vendorIds: string[],
    logo: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      type: formData.get("type") as string,
      code: formData.get("code") as string,
      status: formData.get("status") as string,
      logo,
      vendorIds,
    };

    const response = (await paymentMethodCreate(
      data
    )) as ResponseType<PaymentMethodType>;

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
      title: "Payment Method created",
      description: "Payment Method has been created successfully",
    });
  };

  const editPaymentMethodAction = async (
    formData: FormData,
    vendorIds: string[],
    logo: string,
    paymentMethodId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      type: formData.get("type") as string,
      code: formData.get("code") as string,
      status: formData.get("status") as string,
      logo,
      vendorIds,
    };

    const response = (await paymentMethodUpdate(
      paymentMethodId,
      data
    )) as ResponseType<PaymentMethodType>;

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
      title: "Payment Method updated",
      description: "Payment Method has been updated successfully",
    });
  };

  const deletePaymentMethodAction = async (
    formData: FormData,
    paymentMethodId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      forceDelete: formData.get("forceDelete") == "on",
    };

    const response = (await paymentMethodDelete(
      paymentMethodId,
      data
    )) as ResponseType<PaymentMethodType>;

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
      title: "Payment Method deleted",
      description: "Payment Method has been deleted successfully",
    });
  };

  return {
    editPaymentMethodAction,
    addPaymentMethodAction,
    deletePaymentMethodAction,
  };
}
