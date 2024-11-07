"use client";

import { ColumnDef } from "@tanstack/react-table";
import { CardType } from "@/types/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatCurrency, formatDateSeparator } from "@/lib/helpers";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

const columns: ColumnDef<CardType>[] = [
  {
    header: "Partner",
    accessorKey: "partner.name",
    accessorFn: ({ partner }) => partner?.name || "-",
  },
  {
    header: "User Email",
    accessorKey: "user.email",
    accessorFn: ({ user }) => user?.email || "-",
  },
  {
    header: "User Name",
    accessorKey: "user.name",
    accessorFn: ({ user }) => user?.name || "-",
  },
  {
    header: "User HP",
    accessorKey: "user.phoneNumber",
    accessorFn: ({ user }) => user?.phoneNumber || "-",
  },
  {
    header: "Card No",
    accessorKey: "cardNo",
    accessorFn: ({ cardNo }) => cardNo || "-",
  },
  {
    header: "No RFID",
    accessorKey: "rfid",
    accessorFn: ({ rfid }) => rfid || "-",
  },
  {
    header: "Wallet Ballance",
    accessorKey: "dataRelation.walletBalances",
    accessorFn: ({ dataRelation }) =>
      formatCurrency(dataRelation.walletBalances) || "-",
  },
  {
    header: "Last Transaction",
    accessorKey: "lastTransaction.createdAt",
    accessorFn: ({ lastTransaction }) =>
      lastTransaction?.createdAt
        ? formatDateSeparator({ param: new Date(lastTransaction.createdAt) })
        : "-",
  },
  {
    header: "Status",
    accessorKey: "status",
    cell: ({ row }) => (
      <Badge variant={row.original.status === "active" ? "success" : "failed"}>
        {row.original.status}
      </Badge>
    ),
  },
  {
    header: "Action",
    cell: ({ row }) => (
      <Link href={`/card/${row.original.cardNo}`}>
        <Button size="sm">
          <Pencil />
        </Button>
      </Link>
    ),
  },
];

export default columns;
