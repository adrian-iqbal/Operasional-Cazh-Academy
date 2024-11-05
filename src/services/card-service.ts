"use server";
import { fetchFn } from "@/lib";
import { handleErrorResponse } from "@/lib/helpers/general/handle-error-response";
import fetchServer from "@/lib/helpers/server/fetch-server";
import { ListCardDataType, CardByNumberResponseType } from "@/types/card";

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
        showLastTransaction: "on",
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

export const getCardByNumber = async (
  cardNo: string
): Promise<CardByNumberResponseType> => {
  try {
    const response = await fetchServer().post({
      url: `v1/card/${cardNo}`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const setMaxBalanceWallet = async (
  walletId: number,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/card/wallet/${walletId}/max-balance`,
      body: data,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const updateRfid = async (
  cardNo: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().put({
      url: `v1/card/${cardNo}`,
      body: data,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const listTransaction = async (
  membershipId: string,
  startDate: string,
  endDate: string
) => {
  try {
    const response = await fetchServer().get({
      url: `v1/transaction/listByMembership/${membershipId}?startDate=${startDate}&endDate=${endDate}`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const topup = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/transaction/topup`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const redeem = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/transaction/redeem`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const block = async (cardNo: string) => {
  try {
    const response = await fetchFn().get({
      url: `v1/card/${cardNo}/block`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const unblock = async (cardNo: string) => {
  try {
    const response = await fetchFn().get({
      url: `v1/card/${cardNo}/unblock`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
