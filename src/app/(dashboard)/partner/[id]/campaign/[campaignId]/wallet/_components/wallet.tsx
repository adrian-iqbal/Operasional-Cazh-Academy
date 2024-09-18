'use client';
import React, { useState } from 'react';
import PartnerCampaignWalletTable from '../wallet-table';
import { useCurrentParams } from '@/hooks';
import { useRouter } from 'next/navigation';
import PartnerCampaignWalletModal from '../../../../_modal/partner-campaign-wallet-modal';
import { CampaignWalletType } from '../wallet-table/columns';
import { PartnerCampaignByIdType } from '@/app/(dashboard)/partner/partner';

type Props = {
  data: PartnerCampaignByIdType;
  id: string;
  campaignId: string;
};

const Wallet = ({ data, id, campaignId }: Props) => {
  const router = useRouter();
  const { currentParams, replace } = useCurrentParams();

  const [item, setItem] = useState<CampaignWalletType>({
    name: null,
    createdAt: null,
    id: null,
    unit: null,
    rate: null,
    expiredType: null,
    expiredDays: null,
    status: null,
  });

  const setIsVisible = (v: boolean, id?: string) => {
    if (v) {
      if (id) {
        currentParams.set('selectedWallet', id);
      } else {
        currentParams.set('isAddWallet', 'true');
      }
    } else {
      if (currentParams.has('selectedWallet')) {
        currentParams.delete('selectedWallet');
      }
      if (currentParams.has('isAddWallet')) {
        currentParams.delete('isAddWallet');
      }
      setItem({
        name: null,
        createdAt: null,
        id: null,
        unit: null,
        rate: null,
        expiredType: null,
        expiredDays: null,
        status: null,
      });
    }
    replace();
    router.refresh();
  };

  const onItemClick = (item: CampaignWalletType) => {
    setItem(item);
    setIsVisible(true, item.id ?? undefined);
  };

  return (
    <div>
      <div className="px-4 pt-4">
        <PartnerCampaignWalletModal {...{ item, campaignId }} />
      </div>
      <PartnerCampaignWalletTable
        {...{
          id,
          data: data.CampaignWallets as CampaignWalletType[],
          onItemClick,
        }}
      />
    </div>
  );
};

export default Wallet;
