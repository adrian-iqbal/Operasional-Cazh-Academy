import { Badge } from '@/components/ui/badge';
import { ColumnType } from '@/components/ui/data-table/data-table';

export type CampaignWalletType = {
  createdAt: string | null;
  id: string | null;
  name: string | null;
  unit: string | null;
  rate: number | null;
  autoShow?: boolean | null;
  isSuffixUnit?: boolean | null;
  expiredType: string | null;
  expiredDays: number | null;
  status: string | null;
};

const columns: ColumnType<CampaignWalletType>[] = [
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
    cell: ({ status }) => (
      <Badge variant={status === 'active' ? 'default' : 'destructive'}>
        {status}
      </Badge>
    ),
  },
];

export default columns;
