import {Badge} from "@/components/ui/badge";
import {formatCurrency, formatDateSeparator} from "@/lib/helpers";
import {OrderType} from "@/types/order";
import {ColumnDef} from '@/types/data-table';
import Link from "next/link";
import {Button} from "@/components/ui/button";
import {Pencil} from "@phosphor-icons/react/dist/ssr";

export default function useColumns() {
    const columns: ColumnDef<OrderType>[] = [
        {
            header: "Client",
            accessorKey: "client",
            accessorFn: ({client}) => client?.name ?? "-",
        },
        {
            header: "Order ID",
            accessorKey: "refId",
        },
        {
            header: "Date",
            accessorKey: "createdAt",
            accessorFn: ({createdAt}) =>
                formatDateSeparator({param: new Date(createdAt), withTime: true}) ?? "-",
        },
        {
            header: "Order Type",
            accessorKey: "type",
        },
        {
            header: "Payment Method",
            accessorKey: "paymentType",
        },
        {
            header: "Vendor",
            accessorKey: "vendor",
            accessorFn: ({vendor}) => vendor ?? "-",
        },
        {
            header: "Payment Channel",
            accessorKey: "paymentMethod",
            accessorFn: ({paymentMethod}) => paymentMethod?.toLowerCase() ?? "-",
        },
        {
            header: "Customer",
            accessorKey: "user",
            accessorFn: ({user}) =>
                user ? (user.name ? user.name : user.phoneNumber) : "-",
        },
        {
            header: "Partner",
            accessorKey: "partner",
            cell: ({row}) =>
                row.original.partner ? (
                    <Link href={`/partner/${row.original.partner.id}`}>
                        {row.original.partner.name}
                    </Link>
                ) : (
                    "-"
                ),
        },
        {
            header: "Store",
            accessorKey: "store",
            accessorFn: ({store}) => store?.name ?? "-",
        },
        {
            header: "Cashier",
            accessorKey: "cashier",
            accessorFn: ({cashier}) =>
                cashier ? (cashier.name ? cashier.name : cashier.phoneNumber) : "-",
        },
        {
            header: "Amount",
            accessorKey: "amount",
            accessorFn: ({amount}) => formatCurrency(amount),
        },
        {
            header: "Total",
            accessorKey: "total",
            accessorFn: ({total}) => formatCurrency(total),
        },
        {
            header: "Fee",
            accessorKey: "fee",
            cell: ({row}) =>
                formatCurrency(row.original.total - row.original.amount),
        },
        {
            header: "Status",
            accessorKey: "status",
            cell: ({row}) => (
                <Badge variant={row.original.status}>{row.original.status}</Badge>
            ),
        },
        {
            header: "Action",
            cell: ({row}) => (
                <Link href={`/order/${row.original.id}`}>
                    <Button size={"sm"}>
                        <Pencil/>
                    </Button>
                </Link>
            ),
        },
    ];

    return {columns};
}
