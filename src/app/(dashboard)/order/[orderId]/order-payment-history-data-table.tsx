"use client";
import {DataTable, EmptyState} from "@/components/templates";
import useColumns from "./columns";
import {PaymentHistoryType} from "@/types/order";

const ListEmptyComponent = () => {
    return (
        <EmptyState
            title="You do not have any payment history order data"
            description="Please add payment history data first"
        />
    );
};

const PaymentHistoryTable = ({
                                 data,
                             }: {
    data: PaymentHistoryType[] | undefined;
}) => {
    const {PaymentHistoryColumns} = useColumns();

    if (!data) return null;

    return (
        <DataTable<PaymentHistoryType>
            title="Payment History List"
            data={data}
            actions={["pagination"]}
            columns={PaymentHistoryColumns}
            totalData={data.length}
            ListEmptyComponent={ListEmptyComponent}
        />
    );
};

export default PaymentHistoryTable;
