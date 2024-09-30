'use client';

import { ColumnDef } from '@tanstack/react-table';
import { CardType } from '@/types/card';
import { Badge } from '@/components/ui/badge';

const columns: ColumnDef<CardType>[] = [
  {
    header: 'Partner',
    accessorKey: 'partner.name',
  },
  {
    header: 'User Email',
    accessorKey: 'user.email',
  },
  {
    header: 'User Name',
    accessorKey: 'user.name',
  },
  {
    header: 'User HP',
    accessorKey: 'user.phoneNumber',
  },
  {
    header: 'Card No',
    accessorKey: 'cardNo',
  },
  {
    header: 'No RFID',
    accessorKey: 'rfid',
  },
  {
    header: 'Wallet Ballance',
    accessorKey: 'dataRelation.walletBalances',
  },
  {
    header: 'Last Transaction',
    accessorKey: 'lastTransaction',
  },
  {
    header: 'Status',
    accessorKey: 'status',
    cell: ({ row }) => (
      <Badge
        variant={row.original.status == 'active' ? 'default' : 'destructive'}
      >
        {row.original.status}
      </Badge>
    ),
  },
];

export default columns;
