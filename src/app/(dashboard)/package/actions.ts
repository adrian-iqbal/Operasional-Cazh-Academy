import { toast } from "@/hooks";
import { packageCreate, packageUpdate } from "@/services";

export default function useActions() {
  const addPackageAction = async (formData: FormData) => {
    try {
      const data = {
        name: formData.get("name") as string,
        type: formData.get("type") as string,
        description: formData.get("description") as string,
        maxStore: formData.get("maxStore") as string,
        maxCashier: formData.get("maxCashier") as string,
        maxProduct: formData.get("maxProduct") as string,
        maxVariant: formData.get("maxVariant") as string,
        expiredDays: formData.get("expiredDays") as string,
        expiredDaysDiscount: formData.get("expiredDaysDiscount") as string,
        price: formData.get("price") as string,
        status: formData.get("status") as string,
        isDefault: formData.get("isDefault") == "on",
        isPublic: formData.get("isPublic") == "on",
        isDefaultOnboarding: formData.get("isDefaultOnboarding") == "on",
      };

      const response = await packageCreate(data);

      if (!response) {
        throw new Error("Failed to add package!");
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

  const editPackageAction = async (formData: FormData, packageId: string) => {
    try {
      const data = {
        name: formData.get("name") as string,
        type: formData.get("type") as string,
        description: formData.get("description") as string,
        maxStore: formData.get("maxStore") as string,
        maxCashier: formData.get("maxCashier") as string,
        maxProduct: formData.get("maxProduct") as string,
        maxVariant: formData.get("maxVariant") as string,
        expiredDays: formData.get("expiredDays") as string,
        expiredDaysDiscount: formData.get("expiredDaysDiscount") as string,
        price: formData.get("price") as string,
        status: formData.get("status") as string,
        isDefault: formData.get("isDefault") == "on",
        isPublic: formData.get("isPublic") == "on",
        isDefaultOnboarding: formData.get("isDefaultOnboarding") == "on",
      };

      const response = await packageUpdate(packageId, data);

      if (!response) {
        throw new Error("Failed to update package!");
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

  return { editPackageAction, addPackageAction };
}
