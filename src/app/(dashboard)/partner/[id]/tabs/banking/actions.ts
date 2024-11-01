import { toast } from "@/hooks";

export default function useActions() {
  const editPartnerBankingAction = async (formData: FormData) => {
    try {
      const data = {
        type: formData.get("type") as string,
        clientId: formData.get("clientId") as string,
        clientSecret: formData.get("clientSecret") as string,
        url: formData.get("url") as string,
      };

      console.log(data);

      toast({
        title: "Success!",
        description: "Banking has been updated!",
      });
    } catch (error) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  return { editPartnerBankingAction };
}
