'use client';
import { OrderResponseType, OrderType } from '@/types/order';
import { DataTable, EmptyState } from '@/components/templates';
import useColumns from './columns';
import { useRouter } from 'next/navigation';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any order data"
      description="Please add order data first"
    />
  );
};

const OrderTable = ({ data }: { data: OrderResponseType | undefined }) => {
  const { columns } = useColumns();
  const router = useRouter();

  if (!data) return null;

  const orderData = data?.data;

  return (
    <DataTable<OrderType>
      data={orderData}
      actions={['export', 'search', 'pagination', 'detail']}
      actionsData={{ detail: (id) => router.push('/order/' + id) }}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default OrderTable;
