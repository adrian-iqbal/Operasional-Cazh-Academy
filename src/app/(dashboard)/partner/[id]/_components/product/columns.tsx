import { Badge } from '@/components/ui/badge';
import { ColumnDef } from '@tanstack/react-table';
import { formatDateSeparator } from '@/lib/helpers';
import { PartnerProductByIdType } from '@/types/partner';

const columns: ColumnDef<PartnerProductByIdType>[] = [
  {
    header: 'Updated At',
    accessorKey: 'createdAt',
    accessorFn: ({ createdAt }) =>
      formatDateSeparator({ param: new Date(createdAt) }) || '-',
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
    cell: ({ row }) => <p>{row.original.store?.name}</p>,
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
