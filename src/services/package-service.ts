"use server";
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
