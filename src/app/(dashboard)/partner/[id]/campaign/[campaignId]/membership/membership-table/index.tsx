'use client';

import DataTable from '@/components/ui/data-table';

import EmptyState from '@/components/core/empty-state';
import columns from './columns';
import { PartnerCampaignMembershipBatch } from '@/app/(dashboard)/partner/partner';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This campaign doesn't have any membership data",
        description: 'Please add membership data first',
      }}
    />
  );
};

const PartnerCampaignMembershipTable = ({
  data,
  onItemClick,
}: {
  data: PartnerCampaignMembershipBatch[];
  onItemClick: (item: PartnerCampaignMembershipBatch) => void;
}) => {
  if (!data) return null;

  return <DataTable {...{ data, columns, ListEmptyComponent, onItemClick }} />;
};

export default PartnerCampaignMembershipTable;
