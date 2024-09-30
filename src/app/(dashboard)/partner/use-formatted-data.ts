import { Dispatch, SetStateAction } from 'react';

import { formatDateSeparator } from '@/lib/helpers/format-date-separator';

import { getAllPartner } from '@/services/partner-service';
import { useToast } from '@/hooks';

export default function useFormattedData(
  setIsLoading: Dispatch<SetStateAction<boolean>>,
) {
  const { toast } = useToast();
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
          toast({
            title: 'An error occured!',
            description: 'An unknown error occurred',
            variant: 'destructive',
          });
        }
      } while (refetch);
    } catch (error: unknown) {
      setIsLoading(false);
      toast({
        title: 'An error occured!',
        description: 'An unknown error occurred',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }

    return result;
  };

  return getData;
}
