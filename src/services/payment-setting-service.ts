'use server';
import fetchServer from '@/lib/helpers/server/fetch-server';
import { handleErrorResponse } from '@/lib/helpers/general/handle-error-response';
import { fetchFn } from '@/lib';
import { revalidatePath } from 'next/cache';

export const paymentSettingList = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchServer().post({
      url: `v1/setting/payment-channel`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const updatePaymentSetting = async (
  data: Record<string, unknown>,
  paymentSettingId: string,
) => {
  try {
    const response = await fetchServer().post({
      url: `v1/setting/payment-channel/${paymentSettingId}`,
      body: data,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const vendorCreate = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/payment-setting/vendors`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const vendorList = async () => {
  try {
    const response = await fetchServer().get({
      url: `v1/payment-setting/vendors`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const vendorUpdate = async (
  vendorId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/payment-setting/vendors/${vendorId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const vendorDelete = async (
  vendorId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().delete({
      url: `v1/payment-setting/vendors/${vendorId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const paymentMethodList = async (
  perPage: number = 10,
  page: number = 1,
) => {
  try {
    const response = await fetchServer().get({
      url: `v1/payment-setting/methods?page=${page}&perPage=${perPage}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const paymentMethodCreate = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/payment-setting/methods`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const paymentMethodUpdate = async (
  paymentMethodId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/payment-setting/methods/${paymentMethodId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const paymentMethodDelete = async (
  paymentMethodId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().delete({
      url: `v1/payment-setting/methods/${paymentMethodId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const transactionList = async (
  perPage: number = 10,
  page: number = 1,
  keyword: string = '',
  type: string = '',
) => {
  try {
    const response = await fetchServer().get({
      url: `v1/payment-setting/transactions?keyword=${keyword}&page=${page}&perPage=${perPage}&type=${type}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const transactionCreate = async (data: Record<string, unknown>) => {
  try {
    const response = await fetchFn().post({
      url: `v1/payment-setting/transactions`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const transactionUpdate = async (
  transactionId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/payment-setting/transactions/${transactionId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const transactionDelete = async (
  transactionId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().delete({
      url: `v1/payment-setting/transactions/${transactionId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerVendorList = async (partnerId: string) => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${partnerId}/payment-vendor`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerVendorUpdate = async (
  partnerId: string,
  vendorId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/payment-vendor/${vendorId}`,
      body: data,
    });

    revalidatePath('partner/' + partnerId);

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerTransactionList = async (
  partnerId: string,
  type: string,
  page: string,
  perPage: string,
) => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${partnerId}/payment-setting?type=${type}&page=${page}&perPage=${perPage}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerTransactionUpdate = async (
  partnerId: string,
  settingId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/payment-setting/${settingId}`,
      body: data,
    });

    revalidatePath('partner/' + partnerId);

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerListVendorList = async () => {
  try {
    const response = await fetchFn().get({
      url: `v1/payment-setting/partner-vendors`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerListVendorUpdate = async (
  vendorId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/payment-setting/partner-vendors/${vendorId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerListVendorDelete = async (
  vendorId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().delete({
      url: `v1/payment-setting/partner-vendors/${vendorId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerListTransactionList = async (
  perPage: number = 10,
  page: number = 10,
  keyword: string = '',
  type: string = '',
) => {
  try {
    const response = await fetchFn().get({
      url: `v1/payment-setting/partner-transactions?keyword=${keyword}&page=${page}&perPage=${perPage}&type=${type}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerListTransactionUpdate = async (
  transactionId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/payment-setting/partner-transactions/${transactionId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerListTransactionDelete = async (
  transactionId: string,
  data: Record<string, unknown>,
) => {
  try {
    const response = await fetchFn().delete({
      url: `v1/payment-setting/partner-transactions/${transactionId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
