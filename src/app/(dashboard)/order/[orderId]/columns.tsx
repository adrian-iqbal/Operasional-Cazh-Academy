import {Badge} from "@/components/ui/badge";
import {formatCurrency} from "@/lib/helpers";
import {ItemOrderType, TransactionOrderType, PaymentHistoryType} from "@/types/order";
import {ColumnDef} from '@/types/data-table';
import {formatDateSeparator} from "@/lib/helpers";

export default function useColumns() {
    const orderItemColumns: ColumnDef<ItemOrderType>[] = [
        {
            header: "Name",
            accessorKey: "name",
            meta: {
                maxWidth: "200px"
            }
        },
        {
            header: "Type",
            accessorKey: "type",
        },
        {
            header: "Price",
            accessorKey: "price",
            accessorFn: ({price}) => formatCurrency(price),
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
            accessorFn: ({total}) => formatCurrency(total),
        },
        {
            header: "Status",
            cell: ({row}) => (
                <Badge
                    variant={row.original.status == "processed" ? "default" : "destructive"}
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
            accessorFn: ({createdAt}) =>
                formatDateSeparator({param: new Date(createdAt), withTime: true}),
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
            accessorFn: ({cashier}) => cashier?.name ?? "-",
        },
        {
            header: "Total",
            accessorKey: "total",
            accessorFn: ({total}) => formatCurrency(total),
        },
        {
            header: "Status",
            accessorKey: "status",
            cell: ({row}) => (
                <Badge
                    variant={row.original.status == "success" ? "default" : "destructive"}
                >
                    {row.original.status}
                </Badge>
            ),
        },
    ];

    const PaymentHistoryColumns: ColumnDef<PaymentHistoryType>[] = [
        {
            header: "Created At",
            accessorKey: "created_at",
            accessorFn: ({created_at}) =>
                formatDateSeparator({param: new Date(created_at), withTime: true}),
        },
        {
            header: "RefId",
            accessorKey: "ref_id"
        },
        {
            header: "Payment Method",
            accessorKey: "payment_method",
        },
        {
            header: "Amount",
            accessorKey: "amount",
            accessorFn: ({amount}) => formatCurrency(Number(amount)),
        },
        {
            header: "Description",
            accessorKey: "description",
            meta: {
                maxWidth: "300px"
            }
        },
        {
            header: "Status",
            cell: ({row}) => (
                <Badge
                    variant={row.original.status == "success" ? "default" : "destructive"}
                >
                    {row.original.status}
                </Badge>
            ),
        },
    ];

    return {orderItemColumns, orderTransactionColumns, PaymentHistoryColumns};
}
