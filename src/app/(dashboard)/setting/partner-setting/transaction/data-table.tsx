"use client";

import { DataTable } from "@/components/templates";
import { EmptyState } from "@/components/templates";
import useColumns from "./columns";
import {
  PaymentMethodResponseType,
  TransactionResponseType,
  TransactionType,
} from "@/types/payment-setting";
import { transactionTypes } from "@/constants/transaction-types";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any Transaction data"
      description="Please add Transaction data first"
    />
  );
};

interface TransactionTableProps {
  data: TransactionResponseType | undefined;
  paymentMethods: PaymentMethodResponseType;
}

const TransactionTable = ({ data, paymentMethods }: TransactionTableProps) => {
  const { columns } = useColumns(paymentMethods.data);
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
      filterData={[
        {
          label: "Type",
          key: "type",
          data: transactionTypes,
        },
      ]}
      actions={["search", "pagination", "filter"]}
    />
  );
};

export default TransactionTable;
