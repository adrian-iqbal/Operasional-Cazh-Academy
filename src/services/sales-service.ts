"use server";
import { fetchFn } from "@/lib";
import { handleErrorResponse } from "@/lib/helpers/general/handle-error-response";
import fetchServer from "@/lib/helpers/server/fetch-server";

export const userList = async (
  perPage: number = 10,
  page: number = 1,
  keyword: string = ""
) => {
  try {
    const response = await fetchServer().get({
      url: `v1/user?keyword=${keyword}&perPage=${perPage}&page=${page}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const userDetail = async (id: string) => {
  try {
    const response = await fetchServer().get({
      url: `v1/user/${id}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const userCreate = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/user`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const userUpdate = async (id: string, data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/user/${id}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
