'use client';

import { DataTable } from '@/components/templates';
import { PaymentChannelType } from '@/types/payment-setting';
import { EmptyState } from '@/components/templates';
import useColumns from './columns';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any payment channel data"
      description="Please add payment channel data first"
    />
  );
};

const PaymentChannelTable = ({
  data,
  totalData,
}: {
  data: PaymentChannelType[] | undefined;
  totalData: number;
}) => {
  const { topupCazhpoinColumns } = useColumns();

  if (!data) return null;

  return (
    <DataTable<PaymentChannelType>
      {...{
        data,
        columns: topupCazhpoinColumns,
        ListEmptyComponent,
        totalData,
      }}
      actions={['export', 'search']}
    />
  );
};

export default PaymentChannelTable;
