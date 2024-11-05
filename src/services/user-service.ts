"use server";
import encryptData from "@/lib/encrypt";
import { cookies } from "next/headers";

import fetchFn from "@/lib/fetch";
import { UserType, TokenType } from "@/types/auth";
import { handleErrorResponse } from "@/lib/helpers/general/handle-error-response";

export const info = async () => {
  try {
    const response = await fetchFn().get({
      url: `v1/info`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const updateSetting = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/setting`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const userLogin = async ({
  email,
  password,
}: {
  email?: string;
  password?: string;
}) => {
  const response = await fetchFn().post<{
    token: TokenType;
    user: UserType;
    code?: number;
    message?: string;
  }>({
    url: "v1/auth/login",
    body: {
      email,
      password,
    },
    bearer: process.env.NEXT_PUBLIC_MAIN_BASIC,
    config: {
      cache: "no-store",
    },
  });

  if (response && response?.token) {
    const oneDay = 24 * 60 * 60 * 1000;
    cookies().set(
      "operational_dashboard_access_token",
      encryptData(response?.token?.accessToken),
      {
        expires: Date.now() + oneDay,
      }
    );
  }
  return response;
};

export const userChangePassword = async ({
  oldPassword,
  newPassword,
  confirmNewPassword,
}: {
  oldPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
}) => {
  try {
    const response = await fetchFn().post({
      url: "v1/general_user/user/change-password",
      body: {
        oldPassword,
        newPassword,
        confirmNewPassword,
      },
    });
    return {
      status: true,
      message: "Your password has been successfully updated.",
      data: response,
    };
  } catch (error) {
    // throw handleErrorResponse({ error, redirectIfUnauthorized: true })
  }
};
