"use server";
import { handleErrorResponse } from "@/lib/helpers/general/handle-error-response";
import fetchServer from "@/lib/helpers/server/fetch-server";

export const orderList = async (
  perPage: number = 10,
  page: number = 1,
  keyword: string = "",
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchServer().post({
      url: `v1/order?page=${page}&perPage=${perPage}&keyword=${keyword}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const orderDetail = async (orderId: string) => {
  try {
    const response = await fetchServer().get({
      url: `v1/order/${orderId}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
