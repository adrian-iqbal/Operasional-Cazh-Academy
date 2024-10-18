import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/helpers";
import { PaymentMethodType, TransactionType } from "@/types/payment-setting";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import EditTransactionModal from "./edit-transaction-modal";
import DeleteTransactionModal from "./delete-transaction-modal";

export default function useColumns(paymentMethods: PaymentMethodType[]) {
  const columns: ColumnDef<TransactionType>[] = [
    {
      header: "Sequence",
      accessorKey: "sequence",
    },
    {
      header: "Payment Method",
      accessorKey: "paymentMethod.name",
    },
    {
      header: "Payment Vendor",
      accessorKey: "paymentVendor.name",
    },
    {
      header: "Type",
      accessorKey: "type",
      cell: ({ row }) => (
        <Badge variant={"outline"} className="bg-primary/20 border-primary">
          {row.original.type}
        </Badge>
      ),
    },
    {
      header: "Fee Model",
      accessorKey: "feeModel",
      accessorFn: ({ feeModel }) =>
        feeModel == "fix_price" ? "Fix Price" : "Percentage",
    },
    {
      header: "Fee",
      accessorKey: "fee",
      accessorFn: ({ fee, feeModel }) =>
        feeModel == "percent" ? `${fee}%` : formatCurrency(fee),
    },
    {
      header: "Minimum Amount",
      accessorKey: "minimumAmount",
      accessorFn: ({ minimumAmount }) => formatCurrency(minimumAmount),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => (
        <Badge
          variant={row.original.status == "active" ? "default" : "destructive"}
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      header: "Instruction Link",
      accessorKey: "instructionLink",
      cell: ({ row }) =>
        row.original.instructionLink ? (
          <Link target="__blank" href={row.original.instructionLink}>
            <Button>Instruction Link</Button>
          </Link>
        ) : (
          <Button disabled variant={"outline"}>
            N/A
          </Button>
        ),
    },
    {
      header: "Payment Link",
      accessorKey: "paymentLink",
    },
    {
      header: "Action",
      accessorKey: "action",
      cell: ({ row }) => (
        <div className="flex gap-2 justify-center items-center">
          <EditTransactionModal
            transaction={row.original}
            paymentMethods={paymentMethods}
          />
          <DeleteTransactionModal transaction={row.original} />
        </div>
      ),
    },
  ];

  return { columns };
}
