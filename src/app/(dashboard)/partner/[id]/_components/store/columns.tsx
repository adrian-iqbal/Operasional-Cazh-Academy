import { PartnerStoreType } from '@/types/partner';
import { Badge } from '@/components/ui/badge';
import { ColumnDef } from '@tanstack/react-table';
import { formatDateSeparator } from '@/lib/helpers';

const columns: ColumnDef<PartnerStoreType>[] = [
  {
    header: 'Date',
    accessorKey: 'createdAt',
    accessorFn: ({ createdAt }) =>
      createdAt ? formatDateSeparator({ param: new Date(createdAt) }) : '-',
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
    header: 'Address',
    accessorKey: 'address',
  },
  {
    header: 'Phone',
    accessorKey: 'phone',
  },
  {
    header: 'PIC',
    accessorKey: 'pic',
  },
  {
    header: 'PIC Phone',
    accessorKey: 'picPhone',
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
