import { toast } from "@/hooks";
import { vendorCreate, vendorDelete, vendorUpdate } from "@/services";

export default function useActions() {
  const addVendorAction = async (
    formData: FormData,
    settings: string,
    image: string
  ) => {
    try {
      const data = {
        name: formData.get("name"),
        type: formData.get("type"),
        status: formData.get("status"),
        settings: "",
        logo: "",
      };

      data.settings = settings;
      data.logo = image;
      const response = await vendorCreate(data);

      if (!response) {
        throw new Error("Failed to add vendor");
      }

      toast({
        title: "Vendor added",
        description: "Vendor has been added successfully",
      });
    } catch (error) {
      toast({
        title: "An error occurred",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  const editVendorAction = async (
    formData: FormData,
    settings: string,
    vendorId: string
  ) => {
    try {
      const data = {
        name: formData.get("name"),
        type: formData.get("type"),
        status: formData.get("status"),
        settings: "",
      };

      data.settings = settings;
      const response = await vendorUpdate(vendorId, data);

      if (!response) {
        throw new Error("Failed to update vendor");
      }

      toast({
        title: "Vendor updated",
        description: "Vendor has been updated successfully",
      });
    } catch (error) {
      toast({
        title: "An error occurred",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  const deleteVendorAction = async (formData: FormData, vendorId: string) => {
    try {
      const data = {
        name: formData.get("name"),
        forceDelete: formData.get("forceDelete") == "on",
      };

      const response = await vendorDelete(vendorId, data);

      if (!response) {
        throw new Error("Failed to delete vendor");
      }

      toast({
        title: "Vendor deleted",
        description: "Vendor has been deleted successfully",
      });
    } catch (error) {
      toast({
        title: "An error occurred",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  return { editVendorAction, deleteVendorAction, addVendorAction };
}
