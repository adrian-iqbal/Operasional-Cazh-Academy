'use server';

import { PaginationResponseType } from '@/types/general';
import fetchFn from '../fetch';
import { sleep } from '../utils';

type TYPE =
  | 'user'
  | 'store'
  | 'product'
  | 'freezer'
  | 'freezer-brand'
  | 'freezer-type'
  | 'employee';

const apiEndpointByType: { [key in TYPE]: string } = {
  user: 'user-management',
  store: 'shop-management',
  product: 'product-management',
  freezer: 'freezer-management/freezer',
  'freezer-brand': 'freezer-management/brand',
  'freezer-type': 'freezer-management/type',
  employee: 'employee-management',
};

export async function fetchPaginated<T>({ type }: { type: TYPE }) {
  let allData: T[] = [];
  let page = 1;
  let hasNextPage = true;

  while (hasNextPage) {
    const { data } = await fetchFn().get<PaginationResponseType<T[]>>({
      url: `v1/${apiEndpointByType?.[type]}?page=${page}&perPage=25`,
    });

    allData = allData.concat(data?.data);
    hasNextPage = allData.length < data?.total && data?.data?.length > 0;
    page++;

    await sleep(1000);
  }

  return allData;
}
