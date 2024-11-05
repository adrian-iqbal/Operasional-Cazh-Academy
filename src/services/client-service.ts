"use server";
import { fetchFn } from "@/lib";
import { handleErrorResponse } from "@/lib/helpers/general/handle-error-response";
import fetchServer from "@/lib/helpers/server/fetch-server";

export const clientList = async () => {
  try {
    const response = await fetchServer().get({
      url: `v1/client`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const clientUpdate = async (
  id: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/client/${id}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const clientCreate = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/client`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
