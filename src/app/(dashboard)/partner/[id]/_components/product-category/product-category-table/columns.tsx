import { Badge } from '@/components/ui/badge';
import { ColumnType } from '@/components/ui/data-table/data-table';

import { PartnerProductCategoryByIdType } from '@/app/(dashboard)/partner/partner';

const columns: ColumnType<PartnerProductCategoryByIdType>[] = [
  {
    header: 'Date',
    accessorKey: 'createdAt',
    isDateTime: true,
  },
  {
    header: 'Name',
    accessorKey: 'name',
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
