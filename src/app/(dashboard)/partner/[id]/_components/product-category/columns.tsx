import { Badge } from '@/components/ui/badge';
import { ColumnDef } from '@tanstack/react-table';
import { formatDateSeparator } from '@/lib/helpers';
import { PartnerProductCategoryByIdType } from '@/types/partner';

const columns: ColumnDef<PartnerProductCategoryByIdType>[] = [
  {
    header: 'Date',
    accessorKey: 'createdAt',
    accessorFn: ({ createdAt }) =>
      formatDateSeparator({ param: new Date(createdAt) }) || '-',
  },
  {
    header: 'Name',
    accessorKey: 'name',
  },
  {
    header: 'Status',
    cell: ({ row }) => (
      <Badge
        variant={row.original.status === 'active' ? 'default' : 'destructive'}
      >
        {row.original.status}
      </Badge>
    ),
  },
];

export default columns;
