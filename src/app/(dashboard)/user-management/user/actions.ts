import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import { userUpdate } from "@/services";
import { UserType } from "@/types/auth";
import { ResponseType } from "@/types/general";

export default function useActions() {
  const editUserAction = async (
    formData: FormData,
    permissions: string[],
    userId: string
  ) => {
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phoneNumber: formData.get("phoneNumber"),
      status: formData.get("status"),
      allowedPartners:
        formData.get("allowedPartners") == "not set"
          ? []
          : [formData.get("allowedPartners")],
      allowedStores:
        formData.get("allowedStores") == "not set"
          ? []
          : [formData.get("allowedStores")],
      showBalance: formData.get("showBalanceUser") == "on",
      permissions,
    };

    const response = (await userUpdate(userId, data)) as ResponseType<UserType>;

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
      title: "Success",
      description: "User updated successfully",
    });
  };

  return { editUserAction };
}
