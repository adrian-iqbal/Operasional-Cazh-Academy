import { useCurrentParams } from '@/hooks';
import { Badge } from '@/components/ui/badge';
import { Trash } from '@phosphor-icons/react/dist/ssr';
import { ColumnType } from '@/components/ui/data-table/data-table';
import { PartnerCashierByIdType } from '@/app/(dashboard)/partner/partner';

const useTableColumns = () => {
  const { currentParams, push } = useCurrentParams();

  const handleDeleteCashier = (id: string) => {
    currentParams.set('selectedCashier', id);
    push();
  };

  const columns: ColumnType<PartnerCashierByIdType>[] = [
    {
      header: 'Date',
      accessorKey: 'createdAt',
      isDate: true,
    },
    {
      header: 'Name',
      cell: ({ user }) => <p>{user?.name}</p>,
    },
    {
      header: 'Email',
      cell: ({ user }) => <p>{user?.email}</p>,
    },
    {
      header: 'Phone Number',
      cell: ({ user }) => <p>{user?.phoneNumber}</p>,
    },
    {
      header: 'Store',
      cell: ({ store }) => <p>{store?.name}</p>,
    },
    {
      header: 'Status',
      cell: ({ status }) => (
        <Badge variant={status === 'active' ? 'default' : 'destructive'}>
          {status}
        </Badge>
      ),
    },
    {
      header: 'Action',
      cell: ({ id }) => (
        <div className="flex items-center gap-x-2.5">
          <button
            onClick={() => handleDeleteCashier(id)}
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
