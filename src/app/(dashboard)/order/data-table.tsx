"use client";
import {OrderResponseType, OrderType} from "@/types/order";
import {DataTable, EmptyState} from "@/components/templates";
import useColumns from "./columns";
import {orderTypes} from "@/constants/order";
import useActions from "./actions";
import {Card, CardContent, CardDescription, CardHeader} from "@/components/ui/card";
import React from "react";
import {formatCurrency, formatNumber} from "@/lib/helpers";

const ListEmptyComponent = () => {
    return (
        <EmptyState
            title="You do not have any order data"
            description="Please add order data first"
        />
    );
};

interface OrderTableProps {
    data: OrderResponseType;
    keyword: string;
    payload: {
        orderType?: string;
        status?: string;
        startDate?: string;
        endDate?: string;
    };
}

const OrderTable = ({data, keyword, payload}: OrderTableProps) => {
    const {columns} = useColumns();
    const {exportAction} = useActions();

    const orderData = data?.data;
    console.log(data);

    return (
        <>
            <div className="flex flex-row items-center justify-between py-4 flex-wrap mobileS:gap-4">
                <Card key="Count Order" className="laptop:w-1/5 mobileS:w-full">
                    <CardHeader>
                        <CardDescription className="text-xs">
                            Count Order
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div key="order-count" className="flex-1">
                            <div className="text-text-neutral-strong text-2xl">
                                {formatNumber(data?.count)}
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card key="Sum Total" className="laptop:w-1/5 mobileS:w-full">
                    <CardHeader>
                        <CardDescription className="text-xs">
                            Sum Total
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div key="order-sum-total" className="flex-1">
                            <div className="text-text-neutral-strong text-2xl">
                                {formatCurrency(data?.sums?.total)}
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card key="Sum Amount" className="laptop:w-1/5 mobileS:w-full">
                    <CardHeader>
                        <CardDescription className="text-xs">
                            Sum Amount
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div key="order-sum-amount" className="flex-1">
                            <div className="text-text-neutral-strong text-2xl">
                                {formatCurrency(data?.sums?.amount)}
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card key="Sum Fee" className="laptop:w-1/5 mobileS:w-full">
                    <CardHeader>
                        <CardDescription className="text-xs">
                            Sum Fee
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div key="order-sum-fee" className="flex-1">
                            <div className="text-text-neutral-strong text-2xl">
                                {formatCurrency(data?.sums?.fee)}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <DataTable<OrderType>
                filterData={[
                    {
                        key: "type",
                        label: "Order Type",
                        data: orderTypes.map((type) => ({
                            label: type.name,
                            value: type.id,
                        })),
                    },
                    {
                        key: "status",
                        label: "Status",
                        data: [
                            {label: "All", value: "all"},
                            {label: "Success", value: "success"},
                            {label: "Pending", value: "pending"},
                            {label: "Failed", value: "failed"},
                        ],
                    },
                ]}
                data={orderData}
                actions={["export", "search", "pagination", "filter", "range-date"]}
                actionsData={{
                    export: () =>
                        exportAction(keyword, {
                            orderType: payload.orderType,
                            status: payload.status,
                        }),
                }}
                columns={columns}
                totalData={data.count}
                ListEmptyComponent={ListEmptyComponent}
            />
        </>
    );
};

export default OrderTable;
