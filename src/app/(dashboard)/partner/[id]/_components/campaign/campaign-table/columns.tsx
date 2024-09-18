import { PartnerCampaignByIdType } from '@/app/(dashboard)/partner/partner';
import { Badge } from '@/components/ui/badge';
import { ColumnType } from '@/components/ui/data-table/data-table';

const columns: ColumnType<PartnerCampaignByIdType>[] = [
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
    accessorKey: 'status',
    cell: ({ status }) => (
      <Badge variant={status === 'active' ? 'default' : 'destructive'}>
        {status}
      </Badge>
    ),
  },
];

export default columns;
