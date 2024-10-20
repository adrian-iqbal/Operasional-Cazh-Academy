import { formatDateSeparator } from '@/lib/helpers';
import { CardPinType } from '@/types/pin';
import { ColumnDef } from '@tanstack/react-table';

const columns: ColumnDef<CardPinType>[] = [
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

export default columns;
