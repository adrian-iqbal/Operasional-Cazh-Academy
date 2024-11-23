"use client";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { TransactionOrderType } from "@/types/order";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any item order data"
      description="Please add item order data first"
    />
  );
};

const TransactionOrderTable = ({
  data,
}: {
  data: TransactionOrderType[] | undefined;
}) => {
  const { orderTransactionColumns } = useColumns();

  if (!data) return null;

  return (
    <DataTable<TransactionOrderType>
      data={data}
      title="Transaction History List"
      actions={["pagination"]}
      columns={orderTransactionColumns}
      totalData={data.length}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default TransactionOrderTable;
