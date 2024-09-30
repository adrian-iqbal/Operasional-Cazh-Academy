'use server';
import { handleErrorResponse } from '@/lib/helpers/general/handle-error-response';
import fetchServer from '@/lib/helpers/server/fetch-server';
import { ListCardDataType } from '@/types/card';

export const cardList = async ({
  page = 1,
  perPage = 10,
  keyword,
  partnerId,
  status,
  userStatus,
}: {
  page?: number | null;
  perPage?: number | null;
  keyword?: string | null;
  partnerId?: string | null;
  status?: string | null;
  userStatus?: string | null;
}): Promise<ListCardDataType> => {
  try {
    const response = await fetchServer().post({
      url: `v1/card?page=${page}&perPage=${perPage}&keyword=${keyword}`,
      body: {
        showLastTransaction: 'on',
        partnerId,
        status,
        userStatus,
      },
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
