import { ColumnType } from '@/components/ui/data-table/data-table';

import { PartnerCampaignMembershipBatch } from '@/app/(dashboard)/partner/partner';

const columns: ColumnType<PartnerCampaignMembershipBatch>[] = [
  {
    header: 'Date',
    accessorKey: 'createdAt',
    isDateTime: true,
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
    cell: ({ physicalCard }) => <p>{`${physicalCard}`}</p>,
  },
  {
    header: 'Processed',
    accessorKey: 'processedAt',
  },
];

export default columns;
