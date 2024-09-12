'use server';

import { CityResponseType, ProvinceResponseType } from '@/app/(dashboard)/type';
import { handleErrorResponse } from '@/lib/helpers/general/handle-error-response';
import fetchServer from '@/lib/helpers/server/fetch-server';

export const permissionList = async () => {
  try {
    const response = await fetchServer().get({
      url: `v1/data/permissions`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const provinceList = async (): Promise<ProvinceResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/data/province`,
      bearer: process.env.NEXT_PUBLIC_MAIN_BASIC,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const cityList = async (
  province?: string,
): Promise<CityResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/data/city/${province}?searchWithName=true`,
      bearer: process.env.NEXT_PUBLIC_MAIN_BASIC,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
