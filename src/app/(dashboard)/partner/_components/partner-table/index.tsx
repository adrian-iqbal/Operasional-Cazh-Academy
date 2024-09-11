'use client';

import { useRouter } from 'next/navigation';
import DataTable from '@/components/ui/data-table';

import { PartnerDataType } from '../../partner';
import columns from './columns';
import EmptyState from '@/components/core/empty-state';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any partners data"
      description="Please add partner data first"
    />
  );
};

const PartnerTable = ({ data }: { data: PartnerDataType[] | undefined }) => {
  const router = useRouter();

  if (!data) return null;

  const onItemClick = (item: PartnerDataType) => {
    router.push(`/partner/${item.id}`);
  };

  return (
    <DataTable<PartnerDataType>
      data={data}
      columns={columns}
      ListEmptyComponent={ListEmptyComponent}
      onItemClick={onItemClick}
    />
  );
};

export default PartnerTable;
