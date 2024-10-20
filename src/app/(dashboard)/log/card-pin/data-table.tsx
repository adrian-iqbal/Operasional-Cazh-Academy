'use client';
import { DataTable, EmptyState } from '@/components/templates';
import { CardPinType, PinType } from '@/types/pin';
import columns from './columns';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any PIN data"
      description="Please add PIN data first"
    />
  );
};

const CardPINTable = ({
  data,
  totalData,
}: {
  data: CardPinType[];
  totalData: number;
}) => {
  return (
    <DataTable<PinType>
      {...{ data, totalData, columns, ListEmptyComponent }}
      actions={['search', 'pagination']}
    />
  );
};

export default CardPINTable;
