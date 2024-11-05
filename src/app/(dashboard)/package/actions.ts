import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import { packageCreate, packageUpdate } from "@/services";
import { ResponseType } from "@/types/general";
import { PackageType } from "@/types/package";

export default function useActions() {
  const addPackageAction = async (formData: FormData) => {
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

    const response = (await packageCreate(data)) as ResponseType<PackageType>;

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

  const editPackageAction = async (formData: FormData, packageId: string) => {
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

    const response = (await packageUpdate(
      packageId,
      data
    )) as ResponseType<PackageType>;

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

  return { editPackageAction, addPackageAction };
}
