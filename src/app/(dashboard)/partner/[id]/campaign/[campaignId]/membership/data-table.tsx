'use client';

import { DataTable } from '@/components/templates';

import EmptyState from '@/components/core/empty-state';
import columns from './columns';
import { PartnerCampaignMembershipBatch } from '@/types/partner';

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
}: {
  data: PartnerCampaignMembershipBatch[];
}) => {
  if (!data) return null;

  return (
    <DataTable
      actions={['export', 'pagination']}
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerCampaignMembershipTable;
