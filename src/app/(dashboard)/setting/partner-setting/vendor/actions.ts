import { partnerListVendorDelete, partnerListVendorUpdate } from "@/services";
import { toast } from "@/hooks";

interface ResponseType {
  code: number;
  message: string;
  errors?: {
    field: string;
    location: string;
    messages: string[];
  }[];
}

export default function useActions() {
  const editPartnerListVendor = async (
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
    const response = (await partnerListVendorUpdate(
      vendorId,
      data
    )) as ResponseType;

    if (!response || response.code === 400) {
      const errors = response.errors
        ?.map((error) => `• ${error.messages.join(", ")}`)
        .join("\n");
      toast({
        title: "An error occurred",
        description: errors ?? response?.message ?? "Failed to update vendor",
        variant: "destructive",
      });
    }

    if (response) {
      toast({
        title: "Success!",
        description: "Vendor updated successfully",
      });
    }
  };

  const deletePartnerListVendor = async (
    formData: FormData,
    vendorId: string
  ) => {
    const data = {
      name: formData.get("name"),
    };

    const response = (await partnerListVendorDelete(
      vendorId,
      data
    )) as ResponseType;

    if (!response || response.code === 400) {
      const errors = response.errors
        ?.map((error) => `• ${error.messages.join(", ")}`)
        .join("\n");
      toast({
        title: "An error occurred",
        description: errors ?? response?.message ?? "Failed to delete vendor",
        variant: "destructive",
      });

      return;
    }

    if (response) {
      toast({
        title: "Success!",
        description: "Vendor deleted successfully",
      });
    }
  };

  return { editPartnerListVendor, deletePartnerListVendor };
}
