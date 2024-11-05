import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import { addPartner } from "@/services/partner-service";
import { ResponseType } from "@/types/general";
import { PartnerDataType } from "@/types/partner";

export default function useActions() {
  const addPartnerAction = async (
    formData: FormData,
    images: { image: string; imageHeaderPrinter: string }
  ) => {
    const data = {
      name: formData.get("name") as string,
      company: formData.get("company") as string,
      address: formData.get("address") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      pic: formData.get("pic") as string,
      picPhone: formData.get("picPhone") as string,
      image: images.image ?? (formData.get("image") as string),
    };
    const response = (await addPartner({
      data,
    })) as unknown as ResponseType<PartnerDataType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "Error!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success!",
      description: `Partner added successfully`,
    });
  };

  return { addPartnerAction };
}
