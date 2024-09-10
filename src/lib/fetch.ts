'use server';

import { cookies } from 'next/headers';
import packageJson from '../../package.json';
import decryptData from './decrypt';
import { redirect } from 'next/navigation';

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface FetchParams {
  url: string;
  body?: FormData | Record<string, unknown>; // `body` can be `FormData` or an object
  bearer?: string;
  config?: RequestInit;
}

const fetchFn = () => {
  const request = async <T>(
    method: Method,
    { url, body, bearer, config = {} }: FetchParams,
  ): Promise<T> => {
    bearer =
      bearer ||
      `Bearer ${decryptData(
        cookies().get('operational_dashboard_access_token')?.value || '',
      )}`;

    const isFormData = body instanceof FormData;

    const headers: HeadersInit = {
      Accept: 'application/json',
      Authorization: bearer,
      'user-agent': `${packageJson.name}/${packageJson.version}`,
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }), // Conditionally set Content-Type
      ...config.headers,
    };

    const requestOptions: RequestInit = {
      method,
      headers,
      body: isFormData ? body : body ? JSON.stringify(body) : undefined,
      ...config,
      cache: 'reload',
    };

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/${url}`,
        requestOptions,
      );
      return handleResponse<T>(response);
    } catch (error: unknown) {
      throw new Error(error as string);
    }
  };

  const handleResponse = async <T>(response: Response): Promise<T> => {
    const isJson = response.headers
      .get('content-type')
      ?.includes('application/json');
    const data = isJson ? await response.json() : null;

    if (data?.message?.includes?.('Unauthorized')) {
      redirect('/logout');
    }

    if (!response.ok) {
      throw data?.message || 'An error occurred.';
    }

    return data as T & { status: boolean; message: string };
  };

  return {
    get: <T>(params: FetchParams) => request<T>('GET', params),
    post: <T>(params: FetchParams) => request<T>('POST', params),
    put: <T>(params: FetchParams) => request<T>('PUT', params),
    delete: <T>(params: FetchParams) => request<T>('DELETE', params),
  };
};

export default fetchFn;
