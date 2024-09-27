'use client';

import { DataTable } from '@/components/templates';
import { PartnerDataType } from '@/types/partner';
import columns from './columns';
import { EmptyState } from '@/components/templates';
import { SectionWrapper } from '@/components/layouts';
import { useRouter } from 'next/navigation';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any partners data"
      description="Please add partner data first"
    />
  );
};

const PartnerTable = ({
  data,
  totalData,
}: {
  data: PartnerDataType[] | undefined;
  totalData: number;
}) => {
  const router = useRouter();

  if (!data) return null;

  return (
    <SectionWrapper>
      <DataTable
        {...{ data, columns, ListEmptyComponent, totalData }}
        actionsData={{ detail: (id) => router.push('/partner/' + id) }}
        actions={['export', 'search', 'pagination', 'detail']}
      />
    </SectionWrapper>
  );
};

export default PartnerTable;
