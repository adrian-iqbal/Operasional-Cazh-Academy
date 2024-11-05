import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import { vendorCreate, vendorDelete, vendorUpdate } from "@/services";
import { ResponseType } from "@/types/general";
import { VendorType } from "@/types/payment-setting";

export default function useActions() {
  const addVendorAction = async (
    formData: FormData,
    settings: string,
    logo: string
  ) => {
    const data = {
      name: formData.get("name"),
      type: formData.get("type"),
      status: formData.get("status"),
      settings,
      logo,
    };

    const response = (await vendorCreate(data)) as ResponseType<VendorType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occurred",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Vendor added",
      description: "Vendor has been added successfully",
    });
  };

  const editVendorAction = async (
    formData: FormData,
    settings: string,
    logo: string,
    vendorId: string
  ) => {
    const data = {
      name: formData.get("name"),
      type: formData.get("type"),
      status: formData.get("status"),
      settings,
      logo,
    };

    const response = (await vendorUpdate(
      vendorId,
      data
    )) as ResponseType<VendorType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occurred",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Vendor updated",
      description: "Vendor has been updated successfully",
    });
  };

  const deleteVendorAction = async (formData: FormData, vendorId: string) => {
    const data = {
      name: formData.get("name"),
      forceDelete: formData.get("forceDelete") == "on",
    };

    const response = (await vendorDelete(
      vendorId,
      data
    )) as ResponseType<VendorType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occurred",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Vendor deleted",
      description: "Vendor has been deleted successfully",
    });
  };

  return { editVendorAction, deleteVendorAction, addVendorAction };
}
