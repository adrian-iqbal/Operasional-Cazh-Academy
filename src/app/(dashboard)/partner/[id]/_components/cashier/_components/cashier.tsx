'use client';
import React from 'react';

import { useCurrentParams } from '@/hooks';
import { useRouter } from 'next/navigation';

import PartnerCashierModal from '../../../_modal/partner-cashier-modal';
import PartnerCashierTable from '../cashier-table';
import {
  PartnerCashierByIdType,
  PartnerStoreType,
} from '@/app/(dashboard)/partner/partner';

type Props = {
  partnerId: string;
  data: PartnerCashierByIdType[];
  storeListData: PartnerStoreType[];
};

const Cashier = ({ data, storeListData, partnerId }: Props) => {
  const router = useRouter();
  const { currentParams, replace } = useCurrentParams();
  // const isVisible =
  //   currentParams.has('selectedCashier') ||
  //   currentParams.get('isAddCashier') === 'true';

  // const setIsVisible = (v: boolean) => {
  //   if (v) {
  //     currentParams.set('isAddCashier', 'true');
  //   } else {
  //     if (currentParams.has('selectedCashier')) {
  //       currentParams.delete('selectedCashier');
  //     }
  //     if (currentParams.has('isAddCashier')) {
  //       currentParams.delete('isAddCashier');
  //     }
  //   }
  //   replace();
  //   router.refresh();
  // };

  const onItemClick = (item: { id: string }) => {
    currentParams.set('selectedCashier', item.id);
    replace();
    router.refresh();
  };

  return (
    <>
      <div className="px-4 pt-4">
        <PartnerCashierModal {...{ partnerId, storeListData }} />
      </div>
      <PartnerCashierTable {...{ data, onItemClick }} />
    </>
  );
};

export default Cashier;
