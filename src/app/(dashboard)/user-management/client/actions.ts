import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import { clientUpdate, clientCreate } from "@/services";
import { ClientType } from "@/types/client";
import { ResponseType } from "@/types/general";

export default function useActions() {
  const addClientAction = async (formData: FormData) => {
    const data = {
      name: formData.get("name"),
      expiration: formData.get("expiration"),
    };

    const response = (await clientCreate(data)) as ResponseType<ClientType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success",
      description: `Client has been created`,
    });
  };

  const editClientAction = async (formData: FormData, clientId: string) => {
    const data = {
      name: formData.get("name"),
      expiration: formData.get("expiration"),
    };

    const response = (await clientUpdate(
      clientId,
      data
    )) as ResponseType<ClientType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success",
      description: `Client has been updated`,
    });
  };

  return { editClientAction, addClientAction };
}
