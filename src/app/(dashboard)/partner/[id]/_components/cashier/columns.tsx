import { useCurrentParams } from '@/hooks';
import { Badge } from '@/components/ui/badge';
import { Trash } from '@phosphor-icons/react/dist/ssr';
import { ColumnDef } from '@tanstack/react-table';
import { PartnerCashierByIdType } from '@/types/partner';
import { formatDateSeparator } from '@/lib/helpers';

const useTableColumns = () => {
  const { currentParams, push } = useCurrentParams();

  const handleDeleteCashier = (id: string) => {
    currentParams.set('selectedCashier', id);
    push();
  };

  const columns: ColumnDef<PartnerCashierByIdType>[] = [
    {
      header: 'Date',
      accessorKey: 'createdAt',
      accessorFn: ({ createdAt }) =>
        formatDateSeparator({ param: new Date(createdAt) }) || '-',
    },
    {
      header: 'Name',
      cell: ({ row }) => <p>{row.original.user?.name}</p>,
    },
    {
      header: 'Email',
      cell: ({ row }) => <p>{row.original.user?.email}</p>,
    },
    {
      header: 'Phone Number',
      cell: ({ row }) => <p>{row.original.user?.phoneNumber}</p>,
    },
    {
      header: 'Store',
      cell: ({ row }) => <p>{row.original.store?.name}</p>,
    },
    {
      header: 'Status',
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
        <div className="flex items-center gap-x-2.5">
          <button
            onClick={() => handleDeleteCashier(row.original.id)}
            className="w-9 h-9 rounded-md shadow border border-border-danger flex items-center justify-center bg-status-weak-danger"
          >
            <Trash className="w-4 h-4 text-text-danger" />
          </button>
        </div>
      ),
    },
  ];

  return columns;
};

export default useTableColumns;
