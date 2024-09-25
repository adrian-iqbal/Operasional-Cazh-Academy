'use client';
import { DataTable } from '@/components/templates';
import { PartnerDataType } from '@/types/partner';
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
  if (!data) return null;

  return (
    <DataTable<PartnerDataType>
      data={data}
      actions={['export', 'search', 'pagination']}
      columns={columns}
      totalData={data.length}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default PartnerTable;
