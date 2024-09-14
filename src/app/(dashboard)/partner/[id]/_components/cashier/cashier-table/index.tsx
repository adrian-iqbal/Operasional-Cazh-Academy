'use client';

import DataTable from '@/components/ui/data-table';

import useTableColumns from './columns';
import EmptyState from '@/components/core/empty-state';
import { PartnerCashierByIdType } from '@/app/(dashboard)/partner/partner';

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

const PartnerCashierTable = ({
  data,
  onItemClick,
}: {
  data: PartnerCashierByIdType[];
  onItemClick: (item: { id: string }) => void;
}) => {
  const columns = useTableColumns();
  if (!data) return null;

  return <DataTable {...{ data, columns, ListEmptyComponent, onItemClick }} />;
};

export default PartnerCashierTable;
