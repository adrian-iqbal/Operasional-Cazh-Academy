import {Badge} from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {Separator} from "@/components/ui/separator";
import {formatCurrency, formatDateSeparator} from "@/lib/helpers";
import {OrderType} from "@/types/order";
import Link from "next/link";
import ItemOrderTable from "./order-item-data-table";
import TransactionOrderTable from "./order-transaction-data-table";

const DetailOrderComponent = ({
                                  property,
                              }: {
    property: Record<string, unknown>;
}) => {
    return (
        <section className="laptop:w-[50%] mobileS:w-full p-2">
            <Card>
                <CardContent className="mt-5">
                    <div className="flex flex-col gap-1">
                        {Object.entries(property).map(([key, value]) => {
                            if (key === "title") return null;
                            return (
                                <div key={key} className="flex justify-between">
                                    <span>{key}</span>
                                    <span>{value as JSX.Element}</span>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </section>
    );
};

const DetailOrder = ({order}: { order: OrderType }) => {
    const leftSection = {
        Date: formatDateSeparator({param: new Date(order.createdAt)}),
        "Order ID": order.refId,
        "Order Type": order.type,
        "Payment Method": order.paymentType,
        Notes: order.notes,
        "Card No": order.cardNo,
        "Last Payment": order.lastPayment
            ? formatDateSeparator({param: new Date(order.lastPayment)})
            : "-",
        "Customer Name": order.user?.name ?? "-",
        "Store Name": order.store?.name ?? "-",
        Client: order.client?.name ?? "-",
    };

    const rightSection = {
        Amount: formatCurrency(order.amount),
        Discount: formatCurrency(order.discount),
        Pajak: formatCurrency(order.tax),
        Round: formatCurrency(order.round),
        Total: formatCurrency(order.total),
        Cash: formatCurrency(order.cash),
        Change: formatCurrency(order.change),
        Status: <Badge variant={order.status}>{order.status}</Badge>,
        Partner: order.partner?.name ? (
            <Link
                className="text-text-link hover:underline"
                href={`/partner/${order.partner.id}`}
            >
                {order.partner.name}
            </Link>
        ) : (
            "-"
        ),
        Cashier: order.cashier?.name ?? "-",
    };
    return (
        <>
            <Card className="w-full flex flex-wrap">
                <CardHeader>
                    <CardTitle>Detail Order</CardTitle>
                    <CardDescription></CardDescription>
                </CardHeader>
                <Separator className="mb-5"/>
                <DetailOrderComponent property={leftSection}/>
                <DetailOrderComponent property={rightSection}/>
            </Card>

            <div className="w-full mt-5">
                <ItemOrderTable data={order.items}/>
            </div>
            <div className="w-full mt-5">
                <TransactionOrderTable data={order.transactions}/>
            </div>
        </>
    );
};

export default DetailOrder;
