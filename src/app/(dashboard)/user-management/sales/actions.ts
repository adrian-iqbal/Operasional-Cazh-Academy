import { toast } from "@/hooks";
import { userCreate, userUpdate } from "@/services";

export default function useActions() {
  const addSalesAction = async (formData: FormData, permissions: string[]) => {
    try {
      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        phoneNumber: formData.get("phoneNumber"),
        status: formData.get("status"),
        permissions,
      };

      const response = await userCreate(data);

      if (!response) {
        throw new Error("Failed to create sales");
      }

      toast({
        title: "Success!",
        description: response.message,
      });
    } catch (error) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const editSalesAction = async (
    formData: FormData,
    permissions: string[],
    salesId: string
  ) => {
    try {
      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        phoneNumber: formData.get("phoneNumber"),
        status: formData.get("status"),
        permissions,
      };
      const response = await userUpdate(salesId, data);

      if (!response) {
        throw new Error("Failed to update sales");
      }

      toast({
        title: "Success!",
        description: response.message,
      });
    } catch (error) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  return { addSalesAction, editSalesAction };
}
