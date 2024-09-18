'use client';

import DataTable from '@/components/ui/data-table';

import EmptyState from '@/components/core/empty-state';
import columns from './columns';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This campaign doesn't have any wallet data",
        description: 'Please add wallet data first',
      }}
    />
  );
};

import { CampaignWalletType } from './columns';

const PartnerCampaignWalletTable = ({
  data,
  onItemClick,
}: {
  data: CampaignWalletType[] | undefined;
  onItemClick: (item: CampaignWalletType) => void;
}) => {
  if (!data) return null;

  return <DataTable {...{ data, columns, ListEmptyComponent, onItemClick }} />;
};

export default PartnerCampaignWalletTable;
