'use client';

import DataTable from '@/components/ui/data-table';

import useTableColumns from './columns';
import EmptyState from '@/components/core/empty-state';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This partner doesn't have any cashier data",
        description: 'Please add cashier data first',
      }}
    />
  );
};

const PartnerCashierTable = ({ data }: { data: any | undefined }) => {
  const columns = useTableColumns();
  if (!data) return null;

  return <DataTable {...{ data, columns, ListEmptyComponent }} />;
};

export default PartnerCashierTable;
