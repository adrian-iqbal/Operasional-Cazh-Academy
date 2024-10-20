import { formatDateSeparator } from '@/lib/helpers';
import { PinType } from '@/types/pin';
import { ColumnDef } from '@tanstack/react-table';

export default function useColumns() {
  const columns: ColumnDef<PinType>[] = [
    {
      header: 'Name',
      accessorKey: 'user.name',
    },
    {
      header: 'Email',
      accessorKey: 'user.email',
    },
    {
      header: 'Phone',
      accessorKey: 'user.phoneNumber',
    },
    {
      header: 'PIN',
      accessorKey: 'newPin',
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
