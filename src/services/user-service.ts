'use server';
import encryptData from '@/lib/encrypt';
import { cookies } from 'next/headers';

import fetchFn from '@/lib/fetch';
import { UserType, TokenType } from '@/types/auth';

export const userLogin = async ({
  email,
  password,
}: {
  email?: string;
  password?: string;
}) => {
  try {
    const response: {
      token: TokenType;
      user: UserType;
    } = await fetchFn().post({
      url: 'v1/auth/login',
      body: {
        email,
        password,
      },
      bearer: process.env.NEXT_PUBLIC_MAIN_BASIC,
      config: {
        cache: 'no-store',
      },
    });

    const oneDay = 24 * 60 * 60 * 1000;
    cookies().set(
      'operational_dashboard_access_token',
      encryptData(response?.token?.accessToken),
      {
        expires: Date.now() + oneDay,
      },
    );
    return {
      status: true,
      message: 'You are now logged in.',
      data: response,
    };
  } catch (error: unknown) {
    throw Error(error as string);
  }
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
      url: 'v1/general_user/user/change-password',
      body: {
        oldPassword,
        newPassword,
        confirmNewPassword,
      },
    });
    return {
      status: true,
      message: 'Your password has been successfully updated.',
      data: response,
    };
  } catch (error) {
    // throw handleErrorResponse({ error, redirectIfUnauthorized: true })
  }
};
