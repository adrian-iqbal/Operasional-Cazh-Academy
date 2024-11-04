import { toast } from "@/hooks";
import { userUpdate } from "@/services";

export default function useActions() {
  const editUserAction = async (
    formData: FormData,
    permissions: string[],
    userId: string
  ) => {
    try {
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

      const response = await userUpdate(userId, data);

      if (!response) {
        throw new Error("User update failed");
      }

      toast({
        title: "Success",
        description: "User updated successfully",
      });
    } catch (error) {
      toast({
        title: "An error occured",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  return { editUserAction };
}
