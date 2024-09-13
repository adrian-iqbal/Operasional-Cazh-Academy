import { PartnerStoreType } from '@/app/(dashboard)/partner/partner';
import { Badge } from '@/components/ui/badge';
import { ColumnType } from '@/components/ui/data-table/data-table';

const columns: ColumnType<PartnerStoreType>[] = [
  {
    header: 'Date',
    accessorKey: 'createdAt',
    isDate: true,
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
    cell: ({ status }) => (
      <Badge variant={status === 'active' ? 'default' : 'destructive'}>
        {status}
      </Badge>
    ),
  },
];

export default columns;
