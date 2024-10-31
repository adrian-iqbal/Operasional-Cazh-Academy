"use client";
import { DataTable } from "@/components/templates";
import useTableColumns from "./columns";
import { EmptyState } from "@/components/templates";
import { CardTransactionByMembershipIdType } from "@/types/card";
import { toast } from "@/hooks";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This card doesn't have any transaction data",
        description: "Please add transaction data first",
      }}
    />
  );
};

const TransactionTable = ({
  data,
  error,
}: {
  data: CardTransactionByMembershipIdType[];
  error: { data: { message: string } } | undefined;
}) => {
  if (error) {
    toast({
      title: "Error",
      description: error.data.message,
      variant: "destructive",
    });
  }
  const { transactionColumns } = useTableColumns();
  if (!data) return null;

  return (
    <DataTable<CardTransactionByMembershipIdType>
      actions={["export", "pagination", "range-date", "search"]}
      {...{ data, columns: transactionColumns, ListEmptyComponent }}
    />
  );
};

export default TransactionTable;
