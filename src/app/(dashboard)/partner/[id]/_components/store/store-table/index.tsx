'use client';

import DataTable from '@/components/ui/data-table';

import columns from './columns';
import EmptyState from '@/components/core/empty-state';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This partner doesn't have any store data",
        description: 'Please add store data first',
      }}
    />
  );
};

const PartnerStoreTable = ({
  data,
  onItemClick,
}: {
  data: any | undefined;
  onItemClick: (item: any) => void;
}) => {
  if (!data) return null;

  return <DataTable {...{ data, columns, ListEmptyComponent, onItemClick }} />;
};

export default PartnerStoreTable;
