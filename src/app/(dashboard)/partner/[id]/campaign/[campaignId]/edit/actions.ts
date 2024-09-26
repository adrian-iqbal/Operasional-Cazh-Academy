import { toast } from '@/hooks';
import { editPartnerCampaign } from '@/services';

export default function useActions() {
  const editPartnerCampaignAction = async (
    partnerId: string,
    campaignId: string,
    data: Record<string, unknown>,
  ) => {
    try {
      const result = await editPartnerCampaign(partnerId, campaignId, data);

      if (!result) {
        throw Error('Failed to update partner campaign');
      }

      toast({
        title: result.message,
        description: `Partner campaign ${result.data.name} updated successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  return {
    editPartnerCampaignAction,
  };
}
