import { Badge } from '@/components/ui/badge';
import { UserType } from '@/types/auth';
import { ColumnDef } from '@tanstack/react-table';
import EditSalesModal from './edit-sales-modal';

export default function useColumns(permissions: string[]) {
  const columns: ColumnDef<UserType>[] = [
    {
      header: 'Name',
      accessorKey: 'name',
    },
    {
      header: 'Email',
      accessorKey: 'email',
    },
    {
      header: 'Phone',
      accessorKey: 'phoneNumber',
    },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: ({ row }) => (
        <Badge
          variant={row.original.status === 'active' ? 'success' : 'failed'}
          className="capitalize"
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      header: 'Action',
      accessorKey: 'action',
      cell: ({ row }) => {
        return (
          <EditSalesModal sales={row.original} permissions={permissions} />
        );
      },
    },
  ];

  return { columns };
}
