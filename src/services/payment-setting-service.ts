'use server';
import fetchServer from '@/lib/helpers/server/fetch-server';
import { handleErrorResponse } from '@/lib/helpers/general/handle-error-response';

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
