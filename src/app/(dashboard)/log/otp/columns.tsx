import { OTPType } from '@/types/otp';
import { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import { formatDateSeparator } from '@/lib/helpers';

export default function useColumns() {
  const columns: ColumnDef<OTPType>[] = [
    {
      header: 'Type',
      accessorKey: 'type',
    },
    {
      header: 'Phone',
      accessorKey: 'userRelation.phoneNumber',
    },
    {
      header: 'Name',
      accessorKey: 'userRelation.name',
    },
    {
      header: 'OTP',
      accessorKey: 'otp',
    },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: ({ row }) => (
        <Badge
          variant={row.original.status === 'active' ? 'success' : 'failed'}
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      header: 'Created By',
      accessorKey: 'userRequest.name',
    },
    {
      header: 'Created At',
      accessorKey: 'createdAt',
      accessorFn: ({ createdAt }) =>
        formatDateSeparator({ param: new Date(createdAt), withTime: true }),
    },
  ];

  return { columns };
}
