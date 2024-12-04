import { ColumnDef } from '@/types/data-table';
import { CardTransactionByMembershipIdType } from '@/types/card';
import { Badge } from '@/components/ui/badge';
import { formatDateSeparator } from '@/lib/helpers';

const useTableColumns = () => {
  const transactionColumns: ColumnDef<CardTransactionByMembershipIdType>[] = [
    {
      header: 'Date',
      accessorKey: 'createdAt',
      accessorFn: ({ createdAt }) =>
        formatDateSeparator({ param: new Date(createdAt), withTime: true }) || '-',
      meta: {
        maxWidth: "250px"
      }
    },
    {
      header: 'Ref ID',
      accessorKey: 'refId',
    },
    {
      header: 'Type',
      accessorKey: 'type',
      cell: ({ row }) => (
        <Badge variant={row.original.type === 'topup' ? 'success' : 'pending'}>
          {row.original.type}
        </Badge>
      ),
    },
    {
      header: 'Wallet Name',
      accessorKey: 'Wallet.CampaignWallet.name',
    },
    {
      header: 'Start Balance',
      accessorKey: 'prevBalance',
    },
    {
      header: 'Amount',
      accessorKey: 'amount',
    },
    {
      header: 'Last Balance',
      accessorKey: 'lastBalance',
    },
    {
      header: 'Description',
      accessorKey: 'description',
    },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: ({ row }) => <Badge>{row.original.status}</Badge>,
    },
  ];

  return { transactionColumns };
};

export default useTableColumns;
