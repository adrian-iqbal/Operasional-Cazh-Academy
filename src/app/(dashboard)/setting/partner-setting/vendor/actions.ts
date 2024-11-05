import { partnerListVendorDelete, partnerListVendorUpdate } from "@/services";
import { toast } from "@/hooks";
import { ResponseType } from "@/types/general";
import { VendorType } from "@/types/payment-setting";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";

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

    if (response) {
      toast({
        title: "Success!",
        description: "Vendor deleted successfully",
      });
    }
  };

  return { editPartnerListVendor, deletePartnerListVendor };
}
