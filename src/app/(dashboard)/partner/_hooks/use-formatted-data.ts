import { Dispatch, SetStateAction } from 'react';

import { formatDateSeparator } from '@/lib/helpers/format-date-separator';

import { getAllPartner } from '@/services/partner-service';
import { useSnackbarService } from '@/services/use-snackbar-service';

export default function useFormattedData(
  setIsLoading: Dispatch<SetStateAction<boolean>>,
) {
  const snackbar = useSnackbarService();
  let refetch = true;
  let page = 1;

  const getData = async () => {
    const result: string[][] = [
      [
        'Name',
        'Company',
        'City',
        'Referral Code',
        'Phone Number',
        'Email',
        'Category',
        'Package',
        'Expired Packages',
        'Last Accessed',
        'Registered At',
        'Total Orders',
      ],
    ];
    try {
      setIsLoading(true);
      do {
        try {
          const response = await getAllPartner({
            page,
          });

          refetch = response?.data?.data?.length > 0;
          page += 1;

          if (response?.data) {
            for (const data of response?.data?.data) {
              const tempData = [
                data.name,
                data.company,
                data.city,
                data?.referral ? data.referral?.code : '',
                data.phone,
                data.email,
                data?.stores ? data.stores[0]?.category : '',
                data.packageData?.name,
                formatDateSeparator({
                  param: new Date(data.expiredPackage),
                  separator: '/',
                  withTime: false,
                }),
                formatDateSeparator({
                  param: new Date(data.lastAccess),
                  separator: '/',
                  withTime: true,
                }),
                formatDateSeparator({
                  param: new Date(data.createdAt),
                  separator: '/',
                  withTime: true,
                }),
                data.totalOrder.toString(),
              ];

              result.push(tempData);
            }
          }
        } catch (error: unknown) {
          if (error instanceof Error) {
            snackbar.error(error.message);
          } else {
            snackbar.error('An unknown error occurred');
          }
        }
      } while (refetch);
    } catch (error: unknown) {
      setIsLoading(false);
      if (error instanceof Error) {
        snackbar.error(error.message);
      } else {
        snackbar.error('An unknown error occurred');
      }
    } finally {
      setIsLoading(false);
    }

    return result;
  };

  return getData;
}
