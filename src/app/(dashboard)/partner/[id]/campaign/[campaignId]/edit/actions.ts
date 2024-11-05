import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import { editPartnerCampaign } from "@/services";
import { ResponseType } from "@/types/general";
import { PartnerCampaignByIdType } from "@/types/partner";

export default function useActions() {
  const editPartnerCampaignAction = async (
    partnerId: string,
    campaignId: string,
    data: Record<string, unknown>
  ) => {
    const result = (await editPartnerCampaign(
      partnerId,
      campaignId,
      data
    )) as ResponseType<PartnerCampaignByIdType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner campaign ${result.data.name} updated successfully`,
    });
  };

  return {
    editPartnerCampaignAction,
  };
}
