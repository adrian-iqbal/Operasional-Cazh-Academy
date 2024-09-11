'use server';
import decryptData from '@/lib/decrypt';
import { cookies } from 'next/headers';
import { getErrorMessage } from '../get-error-message';
import { ResponseErrorCustom } from '../general/response-error-custom';

interface IFetcher {
  url: string;
  body?: Record<string, unknown>;
  bearer?: string;
  config?: RequestInit;
}

const fetchServer = () => {
  const request = (method: string) => {
    return async ({ url, body, bearer = '', config = {} }: IFetcher) => {
      if (bearer === '') {
        bearer = `Bearer ${decryptData(
          cookies().get('operational_dashboard_access_token')?.value as string,
        )}`;
      }

      const requestOptions: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: bearer,
          Accept: 'application/json, multipart/form-data',
        },
        ...config,
      };

      if (body) {
        requestOptions.body = JSON.stringify(body);
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/${url}`,
        requestOptions,
      );

      return await handleResponse(response);
    };
  };

  const handleResponse = async (response: Response) => {
    try {
      const isJson = response.headers
        ?.get('content-type')
        ?.includes('application/json');
      const data = isJson ? await response.json() : null;

      if (!response.ok) {
        throw new ResponseErrorCustom(getErrorMessage(data), response, data);
      }

      return data;
    } catch (error) {
      throw error;
    }
  };

  return {
    get: request('GET'),
    post: request('POST'),
    put: request('PUT'),
    delete: request('DELETE'),
  };
};

export default fetchServer;
