'use server';
import fetchServer from '@/lib/helpers/server/fetch-server';
import { handleErrorResponse } from '@/lib/helpers/general/handle-error-response';
import {
  PartnerCampaignByIdResponseType,
  PartnerCampaignDetailByIdResponseType,
} from '@/app/(dashboard)/partner/partner';

export const getPartnerCampaignDetailById = async (
  id: string,
  campaignId: string,
): Promise<PartnerCampaignDetailByIdResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${id}/campaign/${campaignId}`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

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

export const editPartnerCampaign = async (
  id: string,
  campaignId: string,
  body: Record<string, unknown>,
) => {
  try {
    const response = await fetchServer().post({
      url: `v1/partner/${id}/campaign/${campaignId}`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const addPartnerCampaignWallet = async (
  campaignId: string,
  body: Record<string, unknown>,
) => {
  try {
    const response = await fetchServer().post({
      url: `v1/partner/${campaignId}/campaign_wallet`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const editPartnerCampaignWallet = async (
  campaignId: string,
  walletId: string,
  body: Record<string, unknown>,
) => {
  try {
    const response = await fetchServer().post({
      url: `v1/partner/${campaignId}/campaign_wallet/${walletId}`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerCampaignMembershipDetail = async (
  id: string,
  campaignId: string,
  membershipId: string,
) => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${id}/campaign/${campaignId}/batch/${membershipId}`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const generatePartnerCampaignMembership = async (
  id: string,
  campaignId: string,
  body: Record<string, unknown>,
) => {
  try {
    const response = await fetchServer().post({
      url: `v1/partner/${id}/campaign/${campaignId}/generate_membership`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
