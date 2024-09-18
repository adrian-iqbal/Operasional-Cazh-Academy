'use client';

import { useCallback } from 'react';

import { useParams, useRouter } from 'next/navigation';
import DataTable from '@/components/ui/data-table';

import { PartnerCampaignByIdType } from '@/app/(dashboard)/partner/partner';
import EmptyState from '@/components/core/empty-state';
import columns from './columns';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: `This partner doesn't have any campaign data`,
        description: 'Please add campaign data first',
      }}
    />
  );
};

const PartnerCampaignTable = ({
  data,
}: {
  data: PartnerCampaignByIdType[] | undefined;
}) => {
  const router = useRouter();
  const { id } = useParams();
  const onItemClick = useCallback(
    (item: PartnerCampaignByIdType) => {
      router.push(`/partner/${id}/campaign/${item.id}`);
    },
    [id, router],
  );

  if (!data) return null;

  return <DataTable {...{ data, columns, ListEmptyComponent, onItemClick }} />;
};

export default PartnerCampaignTable;
