'use server';
import fetchServer from '@/lib/helpers/server/fetch-server';
import { handleErrorResponse } from '@/lib/helpers/general/handle-error-response';
import { PartnerCampaignByIdResponseType } from '@/app/(dashboard)/partner/partner';

export const getPartnerCampaignById = async (
  id: string,
): Promise<PartnerCampaignByIdResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${id}/campaign`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const addPartnerCampaign = async (
  id: string,
  body: { name: string; image: string },
) => {
  try {
    const response = await fetchServer().post({
      url: `v1/partner/${id}/campaign`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
