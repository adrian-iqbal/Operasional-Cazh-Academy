"use server";
import {
  PartnerByIdResponseType,
  PartnerDataType,
  PartnerListResponseType,
  PartnerSummaryResponseType,
  PartnerCashierByIdResponseType,
  PartnerCategoryStoreResponseType,
  PartnerBankingByIdResponseType,
  PartnerProductCategoryByIdResponseType,
  PartnerProductByIdResponseType,
} from "@/types/partner";
import { handleErrorResponse } from "@/lib/helpers/general/handle-error-response";
import fetchServer from "@/lib/helpers/server/fetch-server";
import { fetchFn } from "@/lib";

export const partnerList = async ({
  page = 1,
  perPage = 10,
  keyword = "",
}): Promise<PartnerListResponseType> => {
  try {
    const partner = await fetchServer().get({
      url: `v1/partner?page=${page}&perPage=${perPage}&keyword=${keyword}`,
    });
    return partner;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
export const partnerListOnly = async ({
  page = 1,
  perPage = 10,
}): Promise<PartnerListResponseType> => {
  try {
    const partner = await fetchServer().get({
      url: `v1/partner/only?page=${page}&perPage=${perPage}`,
    });
    return partner;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerSummary =
  async (): Promise<PartnerSummaryResponseType> => {
    try {
      const response = await fetchServer().get({
        url: `v1/partner/summary`,
      });
      return response;
    } catch (error) {
      throw handleErrorResponse({ error: error as Error });
    }
  };

export const getAllPartner = async ({
  page = 1,
}): Promise<PartnerListResponseType> => {
  try {
    const partner = await fetchServer().get({
      url: `v1/partner?page=${page}&perPage=100`,
    });
    return partner;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const extendPartnerPackage = async (id: string) => {
  try {
    if (id) {
      const partner = await fetchServer().get({
        url: `v1/partner/${id}/extend_package`,
      });
      return partner;
    }
    return null;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const implementPartnerPackage = async (id: string) => {
  try {
    if (id) {
      const partner = await fetchServer().get({
        url: `v1/partner/${id}/implement_package`,
      });
      return partner;
    }
    return null;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerById = async (
  id: string
): Promise<PartnerByIdResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${id}`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerPackageList = async () => {
  try {
    const partner = await fetchServer().get({
      url: `v1/partner/package`,
    });
    return partner;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const editPartner = async (
  id: string,
  body: Record<string, unknown>
): Promise<{ data: PartnerDataType; message: string } | null> => {
  try {
    if (id) {
      const partner = await fetchFn().post({
        url: `v1/partner/${id}`,
        body,
      });
      return partner as { data: PartnerDataType; message: string };
    }
    return null;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const addPartner = async ({
  data,
}: {
  data: {
    name: string;
    company: string;
    address: string;
    phone: string;
    pic: string;
    picPhone: string;
    image: string;
  };
}): Promise<PartnerDataType> => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner`,
      body: data,
    });
    return response as PartnerDataType;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerCashierListById = async (
  id: string
): Promise<PartnerCashierByIdResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${id}/cashier`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
export const getPartnerCategoryStore =
  async (): Promise<PartnerCategoryStoreResponseType> => {
    try {
      const response = await fetchServer().get({
        url: `v1/partner/category_store`,
      });
      return response;
    } catch (error) {
      throw handleErrorResponse({ error: error as Error });
    }
  };

export const addPartnerStore = async (
  partnerId: string,
  body: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/store`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerStoreListById = async ({
  id = "",
  page = 1,
  perPage = 10,
  keyword,
}: {
  id: string;
  page: number;
  perPage: number;
  keyword: string;
}) => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${id}/store/paginate?page=${page}&perPage=${perPage}&keyword=${keyword}`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerStoreList = async (id: string) => {
  try {
    if (id) {
      const partner = await fetchServer().get({
        url: `v1/partner/${id}/store`,
      });
      return partner;
    }
    return null;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerStoreDetail = async (
  partnerId: string,
  storeId: string
) => {
  try {
    if (partnerId && storeId) {
      const response = await fetchServer().get({
        url: `v1/partner/${partnerId}/store/${storeId}`,
      });
      return response;
    }
    return null;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const addPartnerCashier = async (
  partnerId: string,
  body: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/cashier`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const deletePartnerCashier = async (
  partnerId: string,
  cashierId: string
) => {
  try {
    const response = await fetchFn().delete({
      url: `v1/partner/${partnerId}/cashier/${cashierId}`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const editPartnerStore = async (
  partnerId: string,
  storeId: string,
  body: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/store/${storeId}`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerBankingById = async (
  id: string
): Promise<PartnerBankingByIdResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/banking/${id}`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerProductCategoryListById = async (
  partnerId: string
): Promise<PartnerProductCategoryByIdResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${partnerId}/category`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const addPartnerProductCategory = async (
  partnerId: string,
  body: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/category`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const editPartnerProductCategory = async (
  partnerId: string,
  categoryId: string,
  body: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/category/${categoryId}`,
      body,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const getPartnerProductListById = async (
  partnerId: string
): Promise<PartnerProductByIdResponseType> => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${partnerId}/product`,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const addPartnerProduct = async (
  partnerId: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/product`,
      body: data,
    });
    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerSettingDetail = async (partnerId: string) => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${partnerId}/setting`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerSettingUpdate = async (
  partnerId: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/setting`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerBankingAccountList = async (partnerId: string) => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/${partnerId}/bank-account`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerBankingAccountCreate = async (
  partnerId: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/bank-account`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerBankingAccountUpdate = async (
  partnerId: string,
  bankAccountId: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/bank-account/${bankAccountId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerBankingAccountDelete = async (
  partnerId: string,
  bankAccountId: string
) => {
  try {
    const response = await fetchFn().delete({
      url: `v1/partner/${partnerId}/bank-account/${bankAccountId}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const disburseBankList = async () => {
  try {
    const response = await fetchServer().get({
      url: `v1/partner/disburse/bank`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerDetailProduct = async (
  partnerId: string,
  productId: string
) => {
  try {
    const response = await fetchFn().get({
      url: `v1/partner/${partnerId}/product/${productId}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerCategoryList = async (partnerId: string) => {
  try {
    const response = await fetchFn().get({
      url: `v1/partner/${partnerId}/category`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const updatePartnerProduct = async (
  partnerId: string,
  productId: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/product/${productId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const partnerProductVariantList = async (
  partnerId: string,
  productId: string
) => {
  try {
    const response = await fetchFn().get({
      url: `v1/partner/${partnerId}/variant-product/${productId}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const createPartnerProductVariant = async (
  partnerId: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/variant-product`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const updatePartnerProductVariant = async (
  partnerId: string,
  productId: string,
  variantId: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/variant-product/${productId}/id/${variantId}`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const deletePartnerProductVariant = async (
  partnerId: string,
  productId: string,
  variantId: string
) => {
  try {
    const response = await fetchFn().delete({
      url: `v1/partner/${partnerId}/variant-product/${productId}/id/${variantId}`,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};

export const importPartnerProductVariant = async (
  partnerId: string,
  productId: string,
  data: Record<string, unknown>
) => {
  try {
    const response = await fetchFn().post({
      url: `v1/partner/${partnerId}/variant-product/${productId}/import`,
      body: data,
    });

    return response;
  } catch (error) {
    throw handleErrorResponse({ error: error as Error });
  }
};
