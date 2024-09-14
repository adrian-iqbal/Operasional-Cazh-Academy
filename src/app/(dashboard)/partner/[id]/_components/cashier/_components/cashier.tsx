'use client';
import React from 'react';

import { useCurrentParams } from '@/hooks';
import { useRouter } from 'next/navigation';

// import { PartnerCashierModal } from '../../../_modal/partner-cashier-modal'
import PartnerCashierTable from '../cashier-table';
import { PartnerCashierByIdType } from '@/app/(dashboard)/partner/partner';

type Props = {
  partnerId: string;
  data: PartnerCashierByIdType[];
  storeListData: any;
};

const Cashier = ({ partnerId, data, storeListData }: Props) => {
  const router = useRouter();
  const { currentParams, replace } = useCurrentParams();
  const isVisible =
    currentParams.has('selectedCashier') ||
    currentParams.get('isAddCashier') === 'true';

  const setIsVisible = (v: boolean) => {
    if (v) {
      currentParams.set('isAddCashier', 'true');
    } else {
      if (currentParams.has('selectedCashier')) {
        currentParams.delete('selectedCashier');
      }
      if (currentParams.has('isAddCashier')) {
        currentParams.delete('isAddCashier');
      }
    }
    replace();
    router.refresh();
  };

  return (
    <div>
      <div className="px-4 pt-4"></div>
      <PartnerCashierTable {...{ data }} />
      {/* <PartnerCashierModal {...{ isVisible, handleClose, partnerId, storeListData }} /> */}
    </div>
  );
};

export default Cashier;
