import { PaymentChannelType } from '@/types/payment-setting';
import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/helpers';
import EditPaymentChannelModal from './edit-payment-channel-modal';

export default function useColumns() {
  const topupCazhpoinColumns: ColumnDef<PaymentChannelType>[] = [
    {
      header: 'Sequence',
      accessorKey: 'sequence',
    },
    {
      header: 'Name',
      accessorKey: 'name',
    },
    {
      header: 'Instruction Link',
      accessorKey: 'instructionLink',
      cell: ({ row }) => {
        if (row.original.instructionLink) {
          return (
            <Link
              className="w-full"
              href={row.original.instructionLink}
              target={'__blank'}
            >
              <Button className="w-full">{row.original.instructionLink}</Button>
            </Link>
          );
        }

        return (
          <Button className="w-full" variant="outline" disabled>
            Not Available
          </Button>
        );
      },
    },
    {
      header: 'Transaction Type',
      accessorKey: 'transactionType',
      cell: ({ row }) => (
        <Badge
          variant={'outline'}
          className="text-primary border border-primary"
        >
          {row.original.transactionType}
        </Badge>
      ),
    },
    {
      header: 'Minimum Pembayaran',
      accessorKey: 'minimumAmount',
      accessorFn: ({ minimumAmount }) => formatCurrency(minimumAmount),
    },
    {
      header: 'Fee Model',
      accessorKey: 'feeModel',
      accessorFn: ({ feeModel }) =>
        feeModel == 'PERCENT' ? 'Percent' : 'Fix Price',
    },
    {
      header: 'Fee',
      accessorKey: 'fee',
      accessorFn: ({ fee, feeModel }) =>
        feeModel == 'PERCENT' ? `${fee}%` : formatCurrency(fee),
    },
    {
      header: 'Vendor',
      accessorKey: 'vendor',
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
    {
      header: 'Action',
      cell: ({ row }) => (
        <EditPaymentChannelModal {...{ payment: row.original }} />
      ),
    },
  ];

  return { topupCazhpoinColumns };
}
