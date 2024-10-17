import { toast } from "@/hooks";
import { vendorUpdate } from "@/services";

export default function useActions() {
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

  return { editVendorAction };
}
