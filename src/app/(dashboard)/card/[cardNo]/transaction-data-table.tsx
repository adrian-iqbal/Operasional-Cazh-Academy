'use client';
import { DataTable } from '@/components/templates';
import useTableColumns from './columns';
import { EmptyState } from '@/components/templates';
import { CardTransactionByMembershipIdType } from '@/types/card';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This card doesn't have any transaction data",
        description: 'Please add transaction data first',
      }}
    />
  );
};

const TransactionTable = ({
  data,
}: {
  data: CardTransactionByMembershipIdType[];
}) => {
  const { transactionColumns } = useTableColumns();
  if (!data) return null;

  return (
    <DataTable<CardTransactionByMembershipIdType>
      actions={['export', 'pagination']}
      {...{ data, columns: transactionColumns, ListEmptyComponent }}
    />
  );
};

export default TransactionTable;
