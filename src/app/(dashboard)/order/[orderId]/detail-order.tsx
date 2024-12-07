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
import PaymentHistoryTable from "./order-payment-history-data-table";

const DetailOrderComponent = ({
                                  property,
                              }: {
    property: Record<string, unknown>;
}) => {
    return (
        <section className="laptop:w-[50%] mobileS:w-full p-2">
            <Card>
                <CardContent className="mt-5">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                        {Object.entries(property).map(([key, value]) => {
                            if (key === "title") return null;
                            return (
                                <div key={key} className="col-span-2 flex">
                                    <span className="font-medium min-w-[150px]">{key}</span>
                                    <span className="flex-1 text-right">
                                        {value as JSX.Element}
                                    </span>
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
        Date: formatDateSeparator({param: new Date(order.createdAt), withTime: true}),
        "Order ID": order.refId,
        "Order Type": order.type,
        "Payment Method": order.paymentType,
        "Payment Channel": order.paymentMethod?.toLowerCase(),
        "Vendor": order.vendor,
        "Card No": order.cardNo,
        "Last Payment": order.lastPayment
            ? formatDateSeparator({param: new Date(order.lastPayment), withTime: true})
            : "-",
        Client: order.client?.name ?? "-",
        Notes: order.notes,
    };

    const rightSection = {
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
        "Store Name": order.store?.name ?? "-",
        "Customer Name": order.user?.name ?? "-",
        Cashier: order.cashier?.name ?? "-",
        Amount: formatCurrency(order.amount),
        Discount: formatCurrency(order.discount),
        Pajak: formatCurrency(order.tax),
        Round: formatCurrency(order.round),
        Total: formatCurrency(order.total),
        Cash: formatCurrency(order.cash),
        Change: formatCurrency(order.change),
        Status: <Badge variant={order.status}>{order.status}</Badge>,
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
            <div className="w-full mt-5">
                <PaymentHistoryTable data={order.history}/>
            </div>
        </>
    );
};

export default DetailOrder;
