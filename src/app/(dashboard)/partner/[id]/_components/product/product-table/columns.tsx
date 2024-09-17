import { Badge } from '@/components/ui/badge';
import { ColumnType } from '@/components/ui/data-table/data-table';

import { PartnerProductByIdType } from '@/app/(dashboard)/partner/partner';

const columns: ColumnType<PartnerProductByIdType>[] = [
  {
    header: 'Updated At',
    accessorKey: 'createdAt',
    isDateTime: true,
  },
  {
    header: 'Name',
    accessorKey: 'name',
  },
  {
    header: 'Category',
    accessorKey: 'category',
  },
  {
    header: 'Store',
    cell: ({ store }) => <p>{store?.name}</p>,
  },
  {
    header: 'Status',
    cell: ({ status }) => (
      <Badge variant={status === 'active' ? 'default' : 'destructive'}>
        {status}
      </Badge>
    ),
  },
];

export default columns;
