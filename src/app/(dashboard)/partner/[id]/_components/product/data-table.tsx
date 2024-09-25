'use client';

import { DataTable } from '@/components/templates';

import columns from './columns';
import EmptyState from '@/components/core/empty-state';
import { PartnerProductByIdType } from '@/types/partner';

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

  return (
    <DataTable
      actions={['export', 'pagination']}
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerProductTable;
