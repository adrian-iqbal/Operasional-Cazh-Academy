'use server';
import {
  PartnerByIdResponseType,
  PartnerDataType,
  PartnerListResponseType,
  PartnerSummaryResponseType,
  PartnerBankingByIdResponseType
} from '@/app/(dashboard)/partner/partner';
import { handleErrorResponse } from '@/lib/helpers/general/handle-error-response';
import fetchServer from '@/lib/helpers/server/fetch-server';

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

export const extendPartnerPackage = async (id: string) => {
  try {
    if (id) {
      const partner = await fetchServer().get({
        url: `v1/partner/${id}/extend_package`,
      });
      return partner;
    }
    return null;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const implementPartnerPackage = async (id: string) => {
  try {
    if (id) {
      const partner = await fetchServer().get({
        url: `v1/partner/${id}/implement_package`,
      });
      return partner;
    }
    return null;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerById = async (
  id: string,
): Promise<PartnerByIdResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${id}`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerPackageList = async () => {
  try {
    const partner = await fetchServer().get({
      url: `v1/partner/package`,
    });
    return partner;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const editPartner = async (
  id: string,
  body: Record<string, unknown>,
): Promise<{ data: PartnerDataType; message: string } | null> => {
  try {
    if (id) {
      const partner = await fetchServer().post({
        url: `v1/partner/${id}`,
        body,
      });
      return partner;
    }
    return null;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const addPartner = async ({
  data,
}: {
  data: {
    name: string;
    company: string;
    address: string;
    phone: string;
    pic: string;
    picPhone: string;
    image: string;
  };
}): Promise<PartnerDataType> => {
  try {
    const response = await fetchServer().post({
      url: `v1/partner`,
      body: data,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerBankingById = async (id: string): Promise<PartnerBankingByIdResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/banking/${id}`,
    })
    return response
  } catch (error) {
    throw handleErrorResponse({ error: error as Error })
  }
}
