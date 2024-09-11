import { ColumnType } from '@/components/ui/data-table/data-table';

import { PartnerDataType } from '../../partner';

const columns: ColumnType<PartnerDataType>[] = [
  {
    header: 'Client',
    cell: ({ client }) => {
      return <p>{client?.name}</p>;
    },
  },
  {
    header: 'Name',
    accessorKey: 'name',
  },
  {
    header: 'Company',
    accessorKey: 'company',
  },
  {
    header: 'Address',
    accessorKey: 'address',
  },
  {
    header: 'City',
    accessorKey: 'city',
  },
  {
    header: 'Phone Number',
    accessorKey: 'phone',
  },
  {
    header: 'Email',
    accessorKey: 'email',
  },
  {
    header: 'Category',
    cell: ({ stores }) => {
      return <p>{stores[0]?.category ?? '-'}</p>;
    },
  },
  {
    header: 'Package',
    cell: ({ packageData }) => {
      return <p>{packageData?.name}</p>;
    },
  },
  {
    header: 'Expired Package',
    accessorKey: 'expiredPackage',
    isDate: true,
  },
  {
    header: 'Last Access',
    accessorKey: 'lastAccess',
    isDateTime: true,
  },
  {
    header: 'Registered At',
    accessorKey: 'createdAt',
    isDateTime: true,
  },
  {
    header: 'Total Order',
    accessorKey: 'totalOrder',
    cell: ({ totalOrder }) => <p>{`${totalOrder} Order`}</p>,
  },
];

export default columns;
