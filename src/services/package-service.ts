"use server";
import { fetchFn } from "@/lib";
import { handleErrorResponse } from "@/lib/helpers/general/handle-error-response";
import fetchServer from "@/lib/helpers/server/fetch-server";

export const packageList = async (
  perPage: number = 10,
  page: number = 1,
  keyword: string = ""
) => {
  try {
    const response = await fetchServer().get({
      url: `v1/package?keyword=${keyword}&perPage=${perPage}&page=${page}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const packageCreate = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/package`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const packageUpdate = async (
  packageId: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/package/${packageId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
