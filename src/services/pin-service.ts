'use server';
import { fetchFn } from '@/lib';
import { handleErrorResponse } from '@/lib/helpers/general/handle-error-response';
import fetchServer from '@/lib/helpers/server/fetch-server';
import { CardPinType } from '@/types/pin';

export const pinList = async (
  perPage: number = 10,
  page: number = 1,
  keyword: string = '',
) => {
  try {
    const response = await fetchServer().get({
      url: `v1/user/pin?keyword=${keyword}&perPage=${perPage}&page=${page}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const cardPinList = async (
  keyword: string = '',
  page: number = 1,
  perPage: number = 10,
) => {
  return await fetchFn().get<{ data: { count: number; data: CardPinType[] } }>({
    url: `v1/user/card-pin?keyword=${keyword}&page=${page}&perPage=${perPage}`,
  });
};
