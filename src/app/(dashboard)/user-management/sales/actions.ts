import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import { userCreate, userUpdate } from "@/services";
import { UserType } from "@/types/auth";
import { ResponseType } from "@/types/general";

export default function useActions() {
  const addSalesAction = async (formData: FormData, permissions: string[]) => {
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phoneNumber: formData.get("phoneNumber"),
      status: formData.get("status"),
      permissions,
    };

    const response = (await userCreate(data)) as ResponseType<UserType>;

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
      description: "Sales has been created",
    });
  };

  const editSalesAction = async (
    formData: FormData,
    permissions: string[],
    salesId: string
  ) => {
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phoneNumber: formData.get("phoneNumber"),
      status: formData.get("status"),
      permissions,
    };
    const response = (await userUpdate(
      salesId,
      data
    )) as ResponseType<UserType>;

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
      description: response.message,
    });
  };

  return { addSalesAction, editSalesAction };
}
