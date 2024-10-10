import { toast } from "@/hooks";
import { clientUpdate } from "@/services";

export default function useActions() {
  const editClientAction = async (formData: FormData, clientId: string) => {
    try {
      const data = {
        name: formData.get("name"),
        expiration: formData.get("expiration"),
      };

      const response = await clientUpdate(clientId, data);

      if (!response) {
        throw new Error("Failed to update client");
      }

      toast({
        title: "Success",
        description: `Client ${response.data.name} has been updated`,
      });
    } catch (error) {
      toast({
        title: "An error occured",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  return { editClientAction };
}
