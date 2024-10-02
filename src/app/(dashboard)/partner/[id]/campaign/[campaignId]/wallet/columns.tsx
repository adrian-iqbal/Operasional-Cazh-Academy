import { Badge } from '@/components/ui/badge';
import { ColumnDef } from '@tanstack/react-table';
import { formatDateSeparator } from '@/lib/helpers';

export type CampaignWalletType = {
  createdAt: string | null;
  id: string | null;
  name: string | null;
  unit: string | null;
  rate: number | null;
  autoShow?: boolean | null;
  isSuffixUnit?: boolean | null;
  limit?: number | null;
  expiredType: string | null;
  expiredDays: number | null;
  status: string | null;
};

const columns: ColumnDef<CampaignWalletType>[] = [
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
    header: 'Unit',
    accessorKey: 'unit',
  },
  {
    header: 'Rate',
    accessorKey: 'rate',
  },
  {
    header: 'Expired Type',
    accessorKey: 'expiredType',
  },
  {
    header: 'Status',
    accessorKey: 'status',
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
