import { Badge } from '@/components/ui/badge';
import { ColumnType } from '@/components/ui/data-table/data-table';

import { PartnerCampaignDetailMembershipType } from '@/app/(dashboard)/partner/partner';

const columns: ColumnType<PartnerCampaignDetailMembershipType>[] = [
  {
    header: 'Date',
    accessorKey: 'createdAt',
    isDateTime: true,
  },
  {
    header: 'identifyId',
    cell: ({ card }) => <p>{card?.identifyId}</p>,
  },
  {
    header: 'QR Code',
    cell: ({ card }) => <p>{card?.qrcode?.code}</p>,
  },
  {
    header: 'Card No',
    cell: ({ card }) => <p>{card?.cardNo}</p>,
  },
  {
    header: 'User',
    cell: ({ card }) => (
      <p>
        {card?.user
          ? `${card?.user?.name} - ${card?.user?.email} - ${card?.user?.phoneNumber}`
          : '-'}
      </p>
    ),
  },
  {
    header: 'Card Default PIN',
    cell: ({ card }) => <p>{card?.cardPinDefault}</p>,
  },
  {
    header: 'Total Balance',
    accessorKey: 'totalBalance',
  },
  {
    header: 'Status',
    cell: ({ card }) => (
      <Badge variant={card?.status === 'active' ? 'default' : 'destructive'}>
        {card?.status}
      </Badge>
    ),
  },
];

export default columns;
