import { CardDataType, CardType } from '@/types/card';
import EmptyState from '@/components/core/empty-state';
import { DataTable } from '@/components/templates';
import columns from './columns';

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any card data"
      description="Please add card data first"
    />
  );
};

const CardTable = ({ data }: { data: CardDataType | undefined }) => {
  if (!data) return null;

  const cardData = data.data;

  return (
    <DataTable<CardType>
      data={cardData}
      actions={['export', 'search', 'pagination']}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default CardTable;
