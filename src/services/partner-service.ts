'use server';
import {
  PartnerListResponseType,
  PartnerSummaryResponseType,
} from '@/app/(dashboard)/partner/partner';
import { handleErrorResponse } from '@/lib/helpers/general/handle-error-response';
import fetchServer from '@/lib/helpers/server/fetchServer';

export const partnerList = async ({
  page = 1,
  perPage = 10,
  keyword = '',
}): Promise<PartnerListResponseType> => {
  try {
    const partner = await fetchServer().get({
      url: `v1/partner?page=${page}&perPage=${perPage}&keyword=${keyword}`,
    });
    return partner;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerSummary =
  async (): Promise<PartnerSummaryResponseType> => {
    try {
      const response = await fetchServer().get({
        url: `v1/partner/summary`,
      });
      return response;
    } catch (error) {
      throw handleErrorResponse({ error: error as Error });
    }
  };

export const getAllPartner = async ({
  page = 1,
}): Promise<PartnerListResponseType> => {
  try {
    const partner = await fetchServer().get({
      url: `v1/partner?page=${page}&perPage=100`,
    });
    return partner;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
