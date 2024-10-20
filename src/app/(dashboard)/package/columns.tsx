import { formatCurrency, formatDateSeparator } from '@/lib/helpers';
import { PackageType } from '@/types/package';
import { ColumnDef } from '@tanstack/react-table';
import EditPackageModal from './edit-package-modal';

export default function useColumns() {
  const columns: ColumnDef<PackageType>[] = [
    {
      header: 'Date',
      accessorKey: 'createdAt',
      accessorFn: ({ createdAt }) =>
        formatDateSeparator({ param: new Date(createdAt), withTime: true }) ??
        '-',
    },
    {
      header: 'Created By',
      accessorKey: 'createdUser',
      accessorFn: ({ createdUser }) => createdUser?.name ?? '-',
    },
    {
      header: 'Name',
      accessorKey: 'name',
    },
    {
      header: 'Type',
      accessorKey: 'type',
    },
    {
      header: 'Max Store',
      accessorKey: 'maxStore',
    },
    {
      header: 'Max Cashier',
      accessorKey: 'maxCashier',
    },
    {
      header: 'Max Product',
      accessorKey: 'maxProduct',
    },
    {
      header: 'Max Variant',
      accessorKey: 'maxVariant',
    },
    {
      header: 'Expired Days',
      accessorKey: 'expiredDays',
      accessorFn: ({ expiredDays }) =>
        expiredDays ? `${expiredDays} Days` : '-',
    },
    {
      header: 'Price',
      accessorKey: 'price',
      accessorFn: ({ price }) => formatCurrency(price),
    },
    {
      header: 'Total Partner',
      accessorKey: 'countPartner',
      accessorFn: ({ countPartner }) => `${countPartner} Partner`,
    },
    {
      header: 'Action',
      accessorKey: 'action',
      cell: ({ row }) => <EditPackageModal data={row.original} />,
    },
  ];

  return { columns };
}
