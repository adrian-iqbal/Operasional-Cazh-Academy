"use client";

import { ColumnDef } from '@/types/data-table';
import { PartnerDataType } from "@/types/partner";
import { formatDateSeparator } from "@/lib/helpers";
import Link from "next/link";
import { Pencil } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";

const columns: ColumnDef<PartnerDataType>[] = [
  {
    header: "ID",
    accessorKey: "id",
    meta: {
      maxWidth: "250px"
    }
  },
  {
    header: "Client",
    accessorKey: "client.name",
    accessorFn: ({ client }) => client?.name || "-",
  },
  {
    header: "Name",
    accessorKey: "name",
  },
  {
    header: "Company",
    accessorKey: "company",
  },
  {
    header: "Address",
    accessorKey: "address",
  },
  {
    header: "City",
    accessorKey: "city",
    accessorFn: ({ city }) => city || "-",
  },
  {
    header: "Phone Number",
    accessorKey: "phone",
    accessorFn: ({ phone }) => phone || "-",
  },
  {
    header: "Email",
    accessorKey: "email",
  },
  {
    header: "Category",
    accessorFn: ({ stores }) => stores[0]?.category || "-",
  },
  {
    header: "Package",
    accessorKey: "packageData.name",
  },
  {
    header: "Expired Package",
    accessorKey: "expiredPackage",
    accessorFn: ({ expiredPackage }) =>
      formatDateSeparator({ param: new Date(expiredPackage) }) || "-",
  },
  {
    header: "Last Access",
    accessorKey: "lastAccess",
    accessorFn: ({ lastAccess }) =>
      formatDateSeparator({ param: new Date(lastAccess), withTime: true }) ||
      "-",
  },
  {
    header: "Registered At",
    accessorKey: "createdAt",
    accessorFn: ({ createdAt }) =>
      formatDateSeparator({ param: new Date(createdAt), withTime: true }) ||
      "-",
  },
  {
    header: "Total Order",
    accessorKey: "totalOrder",
    accessorFn: ({ totalOrder }) => totalOrder + " Order",
  },
  {
    header: "Action",
    cell: ({ row }) => (
      <Link href={`/partner/${row.original.id}`}>
        <Button size={"sm"}>
          <Pencil />
        </Button>
      </Link>
    ),
  },
];

export default columns;
