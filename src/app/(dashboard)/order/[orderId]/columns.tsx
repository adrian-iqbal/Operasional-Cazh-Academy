import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/helpers";
import { ItemOrderType, TransactionOrderType } from "@/types/order";
import { ColumnDef } from "@tanstack/react-table";
import { formatDateSeparator } from "@/lib/helpers";

export default function useColumns() {
  const orderItemColumns: ColumnDef<ItemOrderType>[] = [
    { header: "Name", accessorKey: "name" },
    {
      header: "Type",
      accessorKey: "type",
    },
    {
      header: "Price",
      accessorKey: "price",
      accessorFn: ({ price }) => formatCurrency(price),
    },
    {
      header: "Qty",
      accessorKey: "qty",
    },
    {
      header: "Unit",
      accessorKey: "unit",
    },
    {
      header: "Total",
      accessorKey: "total",
      accessorFn: ({ total }) => formatCurrency(total),
    },
    {
      header: "Status",
      cell: ({ row }) => (
        <Badge
          variant={row.original.status == "success" ? "default" : "destructive"}
        >
          {row.original.status}
        </Badge>
      ),
    },
  ];

  const orderTransactionColumns: ColumnDef<TransactionOrderType>[] = [
    {
      header: "Date",
      accessorKey: "createdAt",
      accessorFn: ({ createdAt }) =>
        formatDateSeparator({ param: new Date(createdAt), withTime: true }),
    },
    {
      header: "Ref ID",
      accessorKey: "refId",
    },
    {
      header: "Type",
      accessorKey: "type",
    },
    {
      header: "Payment Method",
      accessorKey: "paymentMethod",
    },
    {
      header: "Cashier",
      accessorKey: "cashier",
      accessorFn: ({ cashier }) => cashier?.name ?? "-",
    },
    {
      header: "Total",
      accessorKey: "total",
      accessorFn: ({ total }) => formatCurrency(total),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => (
        <Badge
          variant={row.original.status == "success" ? "default" : "destructive"}
        >
          {row.original.status}
        </Badge>
      ),
    },
  ];

  return { orderItemColumns, orderTransactionColumns };
}
