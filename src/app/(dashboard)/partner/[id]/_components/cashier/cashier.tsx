'use client';
import React from 'react';

import PartnerCashierModal from '../../_modal/partner-cashier-modal';
import PartnerCashierTable from './data-table';
import { PartnerCashierByIdType, PartnerStoreType } from '@/types/partner';

type Props = {
  partnerId: string;
  data: PartnerCashierByIdType[];
  storeListData: PartnerStoreType[];
};

const Cashier = ({ data, storeListData, partnerId }: Props) => {
  return (
    <>
      <div className="px-4 pt-4">
        <PartnerCashierModal {...{ partnerId, storeListData }} />
      </div>
      <PartnerCashierTable {...{ data }} />
    </>
  );
};

export default Cashier;
