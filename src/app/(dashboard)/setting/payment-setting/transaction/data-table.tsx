"use client";

import { DataTable } from "@/components/templates";
import { EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { useCurrentParams } from "@/hooks";
import {
  TransactionResponseType,
  TransactionType,
} from "@/types/payment-setting";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any Transaction data"
      description="Please add Transaction data first"
    />
  );
};

const TransactionTable = ({
  data,
}: {
  data: TransactionResponseType | undefined;
}) => {
  const { columns } = useColumns();
  const { currentParams, replace } = useCurrentParams();
  if (!data) return null;

  const transactionData = data.data;

  return (
    <DataTable<TransactionType>
      {...{
        data: transactionData,
        columns,
        ListEmptyComponent,
        totalData: data.count,
      }}
      actions={["search", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddTransaction", "true");
          replace();
        },
      }}
    />
  );
};

export default TransactionTable;
