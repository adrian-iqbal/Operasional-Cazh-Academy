'use client';

import DataTable from '@/components/ui/data-table';

import columns from './columns';
import EmptyState from '@/components/core/empty-state';
import { PartnerProductByIdType } from '@/app/(dashboard)/partner/partner';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This partner doesn't have any product data",
        description: 'Please add product first',
      }}
    />
  );
};

const PartnerProductTable = ({ data }: { data: PartnerProductByIdType[] }) => {
  if (!data) return null;

  return <DataTable {...{ data, columns, ListEmptyComponent }} />;
};

export default PartnerProductTable;
