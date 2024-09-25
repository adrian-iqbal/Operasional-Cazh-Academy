import { ColumnDef } from '@tanstack/react-table';
import { formatDateSeparator } from '@/lib/helpers';
import { PartnerCampaignMembershipBatch } from '@/types/partner';

const columns: ColumnDef<PartnerCampaignMembershipBatch>[] = [
  {
    header: 'Date',
    accessorKey: 'createdAt',
    accessorFn: ({ createdAt }) =>
      formatDateSeparator({ param: new Date(createdAt) }) || '-',
  },
  {
    header: 'Batch',
    accessorKey: 'name',
  },
  {
    header: 'Qty',
    accessorKey: 'qty',
  },
  {
    header: 'Total Balance',
    accessorKey: 'totalBalance',
  },
  {
    header: 'Physical Card',
    cell: ({ row }) => <p>{`${row.original.physicalCard}`}</p>,
  },
  {
    header: 'Processed',
    accessorKey: 'processedAt',
  },
];

export default columns;
